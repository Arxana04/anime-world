import { pier, moorings, overPier } from './island.js'
import { random } from '../../../shared/terrain-math.js'
import { floor, terrain, path, underside } from './terrain.js'
import {
  campus,
  bridge,
  signals,
  lights,
  benches,
  streetY,
  capHeight,
  onBridge,
  underCampusRoof,
} from './district.js'
const { PI, hypot, abs, max } = Math
export const stops = [
  ['valley', 'Palm Valley', 0, 30, 0, -0.12],
  ['pillar', 'Sacred Land of Korin', 0, -44, 0, -0.23, 4],
  ['korin', 'Korin Tower', 0, -53, 0, 0.12, 63],
  ['lookout', 'The Lookout', 0, -40, 0, 0.045],
  ['snake', 'Snake Way', 0, -92, -0.81, 0.17],
  ['planet', 'King Kai’s Planet', 0, -267, 0, 0.025],
  ['west', 'West City', -175, 32, 0, -0.2],
  ['capsule', 'Capsule District', -175, -26, 0, -0.1],
  ['paozu', 'Mount Paozu', 145, 16, 0, 0.05],
  ['tournament', 'World Tournament', -170, 198, 0, 0.07],
  ['island', 'Kame Island', 178, 182, 0, 0.07],
  ['ravine', 'Red Ribbon Ravine', -160, -162, 0, -0.04],
  ['namek', 'Namek Lagoon', 190, -197, 0, 0.024],
  ['wastes', 'Rocky Wastelands', 151, -89, 0, 0.04],
  ['canopy', 'Sky Grove', -32, 253, 0, 0.08],
]
export const portal = { x: 0, y: 4, z: 44, yaw: PI }
export { people } from '../character/residents.js'
export const links = [
  [0, -53, 'Ride to the tower', 'korin', 4],
  [0, -57, 'Ascend to the Lookout', 'lookout', 63],
  [0, -71, 'Descend to Palm Valley', 'pillar', 63],
  [0, -46, 'Descend to Korin Tower', 'korin', 132],
  [9, -78, 'Enter Snake Way', 'snake', 132],
  [0, -273, 'Return to the Lookout', 'lookout', 164],
  [-175, 24, 'Shuttle to the tournament', 'tournament'],
  [-170, 202, 'Shuttle to West City', 'west'],
  [185, 178, 'Sail to Namek Lagoon', 'namek'],
  [195, -201, 'Sail to Kame Island', 'island'],
  [0, 14, 'Travel to West City', 'west'],
  [-175, -36, 'Return to Palm Valley', 'valley'],
]
export const scenery = []
const cells = new Map()
const key = (x, z) => Math.floor(x / 16) * 1000 + Math.floor(z / 16)
function solid(x, y, z, w, d, h, round = false, clearance = 2.1, kind) {
  for (let i = Math.floor((x - w / 2 - 2) / 16); i <= Math.floor((x + w / 2 + 2) / 16); i++)
    for (let j = Math.floor((z - d / 2 - 2) / 16); j <= Math.floor((z + d / 2 + 2) / 16); j++) {
      const cell = i * 1000 + j
      if (!cells.has(cell)) cells.set(cell, [])
      cells.get(cell).push({ x, y, z, w, d, h, round, clearance, kind })
    }
}
// Feet may be below a roof or on its upper surface. In particular the
// tower has both a walkable platform and a tiled roof underneath the Lookout.
function pavilion(x, z) {
  if (abs(x) > 15 || abs(z + 68) > 18) return
  const r = hypot(x, z + 64)
  if (r < 12) {
    const h = r > 6 ? 69.13 + ((12 - r) * 3.27) / 6 : 73.5 - (r * 1.1) / 6
    return [68.83, h]
  }
}
function court(x, z) {
  if (abs(x) <= 5.65 && abs(z + 77) <= 7.13) {
    const r = hypot(x, z + 78) / 5.175
    return [137, r >= 1 ? 137.83 : 139.18 + 3.7 * Math.sqrt(1 - r * r)]
  }
  if (abs(z + 69) < 0.63 && abs(x) >= 3.42 && abs(x) < 14.58) return [136.4, 137.08]
}
function roofAt(x, z, y) {
  if (y > 129) return court(x, z)
  if (y > 60 && y < 80) return pavilion(x, z)
}
export function obstacle(x, z, pad = 0.32, y = Infinity) {
  const roof = roofAt(x, z, y)
  let top = roof && y >= roof[0] ? roof[1] : -Infinity
  for (const a of cells.get(key(x, z)) ?? []) {
    if (y < a.y - a.clearance) continue
    const u = abs(x - a.x),
      v = abs(z - a.z)
    if (a.round) {
      const r = a.w / 2,
        distance = hypot(u, v)
      if (distance >= r + pad) continue
      if (a.kind === 'bunker') {
        const roof =
          distance < 3.13
            ? 7 + Math.sqrt(3.13 * 3.13 - distance * distance)
            : 7 - Math.max(0, Math.min(1, (distance - 4.43) / 0.57))
        top = max(top, a.y + roof)
        continue
      }
      if (a.kind === 'pod') {
        top = max(top, a.y + 1.85 + 4.6 * Math.sqrt(Math.max(0, 1 - (distance * distance) / 16)))
        continue
      }
      if (a.kind === 'tower' || a.kind === 'lab') {
        if (a.kind === 'lab' && y < a.y + underCampusRoof(u, z - a.z)) {
          if (distance < r - 0.36 - pad || (u < campus.door - pad && z > a.z)) continue
        }
        top = max(top, a.y + capHeight(r, a.h, distance))
        continue
      }
    } else if (u >= a.w / 2 + pad || v >= a.d / 2 + pad) continue
    if (a.kind === 'gable' || a.kind === 'dormer') {
      const slope =
        a.kind === 'gable' ? 2.45 * Math.min(1, v / (a.d / 2)) : 0.77 * Math.min(1, u / 1.06)
      top = max(top, a.y + a.h - slope)
    } else top = max(top, a.y + a.h)
  }
  return top
}
const interiors = []
export function ceiling(x, z, y) {
  let roof = underside(x, z, y)
  if (y < pier.base && overPier(x, z)) roof = Math.min(roof, pier.base)
  if (y < 15 && abs(x + 160) < 7.5 && abs(z + 177) < 1.15) roof = Math.min(roof, 15)
  if (y < bridge.base && onBridge(x, z)) roof = Math.min(roof, bridge.base)
  if (abs(x - campus.x) < 17 && abs(z - campus.z) < 17) {
    const u = abs(x - campus.x),
      v = z - campus.z
    const base = streetY + underCampusRoof(u, v)
    if (y < base && (hypot(u, v) < campus.radius || (u <= campus.door && v >= 14 && v < 16.45)))
      roof = Math.min(roof, base)
  }
  const cover = roofAt(x, z, y)
  if (cover && y < cover[0]) roof = Math.min(roof, cover[0])
  for (const room of interiors)
    if (y < room.top && Math.abs(x - room.x) < room.w / 2 && Math.abs(z - room.z) < room.d / 2)
      roof = Math.min(roof, room.base)
  return roof
}
function put(kind, x, y, z, w, d, h, round = false) {
  scenery.push({ kind, x, y, z, w, d, h })
  if (kind === 'cottage' || kind === 'dojo' || kind === 'lodge') {
    const wallHeight = kind === 'lodge' ? h : kind === 'dojo' ? 4.5 : 4
    for (const s of [-1, 1]) {
      solid(x + s * (w / 2 - 0.12), y, z, 0.24, d, wallHeight)
      solid(x + s * (w / 4 + 0.6), y, z + d / 2 - 0.12, w / 2 - 1.2, 0.24, wallHeight)
      solid(x + s * (w / 2 - 1.33), y, z, 1.35, d - 2.7, 1.1)
    }
    solid(x, y, z - d / 2 + 0.12, w, 0.24, wallHeight)
    const base = y + (kind === 'dojo' ? 4.37 : 3.87)
    interiors.push({ x, z, w, d, base, top: y + h })
    solid(x, base, z, w, d, y + h - base, false, 0, kind === 'lodge' ? 'lodge' : 'gable')
    if (kind === 'cottage') solid(x, y + 4.36, z + 1.84, 2.12, 2.06, 2.15, false, 0, 'dormer')
    if (kind !== 'lodge') solid(x - w * 0.29, y + wallHeight, z, 0.94, 0.94, 3.23, false, 0)
  } else if (w) {
    solid(x, y, z, w, d, h, round, 2.1, kind)
    if (kind === 'tower') solid(x, y + h, z, 0.25, 0.25, 4.18, true)
  }
}
const palm = (x, y, z) => put('palm', x, y, z, 0.62, 0.62, 6, true)
put('column', 0, 4, -64, 4, 4, 59, true)
put('terrace', 0, 63, -64)
put('temple', 0, 132, -64)
put('planet', 0, 164, -287)
solid(8, 164, -288, 2.6, 4.3, 1.97)
put('avenue', 0, 4, 0)
put('grove', -32, 3, 243)
for (const s of [-1, 1]) {
  for (let j = 0; j < 5; j++) solid(s * 4.4, 4, 24 - j * 17, 0.62, 0.62, 2.22)
  solid(-32 + s * 4.1, 3, 248, 0.61, 0.61, 5)
}
for (let i = 0; i < 20; i++) {
  const a = (i * PI) / 10
  solid(151 + Math.sin(a) * 9, 7, -108 + Math.cos(a) * 9, 2.68, 2.68, 1.44, true)
}
for (const [x, y, z] of path) put('scale', x, y, z)
for (const s of [-1, 1]) {
  for (const z of [29, 18, 7, -4, -15, -26, -37, -48]) palm(s * 8, 4, z)
  for (const z of [-45, -54, -63, -72, -81]) palm(s * 13, 132, z)
  for (const z of [-56, -64, -72]) solid(s * 7, 63, z, 0.86, 0.86, 6, true)
  for (const z of [-72, -77, -82]) solid(s * 3.8, 132, z, 0.68, 0.68, 5)
  for (let i = 0; i < 4; i++) solid(s * (4.2 + i * 2.9), 132, -69, 0.54, 0.54, 4.4)
  put('dome', 15 * s, 132, -73, 6, 6, 6.4, true)
  put('dome', s * 8, 4, -8, 6, 6, 6.4, true)
}
solid(0, 132, -83, 11, 2, 7)
put('lodge', -5, 164, -293, 9, 8, 7)
put('cottage', 178, 2.3, 167, 8, 6, 6.6)
put('pier', pier.x, pier.top, pier.z)
for (const s of [-1, 1])
  for (const dz of moorings)
    solid(
      pier.x + s * 1.63,
      -8.38,
      pier.z + dz,
      0.36,
      0.36,
      10.8 + (dz === moorings.at(-1) ? 1.42 : 0.97),
      true,
    )
