import { chromium } from './chrome.mjs'
import { mkdir } from 'node:fs/promises'
import console from 'node:console'
import { preview } from 'vite'
import assert from 'node:assert/strict'
const folder = 'references/06touch'
await mkdir(folder, { recursive: true })
const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
const b = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  const p = await b.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    reducedMotion: 'reduce',
  })
  const errors = []
  p.setDefaultTimeout(90000)
  p.on('pageerror', (e) => {
    console.log(e.message)
    errors.push(e.message)
  })
  await p.goto(server.resolvedUrls.local[0])
  await p.locator('#film-skip').tap()
  await p.locator('#realm-list').tap()
  await p.locator('a[href*="?realm=jujutsu-kaisen"]').tap()
  await p.locator('#valley[data-gate=jjk]').waitFor()
  await p.locator('#launch').waitFor({ state: 'detached' })
  await p.waitForTimeout(600)
  await p.screenshot({ path: folder + '/village.jpg' })
  await p.locator('#preferences-toggle').tap()
  await p.locator('#preferences[open]').waitFor()
  await p.keyboard.press('Escape')
  await p.locator('#explorer .map').tap()
  await p.locator('#ridge-atlas [data-stop=shibuya]').tap()
  await p.waitForURL(/stop=shibuya/)
  await p.waitForTimeout(500)
  await p.screenshot({ path: folder + '/shibuya.jpg' })
  for (const id of [
    'subway',
    'tickets',
    'atrium',
    'meiji-transfer',
    'meiji-gallery',
    'chiyoda',
    'avenue-gate',
    'south-gate',
  ]) {
    await p.locator('#explorer .map').tap()
    await p.locator('#ridge-atlas [data-floor=' + id + ']').tap()
    await p.waitForURL(new RegExp('stop=' + id))
    await p.waitForTimeout(500)
    await p.screenshot({ path: folder + '/' + id + '.jpg' })
  }
  for (const id of ['marine', 'beacon', 'lookout']) {
    await p.locator('#explorer .map').tap()
    await p.locator('#ridge-atlas [data-stop=' + id + ']').tap()
    await p.waitForURL(new RegExp('stop=' + id))
    await p.waitForTimeout(500)
    await p.screenshot({ path: folder + '/' + id + '.jpg' })
  }
  await p.goto(server.resolvedUrls.local[0] + '?realm=jujutsu-kaisen&stop=west-lobby')
  await p.locator('#valley[data-gate=jjk]').waitFor()
  await p.locator('#launch').waitFor({ state: 'detached' })
  await p.keyboard.down('w')
  await p.locator('#ask').filter({ hasText: '21F' }).waitFor()
  await p.keyboard.up('w')
  await p.locator('#ask').tap()
  await p.waitForURL(/stop=west-deck/)
  await p.waitForTimeout(1100)
  await p.screenshot({ path: folder + '/west-deck.jpg' })
  await p.keyboard.down('s')
  await p.locator('#ask').filter({ hasText: '1F' }).waitFor()
  await p.keyboard.up('s')
  await p.locator('#ask').tap()
  await p.waitForURL(/stop=west-lobby/)
  await p.waitForTimeout(1100)
  await p.keyboard.down('w')
  await p.locator('#ask').filter({ hasText: 'Return outside' }).waitFor()
  await p.keyboard.up('w')
  await p.locator('#ask').tap()
  await p.waitForURL(/stop=shinjuku/)
  assert.deepEqual(errors, [])
  console.log('Production title, settings and atlas OK')
} finally {
  await b.close()
  await server.close()
}
