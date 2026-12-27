import * as T from 'three/webgpu'
import { districts, edge, foothill, ground, mountainHeight, hill, prison, senkaimon, wall } from './plan.js'
import { horizonRange, shakonmaku, soulSky } from './nodes.js'

const { hypot, abs, max, min, sin, cos, PI } = Math

// Surface colour definitions shared by the terrain baker and the round map atlas.
const paving = [0.74, 0.72, 0.68]
const avenue = [0.85, 0.82, 0.76]
const rock = [0.46, 0.43, 0.39]
const dirt = [0.51, 0.43, 0.32]
const yard = [0.3, 0.41, 0.19]
const dry = [0.34, 0.41, 0.22]
const laneDistance = (x, z) => min(x, z, abs(x - z) * 0.85)

/** True when (x, z) lies on one of Seireitei's grand radial avenues or ring boulevards. */
export function onAvenue(x, z) {
  const r = hypot(x, z)
  if (r > wall.r + 4) return false
  // Four grand cardinal avenues from the gates toward Sōkyoku Hill
  if (r > hill.r + 4 && (abs(x) < 10.5 || abs(z) < 10.5)) return true
  // Ceremonial inner ring plaza encircling Sōkyoku Hill
  if (r >= hill.r + 2 && r <= hill.r + 22) return true
  // Outer garrison ring boulevard inside the barracks ring
  if (r >= 248 && r <= 264) return true
  // Senkaimon approach avenue
  if (abs(x - senkaimon.x) < 7 && z > senkaimon.z + 36 && z < senkaimon.z + 82) return true
  return false
}

/** Flat RGB colour used by the round minimap atlas. */
export function ground_colour(x, z) {
  const r = hypot(x, z)
  const slope =
    max(abs(ground(x + 3, z) - ground(x - 3, z)), abs(ground(x, z + 3) - ground(x, z - 3))) / 6
  if (slope > 0.42) return rock
  if (r < wall.r) return onAvenue(x, z) ? avenue : paving
  if (abs(x) < 11 || abs(z) < 11) return dirt
  // Ring road around the outside of Seireitei wall
  if (r > wall.r + 2 && r < wall.r + 22) return dirt
  for (const d of districts) {
    const ax = abs(x - d.x), az = abs(z - d.z)
    if (max(ax, az) < 56) return max(ax, az) < 44 && laneDistance(ax, az) > 6 ? yard : dirt
  }
  return dry
}

/**
 * Baked 4-channel cover weights at (x, z) for the world-space soulLand shader:
 * x = Seireitei stone paving, y = avenue/ceremonial slabs, z = dirt lane, w = yard grass.
 */
function coverAt(x, z) {
  const r = hypot(x, z)
  const smooth = (v, a, b) => {
    const t = min(1, max(0, (v - a) / (b - a)))
    return t * t * (3 - 2 * t)
  }
  const paved = 1 - smooth(r, wall.r - 4, wall.r + 3)
  let ave = 0
  if (r < wall.r + 2) {
    if (r > hill.r + 2) {
      const cardinal = max(1 - smooth(abs(x), 8.5, 11.5), 1 - smooth(abs(z), 8.5, 11.5))
      ave = max(ave, cardinal)
    }
    const innerRing =
      smooth(r, hill.r + 1, hill.r + 5) * (1 - smooth(r, hill.r + 19, hill.r + 24))
    const outerRing = smooth(r, 246, 250) * (1 - smooth(r, 262, 266))
    const senk =
      (1 - smooth(abs(x - senkaimon.x), 5.5, 8.5)) *
      smooth(z, senkaimon.z + 36, senkaimon.z + 40) *
      (1 - smooth(z, senkaimon.z + 78, senkaimon.z + 86))
    ave = max(ave, innerRing, outerRing, senk)
  }

  let dirtW = 0
  let yardW = 0
  if (r > wall.r - 2) {
    const cardinalRoad = max(1 - smooth(abs(x), 7.5, 13.5), 1 - smooth(abs(z), 7.5, 13.5))
    const moatRoad = smooth(r, wall.r + 1, wall.r + 4) * (1 - smooth(r, wall.r + 18, wall.r + 26))
    dirtW = max(cardinalRoad, moatRoad)
    for (const d of districts) {
      const ax = abs(x - d.x),
        az = abs(z - d.z)
      if (ax > 58 || az > 58) continue
      const inOuter = 1 - smooth(max(ax, az), 48, 56)
      const inYard = 1 - smooth(max(ax, az), 38, 46)
      yardW = max(yardW, inYard)
      // Broad packed-earth crossings and worn approaches to all eight
      // doorways. Keep grassy verges instead of a single flat green lot.
      const path = laneDistance(ax, az)
      const lane = 1 - smooth(path, 3, 9)
      dirtW = max(dirtW, inOuter * (1 - inYard * 0.92), lane * inYard)
    }
    // Keep ring road clear right outside district intersections
    const ringLane = (rr) => smooth(r, rr - 58, rr - 54) * (1 - smooth(r, rr - 48, rr - 44))
    for (let j = 0; j < 5; j++) dirtW = max(dirtW, ringLane(500 + j * 120))
  }
  return [paved, ave, dirtW, yardW]
}

