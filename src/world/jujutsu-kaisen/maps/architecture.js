import { doorBank, surround } from './doorway.js'
import { highRises, plaza } from './skyline.js'
import { marineCentre } from './aquarium.js'
import { waterfront } from './waterfront.js'
import * as T from 'three/webgpu'
import { Builder } from './fitout.js'
import { rooms } from './routes.js'
import { masonry } from '../../black-clover/maps/surface-nodes.js'
import {
  arches,
  halls,
  plots,
  towers,
  planters,
  bridges,
  poles,
  well,
  bellSite,
  exits,
  harajuku,
  signals,
  lamps,
} from './plan.js'
import { platform, signal, billboard, concourse } from './metro.js'
import { farmhouse, lantern } from './farmhouse.js'

const wood = 0x522f26,
  red = 0xb43a23,
  iron = 0x272837,
  ivory = 0xe2dcbb
function hall(k, [x, z, w, d, count]) {
  const color = x < -50 ? red : wood
  k.box('ashlar', 0x716e73, x, -0.1, z, w + 0.45, 0.74, d + 0.45)
  for (let i = 0; i < count; i++) {
    const y = i * 4 + 0.6,
      a = w - i * 3,
      b = d - i * 1.6
    k.box('plaster', ivory, x, y, z, a, 3.84, b)
    for (const s of [-1, 1]) {
      for (let j = 0; j <= 10; j++) {
        const u = x + a * (j / 10 - 0.5),
          v = z + (s * b) / 2
        k.box('timber', color, u, y, v, 0.24, 3.62, 0.33)
        if (j < 10) {
          k.box('timber', wood, u + a / 20, y + 0.51, v + s * 0.06, a / 10 - 0.15, 2.3, 0.12)
          k.box('glass', 0xffce87, u + a / 20, y + 0.86, v + s * 0.14, a / 10 - 0.28, 1.83, 0.055)
          for (let l = 1; l <= 3; l++)
            k.box('timber', color, u + (a * l) / 40, y + 0.8, v + s * 0.18, 0.047, 1.95, 0.046)
        }
      }
      for (const h of [0.22, 2, 2.79, 3.18])
        k.box('timber', color, x, y + h, z + s * (b / 2 + 0.2), a + 0.65, 0.14, 0.17)
      for (let j = 0; j <= 6; j++)
        k.box('timber', color, x + (s * a) / 2, y, z + b * (j / 6 - 0.5), 0.32, 3.6, 0.22)
    }
    k.hip('slate', 0x2b3443, x, y + 3.6, z, a, b, i === count - 1 ? 3.35 : 1.7, { eave: 1.27 })
    if (i === count - 1) k.box('tile', iron, x, y + 6.88, z, Math.max(a - b, 0) + 0.88, 0.24, 0.43)
  }
}
function arch(k, x, z) {
  for (const s of [-1, 1]) {
    k.lathe(
      'timber',
      red,
      x + 3 * s,
      0,
      z,
      [
        [0.28, 0],
        [0.22, 5.55],
      ],
      12,
    )
    k.lathe(
      'metal',
      iron,
      x + 3 * s,
      0,
      z,
      [
        [0.32, 0],
        [0.32, 0.54],
        [0.28, 0.57],
      ],
      12,
    )
    k.box('timber', wood, x + s * 2.38, 4, z, 0.03, 0.42, 0.03)
    lantern(k, x + s * 2.38, 3.42, z)
  }
  k.box('timber', red, x, 4.32, z, 7.92, 0.25, 0.27)
  k.box('timber', red, x, 5.04, z, 8.36, 0.38, 0.51)
  k.box('timber', iron, x, 5.4, z, 8.94, 0.23, 0.69)
  k.box('metal', 0xc2974d, x, 4.45, z, 0.74, 0.94, 0.4)
}
function tower(k, { x, z, w, d, h, type }) {
  if (type === 'aquarium') return marineCentre(k, x, z)
  if (type === 'platform') return platform(k, x, z)
  if (type === 'spire') return
  const office = type === 'office'
  const prison = type === 'prison',
    station = type === 'station',
    court = type === 'court'
  const concrete = prison ? 0x817c79 : court ? 0xb8ac99 : station ? 0xd8c3a7 : 0x536276
  k.box('plaster', concrete, x, -0.15, z, w, h + 0.15, d)
  if (!office) k.box('metal', iron, x, h, z, w + 0.48, 0.27, d + 0.48)
  if (!office) k.box('metal', 0x727887, x + 1, h + 0.27, z, w * 0.43, 1.7, d * 0.4)
  for (const s of [-1, 1])
    for (const side of [0, 1]) {
      const len = side ? d : w
      k.at(x, 0, z, (s === 1 ? 0 : Math.PI) + (side * Math.PI) / 2, () => {
        const v = (side ? w : d) / 2
        for (let y = 1; y < (office ? 12 : h - 1); y += 3.4) {
          k.box('metal', 0x172334, 0, y, v + 0.05, len - 0.42, 1.85, 0.12)
          for (let j = 1; j < len - 1; j += 2.3) {
            const u = j - len / 2 + 0.48
            k.box(
              !prison && (Math.floor(y + j + x) % 4 === 0 || station) ? 'glass' : 'metal',
              prison ? 0x263037 : 0x85b5d4,
              u,
              y + 0.12,
              v + 0.13,
              1.85,
              1.58,
              0.08,
            )
            if (prison)
              for (let b = -1; b <= 1; b++)
                k.box('metal', iron, u + 0.46 * b, y + 0.09, v + 0.19, 0.057, 1.69, 0.047)
          }
        }
        if (prison) {
          for (const end of [-1, 1]) {
            const u = end * (len / 2 - 0.54)
            k.lathe(
              'metal',
              0x726b62,
              u,
              0,
              v + 0.21,
              [
                [0.124, 0],
                [0.124, h],
              ],
              8,
            )
            for (let i = 0.7; i < h; i += 2.2)
              k.box('metal', iron, u, i, v + 0.18, 0.38, 0.12, 0.38)
          }
          if (!side) {
            k.box('metal', iron, 0, 0.02, v + 0.15, 5.2, 3.56, 0.52)
            for (const dir of [-1, 1]) {
              k.box('metal', 0x667489, dir * 1.14, 0.07, v + 0.45, 2.12, 3.14, 0.1)
              for (let i = 0; i < 4; i++)
                k.box('metal', iron, dir * 1.14, 1.63 + i * 0.15, v + 0.52, 1.52, 0.08, 0.07)
            }
            k.box('metal', iron, 0, 3.35, v + 0.7, 6.72, 0.19, 1.72, { base: true })
            k.box('glass', 0xff5028, 0, 3.56, v + 0.76, 0.28, 0.23, 0.28)
          }
        } else if (station || court) {
          for (let u = -len / 2 + 1; u <= len / 2 - 1; u += 3)
            k.box('ashlar', ivory, u, 0, v + 0.31, 0.5, court ? h : 4, 0.65)
          k.box('metal', iron, 0, 3.83, v + 0.68, len + 0.26, 0.68, 1.6, { base: true })
          k.box('glass', 0xfdb471, 0, 4.2, v + 1.49, len, 0.14, 0.08)
        } else {
          billboard(k, x, z, len, v, h, side, s)
        }
      })
    }
}
function yard(k, at) {
  const [x, z] = well
  k.lathe(
    'rubble',
    0x77716f,
    x,
    0,
    z,
    [
      [1.15, 0],
      [1.15, 1],
      [0.9, 1],
      [0.9, 0.22],
    ],
    20,
  )
  for (const s of [-1, 1]) k.box('timber', wood, x + s, 1, z, 0.12, 1.68, 0.12)
  k.gable('slate', iron, x, 2.5, z, 2.26, 1.75, 0.58)
  k.box('timber', wood, x, 1.84, z, 2.15, 0.1, 0.1)
  k.box('cloth', 0xac8952, x, 1.32, z, 0.035, 0.54, 0.035)
  k.lathe(
    'timber',
    wood,
    x,
    1.01,
    z,
    [
      [0.14, 0],
      [0.18, 0.32],
      [0.16, 0.32],
      [0.12, 0.06],
    ],
    14,
  )
  k.at(bellSite[0], 0, bellSite[1], 0, () => {
    for (const s of [-1, 1]) k.box('timber', wood, s * 1.2, 0, 0, 0.21, 2.8, 0.23)
    k.box('timber', wood, 0, 2.45, 0, 2.8, 0.3, 0.32)
    k.gable('slate', iron, 0, 2.78, 0, 2.6, 1.1, 0.4)
    k.box('metal', iron, 0, 2, 0, 0.08, 0.47, 0.08)
    k.lathe(
      'metal',
      0xb98e47,
      0,
      1.08,
      0,
      [
        [0.59, 0],
        [0.59, 0.12],
        [0.45, 0.21],
        [0.4, 0.87],
        [0.12, 1.02],
        [0, 1.05],
      ],
      24,
    )
    k.box('cloth', red, 0, 0.47, 0, 0.046, 0.93, 0.046)
  })
  for (const [x, z] of poles) {
    const k = at(x, z)
    k.lathe(
      'plain',
      0x726660,
      x,
      0,
      z,
      [
        [0.14, 0],
        [0.095, 8.4],
      ],
      10,
    )
    for (const y of [6.88, 8.03]) k.box('metal', iron, x, y, z, 0.13, 0.12, 1.92)
    if (x < 25)
      for (const offset of [-0.8, 0, 0.8]) {
        const points = Array.from(
          { length: 7 },
          (_, i) =>
            new T.Vector3(x + (i * 16) / 6, 8.09 - 0.86 * Math.sin((Math.PI * i) / 6), z + offset),
        )
        const wire = new T.TubeGeometry(new T.CatmullRomCurve3(points), 12, 0.022, 4, false)
        k.shape('metal', iron, wire, 0, 0, 0)
        wire.dispose()
      }
  }
}
// In the masonry shader metal has constant roughness/metalness and
// zero relief, weathering and emission. Batch those faces separately
// in the city so they need none of the tile and timber texture reads.
class CityBlock extends Builder {
  metal = new Builder()
  face(skin, color, points, shift) {
    if (skin !== 'metal') return super.face(skin, color, points, shift)
    this.metal.m = this.m
    this.metal.face(skin, color, points, shift)
    return this
  }
}

