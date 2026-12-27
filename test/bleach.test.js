import assert from 'node:assert/strict'
import test from 'node:test'
import * as plan from '../src/world/bleach/maps/plan.js'

const { blocked, barracks, compounds, districts, gates, stops, wall, hill, ground } = plan
const hypot = Math.hypot

test('every stop and every district stands on open ground', () => {
  for (const s of stops) assert.ok(!blocked(s.x, s.z, 0.34), 'stop ' + s.id)
  for (const d of districts) assert.ok(!blocked(d.x, d.z, 0.3), 'district ' + d.id)
})

test('the Rukongai has twenty districts in each quadrant, numbered outward', () => {
  assert.equal(districts.length, 80)
  for (const q of ['NE', 'SE', 'SW', 'NW']) {
    const mine = districts.filter((d) => d.quadrant === q).sort((a, b) => a.number - b.number)
    assert.deepEqual(
      mine.map((d) => d.number),
      Array.from({ length: 20 }, (_, i) => i + 1),
    )
    for (let i = 1; i < mine.length; i++)
      assert.ok(mine[i].r >= mine[i - 1].r, q + ' ' + mine[i].number)
  }
})

test('every gate leads to the centre of the city by a walkable route', () => {
  // Search a 4-metre grid from just inside each gate to the middle of the city.
  const step = 4,
    reach = 470,
    n = Math.round((2 * reach) / step)
  const cell = (i) => -reach + i * step
  for (const g of gates) {
    const from = plan.gate(g.id)
    const si = Math.round((from.x + reach) / step),
      sj = Math.round((from.z + reach) / step)
    assert.ok(!blocked(from.x, from.z, 0.34), 'gate ' + g.id + ' is shut')
    const seen = new Uint8Array(n * n),
      queue = [si + sj * n]
    seen[si + sj * n] = 1
    let found = false
    for (let head = 0; head < queue.length && !found; head++) {
      const i = queue[head] % n,
        j = Math.floor(queue[head] / n),
        x = cell(i),
        z = cell(j)
      if (hypot(x, z) < 150) found = true
      for (const [di, dj] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const a = i + di,
          b = j + dj
        if (a < 0 || b < 0 || a >= n || b >= n || seen[a + b * n]) continue
        seen[a + b * n] = 1
        if (!blocked(cell(a), cell(b), 0.34)) queue.push(a + b * n)
      }
    }
    assert.ok(found, 'no walkable route from the ' + g.id + ' gate to the centre')
  }
})

test('the wall is closed everywhere except the four gates', () => {
  const at = (a) => ({ x: wall.r * Math.cos(a), z: wall.r * Math.sin(a) })
  for (let k = 0; k < 720; k++) {
    const a = (k / 720) * 2 * Math.PI,
      p = at(a)
    const near = gates.some(
      (g) => Math.abs(Math.atan2(Math.sin(g.a - a), Math.cos(g.a - a))) * wall.r < 14,
    )
    if (!near)
      assert.ok(
        blocked(p.x, p.z, 0),
        'open wall at ' + Math.round((a * 180) / Math.PI) + ' degrees',
      )
  }
})

test('the barracks and compounds keep apart, inside the wall and clear of the hill', () => {
  const boxes = [
    ...barracks.map((b) => ({ id: 'division ' + b.number, x: b.x, z: b.z, w: b.w, d: b.d })),
    ...compounds.map((c) => ({ id: c.name, x: c.x, z: c.z, w: c.w, d: c.d })),
  ]
  for (const b of boxes) {
    const corners = [
      [b.x - b.w / 2, b.z - b.d / 2],
      [b.x + b.w / 2, b.z - b.d / 2],
      [b.x - b.w / 2, b.z + b.d / 2],
      [b.x + b.w / 2, b.z + b.d / 2],
    ]
    for (const [x, z] of corners) assert.ok(hypot(x, z) < wall.r - 8, b.id + ' reaches the wall')
    assert.ok(
      Math.min(...corners.map(([x, z]) => hypot(x, z))) > hill.r + 8,
      b.id + ' reaches the hill',
    )
  }
  for (let i = 0; i < boxes.length; i++)
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i],
        b = boxes[j]
      const apart =
        Math.abs(a.x - b.x) >= (a.w + b.w) / 2 + 4 || Math.abs(a.z - b.z) >= (a.d + b.d) / 2 + 4
      assert.ok(apart, `${a.id} touches ${b.id}`)
    }
})