/** High-resolution ground sheet with cliff crags on Sōkyoku Hill & Senkaimon base. */
export function terrain(scene, material) {
  const n = 340
  const reach = edge + 140
  const g = new T.PlaneGeometry(2 * reach, 2 * reach, n, n)
  g.rotateX(-PI / 2)
  const pos = g.attributes.position
  const cover = new Float32Array(pos.count * 4)
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i)
    let y = ground(x, z)
    const r = hypot(x, z)
    // The close mesa has a watertight rock shell and paved cap. A coarse
    // seven-metre grid spanning the same rise cuts through it in bright
    // triangular sheets. Keep the ground under the shell at street level.
    if (r <= hill.r + 2) y = 0
    const pr = hypot(x - prison.x, z - prison.z)
    if (pr > prison.r + 10 && pr < prison.r + 24) {
      const ang = Math.atan2(z - prison.z, x - prison.x)
      y += sin(ang * 11 + pr * 0.2) * 0.7
    }
    // Gentle rolling outer meadow hills beyond the Rukongai districts
    y += foothill(x, z)
    pos.setY(i, y)
    const c = coverAt(x, z)
    cover[i * 4] = c[0]
    cover[i * 4 + 1] = c[1]
    cover[i * 4 + 2] = c[2]
    cover[i * 4 + 3] = c[3]
  }
  g.setAttribute('cover', new T.BufferAttribute(cover, 4))
  g.computeVertexNormals()
  // Split the index only. Shared vertex normals and cover keep every seam
  // identical, including the irregular silhouettes of the two hills.
  const group = new T.Group()
  const span = 68
  for (let row = 0; row < n; row += span) {
    for (let col = 0; col < n; col += span) {
      const tile = new T.BufferGeometry()
      for (const [key, data] of Object.entries(g.attributes)) tile.setAttribute(key, data)
      const indices = new Uint32Array(span * span * 6)
      for (let i = 0; i < span; i++) {
        const start = ((row + i) * n + col) * 6
        indices.set(g.index.array.subarray(start, start + span * 6), i * span * 6)
      }
      tile.setIndex(new T.BufferAttribute(indices, 1))
      const bounds = new T.Box3()
      const point = new T.Vector3()
      for (const index of indices) bounds.expandByPoint(point.fromBufferAttribute(pos, index))
      tile.boundingBox = bounds
      tile.boundingSphere = bounds.getBoundingSphere(new T.Sphere())
      const mesh = new T.Mesh(tile, material)
      mesh.name = 'Ground'
      mesh.receiveShadow = true
      group.add(mesh)
    }
  }
  scene.add(group)
  return group
}

/** Layered distant mountain horizon ring encircling Soul Society. */
export function mountains(scene) {
  const segs = 128,
    rings = 8
  const inner = 1140,
    outer = 2150
  const pos = []
  const idx = []
  for (let j = 0; j <= rings; j++) {
    const t = j / rings
    const r = inner + (outer - inner) * t
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * PI * 2
      const x = cos(a) * r
      const z = sin(a) * r
      pos.push(x, mountainHeight(a, t), z)
    }
  }
  for (let j = 0; j < rings; j++)
    for (let i = 0; i < segs; i++) {
      const a = j * (segs + 1) + i
      const b = a + 1
      const c = a + segs + 1
      const d = c + 1
      idx.push(a, b, c, b, d, c)
    }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  const mesh = new T.Mesh(g, horizonRange())
  mesh.name = 'Horizon ranges'
  scene.add(mesh)
  return mesh
}

/** Procedural Soul Society sky dome and subtle Shakonmaku spirit barrier dome. */
export function skyAndBarrier(scene, clock, sunDir) {
  const sky = new T.Mesh(new T.SphereGeometry(2350, 48, 28), soulSky(clock, sunDir))
  sky.renderOrder = 100
  sky.name = 'Soul Society sky'
  scene.add(sky)

  // Translucent Shakonmaku barrier rising cleanly from the Seireitei wall rim
  const domeGeo = new T.SphereGeometry(wall.r + 3, 64, 28, 0, PI * 2, 0, PI / 2)
  const dome = new T.Mesh(domeGeo, shakonmaku(clock))
  dome.position.set(0, 12, 0)
  dome.name = 'Shakonmaku barrier'
  scene.add(dome)
  return { sky, dome }
}

// The playable circle ends before the backdrop. A low luminous line marks
// the exact radius and the translucent bands fade in only on approach.
export function boundary(scene) {
  const group = new T.Group()
  const veil = new T.MeshBasicMaterial({
    color: 0x8befff, transparent: true, depthWrite: false, side: T.DoubleSide,
    blending: T.AdditiveBlending,
  })
  veil.forceSinglePass = true
  const bands = new T.MeshBasicMaterial({
    color: 0xc4faff, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
  })
  const shell = new T.Mesh(new T.CylinderGeometry(edge, edge, 190, 768, 1, true), veil)
  shell.position.y = 95
  group.add(shell)
  for (const y of [0.14, 1.6, 180]) {
    const line = new T.Mesh(new T.TorusGeometry(edge, y === 1.6 ? 0.035 : 0.12, 5, 768), bands)
    line.rotation.x = Math.PI / 2
    line.position.y = y
    group.add(line)
  }
  scene.add(group)
  return (distance) => {
    group.visible = distance < 120
    bands.opacity = 1 - T.MathUtils.smoothstep(distance, 15, 120)
    veil.opacity = 0.16 * (1 - T.MathUtils.smoothstep(distance, 0, 45))
  }
}
