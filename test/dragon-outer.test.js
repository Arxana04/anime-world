import { test } from 'node:test'
import assert from 'node:assert/strict'
import { world } from '../src/world/dragon-ball/maps/journeys.js'
import { roamMotion } from '../src/shared/roam-motion.js'
import { emerge } from '../src/shared/emerge.js'
import { DirectionalLight, FogExp2, HemisphereLight } from 'three/webgpu'
import { vec3 } from 'three/tsl'

test('the three local skies blend continuously on a flight around the circuit', () => {
  const fog = new FogExp2(world.fog, world.density)
  const sun = new DirectionalLight(),
    hemi = new HemisphereLight()
  const sky = { material: { colorNode: vec3(1) } }
  const apply = world.climateBands({
    fog,
    sun,
    hemi,
    sky,
    night: { value: 0 },
    clock: { value: 0 },
  })
  const circuit = [
    [-240, 180],
    [226, 156],
    [0, -226],
    [-240, 180],
  ]
  const colours = new Set()
  let prev
  for (let i = 1; i < circuit.length; i++) {
    const [x, z] = circuit[i - 1],
      [a, b] = circuit[i]
    for (let j = 0; j <= 512; j++) {
      fog.color.setHex(world.fog)
      sun.intensity = world.power
      hemi.intensity = world.ambient
      apply({ x: x + ((a - x) * j) / 512, z: z + ((b - z) * j) / 512, y: 120 }, { night: 0 })
      const rgb = fog.color.toArray()
      if (prev) assert.ok(rgb.every((v, c) => Math.abs(v - prev[c]) < 0.03))
      prev = rgb
      if (j === 0) colours.add(fog.color.getHex())
    }
  }
  assert.equal(colours.size, 3)
})

test('sky court stops, residents and transfers have clear landings at the intended height', () => {
  const m = roamMotion(world)
  const ids = new Set(world.stops.map(([id]) => id))
  assert.equal(ids.size, 14)
  function check(name, x, z, y) {
    m.place(x, z, 0, y)
    assert.equal(m.body.y, y, name)
    assert.ok(m.canEnter(x, z, y), name)
    assert.equal(m.body.swim, 0)
  }
  for (const [id, , x, z, , , y] of world.stops) check(id, x, z, y)
  for (const [x, z, name, to, y] of world.links) {
    assert.ok(ids.has(to))
    check(name, x, z, y)
  }
  for (const [name, x, z, , y] of world.people) check(name, x, z, y)
  const { portal } = world
  check('portal', portal.x, portal.z, portal.y)
  const arrival = emerge(portal)
  check('gate exit', arrival.x, arrival.z, arrival.y)
  assert.ok(arrival.z < portal.z && Math.abs(arrival.yaw) < 1e-6)
})

const swing = { x: 0, z: 0 }
function roundTrip(y, points) {
  const m = roamMotion(world)
  m.place(...points[0], 0, y)
  const b = m.body
  for (const [x, z] of [...points.slice(1), ...points.slice(0, -1).reverse()]) {
    for (let i = 0; i < 900 && Math.hypot(x - b.x, z - b.z) > 0.1; i++) {
      m.move(1 / 60, { dx: x - b.x, dz: z - b.z, run: true, swing })
      assert.ok(Math.abs(y - b.y) < 0.32, `lost support at ${b.x},${b.z}`)
    }
    assert.ok(Math.hypot(x - b.x, z - b.z) < 0.11, `blocked at ${b.x},${b.z} toward ${x},${z}`)
  }
}

test('circle the timer and enter the gallery from the portal', () => {
  roundTrip(106, [
    [-240, 237],
    [-240, 223],
    [-226, 208],
    [-226, 151],
    [-240, 144],
    [-240, 129],
  ])
})
test('walk between the pools into the roots and out to the orchard', () => {
  roundTrip(102, [
    [226, 207],
    [226, 150],
    [226, 143],
    [226, 198],
    [269, 198],
    [271, 179],
  ])
})
test('cross the white floor and enter all three interiors', () => {
  for (const x of [0, -12.4, 12.4])
    roundTrip(4, [
      [0, -156],
      [0, -216],
      [x, -216],
      [x, -227],
    ])
})
test('a missed landing reaches solid ground and flight can bring the traveler back', () => {
  const m = roamMotion(world)
  m.place(-240, 241, 0, 106)
  const tick = (dz, rise, toggle = false) => m.move(1 / 60, { dx: 0, dz, rise, toggle, swing })
  for (let i = 0; i < 320; i++) tick(i < 70 ? 1 : 0, 0)
  assert.equal(m.body.y, 4)
  assert.ok(
    world.links.some(
      ([x, z, , to, y]) =>
        to === 'arena' && y === m.body.y && Math.hypot(x - m.body.x, z - m.body.z) < 2.6,
    ),
  )
  tick(0, 1, true)
  for (let i = 0; i < 300; i++) tick(0, 1)
  for (let i = 0; i < 24; i++) tick(-1, 0)
  for (let i = 0; i < 100; i++) tick(0, -1)
  assert.equal(m.body.y, 106)
  assert.equal(m.body.flying, false)
})

test('flight sees the two roof profiles while the rooms keep their own floor', () => {
  const near = (a, b) => assert.ok(Math.abs(a - b) < 0.001, `height ${a} instead of ${b}`)
  near(world.floor(0, -226), 4.19 + 7.68 + 7.64)
  near(world.floor(6.1, -226), 4.19 + 7.68 + 3.44)
  near(world.floor(0, -226, 4.19), 4.19)
  near(world.ceiling(0, -226, 4.19), 4.19 + 7.38)
  near(world.floor(23, -226), 4.19 + 19.3)
  near(world.floor(23.51, -226), 4.19 + 15.55 + 2.6)
  near(world.ceiling(-240, 180, 4), 47)
  near(world.ceiling(226, 156, 4), 46)
})
