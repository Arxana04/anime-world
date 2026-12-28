import { shell, furniture } from './farmhouse.js'
import { random } from '../../../shared/terrain-math.js'

import { bridges, bridgeBarrier, outdoorFloor, span, terrain } from './coast.js'
export { bridges }
const { abs, hypot, PI } = Math
export const half = 215

export const stops = [
  ['village', 'Cedar Hollow', 0, 23, 0],
  ['high', 'Tokyo Jujutsu High', 0, -48, 0],
  ['grove', 'Exchange Event Forest', -28, -29, 0],
  ['tombs', 'Tombs of the Star Corridor', 0, -94, 0],
  ['kyoto', 'Kyoto Jujutsu High', -84, 15, 0],
  ['estate', 'Zenin Estate', -84, 81, 0],
  ['bridge', 'Yasohachi Bridge', 32, 12, -PI / 2],
  ['shibuya', 'Shibuya Crossing', 102, 24, 0],
  ['station', 'Shibuya Station', 102, 1, 0, -0.07],
  ['colony', 'Tokyo No. 1 Colony', 102, -53, 0],
  ['shinjuku', 'Shinjuku Skyline', 102, -100, 0, -0.35],
  ['sendai', 'Sendai Colony', -84, -54, 0],
  ['centre', 'Juvenile Detention Centre', 102, 83, 0],
  ['beach', 'Okinawa Shore', 0, 95, PI, 0.16],
  ['marine', 'Okinawa · Aquarium', -126, 84, 0, -0.09],
  ['beacon', 'Tokashiki · Harbor light', -60, 99, PI, 0.04],
  ['lookout', 'Western headland', -160, 54, PI / 2, 0.13],
  ['gate', 'Realm Gate', 0, 42, 0],
]
export const nearest = (x, z) =>
  stops.reduce((a, b) => (hypot(a[2] - x, a[3] - z) <= hypot(b[2] - x, b[3] - z) ? a : b))
export const plots = [{ x: 0, z: 0, yaw: 0 }]
for (const x of [-31, -16, 16, 31]) {
  plots.push({ x, z: 0, yaw: 0 }, { x, z: 24, yaw: PI })
}
export const blocks = []
function solid(x, z, w, d, h = 6) {
  blocks.push({ x, z, w, d, h })
}
for (const house of plots) {
  const s = house.yaw ? -1 : 1
  for (const [x, z, w, d] of shell) solid(house.x + x * s, house.z + z * s, w, d)
  for (const [x, z, w, d] of furniture) solid(house.x + x * s, house.z + z * s, w, d, 0.95)
  for (const x of [-4.82, 4.82]) solid(house.x + x, house.z + s * 4.84, 0.18, 0.18, 3)
}
export const halls = [
  [0, -79, 24, 12, 2],
  [-20, -70, 10, 17, 1],
  [20, -70, 10, 17, 1],
  [-84, -14, 25, 11, 3],
  [-104, -5, 10, 15, 1],
  [-64, -5, 10, 15, 1],
  [-84, 52, 23, 11, 1],
  [-102, 62, 9, 16, 1],
  [-66, 62, 9, 16, 1],
]
for (const [x, z, w, d, n] of halls) solid(x, z, w + 0.45, d + 0.45, n * 4 + 4)
export const arches = [
  [0, -55],
  [-84, 5],
  [-84, 72],
  [0, -99],
  [-28, -35],
]
for (const [x, z] of arches) for (const s of [-1, 1]) solid(x + s * 3, z, 0.56, 0.56)
export const towers = []
const rand = random(610)
function tower(x, z, w, d, h, type = 'office') {
  towers.push({ x, z, w, d, h, type })
  if (type === 'platform') {
    solid(x + 3.25, z - 4.5, 21.5, 3, h)
    for (const u of [89.42, 94.58]) solid(u, -15.5, 0.16, 5, 1.18)
    solid(92, -17.84, 6, 0.32, 4)
    for (const s of [-1, 1]) {
      solid(x + s * 13.8, z, 0.4, d, h)
      solid(x + s * 8.5, z + 6, 11, 0.48, h)
      solid(x + s * 6, z + 1, 0.6, 0.6, 4)
    }
  } else {
    solid(x, z, w, d, h)
    // Keep the collision face at the visible columns and the detention doors.
    for (const s of [-1, 1]) {
      if (type === 'station' || type === 'court') {
        for (const turn of [false, true]) {
          const span = turn ? d : w
          for (let u = -span / 2 + 1; u <= span / 2 - 1; u += 3)
            solid(
              x + s * (turn ? w / 2 + 0.31 : u),
              z + s * (turn ? -u : d / 2 + 0.31),
              turn ? 0.65 : 0.5,
              turn ? 0.5 : 0.65,
              4,
            )
        }
      } else if (type === 'prison') solid(x, z + s * (d / 2 + 0.25), 5.2, 0.58, 3.5)
    }
  }
}
tower(102, -12, 28, 12, 9, 'platform')
for (const s of [-1, 1]) tower(102 + s * 9, -132, 13, 12, 69, 'spire')
export const planters = []
for (const x of [87.75, 98.35, 105.65, 116.25]) {
  for (const z of [-117.2, -105.6]) {
    planters.push([x, z])
    solid(x, z, 1.86, 4.59, 1.18)
    solid(x, z, 0.21, 0.21, 5.62)
  }
}
tower(102, -83, 31, 18, 22, 'court')
tower(102, 54, 33, 13, 12, 'prison')
for (const side of [-1, 1]) {
  for (const z of [-94, -74, -45, -25, -5, 29, 52, 66]) {
    if (z === 52 || z === 66) tower(102 + side * 24, z, 10, 12, 7, 'prison')
    else tower(102 + side * 25, z, 15, 15, 23 + Math.floor(8 * rand()) * 4)
  }
  for (const z of [-99, -75, -42, -26, 0, 31, 58])
    tower(102 + side * 38, z, 8, 14, 32 + rand() * 39)
  for (const z of [-85, -66, -47]) tower(-84 + side * 23, z, 13, 15, 13 + rand() * 13)
}
tower(-84, -83, 24, 10, 11, 'station')
tower(-126, 63, 30, 20, 10, 'aquarium')
export const well = [9, 10]
solid(...well, 2.3, 2.3, 2.8)
export const bellSite = [0, -15]
solid(...bellSite, 2.7, 1.2, 3)
solid(0, -111.31, 11, 8.38, 9)
export const poles = []
for (const z of [7, 17])
  for (let x = -39; x < 40; x += 16) {
    poles.push([x, z])
    solid(x, z, 0.25, 0.25, 9)
  }
