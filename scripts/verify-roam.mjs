/* global localStorage, window, requestAnimationFrame, performance, URL */
import { chromium } from './chrome.mjs'
import { world as titan } from '../src/world/attack-on-titan/maps/index.js'
import { world as ghoul } from '../src/world/tokyo-ghoul/maps/index.js'
import { world as alchemy } from '../src/world/fullmetal-alchemist/maps/index.js'
import { world as tempest } from '../src/world/tensura/maps/index.js'
import { world as frieren } from '../src/world/frieren/maps/index.js'
import { world as academy } from '../src/world/my-hero-academia/maps/index.js'
import { districtChecks, checkHoist, checkFerry } from './district-checks.mjs'
import { world as solo } from '../src/world/solo-leveling/maps/index.js'
import { world as chainsaw } from '../src/world/chainsaw-man/maps/index.js'
import { world as dragon } from '../src/world/dragon-ball/maps/index.js'
import { pier } from '../src/world/dragon-ball/maps/island.js'
import { hanBridges } from '../src/world/solo-leveling/maps/plan.js'
import { bridges } from '../src/world/chainsaw-man/maps/streets.js'
import { bridge, campus, streetY } from '../src/world/dragon-ball/maps/district.js'
import { emerge } from '../src/shared/emerge.js'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import process from 'node:process'
import console from 'node:console'

// Run against the Vite dev server for pose probes. --touch works against
// the production preview and uses just title, settings, jump and atlas UI.
const out = process.env.SHOTS ?? 'references/roam'
const origin = process.env.ORIGIN ?? 'http://127.0.0.1:5174'
const gl = process.argv.includes('--gl'),
  touch = process.argv.includes('--touch')
