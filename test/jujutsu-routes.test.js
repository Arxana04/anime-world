import {
  doorMotion,
  crossingTime,
  doorDuration,
  onDoor,
} from '../src/world/jujutsu-kaisen/maps/doorway.js'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  passages,
  extension,
  rooms,
  observatories,
  decks,
  navigation,
  deckAt,
  axis,
  entrance,
  obstruction,
} from '../src/world/jujutsu-kaisen/maps/routes.js'
import { blocked, footing, halls, towers } from '../src/world/jujutsu-kaisen/maps/plan.js'

test('Every street entrance leads to an accessible interior and has its own return point', () => {
  assert.equal(rooms.length, halls.length + towers.filter((t) => t.type !== 'platform').length + 1)
  assert.equal(new Set([...rooms, ...decks].map((r) => r.id)).size, rooms.length + 5)
  const n = navigation()
  for (const r of rooms) {
    const [x, z, a] = r.door
    const u = x + Math.sin(a) * 1.6,
      v = z + Math.cos(a) * 1.6
    assert.ok(!blocked(u, v), r.id)
    assert.equal(entrance(u, v), r)
    n.set(r)
    assert.ok(!n.solid(0, -3.8), r.id)
    const [, atDoor] = n.move(0, -3.8, 0, 60)
    assert.ok(atDoor > -3.3 && atDoor < 0, r.id)
    const [, towardRoom] = n.move(0, atDoor, 0, -5)
    assert.ok(towardRoom < -4, r.id)
    for (const f of r.items) assert.ok(n.solid(f.x, f.z), r.id + ' ' + f.kind)
    n.set(null)
    assert.ok(!n.solid(u, v))
  }
})
test('Shibuya stairs carry a complete descent and ascent without loading a new map', () => {
  const n = navigation()
  let z = -10,
    x = axis
  const seen = new Set()
  for (let i = 0; i < 1600; i++) {
    const h = n.height(x, z)
    ;[x, z] = n.move(x, z, 0, -0.1)
    if (n.below) seen.add(deckAt(z).id)
    assert.ok(Math.abs(n.height(x, z) - h) < 0.051)
  }
  assert.deepEqual(
    [...seen],
    decks.map((r) => r.id),
  )
  assert.ok(z < -169.9)
  assert.equal(n.height(x, z), -25)
  const car = n.move(x, z, 0, -9)
  assert.ok(car[1] < -172 && car[1] > -174.4)
  assert.ok(n.move(x + 3, z, 0, -9)[1] > -171)
  ;[x, z] = n.move(...car, 0, 164)
  assert.ok(!n.below && z > -11 && n.height(x, z) === 0)
})
test('The floors have side walls, accessible landing aisles and collision around fixtures', () => {
  for (const r of decks) {
    assert.equal(obstruction(r, axis, r.z - 4), 0)
    assert.ok(obstruction(r, axis + 3, r.z + 1) > 0)
    assert.ok(obstruction(r, axis + r.width / 2 + 1, r.z - 2) > 0)
    for (const f of r.items) assert.ok(obstruction(r, axis + f.x, r.z + f.z) > 0)
  }
})
test('The sand grade is continuous through the waterline', () => {
  assert.equal(footing(0, 95), 0)
  assert.equal(footing(0, 96), 0)
  assert.ok(footing(0, 99) > -0.43)
  assert.ok(footing(0, 100) < -0.43)
  assert.ok(footing(0, 105) > -1.33)
})

test('Each lateral exit has an unobstructed route back, solid sides and closed fixtures', () => {
  const n = navigation()
  for (const p of passages) {
    n.set(p.deck)
    const x = axis + p.x - p.side * 2,
      z = p.deck.z + p.z
    assert.equal(n.solid(x, z), false, p.id)
    const [u, v] = n.move(x, z, p.side * p.depth, 0)
    assert.ok(Math.abs(u - x - p.side * p.depth) < 0.001, p.id)
    assert.equal(extension(p.deck, u, v).p, p)
    assert.ok(n.solid(u + p.side * 3, z), p.id)
    assert.ok(n.solid(u, z + p.width / 2), p.id)
    for (const f of p.items)
      assert.ok(n.solid(axis + p.x - p.side * f.z, z + p.side * f.x), p.id + ' ' + f.kind)
    const [back] = n.move(u, v, -p.side * p.depth, 0)
    assert.ok(Math.abs(back - x) < 0.001, p.id)
  }
  assert.equal(blocked(118, 18), false)
  assert.equal(blocked(118, 15), true)
})

