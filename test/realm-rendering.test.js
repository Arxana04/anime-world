import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three/webgpu'
import { change, defaults, persist, restore } from '../src/entry/options.js'
import { surfaceMaps } from '../src/render/detail.js'
import { Kit } from '../src/world/black-clover/maps/kit.js'
import { SoulKit } from '../src/world/bleach/maps/arch.js'
import { hollowShell } from '../src/world/bleach/maps/houses.js'
import { soulSkins } from '../src/world/bleach/maps/nodes.js'
import { gradientTable } from '../src/world/demon-slayer/maps/infinity-castle/grain.js'
import { districtHouses, gates } from '../src/world/bleach/maps/plan.js'
import { behindHill, visibleBeyondWall } from '../src/world/bleach/maps/visibility.js'
import { hallVisibility } from '../src/world/demon-slayer/maps/infinity-castle/visibility.js'

test('a reflection switch belongs to its pond and survives a preset change and reload', () => {
  const record = new Map()
  const storage = { getItem: (key) => record.get(key), setItem: (key, val) => record.set(key, val) }
  const next = change(defaults, 'castleReflections', false)
  assert.equal(next.quality, 'high')
  persist(storage, change(next, 'quality', 'medium'))
  assert.equal(restore(storage).castleReflections, false)
  assert.equal(restore(storage).bleachReflections, true)
})

test('detail maps tile in linear space and have varying roughness and unit normals', () => {
  const { normalMap, roughnessMap } = surfaceMaps()
  for (const texture of [normalMap, roughnessMap]) {
    assert.equal(texture.wrapS, T.RepeatWrapping)
    assert.equal(texture.wrapT, T.RepeatWrapping)
    assert.equal(texture.colorSpace, T.NoColorSpace)
    assert.ok(texture.generateMipmaps)
  }
  const n = normalMap.image.data
  const levels = new Set()
  for (let i = 0; i < n.length; i += 4) {
    const length = Math.hypot(n[i] - 127.5, n[i + 1] - 127.5, n[i + 2] - 127.5)
    assert.ok(Math.abs(length - 127.5) < 2)
    levels.add(roughnessMap.image.data[i + 1])
  }
  assert.ok(levels.size > 32)
})

test('indexed architecture retains the fan winding and separate corner normals', () => {
  const k = new SoulKit()
  k.face('timber', 0xffffff, [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 2, 0], [-1, 1, 0]])
  k.quad('mikage', 0xffffff, [0, 0, 0], [0, 0, 1], [1, 0, 1], [1, 0, 0])
  const g = k.build()
  assert.equal(g.attributes.position.count, 9)
  assert.deepEqual([...g.index.array], [0, 1, 2, 0, 2, 3, 0, 3, 4, 5, 6, 7, 5, 7, 8])
  assert.equal(g.attributes.normal.getZ(0), 1)
  assert.equal(g.attributes.normal.getY(5), 1)
})

test('the city wall rejects hidden houses but retains all gate sight lines and high views', () => {
  for (const eye of [{ x: 0, y: 2, z: 0 }, { x: 145, y: 5, z: -310 }]) {
    for (const g of gates) {
      const center = { x: 2 * g.x - eye.x, z: 2 * g.z - eye.z }
      assert.ok(visibleBeyondWall(eye, center, 16, 10))
    }
  }
  const hidden = { x: 570, z: -580 }
  assert.equal(visibleBeyondWall({ x: 0, y: 3, z: 0 }, hidden, 40, 10), false)
  assert.ok(visibleBeyondWall({ x: 0, y: 35, z: 0 }, hidden, 40, 10))
  assert.ok(visibleBeyondWall({ x: 565, y: 3, z: -560 }, hidden, 40, 10))
})

test('reflected and main cameras select independently and restore original hall transforms', () => {
  const mesh = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshBasicMaterial(), 3)
  const m = new T.Matrix4()
  for (let i = 0; i < 3; i++) mesh.setMatrixAt(i, m.makeTranslation(i * 10, 0, 0))
  const original = mesh.instanceMatrix.array.slice()
  const select = hallVisibility(mesh)
  const view = (x) => new T.Frustum().setFromProjectionMatrix(
    m.makeOrthographic(x - 2, x + 2, 2, -2, -5, 5),
  )
  for (const x of [20, 0, 10, 20]) {
    select(view(x))
    assert.equal(mesh.count, 1)
    mesh.getMatrixAt(0, m)
    assert.equal(m.elements[12], x)
  }
  select(view(100))
  assert.equal(mesh.visible, false)
  select(new T.Frustum().setFromProjectionMatrix(m.makeOrthographic(-40, 40, 2, -2, -5, 5)))
  assert.equal(mesh.visible, true)
  assert.equal(mesh.count, 3)
  assert.deepEqual(mesh.instanceMatrix.array, original)
})

