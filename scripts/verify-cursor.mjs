/* global document, process, console */
// The mouse belongs to the camera in every realm. Tab, Alt and menus free it.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const home = process.env.APP || 'http://localhost:5174/'
const realms = {
  leaf: '?play',
  sand: '?realm=sand',
  'water-seven': '?realm=water-seven',
  'demon-slayer': '?realm=demon-slayer',
  clover: '?realm=black-clover',
  castle: '?realm=infinity-castle',
  solo: '?realm=solo-leveling&stop=gate',
}
const only = process.argv.slice(2)
const browser = await chromium.launch({
  channel: 'chrome',
  executablePath: process.env.TEST_BROWSER,
  args: ['--enable-gpu'],
})
try {
  for (const [id, query] of Object.entries(realms)) {
    if (only.length && !only.includes(id)) continue
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(home + query)
    await page.locator('#companion-toggle').waitFor({ timeout: 60000 })
    await page.waitForTimeout(4500)
    const held = (want, why) =>
      page
        .waitForFunction((w) => !!document.pointerLockElement === w, want, { timeout: 4000 })
        .catch(() => assert.fail(`${id}: ${why}`))
    const heading = () =>
      page.evaluate(() => [...document.querySelectorAll('#compass .strip')].at(-1).style.transform)
    await held(false, 'free before play')
    await page.mouse.move(600, 380)
    await page.keyboard.press('KeyW')
    await held(true, 'the first step hides the mouse')
    const before = await heading()
    await page.mouse.move(760, 380, { steps: 8 })
    await page.waitForTimeout(500)
    assert.notEqual(await heading(), before, id + ': the mouse turns the camera')
    await page.keyboard.press('Tab')
    await held(false, 'Tab frees the mouse')
    await page.keyboard.press('KeyW')
    await page.waitForTimeout(300)
    await held(false, 'walking does not take it back')
    await page.mouse.click(600, 380)
    await held(true, 'a click on the world hides it')
    await page.keyboard.down('Alt')
    await held(false, 'Alt frees it')
    await page.keyboard.up('Alt')
    await held(true, 'and lets go')
    await page.keyboard.press('Backquote')
    await held(false, 'a menu frees it')
    const entry = page.locator('#companion[open] .companion-clock')
    await entry.click()
    await page.locator('#world-clock[open]').waitFor()
    await held(false, 'the clock keeps the mouse free')
    await page.keyboard.press('Escape')
    await entry.waitFor()
    await held(false, 'returning to the menu keeps the mouse free')
    await page.keyboard.press('Escape')
    await held(true, 'closing the menu returns to play')
    await page.keyboard.press('Shift+Backquote')
    await held(false, 'tilde opens the menu again')
    await entry.click()
    await page.locator('#world-clock[open]').waitFor()
    await page.keyboard.press('Enter')
    await held(true, 'confirming a wait returns control to the camera')
    await page.locator('#clock-passage').waitFor({ state: 'detached' })
    assert.deepEqual(errors, [])
    console.log(id, 'ok')
    await page.close()
  }
} finally {
  await browser.close()
}