// Follow half-metre steps from B1, including the same pad and midpoint
// movement used during play. A free tile inside a shop isn't sufficient
// if ticket machines or a rail block every approach to it.
test('All seven passages and the train connect to the street stairs on foot', () => {
  const nav = navigation()
  nav.set(decks[0])
  const seen = new Set()
  const open = [[axis, -24]]
  const goals = passages.map((p) => [axis + p.x + p.side * (p.depth - 2), p.deck.z + p.z, p.id])
  goals.push([axis, -172.5, 'carriage'])
  const key = (x, z) => 2 * x * 1000 + 2 * z
  seen.add(key(...open[0]))
  for (const [x, z] of open) {
    for (const [dx, dz] of [
      [0, 0.5],
      [0, -0.5],
      [0.5, 0],
      [-0.5, 0],
    ]) {
      const u = x + dx,
        v = z + dz
      const k = key(u, v)
      if (v > -23 || seen.has(k) || nav.solid(u, v)) continue
      if (nav.solid(x + dx / 2, z + dz / 2)) continue
      seen.add(k)
      open.push([u, v])
    }
  }
  for (const [x, z, id] of goals) assert.ok(seen.has(key(x, z)), id)
})

test('Every doorway, stair entrance and Exit 13 is connected to the village by public paths', () => {
  const targets = rooms.map(({ door: [x, z, yaw], id }) => [
    x + Math.sin(yaw) * 1.6,
    z + Math.cos(yaw) * 1.6,
    id,
  ])
  targets.push([axis, -10, 'station stairs'], [118, 18, 'street exit'])
  // Flood on the street level. Sample both endpoints and the midpoint to
  // avoid crossing narrow walls, then check the final approach at dash resolution.
  const open = [[0, 12]]
  const key = (u, v) => u * 1000 + v
  const seen = new Set([key(0, 12)])
  for (const [x, z] of open) {
    for (const [dx, dz] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const u = x + dx,
        v = z + dz
      if (Math.abs(u) > 225 || Math.abs(v) > 225) continue
      if (seen.has(key(u, v)) || blocked(u, v) || blocked(x + dx * 0.5, z + dz * 0.5)) continue
      seen.add(key(u, v))
      open.push([u, v])
    }
  }
  for (const [x, z, id] of targets) {
    let reached = false
    for (let u = Math.floor(x) - 1; u <= Math.ceil(x) + 1; u++) {
      for (let v = Math.floor(z) - 1; v <= Math.ceil(z) + 1; v++) {
        if (!seen.has(key(u, v))) continue
        const [a, b] = navigation().move(u, v, x - u, z - v)
        if (Math.hypot(a - x, b - z) < 0.001) reached = true
      }
    }
    assert.ok(reached, id)
  }
})

test('The B4 opening follows its curved rail and leaves the corners walkable', () => {
  const nav = navigation()
  const floor = decks.find((r) => r.id === 'atrium')
  nav.set(floor)
  const f = floor.items.find((f) => f.kind === 'overlook')
  const x = f.x + axis,
    z = floor.z + f.z
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    const dx = (f.w / 2 + 0.32) * Math.cos(a),
      dz = (f.d / 2 + 0.32) * Math.sin(a)
    assert.ok(nav.solid(x + dx * 0.98, z + dz * 0.98))
    assert.ok(!nav.solid(x + dx * 1.02, z + dz * 1.02))
  }
  assert.ok(nav.move(x, z + 8, 0, -15)[1] > z + f.d / 2)
})

test('Visible water range preserves bridge mirrors and rejects distant off-axis water', async () => {
  const { visibleRange, level } = await import('../src/world/jujutsu-kaisen/maps/water.js')
  const { Box3, Vector3, Frustum, PerspectiveCamera, Matrix4 } = await import('three/webgpu')
  const river = new Box3(new Vector3(38, level - 0.2, -140), new Vector3(52, level + 0.2, 100))
  const camera = new PerspectiveCamera(57, 16 / 9, 0.08, 5200)
  const frustum = new Frustum()
  function range(x, yaw) {
    camera.position.set(x, 2, 0)
    camera.rotation.y = yaw
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(
      new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    )
    return visibleRange(frustum, river, camera.position)
  }
  // With the lens level, the lower edge of the frame hits the water
  // ahead of the bridge. Water directly under the camera is out of view.
  const near = (2 - level) / Math.tan((camera.fov * Math.PI) / 360)
  assert.ok(Math.abs(range(45, 0) - near) < 1e-6)
  assert.equal(range(32, -Math.PI / 2), 6)
  assert.equal(range(32, Math.PI / 2), Infinity)
  assert.ok(range(0, 0) > 45)
})

