import { test } from 'node:test'
import assert from 'node:assert/strict'
import { emerge } from '../src/shared/emerge.js'
import { roamMotion } from '../src/shared/roam-motion.js'
import { world } from '../src/world/dragon-ball/maps/index.js'
import { scenery } from '../src/world/dragon-ball/maps/plan.js'
import { bridge, campus, streetY } from '../src/world/dragon-ball/maps/district.js'
import { terrain, path, underside, landTiles } from '../src/world/dragon-ball/maps/terrain.js'

test('All Dragon Ball stops, residents and transfer pads have a dry, clear approach', () => {
  const ids = new Set(world.stops.map((s) => s[0]))
  assert.equal(ids.size, 15)
  function stand(x, z, label, level) {
    const h = world.floor(x, z, level)
    assert.ok(h > 0, label)
    if (level != null) assert.equal(h, level, label)
    assert.ok(world.obstacle(x, z, 0.42, h) <= h, label)
  }
  const gate = emerge(world.portal)
  stand(gate.x, gate.z, 'gate', gate.y)
  for (const [id, , x, z, , , y] of world.stops) stand(x, z, id, y)
  for (const [name, x, z, , y] of world.people) stand(x, z, name, y)
  for (const [x, z, name, id, y] of world.links) {
    assert.ok(ids.has(id), id)
    stand(x, z, name, y)
  }
})

test('Travel clients can reach each stacked landing and walk between valley, tower and sanctuary pads', () => {
  const m = roamMotion(world)
  for (const [key, dir, goal] of [
    ['pillar', -1, -53],
    ['korin', -1, -57],
    ['lookout', -1, -46],
    ['korin', 1, -53],
  ]) {
    const [, , x, z, yaw, , level] = world.stops.find((s) => s[0] === key)
    m.place(x, z, yaw, level)
    for (let i = 0; i < 150 && Math.abs(m.body.z - goal) > 0.09; i++)
      m.move(1 / 60, { dx: 0, dz: dir, swing: { x: 0, z: 0 } })
    assert.ok(Math.abs(m.body.z - goal) < 0.1, key)
    assert.equal(m.body.y, level ?? 132)
  }
  assert.equal(world.floor(0, -53, 8), 4)
  assert.equal(world.floor(0, -53, 110), 63)
  assert.equal(world.floor(0, -53, 140), 132)
  assert.equal(world.floor(0, -31, 140), 4)
})

test('Snake Way rises continuously and a missed platform returns to its true underlying terrain', () => {
  let prev = 132
  for (const [x, y, z] of path) {
    const h = world.floor(x, z, prev)
    assert.ok(Math.abs(h - prev) < 0.56 && h >= y - 0.56)
    prev = h
    assert.equal(world.floor(x, z, 2), terrain(x, z))
  }
  assert.equal(prev, 164)
  for (let a = 0; a < Math.PI * 2; a += 0.05) {
    const x = Math.sin(a),
      z = Math.cos(a)
    assert.equal(terrain(x * 550, z * 550), -8)
    assert.equal(world.water(x * 550, z * 550), 0)
  }
})

test('Island cottage has an open doorway with a solid interior and rear wall', () => {
  const m = roamMotion(world)
  m.place(178, 173, 0)
  for (let i = 0; i < 180; i++) m.move(1 / 60, { dx: 0, dz: -1, swing: { x: 0, z: 0 } })
  assert.ok(m.body.z > 164 && m.body.z < 166, String(m.body.z))
  assert.ok(Math.abs(m.body.y - 2.3) < 1e-5)
  for (let i = 0; i < 180; i++) m.move(1 / 60, { dx: 0, dz: 1, swing: { x: 0, z: 0 } })
  assert.ok(m.body.z > 171)
})

