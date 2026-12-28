import { URL } from 'node:url'
import assert from 'node:assert/strict'
import test from 'node:test'
import { atlasPins } from '../src/shared/atlas-pins.js'
import { roamMotion } from '../src/shared/roam-motion.js'
import { emerge } from '../src/shared/emerge.js'
import { destinations, passageURL } from '../src/shared/realm-path.js'
import { world as solo } from '../src/world/solo-leveling/maps/index.js'
import { world as chainsaw } from '../src/world/chainsaw-man/maps/index.js'
import { world as ghoul } from '../src/world/tokyo-ghoul/maps/index.js'
import { world as alchemy } from '../src/world/fullmetal-alchemist/maps/index.js'
import { world as tempest } from '../src/world/tensura/maps/index.js'
import { world as frieren } from '../src/world/frieren/maps/index.js'
import { world as academy } from '../src/world/my-hero-academia/maps/index.js'
import { world as dragon } from '../src/world/dragon-ball/maps/index.js'

const idle = { dx: 0, dz: 0, run: false, rise: 0, swing: { x: 0, z: 0, held: false } }
function walk(motion, n, input = {}) {
  for (let i = 0; i < n; i++) motion.move(1 / 60, { ...idle, ...input })
}
for (const world of [solo, chainsaw, dragon,ghoul,alchemy,tempest,frieren,academy]) {
  test(world.title + ' gives each atlas marker a distinct target', () => {
    const pins = atlasPins(world.stops, world.half)
    for (const [i, [x, z]] of pins.entries()) {
      assert.ok(Math.max(Math.abs(x), Math.abs(z)) < world.half * 0.94)
      for (const [a, b] of pins.slice(0, i)) assert.ok(Math.hypot(x - a, z - b) > 0.13 * world.half)
    }
  })
  test(world.title + ' has reachable arrival points and local transport destinations', () => {
    const motion = roamMotion(world)
    const ids = new Set(world.stops.map((s) => s[0]))
    assert.equal(ids.size, world.stops.length)
    const url = new URL(passageURL(world.id, 'female'), 'https://example.org')
    assert.equal(url.searchParams.get('realm'), world.realm)
    assert.equal(url.searchParams.get('gate'), world.id)
    assert.ok(destinations('leaf').includes(world.id) && destinations(world.id).includes('leaf'))
    function check(x, z, y, label) {
      motion.place(x, z, 0, y)
      const h = motion.body.y
      assert.ok(Number.isFinite(h), label)
      assert.ok(motion.canEnter(x, z, h), label + ' intersects scenery')
      walk(motion, 5)
      assert.equal(motion.body.y, h, label + ' drops through floor')
    }
    const exit = emerge(world.portal)
    check(exit.x, exit.z, exit.y, 'portal')
    for (const [id, , x, z, , , level] of world.stops) check(x, z, level, id)
    for (const [x, z, label, to, y] of world.links) {
      assert.ok(ids.has(to), label)
      check(x, z, y, label)
    }
    for (const [name, x, z, , y] of world.people) check(x, z, y, name)
    for (const [x, z] of [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ]) {
      motion.place(x * (world.half + 10), z * (world.half + 10), 0)
      assert.ok(motion.body.swim > 0)
      walk(motion, 20, { dx: x, dz: z })
      assert.ok(Math.hypot(motion.body.x, motion.body.z) > world.half + 10)
    }
  })
}

test('ground movement and a long combat dash both stop at a thin wall', () => {
  const m = roamMotion({
    floor: () => 0,
    obstacle: (x, z, pad) => (Math.abs(x - 1) < pad + 0.01 ? 2 : -Infinity),
  })
  m.place(0, 0, 0)
  walk(m, 1, { swing: { held: true, x: 4, z: 0, yaw: 0 } })
  assert.ok(m.body.x > 0 && m.body.x < 0.69)
  walk(m, 60, { dx: 1, dz: 1, run: true })
  assert.ok(m.body.x < 0.69 && m.body.z > 3)
})

test('a moving jump dives into the sea and a return jump climbs the same low quay', () => {
  const m = roamMotion({
    floor: (x) => (x > 1 ? -4 : 0.2),
    water: () => 0,
    obstacle: () => -Infinity,
  })
  m.place(0, 0, 0)
  walk(m, 1, { jump: true, dx: 1 })
  assert.ok(m.busy)
  walk(m, 110)
  assert.ok(m.body.swim > 0.95)
  walk(m, 1, { jump: true })
  assert.ok(m.busy)
  walk(m, 125)
  assert.ok(m.body.x < 1)
  assert.equal(m.body.y, 0.2)
  assert.equal(m.body.swim, 0)
})

