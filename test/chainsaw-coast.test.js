import test from 'node:test'
import assert from 'node:assert/strict'
import { world } from '../src/world/chainsaw-man/maps/index.js'
import { coast, islandFloor } from '../src/world/chainsaw-man/maps/coast.js'
import { roamMotion } from '../src/shared/roam-motion.js'

test('Ocean to lookout is a continuous two-way swim and walk with a clear road crossing', () => {
  const { body, place, move } = roamMotion(world)
  function travel(dx, dz, goal) {
    const axis = dx ? 'x' : 'z',
      dir = dx || dz
    let swims = false
    for (let i = 0; i < 1900 && (goal - body[axis]) * dir > 0; i++) {
      move(1 / 60, { dx, dz, run: true, swing: { held: false, x: 0, z: 0 } })
      if (body.swim > 0.99) swims = true
    }
    assert.ok(Math.abs(body[axis] - goal) < 0.19, axis + ' stopped at ' + body[axis])
    return swims
  }
  place(-36, 211, Math.PI)
  assert.equal(travel(0, 1, 233), false)
  assert.equal(travel(0, 1, 310), true)
  assert.equal(body.swim, 0)
  assert.ok(body.y >= 10)
  assert.equal(travel(-1, 0, -52), false)
  assert.equal(travel(1, 0, -36), false)
  assert.equal(travel(0, -1, 233), true)
  assert.ok(body.y === 0 && body.swim === 0)
})
test('Rendered triangular island faces have upward normals and support a traveler at their exact height', () => {
  let cx,
    cz,
    count = 0
  const ignore = () => {}
  const kit = {
    lathe: ignore,
    box: ignore,
    at: ignore,
    face(skin, color, points) {
      if (points.length !== 3 || !['plain', 'plaster', 'paving', 'rubble'].includes(skin)) return
      const [[a, b, c], [d, e, f], [g, h, i]] = points
      assert.ok((f - c) * (g - a) - (d - a) * (i - c) > 0)
      const x = cx + (a + d + g) / 3,
        z = cz + (c + f + i) / 3
      assert.ok(Math.abs(world.floor(x, z) - (b + e + h) / 3) < 1e-6)
      count++
    },
  }
  coast({
    at(x, z, fn) {
      cx = x
      cz = z
      fn()
    },
    wall: ignore,
    box: ignore,
    sign: ignore,
    pillar: ignore,
    lamp: ignore,
    solid: ignore,
    getKit: () => kit,
  })
  assert.ok(count > 1000)
})
test('Tower, crown, rental huts and sand are supported without sealing the bay', () => {
  assert.equal(islandFloor(-56, 316), 11.5)
  assert.ok(world.obstacle(-56, 316) > 30)
  assert.ok(world.obstacle(-49, 211) > 3)
  assert.ok(world.floor(72, 382) > 30)
  for (const x of [-110, -36, -2, 10])
    for (let z = 240; z <= 268; z++) {
      assert.equal(world.obstacle(x, z), -Infinity)
      assert.equal(world.water(x, z), -1.8)
    }
})
