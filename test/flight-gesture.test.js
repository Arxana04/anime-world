import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { URL } from 'node:url'
import { FLIGHT_TAP_MS, flightGesture, flightVelocity } from '../src/shared/flight-gesture.js'

test('flightGesture toggles on double tap within 320 ms and resets cleanly', () => {
  const g = flightGesture()
  assert.equal(g.press(100), false)
  assert.equal(g.press(100 + FLIGHT_TAP_MS), true)
  // Third tap immediately after toggling starts a fresh pair instead of re-toggling.
  assert.equal(g.press(100 + FLIGHT_TAP_MS + 50), false)
  assert.equal(g.press(100 + FLIGHT_TAP_MS + 371), false)
  assert.equal(g.press(100 + FLIGHT_TAP_MS + 520), true)
  assert.equal(g.press(2000), false)
  g.reset()
  assert.equal(g.press(2100), false)
})

test('flightVelocity eases smoothly toward climb, hover and descent speeds', () => {
  assert.ok(flightVelocity(0, 1, 0.1) > 10)
  assert.ok(flightVelocity(22, 0, 0.1) < 22)
  assert.ok(flightVelocity(22, 0, 0.1) > 0)
  assert.ok(flightVelocity(0, -1, 0.1) < -10)
})

test('every custom realm entry point wires double-tap Space flight', () => {
  for (const file of [
    'src/world/black-clover/game.js',
    'src/world/jujutsu-kaisen/game.js',
    'src/world/demon-slayer/game.js',
    'src/world/demon-slayer/infinity-castle.js',
    'src/world/one-piece/game.js',
    'src/world/naruto/maps/controls.js',
    'src/world/naruto/maps/sand/game.js',
  ]) {
    const src = readFileSync(new URL('../' + file, import.meta.url), 'utf8')
    assert.match(src, /flightGesture\(/, file + ' must use shared flightGesture')
    assert.match(src, /flightTap\.press\(/, file + ' must trigger flight on double-tap Space')
  }
  const roam = readFileSync(new URL('../src/world/roam.js', import.meta.url), 'utf8')
  assert.match(roam, /now - lastTap <= 320/)
  const bleach = readFileSync(new URL('../src/world/bleach/maps/flight.js', import.meta.url), 'utf8')
  assert.match(bleach, /now - last <= 320/)
})