test('Undersides stop rising flight and side entry while leaving stacked surfaces open', () => {
  assert.equal(world.ceiling(0, -64, 30), 63 - 14 * 0.78)
  assert.equal(underside(0, -64, 63), 132 - 31 * 0.78)
  assert.equal(world.ceiling(0, -64, 63), 68.83)
  assert.equal(world.ceiling(0, -64, 74), 132 - 31 * 0.78)
  assert.equal(world.ceiling(0, -77, 132), 137)
  assert.equal(world.obstacle(0, -78, 0.32, 150), 139.18 + 3.7)
  assert.equal(world.obstacle(0, -53, 0.32, 76), 69.13 + 3.27 / 6)
  assert.equal(world.ceiling(0, -64, 132), Infinity)
  assert.equal(world.ceiling(0, -287, 90), 141)
  assert.equal(world.ceiling(0, -287, 160), 141)
  assert.equal(world.ceiling(0, -287, 164), Infinity)
  assert.equal(world.ceiling(178, 167, 2.3), 2.3 + 3.87)
  assert.equal(world.ceiling(178, 167, 9), Infinity)
  assert.equal(world.obstacle(178, 167, 0.32, 4.38), -Infinity)
  assert.equal(world.ceiling(145, 0, 7), 7 + 4.37)
  for (const [x, y, z] of path) {
    assert.ok(world.ceiling(x, z, y - 4) < y)
    assert.equal(world.ceiling(x, z, y), Infinity)
  }
})

test('Flight stops at lower crown and cottage ceiling, slides along the lookout rim and lands on top', () => {
  const m = roamMotion(world)
  function fly(x, y, z, dx, rise) {
    m.place(x, z, 0, y)
    Object.assign(m.body, { y, flying: true })
    for (let i = 0; i < 210; i++) m.move(1 / 60, { dx, dz: 0, rise, swing: { x: 0, z: 0 } })
  }
  fly(9, 5, -64, 0, 1)
  assert.ok(m.body.y > 50 && m.body.y < world.ceiling(9, -64, 5) - 1.7)
  fly(178, 2.3, 167, 0, 1)
  assert.ok(m.body.y > 4 && m.body.y < 4.5)
  fly(36, 125, -64, -1, 0)
  assert.ok(m.body.x > 28 && m.body.x <= 31)
  fly(22, 154, -64, 0, -1)
  assert.equal(m.body.y, 132)
  assert.equal(m.body.flying, false)
})

test('the traveler can walk Snake Way both ways without a seam at either landing', () => {
  assert.ok(path[0][1] >= 132.05)
  assert.ok(path.at(-1)[1] <= 163.95)
  for (const way of [path, [...path].reverse()]) {
    const m = roamMotion(world)
    const [firstX, height, firstZ] = way[0]
    m.place(firstX, firstZ, 0, height)
    for (const [x, y, z] of way) {
      for (let i = 0; i < 120; i++) {
        const dx = x - m.body.x,
          dz = z - m.body.z
        const length = Math.hypot(dx, dz)
        if (length <= 0.11) break
        m.move(1 / 60, { dx: dx / length, dz: dz / length, rise: 0, swing: { x: 0, z: 0 } })
      }
      assert.ok(Math.hypot(x - m.body.x, z - m.body.z) < 0.12)
      assert.ok(Math.abs(m.body.y - y) < 0.8)
    }
  }
})