solid(-160, 15, -177, 15, 2.3, 2.5, false, 0)
put('dojo', 145, 7, 0, 11, 8, 7)
put('stadium', -170, 3, 180)
put('dojo', -170, 3, 155, 21, 9, 8)
for (const s of [-1, 1]) {
  solid(-170 + s * 22, 3, 180, 8, 35, 5)
  for (let i = 0; i < 6; i++) palm(-170 + s * 29, 3, 159 + 8 * i)
  for (const z of [28, 10, -6, -33]) palm(-175 + s * 8, 6, z)
  for (let i = 0; i < 3; i++) palm(178 + 11 * s, 2.3, 165 + i * 5)
  for (let i = 0; i < 3; i++) palm(145 + 10 * s, 7, -7 + i * 8)
}
const rng = random(9177)
put('city', -175, 6, -20)
put('lab', campus.x, streetY, campus.z, 2 * campus.radius, 2 * campus.radius, campus.height, true)
solid(campus.x, streetY, campus.z, 2.58, 2.58, 4.74, true)
solid(campus.x, streetY, campus.z, 2 * campus.display, 2 * campus.display, 1.14, true)
for (const [x, z] of benches) solid(campus.x + x, streetY, campus.z + z, 3.36, 1.44, 1.84)
for (const s of [-1, 1]) {
  solid(campus.x + s * (campus.door + 0.18), streetY, campus.z + 15.5, 0.36, 1.76, campus.lintel)
  solid(campus.x + s * 3.74, streetY, campus.z + 15.21, 2.64, 1.54, campus.lintel)
  solid(bridge.x + s * 13.5, streetY, bridge.z, 1.96, 2.74, bridge.base - streetY)
  solid(bridge.x, bridge.deck, bridge.z + s * 2.12, bridge.width, 0.26, 0.22, false, 0)
}
for (const [points, h] of [
  [signals, 4.84],
  [lights, 5.69],
])
  for (const [x, z] of points) solid(-175 + x, streetY, -20 + z, 0.46, 0.46, h, true)