solid(-60, 129, 3.08, 3.08, 10)
for (const s of [-1, 1]) {
  for (const z of [100, 106, 112, 118]) solid(-60 + s * 2.02, z, 0.38, 0.38, 0.56)
  solid(-178, 54 + s * 4, 12, 0.16, 1.25)
}
solid(-184, 54, 0.16, 8, 1.25)
export const streetExit = { x: 118, z: 15, w: 3.56, d: 2.64 }
export const harajuku = { x: 112, z: -56, w: 3.56, d: 2.64 }
export const upperGates = [
  {
    id: 'avenue-gate',
    x: 86,
    z: 17,
    w: 3.56,
    d: 2.64,
    jp: '井の頭線 アベニュー口',
    name: 'Inokashira · Avenue Gate',
    accent: 0x398bc8,
    branch: 'avenue',
  },
  {
    id: 'south-gate',
    x: 112,
    z: 34,
    w: 3.56,
    d: 2.64,
    jp: '新南改札',
    name: 'JR · New South Gate',
    accent: 0x43ac57,
    branch: 'hikarie',
  },
]
export const exits = [streetExit, harajuku, ...upperGates]
for (const exit of exits) solid(exit.x, exit.z, exit.w, exit.d, 3.4)
export const signals = []
for (const s of [-1, 1])
  for (const t of [-1, 1]) {
    signals.push([102 + s * 13.5, 12 + t * 10, s])
    solid(102 + s * 13.5, 12 + t * 10, 0.2, 0.2, 5)
  }
export const lamps = []
for (const x of [0, -84])
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) {
      const z = (x === 0 ? -58 : 2) - i * 4.2
      lamps.push([x + s * 4, z])
      solid(x + s * 4, z, 0.65, 0.65, 2.1)
    }