test('castle face indexing preserves the exact triangle stream including normals, skin and UVs', () => {
  const build = (indexed) => {
    const k = new Kit({ indexed })
    k.box('timber', 0x183349, 7, 2, 6, 1.3, 3, 0.7, { yaw: 1.28 })
    k.shape('timber', 0xab1355, new T.BoxGeometry(2, 1, 3), 0, -1, 2)
    k.face('slate', 0x626669, [[0, 0, 0], [2, 0, 0], [2, 2, 0], [1, 3, 0], [0, 2, 0]])
    return k.build()
  }
  const indexed = build(true)
  const original = build(false)
  assert.ok(indexed.attributes.position.count < original.attributes.position.count)
  const expanded = indexed.toNonIndexed()
  for (const [name, attribute] of Object.entries(original.attributes))
    assert.deepEqual(expanded.attributes[name].array, attribute.array)
})

test('machiya have one wall face at each height on every side, including the transom', () => {
  const material = new T.MeshBasicMaterial()
  for (const h of districtHouses) {
    const kit = new SoulKit()
    const { w, d, wallT, doorW, inner } = h
    kit.at(h.x, 0, h.z, h.yaw, () =>
      hollowShell(kit, w, d, h.h, wallT, doorW, 0x503624, 0xf4eede, inner),
    )
    const world = new T.Matrix4().makeRotationY(h.yaw).setPosition(h.x, 0, h.z)
    const mesh = new T.Mesh(kit.build(), material)
    function layers(x, y, z, nx, nz) {
      const dir = new T.Vector3(nx, 0, nz)
      const from = new T.Vector3(x, y, z).add(dir).applyMatrix4(world)
      const ray = new T.Raycaster(from, dir.negate().transformDirection(world), 0.9998, 1.0002)
      return ray.intersectObject(mesh).map((hit) => mesh.geometry.attributes.skin.getX(hit.face.a))
    }
    for (const side of [-1, 1]) {
      for (const y of [0.425, 1.35, 1.64, 1.73, 1.85, 1.92]) {
        const skin = inner ? (y < 1.55 ? soulSkins.yakisugi : soulSkins.shikkui) : soulSkins.timber
        for (const dx of [0, 0.18, -0.3]) {
          assert.deepEqual(layers(side * 4.07 + dx, y, d / 2, 0, 1), [skin], h.id)
          assert.deepEqual(layers(side * 4.07 + dx, y, -d / 2, 0, -1), [skin], h.id)
          assert.deepEqual(layers(side * w / 2, y, 0.8 + dx, side, 0), [skin], h.id)
        }
      }
      assert.equal(layers(side * (doorW / 2 + 0.04), 4.13, d / 2, 0, 1).length, 1)
    }
    assert.deepEqual(layers(0, 1.8, d / 2, 0, 1), [])
    mesh.geometry.dispose()
  }
  material.dispose()
})

test('mesa culling preserves the skyline, summit and partially hidden cells', () => {
  const eye = new T.Vector3(0, 3, 96)
  const box = new T.Box3(new T.Vector3(-25, 0, -230), new T.Vector3(25, 12, -100))
  assert.ok(behindHill(eye, box))
  assert.ok(!behindHill(new T.Vector3(0, 48, 96), box))
  assert.ok(!behindHill(new T.Vector3(125, 3, 0), box))
  assert.ok(!behindHill(eye, box.clone().expandByPoint(new T.Vector3(0, 108, -100))))
  assert.ok(!behindHill(eye, box.clone().expandByPoint(new T.Vector3(134, 12, -100))))
  assert.ok(!behindHill(eye, box.clone().expandByPoint(new T.Vector3(0, 3, 1))))
})

test('cached grain has unit-cell continuity, including negative coordinates and wrap', () => {
  const map = gradientTable()
  const { width, height, data } = map.image
  const values = new Set()
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = 4 * (y * width + x)
      const next = 4 * (y * width + ((x + 1) % width))
      const above = 4 * (((y + 1) % height) * width + x)
      assert.equal(data[i + 1], data[next])
      assert.equal(data[i + 2], data[above])
      assert.equal(data[i + 3], data[above + 1])
      values.add(data[i])
    }
  }
  assert.equal(values.size, 8)
  for (const v of values) assert.equal((Math.floor(v / 8) - 2) ** 2 + (v % 8 - 2) ** 2, 5)
  map.dispose()
})