// Clear the crossing completely. The four mid-block towers formerly
// straddled the asphalt. The outer row steps in to clear both foothills.
for (const j of [-64, -40, -18, 18, 40, 64]) {
  for (let i = -2; i <= 2; i++) {
    const outer = abs(j) === 64
    if (!i && !outer) continue
    const x = -175 + i * (outer ? 20 : 25),
      z = -20 + j
    const r = outer ? 6.5 : 5.5 + 2 * rng()
    const h = outer ? 16 + 4 * Math.floor(rng() * 5) : 16 + 4 * Math.floor(rng() * 8)
    put('tower', x, streetY, z, 2 * r, 2 * r, h, true)
  }
}
put('fort', -160, 8, -186)
for (const s of [-1, 1]) {
  for (let i = 0; i < 3; i++) put('bunker', -160 + s * 17, 8, -170 - i * 15, 10, 10, 10, true)
  solid(-160 + s * 6, 8, -177, 2, 2, 9)
  solid(-160 + s * 5.4, 19.72, -201, 1.22, 1.22, 3.4, true, 0)
}
solid(-160, 8, -201, 18, 9, 11.72)
put('crater', 151, 7, -108)
for (const [x, z] of [
  [190, -219],
  [171, -208],
  [210, -223],
  [202, -240],
  [168, -232],
])
  put('pod', x, terrain(x, z), z, 8, 8, 7, true)
