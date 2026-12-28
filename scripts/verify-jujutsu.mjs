/* global window,URL,requestAnimationFrame,performance */
import { chromium } from './chrome.mjs'
import { stops } from '../src/world/jujutsu-kaisen/maps/plan.js'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import process from 'node:process'
import console from 'node:console'

const out = process.env.SHOTS ?? 'references/06'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  const p = await browser.newPage({ viewport: { width: 2560, height: 1440 }, deviceScaleFactor: 1 })
  const errors = []
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e.stack)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text())
      console.error(m.text().slice(0, 340))
    }
  })
  const press = (k) => p.keyboard.press(k)
  const shot = async (id) => {
    await p.waitForTimeout(430)
    await p.screenshot({ path: out + '/' + id + '.jpg', quality: 90 })
  }
  const ready = () => p.waitForFunction(() => !!window.jjkStats, null, { timeout: 90000 })
  const stats = () => p.evaluate(() => window.jjkStats())
  const pose = async (...args) => {
    await p.evaluate((a) => window.jjkPose(...a), args)
    await p.waitForTimeout(220)
  }
  async function travel(id) {
    await press('m')
    await p.locator('#ridge-atlas [data-stop="' + id + '"]').click()
    await p.waitForFunction(
      (key) => new URL(window.location.href).searchParams.get('stop') === key,
      id,
    )
    const [, , x, z] = stops.find((s) => s[0] === id)
    const s = await stats()
    assert.equal(s.x, x)
    assert.equal(s.z, z)
  }
  async function sample(label) {
    await p.waitForTimeout(800)
    await p.keyboard.down('w')
    const frames = await p.evaluate(async () => {
      const times = []
      for (let i = 0; i < 121; i++) times.push(await new Promise(requestAnimationFrame))
      return times
        .slice(1)
        .map((n, i) => n - times[i])
        .sort((a, b) => a - b)
    })
    await p.keyboard.up('w')
    console.log(
      label,
      JSON.stringify(await stats()),
      'rAF ms median, p95, max',
      ...[60, 114, 119].map((i) => frames[i].toFixed(2)),
      'heap MB',
      await p.evaluate(() => performance.memory?.usedJSHeapSize / 1e6),
    )
  }
  async function gate(id) {
    await press('Backquote')
    await p.locator('#companion .companion-body [data-action=gates]').click()
    await p.locator('#companion [data-gate=' + id + ']').click()
    await p.locator('#valley[data-gate=' + id + ']').waitFor({ timeout: 90000 })
    await p.locator('#crossing-veil').waitFor({ state: 'detached', timeout: 90000 })
  }
  await p.goto(
    (process.env.ORIGIN ?? 'http://127.0.0.1:5174') +
      '/?realm=jujutsu-kaisen&measure' +
      (process.argv.includes('--gl') ? '&backend=webgl2' : ''),
  )
  await ready()
  const info = await p
    .locator('body>canvas')
    .evaluate((c) => [c.width, c.height, c.dataset.adapter, c.dataset.backend])
  console.log(browser.version(), info)
  assert.deepEqual(info.slice(0, 2), [2560, 1440])
  await shot('village')
  if (process.argv.includes('--gl')) {
    assert.equal(info[3], 'webgl2')
    await travel('shibuya')
    await shot('shibuya')
    for (const id of ['subway', 'chiyoda', 'south-gate', 'aquarium', 'school', 'beach']) {
      await p.evaluate((id) => window.jjkTravel(id), id)
      await shot(id)
      assert.equal((await stats()).inside, id === 'beach' ? null : id)
    }
    await travel('village')
    assert.deepEqual(errors, [])
    console.log('Fallback smoke test passed')
  } else {
    await sample('village')
    await pose(0, 8, 0)
    await shot('house')
    await press('f')
    assert.equal((await stats()).stage, 1)
    await p.keyboard.down('w')
    await p.waitForFunction(() => window.jjkStats().z < 0.5)
    await p.keyboard.up('w')
    assert.equal((await stats()).y, 0.35)
    await pose(0, 0, Math.PI)
    await shot('interior')
    await press('v')
    await shot('first-person')
    await press('v')
    await p.keyboard.down('w')
    await p.waitForFunction(() => window.jjkStats().z > 7)
    await p.keyboard.up('w')
    await pose(0, -13, 0)
    await press('f')
    assert.equal((await stats()).stage, 2)
    await pose(0, 8, 0)
    await p.locator('#ask').click()
    assert.equal((await stats()).stage, 3)
    await pose(6, 14, 0.48, 0.36)
    await shot('yard')
    await press('q')
    await shot('power')
    await p.waitForTimeout(850)
    await press('m')
    await shot('atlas')
    await press('m')
    for (const [id] of stops.slice(1)) {
      await travel(id)
      await shot(id)
      if (id === 'shibuya') await sample(id)
      if (id === 'station') {
        await p.keyboard.down('w')
        await p.waitForFunction(() => window.jjkStats().z < -10)
        await p.keyboard.up('w')
        await pose(91, -10, -Math.PI / 2)
        await shot('platform')
        await pose(102, -10, Math.PI)
        await p.keyboard.down('w')
        await p.waitForFunction(() => window.jjkStats().z > 0)
        await p.keyboard.up('w')
      }
    }
    for (const id of ['village', 'shibuya', 'village']) await travel(id)
    await sample('return')
    await p.keyboard.down('w')
    await p.waitForFunction(() => window.jjkStats().z < 11)
    await shot('walking')
    await p.keyboard.up('w')
    assert.equal((await stats()).stage, 3)
    await pose(0, 27, Math.PI)
    await p.locator('#waygate').waitFor()
    await press('BracketLeft')
    await press('BracketLeft')
    await p.locator('#waygate[data-target=bleach]').waitFor({ timeout: 4000 })
    await press('Enter')
    await p.waitForFunction(() => !!window.bleachStats, null, { timeout: 90000 })
    await p.locator('#crossing-veil').waitFor({ state: 'detached', timeout: 90000 })
    await gate('jjk')
    await ready()
    assert.equal((await stats()).stage, 0)
    assert.equal((await stats()).z, 25)
    console.log('round trip OK', await stats())
    assert.deepEqual(errors, [])
  }
} finally {
  await browser.close()
}
