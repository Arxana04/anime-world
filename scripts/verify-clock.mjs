/* global document, localStorage */
import assert from 'node:assert/strict'
import { URLSearchParams } from 'node:url'
import console from 'node:console'
import { mkdir, writeFile } from 'node:fs/promises'
import process from 'node:process'
import { chromium } from './chrome.mjs'
import { storageKey, version } from '../src/entry/options.js'
import { realms, passageURL } from '../src/shared/realm-path.js'
import { expeditions, expeditionURL } from '../src/shared/expeditions.js'

const out = process.env.SHOTS || 'references/clock'
const origin = process.env.ORIGIN || 'http://127.0.0.1:5174'
const all = process.env.REALMS?.split(',') ?? [
  ...Object.keys(realms),
  ...Object.keys(expeditions).map((id) => id + '-outer'),
]
const width = Number(process.env.WIDTH || 1600),
  height = Number(process.env.HEIGHT || Math.round((width * 9) / 16))
const touch = process.argv.includes('--touch')
const browser = await chromium.launch({
  executablePath: process.env.TEST_BROWSER,
  channel: 'chrome',
  args: ['--enable-gpu'],
})
const reports = {}
await mkdir(out, { recursive: true })
try {
  for (const name of all) {
    const p = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
      hasTouch: touch,
    })
    p.setDefaultTimeout(12000)
    const errors = []
    const report = (reports[name] = { errors })
    p.on('console', (m) => {
      if (m.type() === 'error' && errors.length < 6) errors.push(m.text().slice(0, 420))
    })
    p.on('pageerror', (e) => errors.push(String(e).slice(0, 420)))
    const shot = (view) => p.screenshot({ path: `${out}/${name}-${view}.jpg`, quality: 89 })
    const press = (key) => p.keyboard.press(key)
    const clock = p.locator('#world-clock[open]')
    const dial = clock.locator('.wc-dial')
    const open = async (shift = false) => {
      if (touch) {
        await p.locator('#companion-toggle').tap()
        await p.locator('#companion [data-action=clock]').tap()
      } else await press(shift ? 'Shift+Backquote' : 'Backquote')
      await clock.waitFor()
      const overflow = await clock.evaluate((el) => [
        el.scrollWidth - el.clientWidth,
        el.scrollHeight - el.clientHeight,
      ])
      assert.ok(
        overflow.every((n) => n < 2),
        'Clock clipped by ' + overflow,
      )
    }
    const target = async (dx, dy) => {
      const b = await dial.boundingBox()
      const x = b.x + b.width * (0.5 + dx * 0.355),
        y = b.y + b.height * (0.5 + dy * 0.355)
      if (touch) await p.touchscreen.tap(x, y)
      else await p.mouse.click(x, y)
    }
    const submit = async (phase) => {
      if (touch) await clock.locator('[data-confirm]').tap()
      else await press('Enter')
      await clock.waitFor({ state: 'detached' })
      await p.waitForFunction(
        (light) =>
          document.querySelector('body>canvas')?.dataset.light === light &&
          !document.querySelector('#clock-passage'),
        phase,
      )
    }
    try {
      const [id, outer] = name.split('-')
      const path = outer ? expeditionURL(id, new URLSearchParams(), 'male') : passageURL(id, 'male')
      await p.addInitScript(
        ([key, v, steady]) =>
          localStorage.setItem(
            key,
            JSON.stringify({ version: v, values: { quality: 'auto', mouseLook: false, steady } }),
          ),
        [storageKey, version, touch],
      )
      await p.goto(
        origin +
          '/' +
          path +
          '&measure=1' +
          (process.argv.includes('--gl') ? '&backend=webgl2' : ''),
        { waitUntil: 'domcontentloaded' },
      )
      await p
        .locator('#launch,#crossing-veil')
        .first()
        .waitFor({ state: 'detached', timeout: 90000 })
      await p.waitForFunction(() => document.querySelector('body>canvas')?.dataset.light)
      await p.waitForTimeout(570)
      report.start = await p
        .locator('body>canvas')
        .evaluate((c) => [c.dataset.light, c.dataset.backend, c.width, c.height])
      await shot('start')
      assert.equal(report.start[0], 'day')
      assert.equal(report.start[2], width)
      await open()
      await target(1, 0)
      const label = await clock.locator('[data-time]').textContent()
      assert.ok(['17:59', '18:00', '18:01'].includes(label), label)
      if (name === all[0] || touch) await shot('sunset-dial')
      if (name === all[0] && !touch) {
        // Drag through midnight, keep hold for another lap, then reverse one hour.
        const b = await dial.boundingBox()
        const point = (hour) => {
          const a = ((hour - 12) * Math.PI) / 12
          return [
            b.x + b.width * (0.5 + 0.42 * Math.sin(a)),
            b.y + b.height * (0.5 - 0.42 * Math.cos(a)),
          ]
        }
        await p.mouse.move(...point(18))
        await p.mouse.down()
        for (let hour = 19; hour <= 49; hour++) await p.mouse.move(...point(hour))
        await p.mouse.move(...point(48))
        await p.mouse.up()
        assert.match(
          await clock.locator('[data-phase]').textContent(),
          /Day after tomorrow · Night/,
        )
        const minutes = Number(await dial.getAttribute('aria-valuenow'))
        assert.ok(minutes > 1440 && minutes < 2880)
        await shot('drag')
      }
      if (touch) await clock.locator('.wc-close').tap()
      else await press('Escape')
      await clock.waitFor({ state: 'detached' })
      assert.equal(await p.locator('body>canvas').getAttribute('data-light'), 'day')
      await open(true)
      await target(0, 1)
      if (!touch) {
        await press('ArrowRight')
        const adjusted = await clock.locator('[data-time]').textContent()
        assert.ok(['00:00', '00:01', '00:02'].includes(adjusted), adjusted)
        await press('PageUp')
      }
      assert.match(await clock.locator('[data-phase]').textContent(), /Tomorrow · Night/)
      if (name === all[0] || touch) await shot('night-dial')
      await submit('night')
      await p.waitForTimeout(300)
      await shot('night')
      if (!touch) {
        await press('KeyJ')
        await p.locator('#companion [data-action=clock]').click()
        await clock.waitFor()
      } else await open()
      await target(0, -1)
      if (name === all[0]) {
        await clock.locator('[data-step="1440"]').click()
        assert.match(await clock.locator('[data-phase]').textContent(), /Tomorrow · Day/)
        await shot('day-dial')
        await dial.focus()
      }
      await submit('day')
      await p.waitForTimeout(250)
      if (name === all[0]) await shot('return')
      const pref = await p.evaluate(
        (key) => JSON.parse(localStorage.getItem(key)).values.timeOfDay,
        storageKey,
      )
      assert.equal(pref ?? 'cycle', 'cycle')
      assert.equal(await p.locator('dialog[open],#world-clock,#clock-passage').count(), 0)
    } catch (e) {
      errors.push(e.message.slice(0, 560))
      await shot('fail').catch(() => {})
    } finally {
      console.log(name, JSON.stringify(report))
      await writeFile(out + '/report.json', JSON.stringify(reports, null, 2))
      await p.close()
    }
  }
  assert.deepEqual(
    Object.values(reports).flatMap((r) => r.errors),
    [],
  )
} finally {
  await browser.close()
}
