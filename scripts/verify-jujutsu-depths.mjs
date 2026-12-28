/* global window,requestAnimationFrame,performance */
import { chromium } from './chrome.mjs'
import { gateStops, rooms, decks, axis, passages } from '../src/world/jujutsu-kaisen/maps/routes.js'
import { stops } from '../src/world/jujutsu-kaisen/maps/plan.js'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import process from 'node:process'
import console from 'node:console'

const out = process.env.SHOTS ?? 'references/06depth'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  const page = await browser.newPage({
    viewport: { width: 2560, height: 1440 },
    deviceScaleFactor: 1,
  })
  const errors = []
  page.on('pageerror', (e) => {
    console.error(e)
    errors.push(e.message)
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      console.error(m.text().slice(0, 320))
      errors.push(m.text().slice(0, 320))
    }
  })
  const gl = process.argv.includes('--gl')
  const report = { browser: browser.version(), samples: [], errors }
  await page.goto(
    (process.env.ORIGIN ?? 'http://127.0.0.1:5174') +
      '/?realm=jujutsu-kaisen&stop=station&measure' +
      (gl ? '&backend=webgl2' : ''),
  )
  await page.waitForFunction(() => window.jjkStats, null, { timeout: 90000 })
  const info = await page
    .locator('body>canvas')
    .evaluate((c) => [c.width, c.height, c.dataset.backend, c.dataset.adapter])
  assert.deepEqual(info.slice(0, 2), [2560, 1440])
  console.log(info)
  report.info = info
  const press = (k) => page.keyboard.press(k)
  const stats = () => page.evaluate(() => window.jjkStats())
  const wait = (ms) => page.waitForTimeout(ms)
  const pose = async (...a) => {
    await page.evaluate((args) => window.jjkPose(...args), a)
    await wait(100)
  }
  const travel = async (id) => {
    await page.evaluate((key) => window.jjkTravel(key), id)
    await wait(150)
  }
  const shot = async (id) => {
    await wait(150)
    await page.screenshot({ path: out + '/' + id + '.jpg', quality: 90 })
  }
  const save = () => writeFile(out + '/results.json', JSON.stringify(report, null, 2))
  async function sample(id, count = 120, moving = true) {
    await wait(300)
    if (moving) await page.keyboard.down('w')
    const metrics = await page.evaluate(async (n) => {
      const times = [],
        draws = []
      const onFrame = (e) => draws.push(e.detail)
      window.addEventListener('realm-frame', onFrame)
      for (let i = 0; i <= n; i++) times.push(await new Promise(requestAnimationFrame))
      window.removeEventListener('realm-frame', onFrame)
      function bounds(stamps) {
        const spans = stamps
          .slice(1)
          .map((v, i) => v - stamps[i])
          .sort((a, b) => a - b)
        const at = (p) => Number(spans[Math.floor((spans.length - 1) * p)]?.toFixed(2))
        return {
          median: at(0.5),
          p95: at(0.95),
          max: at(1),
          over20: spans.filter((t) => t > 20).length,
        }
      }
      return {
        raf: bounds(times),
        submit: bounds(draws.map((d) => d.time)),
        frames: draws.length,
        last: draws.at(-1),
        heapMB: performance.memory?.usedJSHeapSize / 1e6,
        state: window.jjkStats(),
      }
    }, count)
    if (moving) await page.keyboard.up('w')
    assert.ok(metrics.frames >= count - 1, id + ' failed to submit')
    assert.deepEqual([metrics.last.width, metrics.last.height], [2560, 1440])
    report.samples.push({ id, ...metrics })
    console.log(
      id,
      metrics.raf.median,
      metrics.raf.p95,
      metrics.raf.max,
      metrics.submit.p95,
      metrics.last.drawCalls,
    )
    await save()
  }
  const settled = (id) =>
    page.waitForFunction(
      (key) => {
        const s = window.jjkStats()
        return !s.door && s.inside === key
      },
      id,
      { timeout: 12000 },
    )
  if (process.argv.includes('--sweep')) {
    for (const [id] of stops) {
      await travel(id)
      if (id === 'gate') await pose(6, 42, 0)
      await shot(id)
      await sample(id, 90, true)
    }
    for (const [id, x, z, yaw] of [
      ['plaza', 102, -100, 0],
      ['crossing', 102, 24, 0.45],
      ['north', 31, -198, 0],
      ['south', -90, 218, Math.PI],
      ['east', 211, 34, -Math.PI / 2],
      ['west', -211, 65, Math.PI / 2],
      ['nw', -221, -215, Math.PI / 4],
      ['ne', 221, -215, -Math.PI / 4],
      ['se', 221, 127, (-3 * Math.PI) / 4],
      ['sw', -221, 127, (3 * Math.PI) / 4],
      ['remote-out', 0, 657, Math.PI],
      ['remote-back', 0, 662, 0],
    ]) {
      await pose(x, z, yaw, id === 'crossing' ? -0.48 : 0.11)
      await shot(id)
      await sample(id, 120, true)
      const state = await stats()
      assert.ok(Math.hypot(state.x - x, state.z - z) > 2, id)
      if (!['plaza', 'crossing'].includes(id)) {
        assert.ok(state.swim > 0.99, id)
        assert.ok(state.eye > -0.1, id)
      }
    }
    for (const id of [
      'subway',
      'chiyoda',
      'west-deck',
      'east-lobby',
      'station',
      'shinjuku',
      'shibuya',
    ]) {
      await travel(id)
      await sample(id + '-return', 90, false)
    }
    assert.deepEqual(errors, [])
    console.log('All stops and coastal limits OK')
  } else if (process.argv.includes('--towers')) {
    await travel('shinjuku')
    await shot('plaza')
    await sample('shinjuku', 90, false)
    await pose(102, -100, 0, -0.86)
    await shot('crown')
    report.contacts = []
    for (const id of gl
      ? ['west-lobby', 'school']
      : ['west-lobby', 'east-lobby', 'school', 'aquarium', 'west-lobby']) {
      const r = rooms.find((r) => r.id === id)
      const [x, z, a] = r.door
      const u = x + Math.sin(a) * 1.6,
        v = z + Math.cos(a) * 1.6
      await pose(u, v, a)
      if (id === 'west-lobby') await shot('portal')
      if (id === 'school') await page.locator('#ask').click()
      else await press('f')
      await page.waitForFunction(() => window.jjkStats().door?.reach > 0.99)
      const grip = (await stats()).door
      console.log('grip', id, grip)
      grip.id = id
      report.contacts.push(grip)
      assert.ok(grip.error < 0.025)
      if (id === 'east-lobby') await press('f')
      await page.waitForFunction(() => window.jjkStats().door?.time > 0.82)
      grip.peak = (await stats()).door.peak
      assert.ok(grip.peak < 0.03)
      if (id === 'west-lobby' || id === 'school') {
        await page.screenshot({ path: out + '/' + id + '-pull.jpg', quality: 92 })
        await page.waitForFunction(() => window.jjkStats().door?.angle > 1.3)
        await page.screenshot({ path: out + '/' + id + '-swing.jpg', quality: 92 })
      }
      await settled(id)
      if (r.up) {
        await shot(id)
        await sample(id, 55, true)
        await pose(0, -8.5, 0)
        await press('f')
        await page.waitForFunction(() => window.jjkStats().door?.angle > 1.32)
        await page.screenshot({ path: out + '/' + id + '-lift.jpg', quality: 90 })
        await settled(r.up)
        await shot(r.up)
        await sample(r.up, 70, true)
        await pose(0, -9.85, 0, 0.46)
        await shot(r.up + '-view')
        await pose(0, -2.5, Math.PI)
        await press('f')
        await settled(id)
        assert.equal((await stats()).z, -7)
      }
      await pose(0, -2, Math.PI)
      if (id === 'aquarium') await press('v')
      await press('f')
      await page.waitForFunction(() => window.jjkStats().door?.angle > 0.25)
      grip.returnPeak = (await stats()).door.peak
      assert.ok(grip.returnPeak < 0.03)
      await settled(null)
      if (id === 'aquarium') await press('v')
      const state = await stats()
      assert.ok(Math.hypot(state.x - u, state.z - v) < 0.001, id)
    }
    await travel('shibuya')
    await pose(102, 24, 0.45, -0.48)
    await shot('crossing')
    await sample('shibuya', 90, true)
    await save()
    assert.deepEqual(errors, [])
  } else if (process.argv.includes('--coast')) {
    await travel('marine')
    await shot('marine')
    await pose(-126, 75.38, 0)
    await press('f')
    await settled('aquarium')
    assert.equal((await stats()).inside, 'aquarium')
    await pose(0, -4, 0, -0.16)
    await shot('aquarium')
    await sample('gallery', 90)
    await pose(4, -12, 0.36, -0.21)
    await shot('reef')
    await pose(0, -2, Math.PI)
    await press('f')
    await settled(null)
    assert.equal((await stats()).inside, null)
    await travel('beach')
    await shot('beach')
    const swimTo = async (axis, target, sign) => {
      await page.keyboard.down('Shift')
      await page.keyboard.down('w')
      await page.waitForFunction(
        ([key, end, s]) => s * (window.jjkStats()[key] - end) >= 0,
        [axis, target, sign],
        { timeout: 35000 },
      )
      await page.keyboard.up('w')
      await page.keyboard.up('Shift')
      await wait(320)
      const state = await stats()
      console.log(axis, state.x, state.z, state.y, state.swim, state.eye)
      assert.ok(state.eye > -0.42)
      return state
    }
    assert.ok((await swimTo('z', 114, 1)).swim > 0.9)
    await shot('swim')
    await page.keyboard.down('w')
    await wait(620)
    await shot('stroke')
    await page.keyboard.up('w')
    await press('v')
    await shot('swim-view')
    await press('v')
    await sample('open-water', 90)
    await pose(22, 126, Math.PI)
    assert.ok((await swimTo('z', 138.7, 1)).y > 1)
    await shot('landing')
    await pose(22, 138, 0.06)
    assert.equal((await swimTo('z', 92, -1)).y, 0)
    await pose(45, 0, Math.PI)
    const under = await swimTo('z', 11.45, 1)
    assert.ok(under.under && under.swim > 0.9 && under.eye < 2)
    await shot('under')
    await sample('river-swim', 80)
    await pose(45, 22, -Math.PI / 2)
    assert.equal((await swimTo('x', 54, 1)).y, 0)
    await travel('bridge')
    await shot('ramp')
    assert.ok((await swimTo('x', 44, 1)).y > 2.5)
    await shot('deck')
    await pose(37, 41, -Math.PI / 2)
    await shot('stones')
    for (const id of ['lookout', 'beacon']) {
      await travel(id)
      await shot(id)
      await sample(id, 90)
      await shot(id + '-near')
    }
    for (const [name, x, z, a] of [
      ['north', 31, -122, 0],
      ['west', -149, 65, Math.PI / 2],
      ['east', 150, 34, -Math.PI / 2],
      ['distant', 0, 880, 0],
      ['inlet', 45, -170, Math.PI],
    ]) {
      await pose(x, z, a)
      await shot(name)
      await sample(name, 60)
    }
    await travel('subway')
    assert.equal((await stats()).swim, 0)
    await shot('subway')
    await travel('beach')
    await sample('return', 90)
    assert.deepEqual(errors, [])
    console.log('Shore traversal verified')
  } else {
    if (!process.argv.includes('--gates')) {
      await shot('station')
      await press('m')
      await page.locator('[data-floor=subway]').scrollIntoViewIfNeeded()
      await shot('underground-atlas')
      await press('m')
      await pose(92, -9, 0, 0.32)
      await shot('west')
      // Record landings on the presentation thread. A delayed automation
      // round trip should never mistake the next landing for this one.
      await page.evaluate(
        (levels) => {
          window.landings = []
          function observe() {
            const s = window.jjkStats()
            const d = levels[window.landings.length]
            if (d && s.z < d.z - 2) window.landings.push(s)
            if (s.z > -172) requestAnimationFrame(observe)
          }
          observe()
        },
        decks.map(({ z }) => ({ z })),
      )
      await page.keyboard.down('Shift')
      await page.keyboard.down('w')
      await page.waitForFunction(() => window.jjkStats().z < -172, null, { timeout: 90000 })
      await page.keyboard.up('Shift')
      await page.keyboard.up('w')
      const landings = await page.evaluate(() => window.landings)
      assert.deepEqual(
        landings.map((s) => [s.inside, s.y]),
        decks.map((d) => [d.id, d.y]),
      )
      await shot('car')
      await pose(axis, -172.5, Math.PI)
      await page.keyboard.down('Shift')
      await page.keyboard.down('w')
      await page.waitForFunction(() => window.jjkStats().z > -12, null, { timeout: 90000 })
      await page.keyboard.up('w')
      await page.keyboard.up('Shift')
      assert.equal((await stats()).inside, null)
      console.log('Walked street to B5 and back')
      for (const d of decks) {
        await press('m')
        await page.locator('#ridge-atlas [data-floor=' + d.id + ']').click()
        assert.equal((await stats()).inside, d.id)
        await shot(d.id)
        await sample(d.id)
      }
      for (const p of passages) {
        await travel(p.deck.id)
        const z = p.deck.z + p.z
        await pose(axis + p.x - p.side * 2, z, (-p.side * Math.PI) / 2)
        await sample('passage-' + p.id, 80)
        const inside = await stats()
        assert.ok((inside.x - axis - p.x) * p.side > 1, p.id)
        await shot('passage-' + p.id)
        if (p.id === 'exit13') {
          await pose(axis + p.x + p.side * (p.depth - 2), z, (-p.side * Math.PI) / 2)
          await press('f')
          assert.equal((await stats()).inside, null)
          await pose(118, 18, 0)
          await shot('street13')
          await press('f')
          assert.equal((await stats()).inside, p.deck.id)
        }
      }
      await travel('meiji')
      await shot('f15')
      await pose(220, -157.5, -Math.PI / 2)
      await shot('east-stair')
      await page.keyboard.down('Shift')
      await page.keyboard.down('w')
      await page.waitForFunction(() => window.jjkStats().x > 347.5, null, { timeout: 45000 })
      await page.keyboard.up('w')
      await page.keyboard.up('Shift')
      assert.equal((await stats()).inside, 'chiyoda')
      await shot('exit2')
      await press('f')
      assert.equal((await stats()).inside, null)
      await pose(112, -50, 0)
      await shot('street2')
      await pose(112, -53, 0)
      await press('f')
      assert.equal((await stats()).inside, 'chiyoda')
      await page.keyboard.down('Shift')
      await page.keyboard.down('w')
      await page.waitForFunction(() => window.jjkStats().x < 222, null, { timeout: 45000 })
      await page.keyboard.up('w')
      await page.keyboard.up('Shift')
      assert.equal((await stats()).inside, 'subway')
      console.log('Walked F15 to C03, Exit 2 to street and back')
      for (const id of ['meiji-transfer', 'meiji-gallery', 'chiyoda']) {
        await press('m')
        await page.locator('#ridge-atlas [data-floor=' + id + ']').click()
        assert.equal((await stats()).inside, id)
        await shot(id)
        await sample(id, 120)
      }
      await pose(306, -157.5, 0)
      await shot('c03-wall')
      await travel('transfer')
      await pose(104, -103, 0)
      await shot('z01')
      await travel('subway')
      await pose(84, -167, -Math.PI / 2)
      await shot('platform')
      await pose(92, -172.4, Math.PI / 2)
      await shot('carriage')
      await press('v')
      await shot('aisle')
      await press('v')
      await travel('atrium')
      await pose(91, -122, 0.85, 0.13)
      await shot('atrium-side')
      await pose(103, -122.96, 0, 0.69)
      await shot('overlook')
      await press('v')
      await pose(103, -123.12, 0, 0.97)
      await shot('tracks')
      await press('v')
      await travel('beach')
      await pose(0, 104, Math.PI, 0.57)
      await shot('wade')
      assert.ok((await stats()).reflection > 0)
      for (const enabled of [false, true]) {
        await page.locator('#preferences-toggle').click()
        await page.locator('#pref-jjkReflections').setChecked(enabled)
        await press('Escape')
        await page.waitForFunction((value) => window.jjkStats().reflection > 0 === value, enabled)
      }
      await travel('bridge')
      await pose(45, 12, 0, 0.27)
      await shot('river')
      assert.ok((await stats()).reflection > 0)
      await travel('village')
      const visited = new Set()
      await pose(0, 23, 0)
      await press('Space')
      await page.waitForFunction(() => window.jjkStats().y > 0.4)
      await page.waitForFunction(() => window.jjkStats().y === 0)
      for (const r of rooms) {
        const [x, z, a] = r.door
        const u = x + Math.sin(a) * 1.6,
          v = z + Math.cos(a) * 1.6
        await pose(u, v, a)
        if (r.id === 'school') await page.locator('#ask').click()
        else await press('f')
        await settled(r.id)
        assert.equal((await stats()).inside, r.id, r.id)
        const first = !visited.has(r.type)
        if (first) {
          visited.add(r.type)
          await shot(r.type)
        }
        await sample(r.id, first ? 90 : 36)
        await pose(0, -2, Math.PI)
        await press('f')
        await settled(null)
        const s = await stats()
        assert.equal(s.inside, null)
        assert.ok(Math.hypot(s.x - u, s.z - v) < 0.001, r.id)
      }
      for (const [id] of stops) {
        await travel(id)
        await shot(id)
        // Walk beside the active portal. Crossing the trigger exits this realm.
        if (id === 'gate') await pose(6, 42, 0)
        await sample(id)
      }
      for (const id of ['subway', 'beach', 'school', 'subway', 'beach', 'school']) {
        await travel(id)
        await sample(id + '-return')
      }
    }
    for (const r of gateStops) {
      const [x, z] = r.door
      const p = r.link
      await travel('shibuya')
      await pose(x, z + 1.6, 0)
      await shot(r.id + '-street')
      await press('f')
      assert.equal((await stats()).inside, r.id)
      await shot(r.id)
      await sample(r.id, 120)
      await pose(0, -r.depth + 2, 0)
      await press('f')
      const below = await stats()
      assert.equal(below.inside, p.deck.id)
      assert.ok(Math.abs(below.x - (axis + p.x + p.side * (p.depth - 2))) < 0.1)
      await pose(below.x, below.z, (-p.side * Math.PI) / 2)
      await shot(r.id + '-lift')
      await press('f')
      assert.equal((await stats()).inside, r.id)
      await page.keyboard.down('w')
      await page.waitForFunction(() => window.jjkStats().z > -2.6, null, { timeout: 30000 })
      await page.keyboard.up('w')
      await press('f')
      const back = await stats()
      assert.equal(back.inside, null)
      assert.ok(Math.hypot(back.x - x, back.z - z - 1.6) < 0.01)
      await press('m')
      await page.locator('#ridge-atlas [data-floor=' + r.id + ']').click()
      assert.equal((await stats()).inside, r.id)
    }
    assert.deepEqual(errors, [])
    console.log('Upper gates, lifts and street returns OK')
    await save()
    assert.deepEqual(errors, [])
    console.log(
      'Verified',
      report.samples.length,
      'samples',
      process.argv.includes('--gates') ? 2 : rooms.length + 2,
      'room returns',
    )
  }
} finally {
  await browser.close()
}