const tick = (m, n, input = {}) => {
  for (let i = 0; i < n; i++)
    m.move(1 / 60, { dx: 0, dz: 0, rise: 0, swing: { x: 0, z: 0 }, ...input })
}
test('West City has clear traffic lanes, a continuous pavement and a walkable research lab', () => {
  const m = roamMotion(world)
  for (let x = -245; x <= -105; x += 0.5)
    for (const z of [-24, -20, -16]) {
      assert.ok(m.canEnter(x, z, streetY), 'blocked crossing at ' + [x, z])
      assert.equal(terrain(x, z), streetY)
    }
  m.place(campus.x, 32, 0)
  tick(m, 1080, { dz: -1 })
  assert.ok(Math.abs(m.body.z - (campus.z + campus.display + 0.32)) < 0.1)
  assert.equal(m.body.y, streetY + 0.08)
  assert.ok(!m.canEnter(campus.x + 9, campus.z + 5.6, m.body.y))
  assert.ok(!m.canEnter(campus.x + 4, campus.z + 14.94, m.body.y))
  assert.equal(world.ceiling(campus.x, -41, m.body.y), streetY + campus.lintel)
  assert.equal(world.ceiling(campus.x, -50, m.body.y), streetY + campus.ceiling)
  tick(m, 1060, { dz: 1 })
  assert.ok(m.body.z > 31)
})
test('Skywalk supports landing above street traffic and stops flight below the deck', () => {
  const m = roamMotion(world)
  m.place(bridge.x, bridge.z, 0, streetY)
  assert.equal(m.body.y, streetY + 0.04)
  m.body.flying = true
  tick(m, 110, { rise: 1 })
  assert.equal(m.body.y, bridge.base - 1.78)
  Object.assign(m.body, { y: 32, flying: true })
  tick(m, 120, { rise: -1 })
  assert.equal(m.body.y, bridge.deck)
  assert.ok(!m.body.flying)
  tick(m, 160, { dz: -1 })
  assert.equal(m.body.y, streetY + 0.04)
})
test('Every city dome follows its drawn slope, with separate cap and antenna landing heights', () => {
  const m = roamMotion(world)
  const towers = scenery.filter((t) => ['lab', 'tower'].includes(t.kind))
  assert.equal(towers.length, 27)
  for (const { kind, x, y, z, w, h } of towers) {
    const r = w / 2
    assert.equal(world.obstacle(x, z, 0, 100), y + h + (kind === 'tower' ? 4.18 : 0.43))
    assert.equal(world.obstacle(x + 0.9, z, 0, 100), y + h + 0.43)
    const distance = r * Math.sin(Math.PI / 4)
    m.place(x + distance, z, 0)
    Object.assign(m.body, { y: y + h + 10, flying: true })
    tick(m, 120, { rise: -1 })
    assert.ok(!m.body.flying)
    const target = y + h - r * 0.56 * (1 - Math.cos(Math.PI / 4))
    assert.ok(Math.abs(m.body.y - target) < 0.001, [x, z, m.body.y, target].join(' '))
  }
})
test('Terrain tiles preserve every triangle, foot height and shared normal at the seams', () => {
  let faces = 0
  const seams = new Map()
  let shared = 0
  for (const g of landTiles()) {
    const { position: p, normal: n } = g.attributes
    faces += g.index.count / 3
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        z = p.getZ(i)
      assert.ok(Math.abs(terrain(x, z) - p.getY(i)) < 1e-5)
      if ((x + 352) % 128 !== 0 && (z + 352) % 128 !== 0) continue
      const key = x + ',' + z
      const dir = [n.getX(i), n.getY(i), n.getZ(i)]
      if (seams.has(key)) {
        assert.deepEqual(dir, seams.get(key))
        shared++
      } else seams.set(key, dir)
    }
    g.dispose()
  }
  assert.ok(shared > 3400)
  assert.equal(faces, 2 * 352 * 352)
})

test('Pier supports a round trip, an open-water drop and a swim between the actual pilings', () => {
  const m = roamMotion(world)
  m.place(185, 182, 0)
  for (let i = 0; i < 246; i++) {
    tick(m, 1, { dz: 1 })
    if (m.body.z >= 184) assert.equal(m.body.y, 2.42)
  }
  assert.equal(m.body.swim, 0)
  tick(m, 246, { dz: -1 })
  assert.ok(m.body.z < 183 && m.body.y > 2.2)
  tick(m, 360, { dz: 1 })
  assert.ok(m.body.swim > 0.99)
  assert.ok(m.body.z > 204)
  m.place(181, 198, 0, -2)
  tick(m, 74, { dx: 1 })
  assert.ok(m.body.x > 185 && m.body.swim > 0.99)
  assert.equal(world.ceiling(m.body.x, m.body.z, m.body.y), 2.03)
  assert.ok(!m.canEnter(185 + 1.63, 200.2, m.body.y))
  tick(m, 62, { dx: 1 })
  tick(m, 240, { dz: -1 })
  assert.ok(m.body.swim < 0.01 && m.body.y > 2.18)
})

test('The base gate admits a low approach and bunkers have rounded caps', () => {
  const m = roamMotion(world)
  m.place(-160, -162, 0)
  tick(m, 225, { dz: -1 })
  assert.ok(m.body.z < -179)
  assert.equal(world.ceiling(-160, -177, 9), 15)
  assert.equal(world.obstacle(-160, -177, 0, 18), 17.5)
  assert.equal(world.obstacle(-143, -170, 0, 30), 18.13)
  assert.equal(world.obstacle(-139, -170, 0, 30), 15)
  assert.ok(world.obstacle(181.5, 169.6, 0.01, 12) < 7.2)
  assert.ok(Math.abs(world.obstacle(178, 167, 0.01, 12) - 8.9) < 1e-6)
})