for (const [x, z] of [
  [-32, 243],
  [12, -23],
  [192, -211],
  [180, -230],
  [209, -204],
  [10, -288],
  [-14, -282],
]) {
  const y = z < -260 ? 164 : terrain(x, z)
  put(z < -180 && x > 100 ? 'alien' : 'tree', x, y, z, 1.2, 1.2, 11, true)
}
// Seeded groves leave the actual routes, pads and the coast clear.
for (let i = 0; i < 1800; i++) {
  const x = rng() * 598 - 299,
    z = rng() * 558 - 280,
    y = terrain(x, z)
  if (
    y < 1.8 ||
    y > 9 ||
    abs(x) < 22 ||
    hypot(x + 175, z + 20) < 94 ||
    hypot(x + 160, z + 186) < 38 ||
    hypot(x + 170, z - 180) < 41 ||
    hypot(x - 145, z) < 26 ||
    hypot(x - 178, z - 170) < 23 ||
    hypot(x - 151, z + 108) < 74 ||
    hypot(x - 190, z + 214) < 36 ||
    hypot(x + 32, z - 243) < 16 ||
    obstacle(x, z, 2) > 0
  )
    continue
  put(x > 100 && z < -150 ? 'alien' : i % 6 ? 'pine' : 'palm', x, y, z, 0.6, 0.6, 6, true)
}
for (const [x, z, , , y] of links) put('pad', x, floor(x, z, y), z)