test('the tower keeps its separate landings and descent stops a flyer on the first platform', () => {
  const m = roamMotion(dragon)
  for (const [key, height] of [
    ['pillar', 4],
    ['korin', 63],
    ['lookout', 132],
  ]) {
    const [, , x, z, angle, , level] = dragon.stops.find((s) => s[0] === key)
    m.place(x, z, angle, level)
    walk(m, 30)
    assert.equal(m.body.y, height)
    walk(m, 1, { toggle: true, rise: 1 })
    walk(m, 32, { rise: 1 })
    assert.ok(m.body.flying)
    if (key === 'korin') assert.equal(m.body.y, 68.83 - 1.78)
    else assert.ok(m.body.y > height + 5)
    walk(m, 75, { rise: -1 })
    assert.equal(m.body.flying, false)
    assert.equal(m.body.y, height)
  }
})

test('A low deck blocks a scripted dive or climb before the head crosses it', () => {
  const m = roamMotion({
    floor: (x) => (x > 1 ? -4 : 0.2),
    water: () => 0,
    ceiling: (x) => (x > 1.01 && x < 2.5 ? 0.94 : Infinity),
    obstacle: () => -Infinity,
  })
  m.place(0, 0, 0)
  walk(m, 1, { jump: true, dx: 1 })
  assert.ok(!m.busy)
  m.place(1.6, 0, 0)
  walk(m, 1, { jump: true })
  assert.ok(!m.busy)
  walk(m, 40)
  assert.ok(m.body.y + 1.78 <= 0.94)
})

test('Street batches preserve every oriented face, with full surface detail on all relief skins', async () => {
  const { streetMesh } = await import('../src/world/roam-batches.js')
  const { Builder } = await import('../src/world/jujutsu-kaisen/maps/fitout.js')
  const { skins } = await import('../src/world/black-clover/maps/surface-nodes.js')
  const kit = new Builder()
  for (let i = 0; i < 80; i++) {
    const skin = ['paving', 'plain', 'metal', 'timber', 'daylight', 'glass'][i % 6]
    kit.box(skin, 0x597e90, i * 2, 0, 0, 1, 2, 1)
  }
  const { geometry: g } = streetMesh(kit, { detailed: {}, smooth: {} })
  assert.equal(g.groups.length, 2)
  const source = [[], []]
  for (let i = 0; i < kit.indices.length; i += 3) {
    const id = kit.skin[kit.indices[i]]
    const group = [skins.metal, skins.plain, skins.daylight].includes(id) ? 0 : 1
    source[group].push(...kit.indices.slice(i, i + 3))
  }
  assert.deepEqual([...g.index.array], source.flat())
  for (const { count, materialIndex } of g.groups) assert.equal(count, source[materialIndex].length)
  assert.deepEqual([...g.attributes.position.array], kit.xyz)
  assert.deepEqual([...g.attributes.skin.array], kit.skin)
  g.dispose()
})

test('Tight static bounds preserve shadow casters behind the lens and activate again on a turn', async () => {
  const T = await import('three/webgpu')
  const { fixedVisibility } = await import('../src/world/roam-batches.js')
  const camera = new T.PerspectiveCamera(55, 16 / 9, 0.08, 150)
  const scene = new T.Scene(),
    group = new T.Group()
  const mesh = new T.Mesh(new T.BoxGeometry(3, 36, 3))
  const mobile = new T.Mesh()
  mesh.userData.fixedBatch = true
  mesh.layers.enable(2)
  group.position.z = 8
  group.add(mesh, mobile)
  scene.add(group)
  const cull = fixedVisibility(scene)
  for (const system of [T.WebGLCoordinateSystem, T.WebGPUCoordinateSystem]) {
    camera.coordinateSystem = system
    camera.updateProjectionMatrix()
    for (const side of [-1, 1, -1]) {
      camera.lookAt(0, 0, side)
      camera.updateMatrixWorld()
      cull(camera)
      assert.equal(mesh.layers.isEnabled(0), side > 0)
      assert.ok(mesh.layers.isEnabled(2))
      assert.ok(mobile.layers.isEnabled(0))
      mesh.userData.cameraHidden = true
      cull(camera)
      assert.ok(!mesh.layers.isEnabled(0))
      assert.ok(mesh.layers.isEnabled(2))
      mesh.userData.cameraHidden = false
      cull(camera)
      assert.equal(mesh.layers.isEnabled(0), side > 0)
    }
  }
})