test('every compound has an open gate on the side facing the centre', () => {
  const all = [
    ...barracks.map((b) => ({ id: 'division ' + b.number, ...b })),
    ...compounds.map((c) => ({ id: c.name, ...c })),
  ]
  for (const c of all) {
    // The side the gate is on points away from the centre of the compound.
    const out = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] }[c.gate]
    const half = out[0] ? c.w / 2 : c.d / 2
    const at = (k) => [c.x + out[0] * k, c.z + out[1] * k]
    const [ox, oz] = at(half + 3),
      [ix, iz] = at(half - 4)
    assert.ok(!blocked(ox, oz, 0.3), c.id + ' outside its gate')
    assert.ok(!blocked(ix, iz, 0.3), c.id + ' inside its gate')
  }
})

test('the hill, the prison tower and the Senkaimon courtyard stand at their heights', () => {
  assert.equal(ground(0, 0), hill.top)
  assert.equal(ground(plan.prison.x, plan.prison.z), plan.prison.base)
  assert.equal(ground(plan.senkaimon.x, plan.senkaimon.z), plan.senkaimon.top)
  assert.equal(ground(900, 0), 0)
})

test('every Rukongai house has solid walls, an open doorway, and raised interior flooring', () => {
  const { districtHouses, cityResidences, districtWells, footing } = plan
  assert.equal(districtHouses.length, 640)
  assert.ok(cityResidences.length > 40)
  assert.equal(districtWells.length, 80)

  const worldOf = (hs, lx, lz) => [
    hs.x + lx * Math.cos(hs.yaw) + lz * Math.sin(hs.yaw),
    hs.z - lx * Math.sin(hs.yaw) + lz * Math.cos(hs.yaw),
  ]
  for (const hs of districtHouses) {
    // Open doorway straight into the front doma strip
    const [ox, oz] = worldOf(hs, 0, hs.d / 2 + 0.8)
    const [dx, dz] = worldOf(hs, 0, hs.d / 2 - 1.2)
    assert.ok(!blocked(ox, oz, 0.3), hs.id + ' outside door')
    assert.ok(!blocked(dx, dz, 0.3), hs.id + ' inside door')
    assert.ok(footing(dx, dz) > ground(dx, dz), hs.id + ' doma raised')
    // Solid back wall & side walls
    const [bx, bz] = worldOf(hs, 0, -hs.d / 2 + 0.1)
    const [lx, lz] = worldOf(hs, -hs.w / 2 + 0.1, 0)
    const [rx, rz] = worldOf(hs, hs.w / 2 - 0.1, 0)
    assert.ok(blocked(bx, bz, 0.2), hs.id + ' back wall')
    assert.ok(blocked(lx, lz, 0.2), hs.id + ' left wall')
    assert.ok(blocked(rx, rz, 0.2), hs.id + ' right wall')
    // Solid front wall wings outside the doorway
    const [wx, wz] = worldOf(hs, hs.doorW / 2 + 1.2, hs.d / 2 - 0.1)
    assert.ok(blocked(wx, wz, 0.2), hs.id + ' front wing')
  }
  for (const res of cityResidences) {
    assert.ok(blocked(res.x, res.z, 0.2), res.id + ' solid')
  }
  for (const wl of districtWells) {
    assert.ok(blocked(wl.x, wl.z, 0.2), wl.id + ' solid')
  }
})

test('Kuchiki bridge connects dry land, follows each plank and blocks both rails', () => {
  const b = plan.moonBridge
  const point = (along, across = 0) => [
    b.x + Math.sin(b.yaw) * along + Math.cos(b.yaw) * across,
    b.z + Math.cos(b.yaw) * along - Math.sin(b.yaw) * across,
  ]
  for (const sign of [-1, 1]) {
    for (let step = 0; step <= 144; step++) {
      const d = sign * step / 10
      assert.ok(!blocked(...point(d)), 'crossing blocked at ' + d)
      if (Math.abs(d) < b.span / 2)
        assert.ok(blocked(...point(d, sign * 1.2)), 'open railing at ' + d)
    }
    assert.equal(plan.footing(...point(sign * 14.4)), plan.garden.bed)
    assert.ok(!blocked(...point(0, sign * 4)), 'shallow water should be accessible')
    assert.equal(plan.footing(...point(0, sign * 4)), plan.garden.bed)
  }
  for (let i = 0; i <= b.segments; i++) {
    const along = (i / b.segments - 0.5) * b.span
    const y = b.y + b.archH * Math.sin(Math.PI * i / b.segments)
    assert.ok(Math.abs(plan.footing(...point(along)) - y) < 1e-6)
  }
})

