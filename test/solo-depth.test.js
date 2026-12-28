import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Group, Mesh, MeshBasicMaterial, PerspectiveCamera, Raycaster, Vector3 } from 'three/webgpu'
import { Builder } from '../src/world/jujutsu-kaisen/maps/fitout.js'
import { islandGroves } from '../src/world/solo-leveling/maps/groves.js'
import { world } from '../src/world/solo-leveling/maps/index.js'
import { blocks, draws, region, stops } from '../src/world/solo-leveling/maps/plan.js'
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
      [-579.5, -89.4],
      [-572, -89.4],
      [-565, -89.4],
      [-565, -86],
      [-565, -81],
      [-569, -72],
      [-565, -64],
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

test('walk from the return gate to the throne and around the hidden chart, then back', () => {
  returnTrip([
    [-600, 98],
    [-600, -57],
    [-600, -78.6],
    [-592.4, -78.6],
    [-592.4, -89.4],
    [-565, -89.4],
    [-565, -80],
    [-565, -76],
    [-561, -76],
    [-561, -68],
    [-565, -68],
    [-565, -61],
    [-565, -68],
    [-569, -68],
    [-569, -76],
    [-565, -76],
  ])
})

test('the chart room is absent from the public atlas and its walls enclose each side', () => {
  const hidden = (x, z) => x > -578 && x < -552 && z > -94 && z < -57
  assert.equal(
    stops.some(([, , x, z]) => hidden(x, z)),
    false,
  )
  assert.equal(
    blocks.some(({ x, z }) => hidden(x, z)),
    false,
  )
  for (const [x, z] of [
    [-576, -70],
    [-554, -70],
    [-565, -58],
    [-574, -86],
    [-562.05, -89.4],
    [-567, -92.35],
    [-573, -86.45],
    [-579.5, -93],
    [-579.5, -85],
  ]) {
    assert.ok(world.obstacle(x, z, 0) >= 4.6)
  }
  assert.equal(world.obstacle(-579.5, -89.4), -Infinity)
  assert.equal(world.obstacle(-565, -72), 1.02)
  assert.equal(world.ceiling(-565, -72), 3.68)
  for (const s of [-1, 1]) {
    assert.ok(world.obstacle(-565 + 9.87 * s, -78) > 4)
    assert.ok(world.obstacle(-565 + 5.5 * s, -66) > 4)
  }
})

test('the snow trail and coastal camp stay passable on both sides of the tree line', () => {
  for (const side of [-1, 1]) {
    const x = 600 + side * 3.72
    returnTrip([
      [600, 94],
      [x, 94],
      [x, 70],
      [x, 40],
      [x, 10],
      [x, -30],
      [600, -30],
    ])
    returnTrip([
      [0, 692],
      [side * 9, 692],
      [side * 9, 678],
      [side * 9, 663],
      [0, 663],
      [0, 625],
    ])
    assert.ok(world.obstacle(side * 14.7, 688) > 3)
    assert.ok(world.obstacle(side * 15.3, 649) > 3)
    assert.ok(world.obstacle(600 + side * 8.4, 94.41) > 9)
  }
})

test('dungeon trees select stable geometry, preserve the unique mesh budgets and retire after return', () => {
  const scene = new Group()
  const material = new MeshBasicMaterial()
  const step = islandGroves(scene, material)
  const visible = () => scene.children.filter((m) => m.visible)
  try {
    for (const [x, z, limit] of [
      [600, 80, 80000],
      [0, 650, 35000],
    ]) {
      step({ x, z, y: 0 })
      const trees = visible()
      assert.equal(trees.length, 3)
      const counts = trees.map((m) => m.count)
      const versions = trees.map((m) => m.instanceMatrix.version)
      let triangles = 0
      for (const m of trees) {
        assert.ok(m.isInstancedMesh && m.count > 0)
        assert.ok(Number.isFinite(m.boundingSphere.radius))
        for (const key of ['position', 'color', 'skin', 'normal', 'uv']) {
          const a = m.geometry.getAttribute(key)
          assert.equal(a.count, m.geometry.attributes.position.count)
          assert.ok(a.array.every(Number.isFinite))
        }
        triangles += m.geometry.index.count / 3
      }
      for (const [u, v, , draw] of draws) {
        if (region(u, v) !== region(x, z)) continue
        const k = new Builder()
        draw(k)
        triangles += k.indices.length / 3
      }
      assert.ok(triangles < limit, `unique triangle budget at ${x},${z} reached ${triangles}`)
      step({ x, z, y: 0 })
      assert.deepEqual(
        trees.map((m) => m.instanceMatrix.version),
        versions,
      )
      const camera = new PerspectiveCamera(47, 16 / 9, 0.1, 400)
      camera.position.set(x, 2, z)
      const casters = trees.filter((m) => m.castShadow)
      const matrices = casters.map((m) => m.instanceMatrix.array.slice(0, 16 * m.count))
      let removed = false
      for (const angle of [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2]) {
        camera.rotation.y = angle
        step({ x, z, y: 0 }, camera)
        assert.deepEqual(
          visible()
            .filter((m) => m.castShadow)
            .map((m) => m.instanceMatrix.array.slice(0, 16 * m.count)),
          matrices,
        )
        if (trees.some((m, i) => m.count < counts[i])) removed = true
      }
      assert.ok(removed, 'off-camera distant instances should retire')
      step({ x: 0, z: 24, y: 0 })
      assert.equal(visible().length, 0)
      step({ x, z, y: 0 })
      assert.deepEqual(
        visible().map((m) => m.count),
        counts,
      )
    }
  } finally {
    for (const mesh of scene.children) {
      mesh.geometry.dispose()
      mesh.dispose()
    }
    material.dispose()
  }
})
