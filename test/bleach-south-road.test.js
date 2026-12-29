import { random } from '../src/shared/terrain-math.js'
import { behindCityWall } from '../src/world/bleach/maps/visibility.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Matrix4, Scene, Vector3 } from 'three/webgpu'
import { southRoad, roadside } from '../src/world/bleach/maps/south-road.js'
import { neighbourhoods } from '../src/world/bleach/maps/arch.js'
import { trees } from '../src/world/bleach/maps/trees.js'
import {
  south,
  blocked,
  edge,
  ground,
  slide,
  topAt,
  airFloor,
  districts,
  wallRing,
} from '../src/world/bleach/maps/plan.js'
import { landingSurfaces } from '../src/world/bleach/maps/surfaces.js'

test('south road leaves the landing, gate and return corridor clear', () => {
  for (const x of [-5, 0, 5]) {
    const [a, b] = slide(x, 993.2, 0, -575.2)
    assert.ok(Math.abs(b - 418) < 0.001)
    const [u, v] = slide(a, b, 0, 575.2)
    assert.ok(Math.abs(v - 993.2) < 0.001)
    assert.equal(u, x)
    for (let z = 465; z <= 1008; z++) assert.equal(airFloor(x, z), 0)
  }
})
test('groves are seeded, clear the yards and share trunk contact with the camera', () => {
  assert.deepEqual(southRoad(), south)
  for (const b of south.boards)
    for (const rail of south.rails)
      assert.ok(Math.abs(b.x - rail.x) > 2 || Math.abs(b.z - rail.z) > rail.length / 2 + 1.9)
  for (const item of [...south.trees, ...south.boards, ...south.rails, ...south.lanterns]) {
    const { x, z } = item
    assert.ok(Math.hypot(x, z) < edge - 10)
    assert.ok(districts.every((d) => Math.max(Math.abs(d.x - x), Math.abs(d.z - z)) > 56))
    assert.equal(blocked(x, z), true)
    assert.ok(topAt(x, z) > 1)
  }
  for (let z = 470; z < 975; z += 50)
    for (const side of [-1, 1])
      assert.ok(
        south.trees.some((t) => Math.sign(t.x) === side && Math.abs(t.x) < 16 && Math.abs(t.z - z) < 39),
      )
})
test('southern trunks use real grounded instances and the close rows cast shadows', () => {
  const grove = trees(new Scene(), { value: 0 })
  const m = new Matrix4()
  const observed = new Set()
  for (const mesh of grove.trees) {
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, m)
      const [x, y, z] = m.elements.slice(12, 15)
      const tree = south.trees.find((t) => Math.hypot(x - t.x, z - t.z) < 0.001)
      if (!tree) continue
      assert.equal(y, ground(x, z))
      assert.equal(mesh.castShadow, tree.kind.endsWith('Hero'))
      assert.ok(mesh.boundingBox.containsPoint({ x, y, z }))
      observed.add(tree)
    }
  }
  assert.equal(observed.size, south.trees.length)
  const near = grove.trees.filter((m) => m.name.startsWith('South road') && m.castShadow)
  const count = () => near.reduce((n, mesh) => n + (mesh.geometry.index.count * mesh.count) / 3, 0)
  const full = count()
  const landing = new Vector3(0, 1.7, 993.2)
  grove.step(1, landing)
  const atPortal = count()
  assert.ok(atPortal < full * 0.8)
  grove.step(2, new Vector3(0, 1.7, 419))
  grove.step(3, landing)
  assert.equal(count(), atPortal)
  for (const mesh of near) {
    const eye = mesh.boundingBox.getCenter(new Vector3())
    grove.step(4, eye)
    const detail = mesh.geometry
    grove.step(5, new Vector3(0, 1.7, -419))
    assert.ok(mesh.geometry.index.count < detail.index.count)
    grove.step(6, eye)
    assert.equal(mesh.geometry, detail)
  }
})
test('notice boards have physical roofs and the walking lane has no overhead obstacles', () => {
  const blocks = neighbourhoods(180)
  roadside(blocks, south)
  const { children } = blocks.add(new Scene(), undefined, 'South fixtures')
  const surface = landingSurfaces(children)
  for (const { x, z } of south.boards) assert.ok(surface.height(x, z) > 3.6)
  for (let z = 462; z < 1000; z++) assert.equal(surface.height(0, z), -Infinity)
})

