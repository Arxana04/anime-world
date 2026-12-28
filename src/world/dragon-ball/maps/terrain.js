import { pier, overPier } from './island.js'
import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { noise, smooth, random } from '../../../shared/terrain-math.js'
import { grain } from '../../black-clover/maps/surface-nodes.js'

import { campus, bridge, onBridge, streetY } from './district.js'
const { hypot, abs, max, sin, cos } = Math
const rng = random(906)
export const mountains = []
for (let i = 0; i < 125; i++) {
  const x = rng() * 550 - 275,
    z = rng() * 355 - 248
  if (
    abs(x) < 30 ||
    hypot(x + 175, z + 20) < 87 ||
    hypot(x - 145, z) < 38 ||
    hypot(x + 160, z + 185) < 50 ||
    hypot(x - 190, z + 214) < 78 ||
    hypot(x - 151, z + 108) < 32
  )
    continue
  mountains.push([x, z, 8 + rng() * 20, 9 + rng() ** 2 * 52])
}
const islands = [
  [0, -45, 151, 177, 4],
  [-175, -24, 128, 134, 6],
  [145, -31, 122, 125, 7],
  [151, -108, 121, 98, 7],
  [-160, -186, 100, 94, 8],
  [-170, 180, 79, 60, 3],
  [178, 170, 33, 24, 2.3],
  [190, -214, 97, 72, 4],
  [-32, 243, 43, 28, 3],
  [91, 241, 29, 19, 2.4],
  [-252, 89, 38, 41, 3],
  [-74, -252, 36, 28, 4],
]
const half = 352,
  step = 2,
  count = (half * 2) / step + 1
const heights = new Float32Array(count * count).fill(-8)
for (let j = 0; j < count; j++)
  for (let i = 0; i < count; i++) {
    const x = i * step - half,
      z = j * step - half
    const ripple = noise(x * 0.044, z * 0.044) * 0.105 + noise(x * 0.14, z * 0.14) * 0.027
    let y = -8
    for (const [a, b, w, d, h] of islands) {
      const u = abs(x - a) / w,
        v = abs(z - b) / d
      if (u > 1.37 || v > 1.37) continue
      y = max(y, h - (h + 8) * smooth(hypot(u, v) + ripple, 0.73, 1.24))
    }
    heights[j * count + i] = y
  }
