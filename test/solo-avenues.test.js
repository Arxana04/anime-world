import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three/webgpu'
import { world } from '../src/world/solo-leveling/maps/index.js'
import { sideShops, draws, blocks, inSubway } from '../src/world/solo-leveling/maps/plan.js'
import { streetPlanting, boulevardTrees } from '../src/world/solo-leveling/maps/avenues.js'
import { shopWindows } from '../src/world/solo-leveling/maps/storefronts.js'
import { Builder } from '../src/world/jujutsu-kaisen/maps/fitout.js'
import { roamMotion } from '../src/shared/roam-motion.js'

function move(m, x, run = false) {
  const { body } = m
  const dx = Math.sign(x - body.x)
  for (let n = 0; n < 500 && dx * (x - body.x) > 0.015; n++) {
    const previous = body.x
    m.move(1 / 60, { dx, dz: 0, run, swing: { held: false, x: 0, z: 0 } })
    assert.ok((body.x - previous) * dx > 0, 'blocked at ' + body.x + ', ' + body.z)
    assert.equal(body.y, 0)
    assert.ok(body.y + 1.78 <= world.ceiling(body.x, body.z, body.y))
  }
  assert.ok(Math.abs(body.x - x) < 0.21)
}
function drawAt(x, z) {
  const k = new Builder()
  for (const [u, v, y, draw] of draws) if (x === u && z === v) k.at(u, y, v, 0, () => draw(k))
  const mesh = new T.Mesh(k.build())
  mesh.material.side = T.DoubleSide
  return mesh
}

test('Blue Gate, both walk-in shops and the road between them stay clear on round trips', () => {
  assert.deepEqual(
    sideShops.map((q) => q.title),
    ['Moonlight Books', 'Han River Mart'],
  )
  const m = roamMotion(world)
  for (const run of [false, true])
    for (const offset of [-0.85, 0, 0.85]) {
      m.place(0, 22 + offset, 0)
      for (const { s, face, z, title, depth } of sideShops) {
        move(m, face + s * 6.71, run)
        assert.equal(world.areaName(m.body), title)
        assert.equal(m.canEnter(face + s * depth, z, 0), false)
        assert.equal(m.canEnter(face, z + 1.87, 0), false)
        assert.equal(m.canEnter(face + s * 4.5, z - 1.89, 0), false)
        assert.equal(m.canEnter(face + s * 5, z, 2.3), false)
        move(m, 0, run)
        assert.equal(world.areaName(m.body), undefined)
      }
    }
})
test('the glazing ends at the jamb and no plinth, sign, or pane crosses the doorway', () => {
  const windows = shopWindows({ value: 0 })
  try {
    for (const { face, z, s } of sideShops) {
      const tower = drawAt(s * 22, z)
      const ray = new T.Raycaster()
      for (const gap of [0, 0.775, -0.775]) {
        ray.set(new T.Vector3(face - s * 4, 1.432, z + gap), new T.Vector3(s, 0, 0))
        const hits = ray.intersectObjects([tower, windows])
        assert.ok(hits.length > 0)
        assert.ok(hits[0].distance > 11.1 && hits[0].distance < 12)
        ray.set(new T.Vector3(face + s * 0.067, 1, z + gap), new T.Vector3(0, 1, 0))
        const roof = ray.intersectObject(tower)[0].point.y
        assert.ok(Math.abs(world.ceiling(face + s * 0.067, z + gap) - roof) < 0.002)
      }
      for (const dz of [-2.61, 2.61]) {
        ray.set(new T.Vector3(face - s * 2, 1.08, z + dz), new T.Vector3(s, 0, 0))
        assert.ok(Math.abs(ray.intersectObject(windows)[0].distance - 2) < 0.01)
        assert.ok(world.obstacle(face, z + dz, 0.1) > 2.6)
      }
      tower.geometry.dispose()
      tower.material.dispose()
    }
  } finally {
    windows.geometry.dispose()
    windows.material.dispose()
  }
})

test('six recovery beds stand on the ward floor, with the bedside stools on the room side of the aisles', () => {
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const x = 22 + s * 8,
        z = -15 - 7 * j
      const bed = drawAt(x, z)
      bed.geometry.computeBoundingBox()
      const { min, max } = bed.geometry.boundingBox
      assert.ok(min.y >= -0.006 && min.y < 0.02 && max.y > 1.71)
      assert.ok(min.x >= x - 2.5 && max.x <= x + 2.5 && min.z >= z - 1.5 && max.z <= z + 1.5)
      assert.ok(world.obstacle(x, z, 0.1) > 1)
      assert.equal(world.obstacle(x - 1.33 * s, z + 1.204 * s, 0.1), 0.564)
      assert.equal(world.obstacle(x, z + 2.5, 0.43), -Infinity)
      assert.equal(world.obstacle(22 + 4 * s, z, 0.43), -Infinity)
      bed.geometry.dispose()
      bed.material.dispose()
    }
  for (const [x, z] of [
    [-22, -22],
    [22, -22],
    [-66, -66],
    [-66, 66],
  ])
    for (const s of [-1, 1]) assert.ok(world.obstacle(x + 12.06 * s, z + 15.35, 0.01) > 3)
})

test('avenue trees are planted once, keep their shadows underground and never protrude into buildings', () => {
  const initial = blocks.length
  assert.ok(streetPlanting.length >= 50)
  const root = new T.Group()
  const mat = new T.MeshBasicMaterial()
  const hide = boulevardTrees(root, mat)
  assert.equal(root.children.length, 3)
  assert.equal(
    root.children.reduce((n, m) => n + m.count, 0),
    streetPlanting.length,
  )
  const p = new T.Vector3(),
    matrix = new T.Matrix4(),
    seen = new Set()
  for (const mesh of root.children) {
    mesh.layers.enable(2)
    const points = mesh.geometry.attributes.position
    for (let j = 0; j < mesh.count; j++) {
      mesh.getMatrixAt(j, matrix)
      const { x, z } = new T.Vector3().setFromMatrixPosition(matrix)
      assert.ok(!inSubway(x, z))
      assert.equal(world.floor(x, z), 0)
      assert.ok(world.obstacle(x, z, 0) > 3)
      const key = x.toFixed(3) + ',' + z.toFixed(3)
      assert.ok(!seen.has(key))
      seen.add(key)
      for (let i = 0; i < points.count; i += 3) {
        p.fromBufferAttribute(points, i).applyMatrix4(matrix)
        if (p.y < 0.05 || (Math.abs(p.x - x) < 0.165 && Math.abs(p.z - z) < 0.165)) continue
        const wall = world.obstacle(p.x, p.z, 0.007, p.y)
        assert.ok(wall <= p.y, 'clipped tree at ' + key + ' at height ' + p.y + ' against ' + wall)
      }
    }
  }
  for (const hidden of [false, true, false]) {
    hide(hidden)
    for (const m of root.children) {
      assert.equal(m.layers.isEnabled(0), !hidden)
      assert.ok(m.layers.isEnabled(2))
    }
  }
  assert.equal(blocks.length, initial)
  for (const m of root.children) {
    m.geometry.dispose()
    m.dispose()
  }
  mat.dispose()
})