test('an outside observer sees through every gate, past the wall rim and over the parapet', () => {
  const box = (x, z, w = 30, y = 14) =>
    new Box3(new Vector3(x - w, -0.2, z - w), new Vector3(x + w, y, z + w))
  for (const side of [-1, 1])
    for (const turn of [true, false]) {
      const position = (x, z) => (turn ? [z * side, x] : [x, z * side])
      const [u, v] = position(0, 993)
      const eye = new Vector3(u, 2, v)
      assert.ok(behindCityWall(eye, box(...position(173, 183))))
      assert.ok(behindCityWall(eye, box(...position(223, -537))))
      assert.equal(behindCityWall(eye, box(...position(0, -586), 125)), false)
      assert.equal(behindCityWall(eye, box(...position(42, 170), 33)), false)
      assert.equal(behindCityWall(eye, box(...position(100, 560))), false)
      assert.equal(behindCityWall(eye, box(...position(100, 170), 30, 24)), false)
      eye.y = 44
      assert.equal(behindCityWall(eye, box(...position(173, 183))), false)
    }
})

test('every sampled sightline to culled boxes intersects a solid wall chord', () => {
  const rng = random(73)
  let hidden = 0
  for (let i = 0; i < 1200; i++) {
    const angle = rng() * Math.PI * 2
    const eye = new Vector3(930 * Math.cos(angle), 1.8, 930 * Math.sin(angle))
    const x = rng() * 1800 - 900,
      z = rng() * 1800 - 900,
      w = 20 + rng() * 85
    const box = new Box3(new Vector3(x - w, 0, z - w), new Vector3(x + w, 19, z + w))
    if (!behindCityWall(eye, box)) continue
    hidden++
    for (const u of [-1, 0, 1])
      for (const v of [-1, 0, 1]) {
        const dx = x + w * u - eye.x,
          dz = z + w * v - eye.z
        assert.ok(
          wallRing.some(({ x0, z0, x1, z1 }) => {
            const a = x1 - x0,
              b = z1 - z0
            const det = dx * b - dz * a
            const t = ((x0 - eye.x) * b - (z0 - eye.z) * a) / det
            const s = ((x0 - eye.x) * dz - (z0 - eye.z) * dx) / det
            return t > 0 && t < 1 && s >= 0 && s <= 1
          }),
        )
      }
  }
  assert.ok(hidden > 200)
})

test('district placements preserve immediate draw order, attributes and landing surfaces', () => {
  function district(deferred) {
    const blocks = neighbourhoods(180)
    const calls = []
    const house = (x, y, yaw) => {
      const draw = (kit) => {
        calls.push(x)
        kit.box('timber', 0x503624, 0, 0, 0, 9, 4, 6)
        kit.box('kawara', 0x343840, 0, 4, 0, 10, 0.6, 7)
      }
      if (deferred) blocks.place(x, y, 14, yaw, draw)
      else blocks.at(x, 14).at(x, y, 14, yaw, draw)
    }
    house(10, 1, 0.2)
    house(210, 2, -0.3)
    if (deferred) assert.deepEqual(calls, [])
    blocks.at(21, 14).box('mikage', 0xc5bfb3, 21, 0, 14, 1, 2, 1)
    if (deferred) assert.deepEqual(calls, [10])
    house(42, 3, 0.8)
    const group = blocks.add(new Scene(), undefined, 'Residences')
    assert.equal(group.children.length, 2)
    assert.equal(blocks.add(new Scene(), undefined, 'Empty').children.length, 0)
    return group.children
  }
  const immediate = district(false)
  const queued = district(true)
  for (let i = 0; i < queued.length; i++) {
    const a = immediate[i].geometry
    const b = queued[i].geometry
    assert.deepEqual(b.index.array, a.index.array)
    for (const key of Object.keys(a.attributes)) {
      assert.deepEqual(b.attributes[key].array, a.attributes[key].array)
    }
  }
  const surface = landingSurfaces(queued)
  for (const [x, y] of [[10, 5.6], [21, 2], [42, 7.6], [210, 6.6]]) {
    assert.ok(Math.abs(surface.height(x, 14) - y) < 0.001)
  }
})
