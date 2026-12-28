import { test } from 'node:test'
import assert from 'node:assert/strict'
import { roamMotion } from '../src/shared/roam-motion.js'
import { world } from '../src/world/solo-leveling/maps/journeys.js'

function step(m, dx, dz, rise = 0, toggle = false) {
  m.move(1 / 60, { dx, dz, rise, toggle, run: true, swing: { x: 0, z: 0 } })
}

function walk(m, x, z) {
  const b = m.body
  const distance = () => Math.hypot(x - b.x, z - b.z)
  const limit = Math.ceil(distance() * 16) + 60
  for (let i = 0; i < limit && distance() > 0.12; i++) {
    step(m, (x - b.x) / Math.max(0.18, distance()), (z - b.z) / Math.max(0.18, distance()))
  }
  assert.ok(distance() < 0.2, `blocked at ${b.x},${b.y},${b.z} toward ${x},${z}`)
}

function bothWays(route) {
  const m = roamMotion(world)
  m.place(...route[0].slice(0, 2), 0, route[0][2])
  for (const [x, z, y] of [...route.slice(1), ...route.slice(0, -1).reverse()]) {
    walk(m, x, z)
    assert.ok(Math.abs(m.body.y - y) < 0.2, `height ${m.body.y} at ${x},${z}`)
    assert.equal(m.body.swim, 0)
  }
}

test('cross the bridge through the armored ranks, enter the hall, return to the exit', () => {
  bothWays([
    [0, 186, 3],
    [0, 32, 3.04],
    [0, -86, 3],
    [0, -131, 3],
  ])
})

test('both archives and roof approaches connect to the forecourt', () => {
  for (const d of [-1, 1]) {
    bothWays([
      [0, -86, 3],
      [84 * d, -86, 3],
      [84 * d, -126, 3],
    ])
    bothWays([
      [0, -43, 3],
      [22 * d, -43, 3],
      [22 * d, -120, 21],
      [0, -120, 21],
    ])
  }
})

test('swim beneath the party on the bridge and land on its open center', () => {
  const m = roamMotion(world)
  m.place(-34, 32, 0)
  assert.equal(m.body.swim, 1)
  walk(m, 34, 32)
  assert.equal(m.body.swim, 1)
  step(m, 0, 0, 1, true)
  for (let i = 0; i < 42; i++) step(m, 0, 0, 1)
  for (let i = 0; i < 43; i++) step(m, -1, 0)
  for (let i = 0; i < 95; i++) step(m, 0, 0, -1)
  assert.equal(m.body.flying, false)
  assert.equal(m.body.y, 3.04)
})

test('all shortcuts, residents and arrivals use the correct floor on repeat visits', () => {
  const m = roamMotion(world)
  const ids = new Set(world.stops.map(([id]) => id))
  assert.equal(ids.size, world.stops.length)
  for (const [x, z, label, id, y] of world.links) {
    assert.ok(ids.has(id), label)
    assert.ok(m.canEnter(x, z, world.floor(x, z, y)), label)
  }
  for (const [name, x, z, , y] of world.people) assert.ok(m.canEnter(x, z, world.floor(x, z, y)), name)
  for (const [id, , x, z, yaw, , y] of [...world.stops, ...world.stops.slice().reverse()]) {
    m.place(x, z, yaw, y)
    assert.ok(m.canEnter(x, z, m.body.y), id)
    assert.equal(m.body.swim, 0, id)
    if (y !== undefined) assert.equal(m.body.y, y, id)
  }
})
test('walk out to the cascade lookout and back to the central bridge', () => {
  bothWays([
    [0, 32, 3.04],
    [0, 27, 3.04],
    [-58, 27, 3.05],
  ])
})

test('fly over the facade, touch down above the hall, descend on foot through the same arch', () => {
  const m = roamMotion(world)
  m.place(0, -66, 0)
  step(m, 0, 0, 1, true)
  for (let i = 0; i < 77; i++) step(m, 0, 0, 1)
  for (let i = 0; i < 71; i++) step(m, 0, -1)
  for (let i = 0; i < 79; i++) step(m, 0, 0, -1)
  assert.equal(m.body.flying, false)
  assert.equal(m.body.y, 21)
  walk(m, 22, m.body.z)
  walk(m, 22, -43)
  walk(m, 0, -43)
  walk(m, 0, -120)
  assert.ok(Math.abs(m.body.y - 3) < 0.1)
  assert.ok(world.ceiling(0, -120, 3) < 21)
})

test('the way under each stair is separate from the elevated landing', () => {
  for (const d of [-1, 1]) {
    const x = d * 22
    assert.equal(world.floor(x, -86, 3), 3)
    assert.equal(world.ceiling(x, -86, 3), 9)
    assert.equal(world.floor(x, -86, 21), 16.875)
  }
  assert.ok(world.ceiling(0, 130, 3) > world.ceiling(6, 130, 3))
})
