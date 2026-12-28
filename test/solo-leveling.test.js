import test from 'node:test'
import { Mesh, Raycaster, Vector3 } from 'three/webgpu'
import { Builder } from '../src/world/jujutsu-kaisen/maps/fitout.js'
import assert from 'node:assert/strict'
import { world } from '../src/world/solo-leveling/maps/index.js'
import {
  blocks,
  draws,
  portals,
  seed,
  region,
  places,
  vertex,
  sea,
} from '../src/world/solo-leveling/maps/plan.js'
import { emerge } from '../src/shared/emerge.js'
import { roamMotion } from '../src/shared/roam-motion.js'
const { floor, obstacle, stops, links, people } = world
function clear(x, z, where) {
  assert.equal(obstacle(x, z, 0.43), -Infinity, where)
  assert.ok(floor(x, z) > sea, where + ' on land')
}
test('Solo Leveling · all stops, landmarks and both ends of all four breaches are clear', () => {
  const ids = new Set(stops.map(([id]) => id))
  assert.equal(seed, 70065)
  assert.equal(stops.length, 23)
  assert.equal(ids.size, 23)
  assert.equal(links.length, 8)
  assert.equal(portals.length, links.length)
  const arrival = emerge(world.portal)
  clear(arrival.x, arrival.z, 'portal')
  for (const [id, , x, z] of stops) clear(x, z, id)
  for (const [name, x, z] of people) clear(x, z, name)
  for (const [x, z, label, target] of links) {
    clear(x, z, label)
    assert.ok(ids.has(target), label)
    const [, , a, b] = stops.find(([id]) => id === target)
    assert.notEqual(region(x, z), region(a, b))
  }
  for (const b of blocks) assert.ok(obstacle(b.x, b.z) >= b.h)
})
test('Solo Leveling · continuous approaches to the four sanctuaries and six walk-in city halls', () => {
  for (const [x, a, b] of [
    [-600, 98, -85],
    [600, 100, -86],
    [0, -502, -677],
    [0, 698, 503],
    [-22, 5, -30],
    [22, 5, -30],
    [-66, -39, -74],
    [66, 44, 14],
    [-66, 88, 58],
    [66, -39, -74],
    [0, 134, -100],
  ]) {
    for (let z = b; z < a; z += 0.25) clear(x, z, x + ',' + z)
  }
  for (const [x, z] of links.slice(0, 2)) assert.ok(!Number.isFinite(obstacle(x, z)))
})
test('Solo Leveling · banks, bridge and deep ocean agree with terrain samples', () => {
  for (const x of [-88, 0, 88]) assert.equal(floor(x, 110), 1.44)
  assert.ok(floor(40, 110) < sea - 1.3)
  for (const [x, z] of places) {
    for (let u = -216; u <= 216; u += 4)
      for (let v = -216; v <= 216; v += 4) {
        if (Math.abs(z + v - 110) <= 16 && [0, -88, 88].some((a) => Math.abs(x + u - a) <= 6))
          continue
        assert.ok(Math.abs(floor(x + u, z + v) - vertex(x + u, z + v)) < 1e-9)
      }
  }
  for (const [x, z] of [
    [880, 0],
    [-880, 0],
    [0, 880],
    [0, -880],
  ])
    assert.equal(floor(x, z), -4)
})