const palmSeed = random(116)
export const palms = [-32, -22, -14, 12, 22, 31].map((x) => [x, 91 + palmSeed() * 4, 0.95])
for (const [x, z] of palms) solid(x, z, 0.55, 0.55, 7)
for (const s of [-1, 1]) solid(-28 + s * 4, -44, 0.32, 0.4, 2.6)
export const woods = []
// The training forest encloses a narrow clear route on the gate axis.
for (const side of [-1, 1])
  for (let i = 0; i < 8; i++) {
    const x = -28 + side * (5.2 + 2 * rand()),
      z = -20 - i * 4.4
    woods.push([x, z, 0.8 + rand() * 0.39])
    solid(x, z, 0.6, 0.6, 10)
  }
for (let i = 0; i < 470; i++) {
  const x = rand() * 188 - 141,
    z = rand() * 210 - 117
  if (
    z > 89 ||
    x > 35 ||
    abs(x) < 6 ||
    abs(x + 84) < 7 ||
    abs(x + 28) < 3 ||
    bridges.some((v) => abs(z - v) < 7) ||
    (abs(x) < 38 && z > -19 && z < 34) ||
    blocks.some((o) => abs(o.x - x) < o.w / 2 + 3 && abs(o.z - z) < o.d / 2 + 3) ||
    stops.some((s) => hypot(s[2] - x, s[3] - z) < 4)
  )
    continue
  const scale = 0.52 + 0.58 * rand()
  woods.push([x, z, scale])
  solid(x, z, 0.58 * scale, 0.58 * scale, 10)
}
// Keep the viewpoints, river and the approaches from the old border clear.
export const headlands = []
const shoreRand = random(2261)
for (let i = 0; i < 480; i++) {
  const side = i % 3
  const x = side === 0 ? shoreRand() * 338 - 169 : (side === 1 ? -1 : 1) * (150 + shoreRand() * 28)
  const z = side === 0 ? -141 - shoreRand() * 25 : -138 + shoreRand() * 224
  if (
    abs(z - 54) < 7 ||
    abs(z - 67) < 1.4 ||
    abs(x - 30) < 2 ||
    abs(x - 45) < 14 ||
    abs(z - 60) < 1.4
  )
    continue
  const y = terrain(x, z)
  if (y < 0.05) continue
  const scale = 0.36 + shoreRand() * 0.92
  headlands.push([x, z, scale, y - 0.18])
  solid(x, z, 0.53 * scale, 0.53 * scale, 9 * scale)
}
const cells = new Map()
const key = (x, z) => Math.floor(x / 8) * 100 + Math.floor(z / 8)
for (const o of blocks) {
  for (let i = Math.floor((o.x - o.w / 2 - 1) / 8); i <= Math.floor((o.x + o.w / 2 + 1) / 8); i++)
    for (
      let j = Math.floor((o.z - o.d / 2 - 1) / 8);
      j <= Math.floor((o.z + o.d / 2 + 1) / 8);
      j++
    ) {
      const id = i * 100 + j
      if (!cells.has(id)) cells.set(id, [])
      cells.get(id).push(o)
    }
}
export function topAt(x, z, pad = 0.32, under = false) {
  let height = bridgeBarrier(x, z, pad, under)
  for (const o of cells.get(key(x, z)) ?? [])
    if (abs(o.x - x) < o.w / 2 + pad && abs(o.z - z) < o.d / 2 + pad) height = Math.max(height, o.h)
  return height
}
export function blocked(x, z, pad = 0.32, under = false) {
  return topAt(x, z, pad, under) > 0
}
export function slide(x, z, dx, dz) {
  const steps = Math.ceil(hypot(dx, dz) / 0.14)
  for (let i = 0; i < steps; i++) {
    if (!blocked(x + dx / steps, z)) x += dx / steps
    if (!blocked(x, z + dz / steps)) z += dz / steps
  }
  return [x, z]
}
export function footing(x, z, under = false) {
  if (z > 96 || z < -140 || abs(x) > 146 || abs(x - 45) < 7 || (abs(x - 45) < 13 && span(z)))
    return outdoorFloor(x, z, under)
  if (abs(x) < 2.8 && z <= -58 && z >= -72.9)
    return Math.min(4, 1 + Math.floor((-58 - z) / 0.44)) * 0.14
  for (const p of plots) {
    const u = abs(x - p.x),
      v = (z - p.z) * (p.yaw ? -1 : 1)
    if (u <= 5 && v >= -4 && v <= 5) return 0.35
    if (u < 1 && v > 5 && v < 5.7) return v < 5.27 ? 0.3 : 0.16
    if (u < 5 && v > 5 && v < 5.36) return 0.18
  }
  return 0
}