test('Station visibility follows the lens through successive doorways in both directions', async () => {
  const { sightlines } = await import('../src/world/jujutsu-kaisen/maps/sightlines.js')
  const { PerspectiveCamera } = await import('three/webgpu')
  const camera = new PerspectiveCamera(65, 16 / 9, 0.08, 5200)
  const view = sightlines()
  const main = {},
    steps = {},
    lower = {},
    side = {}
  view.connect(main, steps, 0, 0, -10)
  view.connect(steps, lower, 0, -5, -20)
  view.connect(lower, side, 10, -5, -24, true)
  camera.position.set(0, 2, -8)
  camera.lookAt(0, -2, -20)
  view.show(main, camera)
  assert.ok(main.visible && steps.visible && lower.visible && !side.visible)
  camera.lookAt(0, 2, 0)
  view.show(main, camera)
  assert.ok(main.visible && !steps.visible && !lower.visible)
  camera.position.set(11, -3, -24)
  camera.lookAt(0, -3, -24)
  view.show(side, camera)
  assert.ok(lower.visible && side.visible)
  camera.lookAt(16, -3, -24)
  view.show(side, camera)
  assert.ok(!lower.visible && side.visible)
  view.show(null, camera)
  assert.ok(!main.visible && !steps.visible && !lower.visible && !side.visible)
})

test('F15 connects to B4, gallery, Chiyoda and Exit 2 on foot with continuous grade and solid edges', async () => {
  const { east, eastStart, eastZ, chiyoda } =
    await import('../src/world/jujutsu-kaisen/maps/routes.js')
  const nav = navigation()
  nav.set(decks[4])
  let x = eastStart - 4
  const end = chiyoda.x + chiyoda.depth
  for (const direction of [1, -1]) {
    for (let i = 0; i < (end - eastStart + 2) * 10; i++) {
      const y = nav.height(x, eastZ)
      const [next] = nav.move(x, eastZ, 0.1 * direction, 0)
      assert.ok(Math.abs(next - x - direction * 0.1) < 0.0001, x)
      assert.ok(Math.abs(nav.height(next, eastZ) - y) < 0.051)
      x = next
    }
    assert.equal(nav.height(x, eastZ), direction > 0 ? -10 : -25)
  }
  for (const r of east) {
    assert.equal(nav.height(r.x + 0.001, eastZ), r.flight ? r.y + (r.x + 0.001 - r.x) / 2 : r.y)
    for (const s of [-1, 1]) assert.ok(nav.solid(r.x + 4, eastZ + (r.width * s) / 2))
    for (const f of r.items) assert.ok(nav.solid(r.x - f.z, eastZ + f.x), r.id + ' ' + f.kind)
  }
  assert.ok(nav.solid(end, eastZ))
  assert.ok(!blocked(112, -53) && blocked(112, -56))
})

test('Shibuya upper ticket gates connect both street doors to the signed lifts', async () => {
  const { gateStops } = await import('../src/world/jujutsu-kaisen/maps/routes.js')
  const nav = navigation()
  assert.deepEqual(
    gateStops.map((g) => g.link.id),
    ['avenue', 'hikarie'],
  )
  for (const r of gateStops) {
    const [x, z] = r.door
    assert.equal(entrance(x, z + 1.6), r)
    assert.ok(!nav.solid(x, z + 1.6))
    assert.ok(nav.solid(x, z - 0.4))
    nav.set(r)
    const lift = nav.move(0, -2, 0, -r.depth)
    assert.ok(lift[1] < -r.depth + 1)
    assert.ok(nav.move(...lift, 0, r.depth)[1] > -2)
    for (const f of r.items) assert.ok(nav.solid(f.x, f.z), r.id + ' ' + f.kind)
    const p = r.link
    nav.set(p.deck)
    assert.ok(!nav.solid(axis + p.x + p.side * (p.depth - 2), p.deck.z + p.z))
    nav.set(null)
  }
})
test('Limestone headlands have valid indexed surfaces and deterministic crowns', async () => {
  const { islets } = await import('../src/world/jujutsu-kaisen/maps/islets.js')
  const { Group } = await import('three/webgpu')
  const a = new Group(),
    b = new Group()
  islets(a)
  islets(b)
  const [rock, shrubs] = a.children
  const { position, normal } = rock.geometry.attributes
  assert.ok(position.count > 2000 && shrubs.count > 100)
  assert.ok(rock.geometry.index.array.every((i) => i < position.count))
  assert.ok(normal.array.every(Number.isFinite))
  assert.deepEqual(position.array, b.children[0].geometry.attributes.position.array)
  assert.deepEqual(shrubs.instanceMatrix.array, b.children[1].instanceMatrix.array)
})