export function architecture(scene) {
  const metal = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.45 })
  const material = masonry({ value: 0.68 })
  const batches = new Map()
  function at(x, z) {
    const id = Math.floor(x / 35) * 100 + Math.floor(z / 35)
    if (!batches.has(id)) batches.set(id, x > 53 ? new CityBlock() : new Builder())
    return batches.get(id)
  }
  for (const [i, p] of plots.entries())
    farmhouse(at(p.x, p.z), {
      ...p,
      roof: [0x3d4a5c, 0x64423c, 0x35494d][i % 3],
      cloth: [0x394b66, 0x883938, 0x29625a][i % 3],
    })
  for (const h of halls) hall(at(h[0], h[1]), h)
  for (const [x, z] of arches) arch(at(x, z), x, z)
  concourse(at(102, -25))
  for (const t of towers) tower(at(t.x, t.z), t)
  highRises(scene, at, towers)
  plaza(at(102, -111), planters)
  yard(at(0, 0), at)
  for (const streetExit of exits) {
    const exit = at(streetExit.x, streetExit.z)
    exit.at(streetExit.x, 0, streetExit.z, 0, () => {
      exit.box('metal', 0x22334a, 0, 0, 0, 3.56, 3.3, 2.64)
      exit.box('metal', 0x4a6472, 0, 0, 1.33, 3.07, 2.43, 0.07)
      for (const s of [-1, 1]) {
        exit.box('metal', 0x18212d, s * 0.78, 0.57, 1.38, 1.49, 1.81, 0.05)
        exit.box('glass', 0x6fa293, s * 0.78, 0.99, 1.41, 1.46, 0.09, 0.04)
        exit.box('glass', 0xffb962, s * 1.68, 0, 1.34, 0.08, 2.68, 0.04)
      }
      exit.box('metal', 0xc8dedd, 0, 3.21, 0, 3.93, 0.19, 3.23, { base: true })
      if (streetExit.id)
        exit.sign(0, 2.79, 1.36, 3.39, 0.61, streetExit.jp, streetExit.name, streetExit.accent)
      else if (streetExit === harajuku)
        exit.sign(0, 2.79, 1.36, 3.39, 0.61, '2   明治神宮前', 'C03   ↓ Chiyoda Line', 0x21b695)
      else exit.sign(0, 2.79, 1.36, 3.39, 0.61, '13    渋谷駅', '↓   Subway    B1', 0xffcc37)
    })
  }
  for (const [x, z, s] of signals) signal(at(x, z), x, z, s)
  for (const [x, z] of lamps) {
    const l = at(x, z)
    l.lathe(
      'ashlar',
      0x827d72,
      x,
      0,
      z,
      [
        [0.43, 0],
        [0.41, 0.19],
        [0.18, 0.38],
        [0.15, 1.08],
        [0.39, 1.22],
        [0.39, 1.3],
      ],
      8,
    )
    l.box('glass', 0xffb955, x, 1.28, z, 0.42, 0.49, 0.42)
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        l.box('ashlar', iron, x + s * 0.22, 1.27, z + t * 0.22, 0.08, 0.53, 0.08)
    l.hip('slate', iron, x, 1.78, z, 0.78, 0.78, 0.3, { eave: 0.1 })
  }
  for (let i = 0; i < 4; i++)
    at(0, -65).box('ashlar', 0x94918a, 0, 0, -65.5 - i * 0.22, 5.6, 0.14 * (i + 1), 15 - i * 0.44)
  // A pair of sealed training targets on the forest path.
  for (const s of [-1, 1]) {
    const g = at(-28, -44)
    g.box('timber', wood, -28 + s * 4, 0, -44, 0.24, 2.14, 0.25)
    for (let i = 0; i < 4; i++)
      g.box(
        'cloth',
        i % 2 ? ivory : red,
        -28 + s * 4,
        1.45 + i * 0.13,
        -43.77 + i * 0.05,
        1.14 - i * 0.26,
        1.14 - i * 0.26,
        0.06,
        { rz: Math.PI / 4 },
      )
  }
  const k = at(0, -112)
  k.box('ashlar', 0x4c535d, 0, 0, -112, 11, 8, 7)
  for (let i = 0; i < 6; i++) {
    k.box(
      'metal',
      i % 2 ? 0x242538 : 0x564759,
      0,
      0.02,
      -108.4 + i * 0.21,
      7 - i * 0.78,
      7 - i * 0.77,
      0.25,
    )
  }
  k.box('daylight', 0x87d8ff, 0, 0.03, -107.12, 0.08, 3.06, 0.05)
  waterfront(at, bridges)
  for (const r of rooms) surround(at(r.door[0], r.door[1]), r)
  // Outdoor sign transforms are already in world metres. Share one
  // letter atlas across blocks instead of uploading every label per block.
  const labels = new Builder()
  for (const kit of batches.values()) {
    labels.signs.push(...kit.signs)
    kit.signs.length = 0
    for (const part of [kit, kit.metal]) {
      if (!part?.indices.length) continue
      const mesh = part.finish(part === kit ? material : metal).children[0]
      mesh.castShadow = true
      scene.add(mesh)
    }
  }
  scene.add(labels.placards())
  return doorBank(scene, rooms, material)
}
