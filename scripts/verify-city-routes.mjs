/* global window, performance, localStorage, requestAnimationFrame */
import { chromium } from './chrome.mjs'
import { storageKey, version } from '../src/entry/options.js'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import console from 'node:console'
import process from 'node:process'

const out = process.env.SHOTS || 'references/city-routes'
const origin = process.env.ORIGIN || 'http://127.0.0.1:5174'
const width = Number(process.env.WIDTH || 2560),
  height = Math.round((width * 9) / 16)
const laps = Number(process.env.LAPS || 2)
const routes = {
  tensura: ['stop=pond', [-53, -53, Math.PI / 2, 0.4, 4], 'x', -79, 'w', 's', false],
  bleach: ['gate=bleach&traveler=male', [0, 993.2, 0, 0.08, 5], 'z', 760, 'w', 's', true],
  'solo-leveling': ['stop=subway', [22, -89, 0, 0.09, 0], 'z', -113.92, 'w', 's', false],
  shops: ['stop=gate', [0, 22, 0, 0.075, 0], 'x', 14.8, 'd', 'a', false],
  'chainsaw-man': ['stop=shrine', [-133, 205, 0, -0.09], 'z', 189, 'w', 's', false],
  'tokyo-ghoul': ['stop=lanterns', [-44, 19, 0, -0.09], 'z', 7.2, 'w', 's', false],
}
await mkdir(out, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.TEST_BROWSER,
  channel: 'chrome',
  args: ['--enable-gpu'],
})
const results = {}
try {
  for (const id of process.env.REALMS?.split(',') || Object.keys(routes)) {
    const [query, pose, axis, end, forward, back, sprint] = routes[id]
    const realm = id === 'shops' ? 'solo-leveling' : id
    const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 })
    p.setDefaultTimeout(90000)
    const errors = [],
      legs = []
    const report = (results[id] = { chrome: browser.version(), errors, legs })
    p.on('pageerror', (e) => errors.push(String(e).slice(0, 450)))
    p.on('console', (m) => {
      if (m.type() === 'error' && errors.length < 7) errors.push(m.text().slice(0, 350))
    })
    await p.addInitScript(
      ([key, v]) =>
        localStorage.setItem(
          key,
          JSON.stringify({ version: v, values: { quality: 'auto', mouseLook: false } }),
        ),
      [storageKey, version],
    )
    const measure = async (key, axis, value, label) => {
      await p.keyboard.down(key)
      try {
        const leg = await p.evaluate(
          async ([axis, value]) => {
            const state = window.bleachStats ?? window.roamStats
            const start = state()
            const dir = Math.sign(value - start[axis])
            const ms = []
            const frame = () => new Promise(requestAnimationFrame)
            let last = await frame()
            const init = last
            let point = start,
              stamp = init
            for (;;) {
              const now = await frame()
              ms.push(now - last)
              last = now
              const at = state()
              if ((at[axis] - value) * dir >= 0) break
              if (Math.abs(at[axis] - point[axis]) > 0.1) {
                stamp = now
                point = at
              }
              if (now - init > 45000 || now - stamp > 1400) break
            }
            ms.sort((a, b) => a - b)
            const percentile = (f) => Number(ms[Math.floor((ms.length - 1) * f)].toFixed(2))
            const stop = state()
            return {
              from: [start.x, start.y, start.z],
              to: [stop.x, stop.y, stop.z],
              reached: dir * (stop[axis] - value) >= 0,
              swim: stop.swim,
              median: percentile(0.5),
              p95: percentile(0.95),
              max: percentile(1),
              frames: ms.length,
              over20: ms.filter((t) => t > 20).length,
              draws: stop.draws,
              triangles: stop.triangles,
              heapMB: Math.round(performance.memory.usedJSHeapSize / 1e6),
            }
          },
          [axis, value],
        )
        legs.push({ label, ...leg })
        console.log(id, label, JSON.stringify(leg))
        assert.ok(leg.reached, label + ' blocked')
        if (id === 'tensura') {
          if (key === forward) assert.ok(leg.swim > 0.95, 'Failed to swim from the bottom step')
          else {
            assert.equal(leg.swim, 0, 'Still swimming on dry land')
            assert.ok(Math.abs(leg.to[1] - 4.03) < 0.01, 'Missed the upper landing')
          }
        }
      } finally {
        await p.keyboard.up(key)
      }
    }
    const shot = (label) => p.screenshot({ path: `${out}/${id}-${label}.jpg`, quality: 87 })
    try {
      await p.goto(`${origin}/?realm=${realm}&measure=1&${query}`, {
        waitUntil: 'domcontentloaded',
      })
      await p.waitForFunction(() => window.roamStats || window.bleachStats)
      await p.locator('#launch,#crossing-veil').first().waitFor({ state: 'detached' })
      report.canvas = await p
        .locator('body>canvas')
        .evaluate((c) => [c.width, c.height, c.dataset.backend, c.dataset.adapter, c.dataset.light])
      assert.deepEqual(report.canvas.slice(0, 2), [width, height])
      assert.equal(report.canvas[4], 'day')
      if (id === 'tensura') await shot('pond')
      await p.evaluate(async (pose) => {
        ;(window.bleachPose ?? window.roamPose)(...pose)
        for (let i = 0; i < 120; i++) await new Promise(requestAnimationFrame)
      }, pose)
      await shot('arrival')
      if (sprint) await p.keyboard.down('Shift')
      for (let i = 0; i < laps; i++) {
        await measure(forward, axis, end, 'out-' + i)
        if (id === 'shops') {
          if (!i) await shot('mart')
          await measure('a', 'x', -15.55, 'to-books-' + i)
          if (!i) await shot('books')
          await measure('d', 'x', 0, 'to-street-' + i)
          continue
        }
        if (id === 'solo-leveling') {
          await measure('d', 'x', 71.56, 'to-vault-' + i)
          await measure('w', 'z', -123.05, 'to-signals-' + i)
          if (!i) await shot('signal-room')
          await measure('s', 'z', -114, 'back-to-track-' + i)
          await measure('a', 'x', 22, 'to-platform-' + i)
        }
        if (!i) await shot('turn')
        await measure(back, axis, pose[axis === 'z' ? 1 : 0] - 0.22, 'return-' + i)
      }
      if (sprint) await p.keyboard.up('Shift')
      await shot('return')
    } catch (e) {
      errors.push(String(e).slice(0, 500))
      await shot('failure').catch(() => {})
    } finally {
      console.log(id, report.canvas, errors)
      await p.close()
      await writeFile(out + '/results.json', JSON.stringify(results, null, 2))
    }
  }
  assert.deepEqual(
    Object.values(results).flatMap((r) => r.errors),
    [],
  )
} finally {
  await browser.close()
}
