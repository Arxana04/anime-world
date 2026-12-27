import test from 'node:test'
import assert from 'node:assert/strict'
import { BoxGeometry, Mesh, PlaneGeometry } from 'three/webgpu'
import { landingSurfaces } from '../src/world/bleach/maps/surfaces.js'
import { fly, takeOff, traverse } from '../src/world/bleach/maps/flight.js'
import { backdrop, edge, gates, overhead, prison } from '../src/world/bleach/maps/plan.js'
import { SoulKit } from '../src/world/bleach/maps/arch.js'
import { soulSkins } from '../src/world/bleach/maps/nodes.js'
import { mountains } from '../src/world/bleach/maps/land.js'

test('roofs follow their triangles and stop the walker before a fall', () => {
  const roof = new PlaneGeometry(12, 10).rotateX(-Math.PI / 2).rotateZ(0.25).translate(200, 12, 0)
  const surface = landingSurfaces([new Mesh(roof)])
  assert.equal(surface.height(200, 0), 12)
  assert.ok(Math.abs(surface.height(202, 0) - 12 - 2 * Math.tan(0.25)) < 1e-5)
  assert.equal(surface.height(209, 0), -Infinity)
  const state = { y: 23, vy: 0, landing: true }
  let at
  for (let i = 0; i < 240; i++) at = fly(state, 200, 0, 0, 0, 0, 1 / 60, surface)
  assert.equal(at.raised, 12)
  assert.ok(at.landed)
  const end = traverse(surface, 200, 0, 12, 15, 0)
  assert.ok(end.x > 205 && end.x < 205.5)
  assert.ok(takeOff(end.x, 0, end.y, true, surface))
})

test('the tower crown leaves the terrace accessible below it', () => {
  const { x, z, base } = prison
  const surface = landingSurfaces([new Mesh(new BoxGeometry(44, 2, 44).translate(x, 129, z)),
    new Mesh(new BoxGeometry(50, 1, 50).translate(x, base, z))])
  const below = { y: 45, landing: true, vy: 0 }
  const above = { y: 155, landing: true, vy: 0 }
  for (let i = 0; i < 360; i++) {
    fly(below, x, z + 19, 0, 0, 0, 1 / 60, surface)
    fly(above, x, z + 19, 0, 0, 0, 1 / 60, surface)
  }
  assert.equal(below.y, base + 0.5)
  assert.equal(above.y, 130)
  assert.equal(traverse(surface, x, z + 19, below.y, 2, 0).x.toFixed(2), '-102.00')
})

test('low flight passes the four gate openings without climbing through the lintels', () => {
  for (const g of gates) {
    const { x, z, a } = g
    const dx = Math.cos(a), dz = Math.sin(a)
    const s = { y: 7, vy: 0 }
    const at = fly(s, x + dx * 15, z + dz * 15, -dx * 30, -dz * 30, 0, 1 / 60)
    assert.ok(Math.hypot(at.x - x, at.z - z) > 14.9)
    assert.ok(Math.hypot(at.x, at.z) < 426)
    for (let i = 0; i < 120; i++) fly(s, x, z, 0, 0, 1, 1 / 60)
    assert.ok(s.y <= overhead(x, z) - 2)
  }
})

test('mountains face the sky and support the distant hamlets on every side', () => {
  const { geometry } = mountains({ add() {} })
  const p = geometry.attributes.position
  for (let i = 0; i < p.count; i++) {
    assert.ok(geometry.attributes.normal.getY(i) > 0)
    if (p.getY(i) > 24)
      assert.ok(Math.abs(backdrop(p.getX(i), p.getZ(i)) - p.getY(i)) < 0.001)
  }
  for (let i = 0; i < 360; i++) {
    const a = i * Math.PI / 180
    assert.equal(backdrop(edge * Math.cos(a), edge * Math.sin(a)), 0)
  }
})

test('both well buckets hang from a continuous rope and the windlass reaches both posts', () => {
  for (const ornate of [false, true]) {
    const k = new SoulKit()
    k.roofedWell(0, 0, 0, 0, ornate)
    const hook = ornate ? 0.2 : 0.4
    const ys = []
    const shaft = []
    for (let i = 0; i < k.skin.length; i++) {
      const [x, y, z] = k.xyz.slice(i * 3, i * 3 + 3)
      if (k.skin[i] === soulSkins.banner && Math.abs(x - hook) <= 0.036 && Math.abs(z) <= 0.036)
        ys.push(y)
      if (k.skin[i] === soulSkins.timber && Math.abs(y - 2.35) < 0.01 && Math.abs(z) > 0.16)
        shaft.push(x)
    }
    assert.ok(Math.min(...ys) <= (ornate ? 1.61 : 1.725))
    assert.ok(Math.max(...ys) >= 2.35)
    if (ornate) assert.ok(Math.min(...shaft) < -1.81 && Math.max(...shaft) > 1.81)
  }
})
