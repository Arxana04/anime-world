import assert from 'node:assert/strict'
import test from 'node:test'
import { fly, jumpGesture, takeOff } from '../src/world/bleach/maps/flight.js'
import { airFloor, blocked, courtY, districtHouses, edge, footing, hill, nearest, slide, stand, stops, wall } from '../src/world/bleach/maps/plan.js'

test('jump pairs expire, are consumed once and cannot span a menu or realm change', () => {
  const gesture = jumpGesture()
  assert.equal(gesture.press(0), false)
  assert.equal(gesture.press(321), false)
  assert.equal(gesture.press(500), true)
  assert.equal(gesture.press(540), false)
  gesture.reset()
  assert.equal(gesture.press(580), false)
})

test('outdoor double jump climbs, hovers, descends and lands on walkable ground', () => {
  for (const { x, z, id } of stops) assert.ok(takeOff(x, z, 0), id)
  const state = takeOff(0, -418, 0)
  const tick = (rise) => fly(state, 0, -418, 0, 0, rise, 1 / 60)
  for (let i = 0; i < 120; i++) tick(0)
  const hover = state.y
  assert.ok(hover > 1.5)
  tick(0)
  assert.ok(Math.abs(state.y - hover) < 0.001)
  for (let i = 0; i < 60; i++) tick(1)
  assert.ok(state.y > 12)
  for (let i = 0; i < 60; i++) tick(-1)
  assert.ok(state.y < 10 && state.y > 0)
  state.landing = true
  for (let i = 0; i < 180; i++) tick(0)
  assert.ok(tick(0).landed)
  assert.equal(state.y, 0)
})

test('flight respects roofs, wall clearance, landing restrictions and the map edge', () => {
  const h = districtHouses[0]
  const v = h.d / 2 - 1
  assert.equal(takeOff(h.x + Math.sin(h.yaw) * v, h.z + Math.cos(h.yaw) * v, 1), null)
  const state = { y: 4, vy: 0, landing: false }
  const r = wall.r / Math.sqrt(2)
  assert.ok(fly(state, r - 12, r - 12, 24, 24, 0, 0.02).x < r)
  state.y = 60
  assert.ok(fly(state, r - 12, r - 12, 24, 24, 0, 0.02).x > r + 11)
  assert.ok(fly(state, edge - 1, 0, 4, 0, 0, 0.02).x < edge)
  state.landing = true
  for (let i = 0; i < 240; i++) assert.ok(!fly(state, r, r, 0, 0, 0, 1 / 60).landed)
  assert.ok(state.y > wall.high)
})

test('the summit supports landing, contains the entire stand and keeps the cliff solid', () => {
  const state = { y: 48, vy: 0, landing: false }
  const approach = fly(state, 0, 96, 0, -96, 0, 1 / 60)
  assert.ok(Math.abs(approach.z) < 1e-6)
  state.landing = true
  for (let i = 0; i < 210; i++) fly(state, 0, 0, 0, 0, 0, 1 / 60)
  assert.equal(state.y, courtY)
  assert.ok(fly(state, 0, 0, 0, 0, 0, 1 / 60).landed)
  assert.ok(takeOff(0, 0, courtY))
  assert.ok(slide(0, 0, 0, 90)[1] < hill.r)
  assert.ok(slide(0, 96, 0, -96)[1] > hill.r)
  const { x, z, yaw, w, d, batter, post } = stand
  assert.equal(nearest(-40, 0).id, 'centre')
  assert.equal(nearest(x, z).id, 'centre')
  assert.ok(Math.abs(x * Math.cos(yaw) - z * Math.sin(yaw)) < 1e-6)
  for (const side of [-1, 1]) {
    const u = side * (w / 2 + batter)
    for (const v of [-d / 2 - batter, d / 2 + batter]) {
      const a = x + u * Math.cos(yaw) + v * Math.sin(yaw)
      const b = z - u * Math.sin(yaw) + v * Math.cos(yaw)
      assert.ok(Math.hypot(a, b) < hill.r - 3)
      assert.ok(blocked(a, b))
      assert.equal(footing(a, b), courtY)
    }
    assert.equal(airFloor(x + side * post * Math.cos(yaw), z - side * post * Math.sin(yaw)), courtY + 45)
  }
})