function walk(motion, dz, ticks) {
  const input = { dx: 0, dz, rise: 0, swing: { x: 0, z: 0, held: false } }
  for (let i = 0; i < ticks; i++) motion.move(1 / 60, input)
}
test('Solo Leveling · the six entrances have headroom, walls, roof support and clear return routes', () => {
  const motion = roamMotion(world)
  for (const [x, z, h] of [
    [-22, -22, 61.47],
    [22, -22, 33.47],
    [-66, -66, 45.47],
    [66, 22, 5.24],
    [-66, 66, 38.47],
    [66, -66, 17.47],
  ]) {
    assert.equal(world.ceiling(x, z + 19, 0), Infinity)
    assert.equal(world.ceiling(x, z + 15, 0), 4.26)
    assert.equal(world.ceiling(x, z, 0), 4.7)
    assert.equal(motion.canEnter(x, z, 0), true)
    assert.equal(motion.canEnter(x, z, 3), false)
    assert.equal(motion.canEnter(x, z, 7), h < 7)
    assert.equal(obstacle(x + 12, z, 0.1, h + 1), h)
    for (const side of [-1, 1]) {
      assert.equal(motion.canEnter(x + side * 15.75, z, 0), false)
      assert.equal(motion.canEnter(x + side * 3, z + 13.8, 0), false)
    }
    motion.place(x, z + 20, 0)
    walk(motion, -1, 500)
    assert.ok(motion.body.z >= z - 13.5 && motion.body.z < z - 13)
    walk(motion, 1, 420)
    assert.ok(motion.body.z > z + 19)
  }
})
test('Solo Leveling · temple lintels, cave teeth and stepped throne approach', () => {
  assert.equal(world.ceiling(-600, 82, 0), 7.92)
  assert.equal(world.ceiling(0, 617, 0), 7)
  assert.equal(world.ceiling(0, 588, 0), 12 - 0.653)
  assert.equal(obstacle(0, 588, 0, 16), 13.1)
  const motion = roamMotion(world)
  for (const [x, z] of [
    [-600, -89],
    [600, -90],
    [0, -681],
  ]) {
    motion.place(x + 4.1, z + 4, 0)
    walk(motion, -1, 45)
    assert.equal(motion.body.y, 2.05)
    walk(motion, 1, 65)
    assert.equal(motion.body.y, 0)
  }
})
test('Solo Leveling · lamp posts stay outside façades and vehicles', () => {
  const lamps = blocks.filter((b) => b.w === 0.28 && b.d === 0.28 && b.h === 6)
  assert.ok(lamps.length > 50)
  for (const [x, z] of portals)
    for (const pole of lamps) {
      assert.ok(Math.abs(x - pole.x) > 7 || Math.abs(z - pole.z) > 0.85)
    }
  for (const a of lamps)
    for (const b of blocks) {
      if (a === b) continue
      assert.ok(Math.abs(a.x - b.x) >= (a.w + b.w) / 2 || Math.abs(a.z - b.z) >= (a.d + b.d) / 2)
    }
})

test('Solo Leveling · generated hall and canopy undersides agree with camera limits', () => {
  const centres = [
    [-22, -22],
    [22, -22],
    [-66, -66],
    [66, 22],
    [-66, 66],
    [66, -66],
    [-600, 55],
    [-600, -8],
    [-600, -75],
    [0, 588],
    [0, 525],
  ]
  for (const [x, z] of centres) {
    const k = new Builder()
    for (const [a, b, y, draw] of draws) if (a === x && b === z) k.at(a, y, b, 0, () => draw(k))
    const mesh = new Mesh(k.build())
    for (const d of Math.abs(x) < 100 && Math.abs(z) < 100 ? [0, 15.25] : [0]) {
      const ray = new Raycaster(new Vector3(x, 1.55, z + d), new Vector3(0, 1, 0))
      const hit = ray.intersectObject(mesh)[0]
      assert.ok(
        hit && Math.abs(hit.point.y - world.ceiling(x, z + d, 0)) < 1e-4,
        [x, z, d].join(','),
      )
    }
    mesh.geometry.dispose()
    mesh.material.dispose()
  }
})

test('Solo Leveling · both vehicle models stay inside their colliders and rest on four tyres', () => {
  const cars = blocks.filter((b) => b.w === 2.12 && (b.d === 4.47 || b.d === 5.64))
  assert.equal(cars.length, 31)
  for (const { x, z, w, d, h } of cars) {
    const [, , y, draw] = draws.find(([u, v]) => x === u && z === v)
    const k = new Builder()
    draw(k)
    const contacts = new Set()
    for (let j = 0; j < k.xyz.length; j += 3) {
      const a = k.xyz[j],
        b = k.xyz[j + 1] + y,
        c = k.xyz[j + 2]
      assert.ok(Math.abs(a) <= w / 2 && Math.abs(c) <= d / 2 && b <= h && b >= -1e-5)
      if (Math.abs(b) < 1e-5) {
        assert.ok(Math.abs(a) > 0.74 && Math.abs(c) > 1)
        assert.equal(floor(x + a, z + c), 0)
        contacts.add(Math.sign(a) + ',' + Math.sign(c))
      }
    }
    assert.equal(contacts.size, 4)
    assert.ok(k.skin.length <= 2200)
  }
})