test('the camera and walker stop at the flared foot of Sōkyoku Hill', () => {
  for (const angle of [0, Math.PI / 2, Math.PI, 1.45 * Math.PI]) {
    const at = (r) => [Math.cos(angle) * r, Math.sin(angle) * r]
    assert.ok(blocked(...at(hill.r + 3.9)))
    assert.equal(plan.topAt(...at(hill.r + 3.9)), hill.top)
    assert.ok(!blocked(...at(hill.r + 6)))
    assert.equal(plan.topAt(...at(hill.r + 6)), null)
  }
})

test('pond has a continuous walk in and out, solid rocks and no shortcut through the rails', () => {
  const { slide, shoreRocks, garden, footing, moonBridge: b } = plan
  assert.ok(garden.level > garden.bed)
  const [x, z] = slide(162, 129, 0, -15)
  assert.ok(Math.abs(z - 114) < 1e-6)
  assert.equal(footing(x, z), garden.bed)
  assert.ok(Math.abs(slide(x, z, 0, 15)[1] - 129) < 1e-6)
  for (const { bx, bz } of shoreRocks) assert.ok(blocked(bx, bz))
  for (const side of [-1, 1]) {
    const [u, v] = slide(b.x, b.z, side * 6 * Math.cos(b.yaw), -side * 6 * Math.sin(b.yaw))
    assert.ok(Math.hypot(u - b.x, v - b.z) < b.width / 2)
  }
})

test('rotated house corners, garden walls and narrow fences stop walkers and cameras', () => {
  const local = (house, u, v) => [
    house.x + u * Math.cos(house.yaw) + v * Math.sin(house.yaw),
    house.z - u * Math.sin(house.yaw) + v * Math.cos(house.yaw),
  ]
  const solid = (point) => {
    assert.ok(blocked(...point, 0))
    assert.ok(plan.topAt(...point) > 0)
  }
  for (const h of plan.districtHouses)
    for (const a of [-1, 1])
      for (const b of [-1, 1]) solid(local(h, a * (h.w / 2 - 0.03), b * (h.d / 2 - 0.03)))
  for (const h of plan.cityResidences)
    for (const u of [0, -h.w / 2 - 1, h.w / 2 + 1]) solid(local(h, u, -h.d / 2 - 1.2))
  for (const f of plan.districtFences) solid([f.x, f.z])
  const { x, z } = plan.districtFences[0]
  const [u, v] = plan.slide(x - 3, z, 8, 1)
  assert.ok(u < x - 0.45 && u > x - 0.65)
  assert.ok(Math.abs(v - z - 1) < 1e-6)
})

test('the large gate leaves and estate doors block movement while their centre lanes stay clear', () => {
  for (const gate of gates) {
    const u = Math.cos(gate.a), v = Math.sin(gate.a)
    for (const side of [-1, 1])
      assert.ok(blocked(gate.x + 10 * u - side * 8.7 * v, gate.z + 10 * v + side * 8.7 * u))
    const [x, z] = plan.slide(gate.x + 15 * u, gate.z + 15 * v, -30 * u, -30 * v)
    assert.ok(Math.hypot(x, z) < wall.r - 14)
  }
  for (const c of [...compounds, ...barracks]) {
    const [u, v] = { n: [0, -1], s: [0, 1], w: [-1, 0], e: [1, 0] }[c.gate]
    const x = c.x + u * (c.w / 2 - 3.8), z = c.z + v * (c.d / 2 - 3.8)
    assert.ok(!blocked(x, z))
    for (const side of [-1, 1]) assert.ok(blocked(x - side * 4.1 * v, z + side * 4.1 * u))
  }
})

test('Senkaimon stairs lead up and back without walking through the stone drum or gate pillars', () => {
  const { x, z, top, gate } = plan.senkaimon
  const start = z + 88
  const [, end] = plan.slide(x, start, 0, -88)
  assert.ok(Math.abs(end - z) < 1e-6)
  assert.ok(plan.footing(x, end) > top)
  assert.ok(Math.abs(plan.slide(x, end, 0, 88)[1] - start) < 1e-6)
  for (const side of [-1, 1]) {
    assert.ok(blocked(x + side * gate / 2, z + 14))
    assert.ok(blocked(x + side * 44, z))
    assert.ok(plan.topAt(x + side * 44, z) >= top)
    assert.ok(blocked(plan.prison.x, plan.prison.z + side * 34))
  }
  for (let v = start; v > z; v -= 0.15)
    assert.ok(Math.abs(plan.footing(x, v) - plan.footing(x, v - 0.15)) < 0.15)
})