test('Both bridge levels stay continuous and separate through all three crossings', async () => {
  const { bridges, swimDepth } = await import('../src/world/jujutsu-kaisen/maps/coast.js')
  for (const b of bridges) {
    const n = navigation()
    let [x, z] = n.move(45, b - 10, 0, 10)
    assert.ok(n.under && swimDepth(n.height(x, z)) === 1)
    assert.ok(n.move(x, z, 9, 0)[0] < 51.5)
    ;[x, z] = n.move(x, z, 0, 12)
    assert.ok(z > b + 11 && n.under)
    ;[x, z] = n.move(x, z, -11, 0)
    assert.ok(!n.under && n.height(x, z) === 0)
    ;[x, z] = n.move(30, b, 15, 0)
    assert.ok(!n.under && n.height(x, z) === 2.6)
    assert.ok(n.move(x, z, 0, 10)[1] < b + 4)
    assert.ok(n.move(x, z, 15, 0)[0] > 59)
  }
})

test('Open ocean extends in all directions, each island supports a landing and the coast has no vertical seams', async () => {
  const { islands, terrain, swimDepth } = await import('../src/world/jujutsu-kaisen/maps/coast.js')
  for (const [x, z] of islands) assert.ok(terrain(x, z) > 0)
  for (const [x, z, dx, dz] of [
    [0, 100, 0, 850],
    [145, 60, 800, 0],
    [-145, 67, -800, 0],
    [30, -116, 0, -800],
  ]) {
    const n = navigation()
    const [a, b] = n.move(x, z, dx, dz)
    assert.ok(Math.hypot(a - x - dx, b - z - dz) < 0.001)
    assert.equal(swimDepth(n.height(a, b)), 1)
    const [u, v] = n.move(a, b, -dx, -dz)
    assert.ok(Math.hypot(x - u, z - v) < 0.001)
  }
  for (let i = -220; i <= 220; i++) {
    for (const x of [-146, 38, 52, 146])
      assert.ok(Math.abs(terrain(x - 0.001, i) - terrain(x + 0.001, i)) < 0.005)
    for (const z of [-140, 96, 128])
      assert.ok(Math.abs(terrain(i, z - 0.001) - terrain(i, z + 0.001)) < 0.005)
  }
})

test('Stepping stones support a continuous crossing and the lighthouse has a swimmable stepped apron', async () => {
  const { stones, pierHeight, swimDepth } =
    await import('../src/world/jujutsu-kaisen/maps/coast.js')
  for (let i = 1; i < stones.length; i++) {
    const [x, z] = stones[i - 1],
      [a, b] = stones[i]
    for (let j = 0; j <= 20; j++)
      assert.equal(footing(x + ((a - x) * j) / 20, z + ((b - z) * j) / 20), -0.08)
  }
  assert.equal(pierHeight(-60, 115), 0)
  for (const s of [-1, 1]) {
    let y = 0
    for (let i = 0; i < 47; i++) {
      const next = footing(-60 + s * i * 0.1, 115)
      assert.ok(Math.abs(next - y) < 0.21)
      y = next
    }
    assert.ok(swimDepth(footing(-60 + s * 6, 115)) === 1)
  }
})
test('The aquarium has a clear central gallery and solid viewing barrier', () => {
  const room = rooms.find((r) => r.id === 'aquarium')
  const n = navigation()
  n.set(room)
  const [x, z] = n.move(0, -2, 0, -48)
  assert.ok(z < -17 && z > -17.7)
  assert.ok(n.move(x, z, 0, 28)[1] > -2)
})