test('Solo Leveling · snowy tracks and brood tunnels allow complete walking round trips', () => {
  for (const [x, start, end] of [
    [600, 94, -86],
    [0, 625, 503],
  ]) {
    const motion = roamMotion(world)
    motion.place(x, start, 0)
    const ticks = Math.round((start - end) / 0.08)
    walk(motion, -1, ticks)
    assert.ok(Math.abs(motion.body.z - end) < 1e-5)
    walk(motion, 1, ticks)
    assert.ok(Math.abs(motion.body.z - start) < 1e-5)
    assert.equal(motion.body.y, 0)
    assert.equal(motion.body.swim, 0)
  }
  for (const [z, w, h, d] of [
    [588, 28, 12, 56],
    [525, 56, 18, 52],
  ]) {
    for (let j = -2; j <= 2; j++) {
      const v = z + (j * d) / 5
      assert.equal(world.ceiling(0, v, 0), h - 0.653)
      for (const s of [-1, 1]) assert.ok(obstacle(s * w * 0.29, v) > 1.78)
    }
  }
  assert.equal(obstacle(0, 500), 15.4)
  assert.ok(world.ceiling(0, 502.2, 0) > 5)
})

test('Solo Leveling · forest and Jeju prop batches have finite geometry within their triangle budgets', () => {
  const triangles = [0, 0]
  for (const [x, z, , draw] of draws) {
    const island = x > 400 ? 0 : z > 400 ? 1 : -1
    if (island < 0) continue
    const k = new Builder()
    draw(k)
    assert.ok(k.xyz.every(Number.isFinite) && k.normal.every(Number.isFinite))
    triangles[island] += k.indices.length / 3
  }
  assert.ok(triangles[0] > 0 && triangles[0] < 80000)
  assert.ok(triangles[1] > 0 && triangles[1] < 35000)
})

test('Han River spans match the ramps, keep swimmers below, and admit travel back both ways', () => {
  const m = roamMotion(world)
  const step = (dx, dz, jump = false) => m.move(1 / 60, { dx, dz, jump, swing: { x: 0, z: 0 } })
  for (const x of [-88, 0, 88]) {
    m.place(x, 92, Math.PI)
    for (const dir of [1, -1]) {
      for (let i = 0; i < 450; i++) {
        step(0, dir)
        const expected = 1.44 * Math.max(0, Math.min(1, (16 - Math.abs(m.body.z - 110)) / 10))
        assert.ok(Math.abs(m.body.y - expected) < 1e-5)
        assert.equal(m.body.swim, 0)
      }
    }
    assert.ok(Math.abs(m.body.z - 92) < 0.01)
    assert.equal(floor(x, 94), 0)
    assert.equal(floor(x, 126), 0)
    assert.ok(!m.canEnter(x + 5.82, 110, 1.44))
    assert.equal(world.ceiling(x, 110, 1.44), Infinity)
    assert.ok(!m.canEnter(x + 4.35, 115.45, -1.81))
    assert.ok(floor(x, 110, -1.81) < sea - 1.3)
    m.place(x - 9, 110, 0, -3)
    for (const dir of [1, -1]) {
      for (let i = 0; i < 300; i++) {
        step(dir, 0)
        assert.ok(m.body.swim > 0.99)
        assert.ok(Math.abs(m.body.y + 1.81) < 1e-6)
      }
      assert.ok(Math.abs(m.body.x - (x + dir * 9)) < 1e-5)
    }
    m.place(x, 110, 0, -3)
    for (let i = 0; i < 90; i++) {
      step(0, 0, i === 0)
      assert.ok(m.body.y + 1.78 <= 0.92 + 1e-6)
    }
  }
})
