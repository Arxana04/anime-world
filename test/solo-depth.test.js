import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Mesh, Raycaster, Vector3 } from 'three/webgpu'
import { Builder } from '../src/world/jujutsu-kaisen/maps/fitout.js'
import { world } from '../src/world/solo-leveling/maps/index.js'
import { draws, region } from '../src/world/solo-leveling/maps/plan.js'
import { roamMotion } from '../src/shared/roam-motion.js'

function returnTrip(route) {
  const m = roamMotion(world),
    b = m.body
  m.place(...route[0], 0)
  for (const [x, z] of [...route.slice(1), ...route.slice(0, -1).reverse()]) {
    const distance = () => Math.hypot(x - b.x, z - b.z)
    const limit = 20 + Math.ceil(distance() * 13)
    for (let i = 0; i < limit && distance() > 0.1; i++) {
      m.move(1 / 60, {
        dx: (x - b.x) / distance(),
        dz: (z - b.z) / distance(),
        run: true,
        swing: { x: 0, z: 0 },
      })
    }
    assert.ok(distance() < 0.15, `blocked at ${b.x},${b.y},${b.z} toward ${x},${z}`)
    assert.equal(b.swim, 0)
    assert.ok(world.ceiling(b.x, b.z, b.y) > b.y + 1.79)
  }
}

test('walk through both mine doors around the temple and back to the city return', () => {
  returnTrip([
    [-600, 98],
    [-600, 60],
    [-577, 60],
    [-533, 60],
    [-533, 22],
    [-533, -2],
    [-600, -2],
    [-600, 60],
    [-600, 98],
  ])
})

test('mana seam and gallery caps match the upper surface and head clearance', () => {
  const k = new Builder()
  for (const [x, z, y, draw] of draws) if (region(x, z) === 1) k.at(x, y, z, 0, () => draw(k))
  const mesh = new Mesh(k.build())
  try {
    for (const [x, z] of [
      [-585, 60],
      [-577, 60],
      [-566, 60],
      [-533, 60],
      [-533, 22],
      [-533, -2],
      [-558, -2],
      [-570.5, -2],
      [-600, -44.5],
    ]) {
      const up = new Raycaster(new Vector3(x, 1.6, z), new Vector3(0, 1, 0))
      const down = new Raycaster(new Vector3(x, 44, z), new Vector3(0, -1, 0))
      const ceiling = up.intersectObject(mesh)[0]?.point.y
      const top = down.intersectObject(mesh)[0]?.point.y
      assert.ok(
        Math.abs(ceiling - world.ceiling(x, z)) < 0.01,
        `soffit at ${x},${z} is ${ceiling} expected ${world.ceiling(x, z)}`,
      )
      assert.ok(
        Math.abs(top - world.obstacle(x, z, 0, 44)) < 0.01,
        `top at ${x},${z} is ${top} expected ${world.obstacle(x, z, 0, 44)}`,
      )
    }
  } finally {
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
})

test('workshop has two exits, a walkable aisle and solid worktops', () => {
  returnTrip([
    [600, 94],
    [600, 64],
    [576, 64],
    [576, 41],
    [600, 41],
    [600, -84],
  ])
  for (const d of [-1, 1]) {
    assert.ok(world.obstacle(576 + d * 3.86, 52) > 0.8)
    assert.ok(world.obstacle(576 + d * 4.91, 56) > 4)
  }
  assert.ok(world.ceiling(576, 52) > 4)
})

test('the ground-level forge opens to the ruined arcade', () => {
  returnTrip([
    [0, -502],
    [0, -525],
    [19, -525],
    [31, -525],
  ])
  assert.ok(world.ceiling(29, -525) >= 5)
  assert.ok(world.obstacle(37, -525) > 4)
})

test('cross the ash fan and both enclosed brood chambers without dropping into daylight', () => {
  returnTrip([
    [0, 692],
    [0, 625],
    [0, 588],
    [0, 555],
    [0, 505],
  ])
  for (let z = 505; z <= 617; z += 0.2) {
    const h = world.ceiling(0, z)
    assert.ok(h > 4 && Number.isFinite(h), `broken tunnel at ${z}`)
  }
})

test('the temple court, the gate piers and the mine have independent footprints', () => {
  for (const s of [-1, 1]) {
    assert.ok(world.obstacle(-600 + s * 11.73, -30) > 0.44)
    assert.ok(world.ceiling(-600 + s * 11.73, -30) > 1)
  }
  assert.equal(world.obstacle(-600, -30), -Infinity)
  assert.ok(world.ceiling(-600, -30) > 7)
  assert.ok(world.obstacle(-558, 58.35) > 2)
  assert.ok(world.obstacle(-530.65, 18) > 2)
})
