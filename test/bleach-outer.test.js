import { test } from 'node:test'
import assert from 'node:assert/strict'
import { world } from '../src/world/bleach/maps/journeys.js'
import { roamMotion } from '../src/shared/roam-motion.js'

function roundTrip(route, level) {
  const motion = roamMotion(world)
  const [x, z] = route[0]
  motion.place(x, z, 0, level)
  const first = motion.body.y
  for (const [u, v, h] of [...route.slice(1), ...route.slice(0, -1).reverse()]) {
    const body = motion.body
    const dx = Math.sign(u - body.x),
      dz = Math.sign(v - body.z)
    const distance = Math.hypot(u - body.x, v - body.z)
    assert.ok(!dx || !dz || Math.min(Math.abs(u - body.x), Math.abs(v - body.z)) < 0.2)
    for (let i = 0; i < distance * 15; i++) {
      motion.move(1 / 60, {
        dx: Math.abs(u - body.x) < 0.09 ? 0 : dx,
        dz: Math.abs(v - body.z) < 0.09 ? 0 : dz,
        run: true,
        swing: { x: 0, z: 0 },
      })
      if (Math.hypot(u - body.x, v - body.z) < 0.12) break
    }
    assert.ok(
      Math.hypot(body.x - u, body.z - v) < 0.3,
      `blocked at ${body.x},${body.y},${body.z} towards ${u},${v}`,
    )
    if (h !== undefined) assert.ok(Math.abs(body.y - h) < 0.27, `height ${body.y} at ${u},${v}`)
  }
  assert.ok(Math.abs(motion.body.y - first) < 0.3)
}
test('outer atlas, residents and shortcut returns have a clear arrival', () => {
  const m = roamMotion(world)
  const ids = new Set(world.stops.map((s) => s[0]))
  assert.equal(ids.size, 18)
  for (const [id, , x, z, a, , y] of world.stops) {
    m.place(x, z, a, y)
    assert.ok(m.canEnter(x, z, m.body.y), id)
    assert.equal(m.body.swim, 0)
  }
  for (const [x, z, label, id, y] of world.links) {
    assert.ok(ids.has(id), label)
    assert.ok(m.canEnter(x, z, world.floor(x, z, y)), label)
  }
  for (const [name, x, z, , y] of world.people) assert.ok(m.canEnter(x, z, y ?? world.floor(x, z)), name)
})
test('cross the river, climb 320 steps to the bell and walk out to the garden and back', () => {
  roundTrip([
    [0, 320],
    [0, 164, 4.04],
    [0, 101, 4],
    [0, -84, 64.8],
    [0, -114, 64.8],
    [75, -114, 64.8],
  ])
})
test('pass under the stair between both fortress halls in both directions', () => {
  roundTrip(
    [
      [-240, -210],
      [-240, 74, 4],
      [0, 74, 4],
      [240, 74, 4],
      [240, -223, 4],
    ],
    4,
  )
})
test('bookshop threshold and reverse exit', () =>
  roundTrip([
    [0, 256],
    [-16, 256, 4],
  ]))
test('both branches connect the street gate to the low road on foot', () => {
  for (const d of [-1, 1])
    roundTrip([
      [0, 122],
      [0, 101],
      [d * 9, 101],
      [d * 9, 74],
      [d * 240, 74, 4],
      [d * 240, 55, 4],
    ])
})