const cross = process.argv.includes('--cross')
const sweep = process.argv.includes('--sweep')
const districts=process.argv.includes('--districts')
const frontier = process.argv.includes('--frontier')
const worlds = frontier?[alchemy,tempest,frieren,academy]:districts?[titan,ghoul]:[solo, chainsaw, dragon]
const focus = {
  titan:['market','canal','wall','roof','fields','home','gate'],
  ghoul:['ward','anteiku','underground','cochlea','bridge','pier','terminal','seaside'],
  alchemy:['central','station','briggs','lab','xerxes'],
  tempest:['city','forest','cave','dungeon','dwargon'],
  frieren:['capital','magic','pass','tomb','ende'],
  academy:['school','class','roof','city','usj'],
  solo: ['gate', 'dungeon', 'jeju'],
  chainsaw: ['bureau', 'coffee', 'river'],
  dragon: ['valley', 'west', 'lookout'],
}
const viewport = touch ? { width: 844, height: 390 } : { width: 2560, height: 1440 }
await mkdir(out, { recursive: true })
const browser = await chromium.launch({executablePath:process.env.TEST_BROWSER, channel: 'chrome', args: ['--enable-gpu'] })
const errors = []
const report = { browser: browser.version(), viewport, errors, trips: [], samples: [] }
const save = () => writeFile(out + '/results.json', JSON.stringify(report, null, 2))
try {
  const p = await browser.newPage({
    viewport,
    deviceScaleFactor: 1,
    hasTouch: touch,
    reducedMotion: 'reduce',
  })
  const quality=process.env.LEVEL??((districts||frontier)&&!touch?'ultra':null)
  if(quality){
    await p.addInitScript(quality=>localStorage.setItem('aw:preferences:2',JSON.stringify({version:2,values:{quality,mouseLook:false}})),quality)
    report.quality=quality
  }
  p.setDefaultTimeout(20000)
  p.on('pageerror', (e) => {
    console.error(e.stack)
    errors.push(e.message)
  })
  p.on('console', (m) => {
    if (m.type() === 'warning' && m.text().includes('passage error')) errors.push(m.text())
    if (m.type() === 'error') {
      console.error(m.text().slice(0, 330))
      errors.push(m.text().slice(0, 330))
    }
  })
  // Collect only between crossings, never inside the frame-time sample.
  const session = cross ? await p.context().newCDPSession(p) : null
  const wait = (ms) => p.waitForTimeout(ms)
  const press = (k) => p.keyboard.press(k)
  const stats = () => p.evaluate(() => window.roamStats())
  const ready = async (w) => {
    await p.locator('#valley[data-gate="' + w.id + '"]').waitFor({ timeout: 120000 })
    await p.locator('#launch').waitFor({ state: 'detached', timeout: 120000 })
    await p.locator('#crossing-veil').waitFor({ state: 'detached', timeout: 120000 })
    if (!touch)
      await p.waitForFunction((id) => window.roamStats?.().id === id, w.id, { timeout: 90000 })
    const info = await p
      .locator('body>canvas')
      .evaluate((c) => [c.width, c.height, c.dataset.backend, c.dataset.adapter])
    console.log(w.id, info)
    if (!touch) assert.deepEqual(info.slice(0, 2), [2560, 1440])
    if (gl) assert.equal(info[2], 'webgl2')
    report.trips.push({ id: w.id, info })
    await wait(350)
  }
  const shot = async (name) => {
    await wait(145)
    await p.screenshot({ path: out + '/' + name + '.jpg', quality: 89 })
  }
  const pose = async (...a) => {
    await p.evaluate((args) => window.roamPose(...args), a)
    await wait(190)
  }
  const check = async (w, id) => {
    await p.waitForFunction((k) => new URL(window.location.href).searchParams.get('stop') === k, id)
    const s = await stats(),
      [, , x, z, , , level] = w.stops.find((a) => a[0] === id)
    assert.equal(s.x, x, id)
    assert.equal(s.z, z, id)
    // The district builds its stair and bridge colliders with the meshes.
    const ground = w===titan&&level!==undefined ? level : Math.max(w.floor(x, z, level), w.water(x, z) - 1.13)
    assert.ok(Math.abs(ground - s.y) < 0.45, id + ' height ' + s.y + ' vs ' + ground)
  }
  const sample = async (label, intervals = 90) => {
    await wait(370)
    const start = await stats()
    await p.keyboard.down('w')
    const s = await p.evaluate(async (countFrames) => {
      const frames = [],
        times = []
      const count = (e) => frames.push(e.detail)
      window.addEventListener('realm-frame', count)
      for (let i = 0; i <= countFrames; i++) times.push(await new Promise(requestAnimationFrame))
      window.removeEventListener('realm-frame', count)
      const spans = times
        .slice(1)
        .map((v, i) => v - times[i])
        .sort((a, b) => a - b)
      const pct = (q) => Number(spans[Math.ceil(q * spans.length) - 1].toFixed(2))
      const submits = frames
        .slice(1)
        .map((v, i) => v.time - frames[i].time)
        .sort((a, b) => a - b)
      return {
        submission: {
          median: Number(submits[Math.ceil(0.5 * submits.length) - 1]?.toFixed(2)),
          p95: Number(submits[Math.ceil(0.95 * submits.length) - 1]?.toFixed(2)),
          max: Number(submits.at(-1)?.toFixed(2)),
          over20: submits.filter((ms) => ms > 20).length,
        },
        median: pct(0.5),
        p95: pct(0.95),
        max: pct(1),
        over20: spans.filter((x) => x > 20).length,
        frames: frames.length,
        last: frames.at(-1),
        heapMB: performance.memory?.usedJSHeapSize / 1e6,
        state: window.roamStats(),
      }
    }, intervals)
    await p.keyboard.up('w')
    assert.ok(s.frames >= intervals - 1, label + ' fewer frames submitted than expected')
    assert.deepEqual([s.last.width, s.last.height], [2560, 1440])
    const metres = Number(Math.hypot(s.state.x - start.x, s.state.z - start.z).toFixed(2))
    report.samples.push({ label, metres, ...s })
    console.log(label, s.median, s.p95, s.max, s.heapMB)
    await save()
  }
  async function gate(w) {
    await press('Backquote')
    await p.locator('#companion .companion-body [data-action=gates]').click()
    await p.locator('#companion [data-gate=' + w.id + ']').click()
    await ready(w)
    const at = emerge(w.portal),
      s = await stats()
    assert.ok(Math.hypot(at.x - s.x, at.z - s.z) < 0.01, w.id + ' shared arrival')
    await shot(w.id + '-return')
    const heapMB = await p.evaluate(() => performance.memory?.usedJSHeapSize / 1e6)
    report.trips.at(-1).heapMB = heapMB
    await session.send('HeapProfiler.collectGarbage')
    const heap = await session.send('Runtime.getHeapUsage')
    const collected = { heapMB: heap.usedSize / 1e6, arrayBuffersMB: heap.backingStorageSize / 1e6 }
    report.trips.at(-1).collected = collected
    console.log('return', w.id, heapMB, collected)
    await save()
  }
  if (touch) {
    await p.goto(origin)
    await p.locator('#film-skip').tap({ timeout: 90000 })
    await p.locator('#realm-list').tap({ timeout: 90000 })
    await shot('title')
    const menu = p.locator('#preview-note')
    for (const w of worlds) {
      const box = await menu.locator('a[href*="?realm=' + w.realm + '"]').boundingBox()
      assert.ok(
        box && box.y >= 0 && box.y + box.height <= viewport.height,
        w.realm + ' menu bounds',
      )
    }
    for (const w of worlds) {
      if (w === worlds[0]) await p.locator('#preview-note a[href*="?realm=' + w.realm + '"]').tap()
      else await p.goto(origin + '/?realm=' + w.realm)
      await ready(w)
      await p.locator('#preferences-toggle').tap()
      await p.locator('#preferences[open]').waitFor()
      await press('Escape')
      await p.locator('#explorer .map').tap()
      await shot(w.id + '-map')
      await p.locator('#ridge-atlas .resume').tap()
      await p.locator('#ridge-atlas').waitFor({ state: 'hidden' })
      await p.locator('#explorer .map').tap()
      const id = w.stops.at(-1)[0]
      await p.locator('[data-stop="' + id + '"]').tap()
      await p.waitForURL('**stop=' + id + '*')
      const jump = p.locator('#valley-jump')
      await jump.tap()
      if (w.fly) {
        await jump.tap()
        await p.locator('#descend').waitFor()
        await p.locator('#descend').tap()
      }
      await shot(w.id + '-touch')
    }
  } else if (districts&&process.argv.includes('--details')) {
    await districtChecks({p,origin,gl,worlds,ready,stats,press,shot,pose,report,save})
  } else if (process.argv.includes('--details')) {
    async function enter(w, stop) {
      await p.goto(
        origin +
          '/?realm=' +
          w.realm +
          '&stop=' +
          stop +
          '&measure' +
          (gl ? '&backend=webgl2' : ''),
      )
      await ready(w)
    }
    async function until(key, test, limit) {
      await p.keyboard.down(key)
      try {
        await p.waitForFunction(test, limit, { timeout: 10000 })
      } finally {
        await p.keyboard.up(key)
      }
    }
    await enter(dragon, 'west')
    await shot('dragon-west')
    await sample('dragon-boulevard', 420)
    assert.ok((await stats()).z < 2)
    await pose(bridge.x, bridge.z, 0, -0.45, streetY)
    await shot('dragon-underpass')
    await press('Space')
    await until('Space', (y) => window.roamStats().y > y, bridge.base - 1.81)
    assert.ok((await stats()).y <= bridge.base - 1.77)
    await pose(bridge.x, bridge.z, 0, 0.12, bridge.deck)
    await shot('dragon-bridge')
    await p.evaluate(() => window.roamTravel('capsule'))
    await shot('dragon-capsule')
    await until('w', (z) => window.roamStats().z < z, campus.z + campus.radius + 2.7)
    await shot('dragon-entrance')
    await until('w', (z) => window.roamStats().z < z, campus.z + 8)
    await shot('dragon-lab')
    await pose(campus.x + 4.8, campus.z + 4, 0.72, 0.01)
    await shot('dragon-orbit')
    await pose(campus.x, campus.z + 8, Math.PI, 0.07)
    await until('w', (z) => window.roamStats().z > z, campus.z + campus.radius + 3)
    assert.equal((await stats()).air, 0)
    // Fly from the street over the dome and descend onto its shoulder.
    await pose(campus.x + 10, -33, 0, 0.3)
    await press('Space')
    await until('Space', (y) => window.roamStats().y > y, 44)
    await until('w', (z) => window.roamStats().z < z, campus.z + 0.5)
    await shot('dragon-skyline')
    await until('c', () => !window.roamStats().flying)
    const roof = await stats()
    assert.ok(roof.y > 21 && roof.y < 24.5, JSON.stringify(roof))
    await shot('dragon-roof')
    report.roof = roof
    await p.evaluate(() => window.roamTravel('ravine'))
    await shot('dragon-ravine')
    await p.evaluate(() => window.roamTravel('island'))
    await shot('dragon-island')
    await pose(pier.x, pier.z - 3, Math.PI, 0.17)
    await shot('dragon-pier')
    await until('w', (z) => window.roamStats().z > z, pier.z + 17)
    assert.equal((await stats()).y, pier.top)
    await until('w', () => window.roamStats().swim > 0.9)
    await shot('dragon-offshore')
    await pose(pier.x - 5, pier.z + 14, -Math.PI / 2, 0.25, -2)
    await until('w', (x) => window.roamStats().x > x, pier.x - 0.17)
    const under = await stats()
    assert.ok(under.swim > 0.9 && under.eye > 0 && under.eye < pier.base)
    report.pier = under
    await shot('dragon-piles')
    await until('w', (x) => window.roamStats().x > x, pier.x + 4)
    await pose(pier.x + 4, pier.z + 13, 0, 0.08)
    await until('w', (z) => window.roamStats().z < z, pier.z)
    await wait(540)
    assert.ok((await stats()).swim < 0.01)
    await save()
    await enter(chainsaw, 'river')
    report.bridges = []
    for (const x of bridges) {
      await pose(x - 6, 129.4, -Math.PI / 2, 0.5, -3)
      await until('w', (u) => window.roamStats().x > u, x - 0.2)
      const swim = await stats()
      assert.ok(swim.swim > 0.95 && swim.eye >= -1.45 && swim.eye <= -0.75, JSON.stringify(swim))
      report.bridges.push(swim)
      await shot('chainsaw-below-' + x)
      await until('w', (u) => window.roamStats().x > u, x + 6)
      assert.ok((await stats()).swim > 0.95)
      await pose(x, 116, Math.PI, 0, 0)
      await until('w', (z) => window.roamStats().z > z, 124)
      assert.equal((await stats()).y, 0)
    }
    await save()
  } else if (cross) {
    await p.goto(origin + '/?realm='+worlds[0].realm+'&measure')
    await ready(worlds[0])
    const path=frontier?[alchemy,tempest,frieren,academy,tempest,alchemy]:districts?[ghoul,titan,ghoul,titan,ghoul,titan]:[chainsaw,dragon,solo,dragon,chainsaw,solo]
    for (const w of path) await gate(w)
  } else
    for (const w of worlds) {
      if (process.env.REALM && w.id !== process.env.REALM) continue
      await p.goto(origin + '/?realm=' + w.realm + '&measure' + (gl ? '&backend=webgl2' : ''))
      await ready(w)
      const views = [...focus[w.id], 'korin', 'snake', 'planet', 'alley', 'shrine', 'doors']
      const itinerary = gl ? w.stops.filter(([id]) => views.includes(id)) : w.stops
      for (const [id] of itinerary) {
        await press('m')
        if (id === itinerary[0][0]) await shot(w.id + '-atlas')
        await p.locator('#ridge-atlas [data-stop="' + id + '"]').click()
        await check(w, id)
        await shot(w.id + '-' + id)
        if (!gl && (sweep || focus[w.id].includes(id))) await sample(w.id + '-' + id)
      }
      if (w === solo && (sweep || gl)) {
        report.han = []
        for (const x of hanBridges) {
          await pose(x - 7, 110, -Math.PI / 2, 0.27, -3)
          await p.keyboard.down('w')
          await p.waitForFunction((a) => window.roamStats().x >= a, x)
          const mid = await stats()
          assert.ok(mid.swim > 0.99 && mid.eye > -0.68 && mid.eye < 0.92, JSON.stringify(mid))
          report.han.push(mid)
          if (!x) await shot('solo-underpass')
          await p.waitForFunction((a) => window.roamStats().x > a, x + 6.5)
          await p.keyboard.up('w')
          assert.ok((await stats()).swim > 0.99)
        }
        await pose(-12, 110, -Math.PI / 2, -0.14, -3)
        await shot('solo-river-water')
      }
      for (const [x, z, label, to, y] of w.links) {
        await pose(x, z, 0, 0.11, y)
        assert.ok((await p.locator('#ask').innerText()).includes(label), label)
        await press('f')
        if(w===titan&&['lift','summit'].includes(to))await checkHoist(p,stats,shot,to)
        else if(w===ghoul&&['pier','terminal'].includes(to))await checkFerry(p,stats,shot,to)
        else await check(w, to)
      }
      console.log(w.id, itinerary.length, 'stops', w.links.length, 'links')
      const [name, x, z, line, y] = w.people[0]
      await pose(x, z + 1.55, 0, 0.11, y)
      await press('f')
      assert.ok((await p.locator('#notice').textContent()).includes(line), name)
      await press('v')
      assert.equal(await p.locator('#view-switch').getAttribute('aria-pressed'), 'true')
      await wait(550)
      await press('v')
      await press('q')
      await p.waitForFunction(() => window.roamStats().casting)
      await shot(w.id + '-attack')
      await wait(950)
      const [id, , a, b, yaw] = w.stops[0]
      if (w.fly) {
        await pose(a, b, yaw)
        const ground = (await stats()).y
        await press('Space')
        await p.keyboard.down('Space')
        await p.waitForFunction(
          (h) => window.roamStats().flying && window.roamStats().y > h + 6,
          ground,
        )
        await p.keyboard.up('Space')
        await shot(w.id+'-flight')
        await p.keyboard.down('c')
        await p.waitForFunction(() => !window.roamStats().flying)
        await p.keyboard.up('c')
        assert.ok(Math.abs((await stats()).y - ground) < 0.01)
      }
      if(w===titan){
        await pose(w.half+10,0,-Math.PI/2)
        await p.keyboard.down('w')
        await p.waitForFunction((x)=>window.roamStats().x>x,w.half+13)
        await p.keyboard.up('w')
        assert.equal((await stats()).swim,0)
        await shot('titan-countryside')
      }else{
      await pose(w.half + 10, 0, -Math.PI / 2)
      await p.keyboard.down('w')
      await p.waitForFunction(
        (x) => window.roamStats().swim > 0.8 && window.roamStats().x > x,
        w.half + 11,
      )
      await p.keyboard.up('w')
      await shot(w.id + '-sea')
      }
      await p.evaluate((key) => window.roamTravel(key), id)
      await check(w, id)
      if (!gl) await sample(w.id + '-return')
      await save()
    }
  assert.deepEqual(errors, [])
  console.log(
    'Verified',
    report.trips.map((t) => t.id),
  )
} finally {
  await save()
  await browser.close()
}
