import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three/webgpu'
import { world, sheltered } from '../src/world/chainsaw-man/maps/index.js'
import { fireworks } from '../src/world/chainsaw-man/maps/lantern-festival.js'
import { roamMotion } from '../src/shared/roam-motion.js'

function walker(x, z, level) {
  const { body, place, move } = roamMotion(world)
  place(x, z, 0, level)
  const step = (dx, dz, flags = {}) =>
    move(1 / 60, { dx, dz, run: true, rise: 0, swing: { held: false, x: 0, z: 0 }, ...flags })
  function walk(axis, goal) {
    const dir = Math.sign(goal - body[axis])
    let swam = false
    for (let i = 0; i < 1200 && (goal - body[axis]) * dir > 0; i++) {
      step(axis === 'x' ? dir : 0, axis === 'z' ? dir : 0)
      if (body.swim > 0.99) swam = true
      assert.ok(Number.isFinite(body.y))
      assert.ok(world.ceiling(body.x, body.z, body.y) - body.y >= 1.78)
    }
    assert.ok(
      Math.abs(body[axis] - goal) < 0.18,
      axis + ' stopped at ' + body[axis] + ' en route to ' + goal,
    )
    return swam
  }
  return { body, walk, step }
}

test('The external stairs reach both ends of the pool and do not flood the classroom', () => {
  const { body, walk, step } = walker(-61, -100)
  walk('x', -32)
  assert.equal(body.y, 16.45)
  walk('z', -89)
  for (const x of [-56, -32]) {
    assert.equal(walk('x', x), true)
    assert.equal(body.y, 16.45)
    for (let i = 0; i < 30; i++) step(0, 0)
    assert.equal(body.swim, 0)
  }
  walk('z', -100)
  walk('x', -61)
  assert.equal(body.y, 0)
  const interior = walker(-44, -74)
  assert.equal(interior.walk('z', -96), false)
  assert.equal(interior.body.y, 0)
  assert.equal(world.water(-44, -89, 0), -Infinity)
  assert.equal(world.floor(-44, -89, 0), 0)
  assert.equal(world.water(-44, -89, 15.2), 16.29)
  assert.equal(world.floor(-44, -89, 15.2), 14.75)
  assert.equal(sheltered(-44, -89, 0), true)
  assert.equal(sheltered(-44, -89, 15.2), false)
})

test('Flying in from the north lands at the waterline with working swim and step exit', () => {
  const { body, walk, step } = walker(-44, -112)
  step(0, 0, { rise: 1, toggle: true })
  for (let i = 0; i < 68; i++) step(0, 0, { rise: 1 })
  assert.ok(body.y > 19)
  for (let i = 0; i < 60 && body.z < -89; i++) step(0, 1)
  for (let i = 0; i < 150; i++) step(0, 0, { rise: -1 })
  assert.equal(body.flying, false)
  assert.ok(body.swim > 0.99)
  assert.ok(Math.abs(body.y - 15.16) < 0.001)
  walk('x', -32)
  assert.equal(body.y, 16.45)
})
test('Walk from the shrine through the festival, up the stage and along the river before returning', () => {
  const { body, walk } = walker(-88, 198)
  walk('z', 204)
  walk('x', -133)
  walk('z', 179)
  assert.equal(body.y, 1.26)
  walk('z', 183)
  walk('x', -138)
  walk('z', 163)
  walk('x', -133)
  walk('z', 156)
  walk('z', 163)
  walk('x', -128)
  walk('z', 183)
  walk('x', -133)
  walk('z', 204)
  walk('x', -88)
  walk('z', 198)
  assert.equal(body.y, 0.042)
  assert.ok(world.obstacle(-133, 176) > 3)
  assert.equal(world.ceiling(-133, 176, 1.26), 5.686)
  assert.ok(world.obstacle(-133, 176, 0.32, 20) > 7)
})
test('The forester path from the cemetery reaches the stove without crossing walls', () => {
  const { body, walk } = walker(-132, -87)
  walk('z', -109)
  walk('x', -144)
  walk('z', -139)
  assert.equal(body.y, 0.187)
  assert.ok(sheltered(body.x, body.z, body.y))
  assert.equal(world.ceiling(-144, -137, 0.187), 3.539)
  assert.ok(world.obstacle(-144, -137, 0.32, 10) > 5.6)
  assert.ok(world.obstacle(-144, -141.45) > 3)
  walk('z', -109)
  walk('x', -132)
  walk('z', -87)
  assert.equal(body.y, 0.042)
})
test('Fireworks share one buffer and stop updating beyond the river square', () => {
  const scene = new T.Scene()
  const update = fireworks(scene)
  const shell = scene.children[0]
  const pos = shell.geometry.attributes.position
  update(0.4, { x: -133, z: 176 })
  assert.equal(shell.geometry.drawRange.count, 2)
  update(1.31, { x: -133, z: 176 })
  assert.ok(shell.geometry.drawRange.count > 100)
  assert.ok(pos.array.every(Number.isFinite))
  const version = pos.version
  update(1.43, { x: 0, z: 0 })
  assert.equal(pos.version, version)
  assert.equal(shell.visible, false)
  shell.geometry.dispose()
  shell.material.dispose()
})

test('Return from a flight onto the hut ridge, drum roof, and each covered stall', () => {
  for (const [x, z] of [
    [-144, -137],
    [-133, 176],
    ...[-7.09, 7.09].flatMap((x) => [199, 192.65, 186.3, 165.53].map((z) => [x - 133, z])),
  ]) {
    const h = world.obstacle(x, z, 0.32, 30)
    assert.ok(h > 2.5 && h < 9)
    const { body, step } = walker(x, z)
    body.flying = true
    body.y = 26
    for (let j = 0; j < 155; j++) step(0, 0, { rise: -1 })
    assert.equal(body.flying, false)
    assert.ok(
      Math.abs(body.y - h) < 0.01,
      x + ' ' + z + ' landed at ' + body.y + ' instead of ' + h,
    )
    assert.ok(world.ceiling(x, z, body.y) > body.y + 1.78)
  }
})