for (const [x, z, r, h] of mountains) {
  for (
    let j = Math.max(0, Math.floor((z - r + half) / step));
    j < count && j * step - half < z + r;
    j++
  )
    for (
      let i = Math.max(0, Math.floor((x - r + half) / step));
      i < count && i * step - half < x + r;
      i++
    ) {
      const a = i * step - half,
        b = j * step - half,
        idx = j * count + i
      if (heights[idx] < 1) continue
      const m = hypot(a - x, (b - z) * 1.09) / r + 0.063 * noise(a * 0.21, b * 0.21)
      const emerald = a < 85 || b > -42
      const rise = emerald ? 1 - smooth(m, 0.08, 1) : 1 - smooth(m, 0.51, 0.89)
      heights[idx] = max(heights[idx], 4 + rise * h)
    }
}
// One shared diagonal per quad. The flight controller samples this same plane.
export function terrain(x, z) {
  const a = (x + half) / step,
    b = (z + half) / step,
    i = Math.floor(a),
    j = Math.floor(b)
  if (i < 0 || j < 0 || i >= count - 1 || j >= count - 1) return -8
  const k = j * count + i,
    u = a - i,
    v = b - j
  if (u + v <= 1) return heights[k] * (1 - u - v) + heights[k + 1] * u + heights[k + count] * v
  return (
    heights[k + count + 1] * (u + v - 1) + heights[k + 1] * (1 - v) + heights[k + count] * (1 - u)
  )
}
// Compute normals across the complete field before splitting it for frustum
// culling. A shared edge has bit-identical normals on both sides. The small
// local indices also avoid sending the whole archipelago through the GPU.
export function* landTiles() {
  const grid = new T.PlaneGeometry(half * 2, half * 2, count - 1, count - 1).rotateX(-Math.PI / 2)
  for (let i = 0; i < heights.length; i++) grid.attributes.position.setY(i, heights[i])
  grid.computeVertexNormals()
  const size = 64
  for (let z = 0; z < count - 1; z += size) {
    const d = Math.min(size, count - 1 - z)
    for (let x = 0; x < count - 1; x += size) {
      const w = Math.min(size, count - 1 - x)
      const chunk = new T.PlaneGeometry(w * step, d * step, w, d)
      chunk.deleteAttribute('uv')
      for (const name of ['position', 'normal']) {
        const src = grid.attributes[name].array
        for (let j = 0; j <= d; j++) {
          const start = 3 * ((z + j) * count + x)
          chunk.attributes[name].array.set(
            src.subarray(start, start + 3 * (w + 1)),
            j * 3 * (w + 1),
          )
        }
      }
      yield chunk
    }
  }
}
export function landscape(scene, clock) {
  const field = new T.MeshStandardNodeMaterial({ roughness: 0.88 })
  const p = N.positionWorld
  const grit = N.texture(grain(), p.xz.add(p.y.mul(0.6)).mul(0.24)).r
  const weather = N.texture(grain(), p.xz.mul(0.012)).r
  const strata = N.sin(p.y.mul(2.77).add(weather.mul(4))).mul(0.08)
  const sand = N.mix(N.color(0x70ab9f), N.color(0xfed78b), N.smoothstep(-5, 0, p.y))
  const desert = N.smoothstep(66, 102, p.x)
    .mul(N.smoothstep(39, 70, p.z.negate()))
    .mul(N.smoothstep(151, 176, p.z.negate()).oneMinus())
  const blue = N.smoothstep(155, 185, p.z.negate()).mul(N.smoothstep(79, 115, p.x))
  const lawn = N.mix(N.mix(N.color(0x85c54e), N.color(0xf4af60), desert), N.color(0x36c4c1), blue)
  const rock = N.mix(N.color(0xc18247), N.color(0xb85532), desert).mul(strata.add(0.92))
  const top = N.mix(rock, lawn, N.smoothstep(0.54, 0.86, N.normalWorldGeometry.y))
  // The retreat has a narrower grass core than the main islands. Shore
  // sand wraps the house and the land end of the timber jetty.
  const retreat = N.length(p.xz.sub(N.vec2(178, 170)).div(N.vec2(27, 19)))
  const strand = N.smoothstep(0.44, 0.75, retreat.add(weather.mul(0.24))).mul(
    N.smoothstep(1.25, 1.85, retreat).oneMinus(),
  )
  field.colorNode = N.mix(
    sand,
    top,
    N.smoothstep(0.5, 2.1, p.y.add(weather)).mul(strand.oneMinus()),
  ).mul(grit.mul(0.24).add(weather.mul(0.36)).add(0.71))
  for (const tile of landTiles()) {
    const land = new T.Mesh(tile, field)
    land.receiveShadow = true
    land.userData.fixedBatch = true
    land.renderOrder = 2
    scene.add(land)
  }
  // Continue the seabed below the transparent ocean after the chart edge.
  // At y=-8 all four borders of the sampled terrain are level.
  const bed = new T.Mesh(new T.PlaneGeometry(3500, 3500).rotateX(-Math.PI / 2), field)
  bed.position.y = -8.02
  bed.renderOrder = 3
  scene.add(bed)
  const time = N.reference('value', 'float', clock)
  const waves = N.texture(grain(), p.xz.mul(0.021).add(time.mul(0.018))).r
  const glint = N.sin(p.x.mul(0.92).add(p.z.mul(2.13)).add(time.mul(2.18)).add(waves.mul(6)))
  const sea = new T.MeshStandardNodeMaterial({
    transparent: true,
    opacity: 0.73,
    roughness: 0.26,
    depthWrite: false,
  })
  const cyan = N.mix(N.color(0x128ab9), N.color(0x37e2d5), waves.mul(0.71))
  sea.colorNode = cyan
  sea.emissiveNode = N.vec3(0.45, 0.94, 1).mul(
    N.smoothstep(0.965, 1, glint)
      .mul(N.smoothstep(0.63, 0.92, waves))
      .mul(0.61)
      .add(0.082),
  )
  sea.normalNode = N.normalize(N.normalView.add(N.vec3(glint.mul(0.07), waves.mul(0.14), 0)))
  const water = new T.Mesh(new T.PlaneGeometry(3000, 3000).rotateX(-Math.PI / 2), sea)
  water.receiveShadow = true
  scene.add(water)
  const sky = new T.MeshBasicNodeMaterial({ side: T.BackSide, fog: false, depthWrite: false })
  const d = N.positionWorld.sub(N.cameraPosition).normalize()
  const a = d.xz.div(d.y.max(0.022)).mul(0.019).add(time.mul(0.00041))
  const clouds = N.texture(grain(), a)
    .r.mul(0.68)
    .add(N.texture(grain(), a.mul(2.77)).r.mul(0.32))
  const skyTint = N.mix(N.color(0xfff0bd), N.color(0x198de4), N.smoothstep(-0.18, 0.33, d.y))
  sky.colorNode = N.mix(
    skyTint,
    N.color(0xfffdf3),
    N.smoothstep(0.64, 0.72, clouds).mul(N.smoothstep(0.02, 0.23, d.y)),
  )
  const vault = new T.Mesh(new T.SphereGeometry(530, 32, 20), sky)
  vault.userData.realmSky=true
  vault.renderOrder = 10
  scene.add(vault)
  return (camera) => {
    vault.position.copy(camera.position)
    water.position.set(camera.position.x, 0, camera.position.z)
    bed.position.set(camera.position.x, -8.02, camera.position.z)
  }
}
export function drawMap(ctx) {
  ctx.fillStyle = '#45b5cf'
  ctx.fillRect(-1000, -1000, 2000, 2000)
  for (let x = -half; x < half; x += 4)
    for (let z = -half; z < half; z += 4) {
      const h = terrain(x, z)
      if (h <= 0) continue
      ctx.fillStyle =
        h < 1.5 ? '#f9d793' : h > 10 ? '#94643e' : x > 80 && z < -40 ? '#d4a054' : '#85b759'
      ctx.fillRect(x, z, 4, 4)
    }
}
export const path = Array.from({ length: 87 }, (_, i) => [
  sin(i * 0.11) * 22 + sin(i * 0.32) * 3,
  // Keep the two end scales clear of the court and the planet lawn.
  // The 6 cm reveal also puts both gold inlays clear of the turf.
  132.06 + (31.88 * i) / 86,
  -92 - i * 2,
])
export const platforms = [
  [0, -64, 31, 132],
  [0, -64, 14, 63],
  [0, -287, 25, 164],
  ...path.map(([x, y, z]) => [x, z, 3.3, y]),
]
export function floor(x, z, y = Infinity) {
  let h = terrain(x, z)
  if (abs(x + 175) < 71 && abs(z + 20) < 56) {
    const u = abs(x + 175),
      v = abs(z + 20)
    if ((u <= 9.44 && z >= -40.5) || v <= 9.44)
      h = streetY + ((u <= 6 && z >= -40.5) || v <= 6 ? 0.04 : 0.138)
  }
  if (abs(x + 160) <= 24 && abs(z + 186) <= 22)
    h = abs(x + 160) < 4.75 && abs(z + 183) < 18.9 ? 8.074 : 8.05
  if (y >= pier.base && overPier(x, z)) h = pier.top
  if (y >= bridge.base && onBridge(x, z)) h = bridge.deck
  if (abs(x - campus.x) < 16 && hypot(x - campus.x, z - campus.z) < campus.radius)
    h = streetY + 0.08
  if (z < -30 && abs(x) < 34)
    for (const [a, b, r, t] of platforms)
      if (y + 0.55 >= t && t > h && hypot(x - a, z - b) < r) h = t
  if (abs(x + 170) <= 16 && abs(z - 180) <= 16) h = 3.35
  return h
}
export const angle = (i) => [sin(i), cos(i)]