test('Both observation floors have a corresponding lobby, clear lift path and solid window line', () => {
  assert.equal(observatories.length, 2)
  assert.deepEqual(
    observatories.map((r) => r.id),
    ['west-deck', 'east-deck'],
  )
  for (const deck of observatories) {
    const lobby = rooms.find((r) => r.id === deck.down)
    assert.equal(lobby.up, deck.id)
    assert.equal(lobby.door[0], deck.tower.x)
    assert.ok(deck.tower.h >= 60)
    const n = navigation()
    n.set(lobby)
    const [, lift] = n.move(0, -3.8, 0, -25)
    assert.ok(lift < -7.55 && lift > -10.82)
    n.set(deck)
    for (const item of deck.items) assert.ok(n.solid(item.x, item.z))
    const [, window] = n.move(0, -3.8, 0, -25)
    assert.ok(window < -10 && window > -11.75)
    const [, back] = n.move(0, window, 0, 25)
    assert.ok(back < -1 && back > -3.65)
  }
})

test('The door pull reaches the bar before swing and releases before walking through', () => {
  const start = doorMotion(0)
  assert.equal(start.align, 0)
  assert.equal(start.angle, 0)
  assert.equal(start.reach, 0)
  const grip = doorMotion(0.6)
  assert.equal(grip.align, 1)
  assert.equal(grip.reach, 1)
  assert.equal(grip.angle, 0)
  const n = navigation()
  for (const room of rooms) {
    const [x, z] = onDoor(room.door, 0, grip.walk)
    assert.ok(!n.solid(x, z), room.id)
    assert.equal(footing(x, z), footing(room.door[0], room.door[1]))
    assert.ok(n.solid(...onDoor(room.door, 0, 0.24)))
  }
  for (let i = 0; i < 100; i++) {
    const m = doorMotion(i * 0.015)
    const radius = Math.hypot(m.handle[0] - 1.24, m.handle[1] - 0.13)
    assert.ok(Math.abs(radius - Math.hypot(1.065, 0.144)) < 1e-8)
  }
  const open = doorMotion(1.24)
  assert.equal(open.reach, 0)
  assert.ok(open.angle > 1.4)
  assert.equal(doorMotion(crossingTime).veil, 1)
  assert.equal(doorMotion(doorDuration).veil, 0)
  assert.equal(doorMotion(doorDuration).arrival, 1)
})

test('Occlusion requires every corner behind a solid wall and keeps the sun and reflection independent', async () => {
  const { Box3, Group, PerspectiveCamera, Mesh, BoxGeometry, MeshBasicMaterial, Vector3 } =
    await import('three/webgpu')
  const { concealed, districtVisibility } =
    await import('../src/world/jujutsu-kaisen/maps/visibility.js')
  const box = (x, y, z, w, h, d) => new Box3(new Vector3(x, y, z), new Vector3(x + w, y + h, z + d))
  const wall = box(-4, 0, -10, 8, 6, 1)
  const eye = new Vector3(0, 2, 0)
  assert.ok(concealed(box(-1, 0, -24, 2, 3, 2), wall, eye))
  assert.ok(!concealed(box(-1, 0, -24, 2, 20, 2), wall, eye))
  assert.ok(!concealed(box(-1, 0, -24, 2, 3, 18), wall, eye))
  assert.ok(!concealed(box(-1, 0, -24, 14, 3, 2), wall, eye))
  const scene = new Group(),
    land = new Group()
  scene.add(land)
  const mesh = new Mesh(new BoxGeometry(), new MeshBasicMaterial())
  mesh.position.set(0, 2, 5)
  mesh.layers.enable(1)
  mesh.layers.enable(2)
  land.add(mesh)
  const view = new PerspectiveCamera(55, 1, 0.05, 2500)
  view.position.y = 2
  const show = districtVisibility(scene, land)
  show(view)
  assert.deepEqual(
    [0, 1, 2].map((i) => mesh.layers.isEnabled(i)),
    [false, true, true],
  )
  show(view, 1)
  assert.deepEqual(
    [0, 1, 2].map((i) => mesh.layers.isEnabled(i)),
    [false, false, true],
  )
  scene.rotation.y = Math.PI
  show(view)
  assert.deepEqual(
    [0, 1, 2].map((i) => mesh.layers.isEnabled(i)),
    [true, false, true],
  )
})