// The mesh and the flight boundary follow the same radial cross sections.

const bowl = (r) => [
  [0, -r * 0.78],
  [r * 0.31, -r * 0.69],
  [r * 0.62, -r * 0.56],
  [r * 0.83, -r * 0.36],
  [r * 0.97, -r * 0.14],
  [r, -0.93],
  [r, 0],
  [0, 0],
]
export const profiles = {
  3.3: [
    [0, -1.37],
    [2, -1],
    [3.24, -0.36],
    [3.32, 0],
    [0, 0],
  ],
  25: [
    [0, -23],
    [9, -21],
    [17, -15],
    [23, -8],
    [25, 0],
    [0, 0],
  ],
  14: bowl(14),
  31: bowl(31),
}
export function underside(x, z, y) {
  if (z >= -30 || abs(x) >= 34) return Infinity
  let nearest = Infinity
  for (const [a, b, r, top] of platforms) {
    // Adjacent scales overlap. Allow the same climb up their lips as floor().
    if (y + 0.55 >= top || abs(z - b) >= r) continue
    const d = hypot(x - a, z - b)
    if (d >= r) continue
    const profile = profiles[r]
    for (let i = 1; i < profile.length; i++) {
      const [to, h] = profile[i]
      if (d > to) continue
      const [from, lo] = profile[i - 1]
      nearest = Math.min(nearest, top + lo + ((h - lo) * (d - from)) / (to - from))
      break
    }
  }
  return nearest
}
