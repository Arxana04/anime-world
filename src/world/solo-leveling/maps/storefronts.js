import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { random } from '../../../shared/terrain-math.js'
import { Kit } from '../../black-clover/maps/kit.js'
import { solid, sideShops } from './plan.js'

const iron = 0x263041,
  silver = 0xbfc5c6,
  white = 0xeee6d1,
  amber = 0xedb263,
  oak = 0x9a5d39
const sides = [-1, 1],
  base = { base: true },
  pier = 1.23,
  depth = 8.6,
  ceiling = 3.12
const buildings = []
const goods = [0xbd5249, 0x486586, 0xd6af59, 0x86ada4, 0x9c7b95, 0x416463, 0xede3bc, 0xe18049]
// Hangul primary, secondary line, sign stock, under-canopy trim, vertical sign.
export const shops = [
  ['약국', 'PHARMACY', 'clinic', 0x89e8ac, '한강약국'],
  ['달빛서점', 'MOONLIGHT BOOKS', 'coffee', 0xf4bc69, '달빛서점'],
  ['커피', 'ROASTERY', 'ink', 0xf7ce87, '서울카페'],
  ['분식', 'STREET KITCHEN', 'red', 0xff984a, '서울분식'],
  ['한강마트', 'RIVER MART  ·  24 H', 'mint', 0x76f1d2, '한강마트'],
  ['노래방', 'KARAOKE', 'blue', 0xc996f9, '노래연습'],
  ['미용실', 'HAIR STUDIO', 'white', 0xffad9f, '헤어살롱'],
  ['호텔', 'HOTEL', 'bronze', 0x9fc5e8, '서울호텔'],
]

// A quarter turn faces the avenue. Horizontal room coordinates move along
// the street, negative local Z walks into the shop on either side.
function floorPlan({ face, z, s, span, kind }) {
  const width = span / 3
  const block = (u, v, w, d, h, low) => solid(face - v * s, z + s * u, d, w, h, low)
  for (const e of sides) {
    block(e * (width / 4 + 0.625), -0.074, width / 2 - 1.25, 0.148, ceiling)
    block(e * (width / 2 - 0.107), -depth / 2, 0.214, depth, ceiling)
    block(e * (width / 2 - 0.5), -4.67, 0.78, 6.85, 2.45)
    block(e * 1.883, -4.63, 0.88, 3.33, 1.21)
  }
  for (const e of sides) {
    if (kind === 1)
      for (const v of [-2.05, -4.33, -6.61]) block(e * 1.878, v, 0.636, 0.636, ceiling, 2.429)
    else block(e * 1.913, -4.212, 0.26, 7.35, ceiling, 2.974)
  }
  block(0, -0.075, 2.5, 0.15, ceiling, 2.68)
  block(0, -depth + 0.108, width, 0.216, ceiling)
  block(0, -depth + 0.62, width - 0.44, 0.82, 2.38)
  sideShops.push({
    face,
    s,
    z,
    width,
    depth,
    kind,
    title: kind === 1 ? 'Moonlight Books' : 'Han River Mart',
  })
}

export function storeLot(x, z, w, d, h, kind) {
  const s = Math.sign(x),
    face = x - (s * w) / 2
  const open = Math.abs(x) === 22 && z === 22
  const lot = {
    x,
    z,
    s,
    w,
    d,
    face,
    span: d - 2 * pier,
    kind: open ? (s === 1 ? 4 : 1) : kind,
    open,
  }
  buildings.push(lot)
  // Upper slabs, return walls and shop windows do not project an invisible
  // box into the two real ground-floor entrances.
  if (open) {
    solid(x, z, w, d, h, ceiling)
    solid(x + (s * depth) / 2, z, w - depth, d, ceiling)
    const clear = lot.span / 3
    for (const e of sides)
      solid(face + (s * depth) / 2, z + (e * (d + clear)) / 4, depth, (d - clear) / 2, ceiling)
    floorPlan(lot)
  } else solid(x, z, w, d, h)
  solid(x, z + d / 2 + 0.451, w, 0.902, 4.56, ceiling)
  solid(face - s * 0.451, z, 0.902, d, 4.56, ceiling)
  solid(x - w * 0.35, z + d / 2 + 0.623, 1.744, 1.243, 12.51, 4.95)
  solid(face - s * 0.623, z - s * d * 0.35, 1.243, 1.744, 12.51, 4.95)
  return lot
}
function elevations(lot, fn) {
  const { w, d, s, kind, open } = lot
  fn(0, d / 2, w, kind, false)
  fn((-s * Math.PI) / 2, w / 2, d, kind, open)
}

// Tinted outer panes cover only the bays with merchandise behind them.
// One sheet for all streets, with a true through-opening at each walk-in.
export function shopWindows(night) {
  const k = new Kit({ indexed: true })
  for (const lot of buildings)
    k.at(lot.x, 0, lot.z, 0, () =>
      elevations(lot, (yaw, v, len, kind, open) => {
        const w = (len - 2 * pier) / 3
        const pane = (a, b) =>
          k.face('plain', white, [
            [a, 0.115, 0.004],
            [b, 0.115, 0.004],
            [b, 2.991, 0.004],
            [a, 2.991, 0.004],
          ])
        k.at(0, 0, 0, yaw, () => {
          for (let i = -1; i <= 1; i++)
            k.at(i * w, 0, v, 0, () => {
              if (i === 0 && open) {
                pane(-w / 2, -1.26)
                pane(1.26, w / 2)
              } else pane(-w / 2, w / 2)
            })
        })
      }),
    )
  const m = new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false })
  const n = N.normalWorld,
    eye = N.positionWorld.sub(N.cameraPosition).normalize()
  const fresnel = N.dot(eye, n).abs().oneMinus().pow(3)
  const sun = N.reference('value', 'float', night).oneMinus()
  const height = N.positionWorld.y
  const sky = N.smoothstep(0.7, 3.4, height.add(eye.y.mul(2.7)))
  const shade = N.mix(N.color(0x173652), N.color(0xaecef1), sky.mul(sun))
  m.colorNode = shade.add(N.vec3(0.23, 0.27, 0.34).mul(fresnel))
  m.opacityNode = N.float(0.16).add(fresnel.mul(0.49)).add(sky.mul(0.16).mul(sun))
  const mesh = new T.Mesh(k.build(), m)
  mesh.userData.fixedBatch = true
  return mesh
}

function stock(k, rand, x, y, z, w, books, n) {
  let at = x - w / 2
  for (let i = 0; i < n; i++) {
    const h = (books ? 0.24 : 0.14) + rand() * (books ? 0.132 : 0.164),
      width = i === n - 1 ? x + w / 2 - at : (w / n) * (0.8 + 0.35 * rand())
    const color = goods[Math.floor(rand() * goods.length)]
    if (width <= 0.002) break
    k.box('plain', color, at + width * 0.5, y, z, width * 0.941, h, books ? 0.222 : 0.207)
    if (i % 3 === 0)
      k.box('plain', white, at + width * 0.5, y + h * 0.55, z + 0.111, width * 0.842, 0.035, 0.017)
    at += width
  }
}

function furniture(k, width, books) {
  const wood = books ? oak : 0xa3bac6,
    accent = books ? amber : 0x66dadd
  const rand = random(books ? 764 : 182)
  k.box('tile', books ? 0xab8360 : 0xcacbc5, 0, 0.001, -4.302, width, 0.04, 8.58)
  k.box('plaster', books ? 0xe1bb8e : white, 0, 0.038, -depth + 0.108, width, 0.216 + 2.88, 0.216)
  k.box('plain', 0x192b32, 0, 0.04, -depth + 0.576, width - 0.46, 2.34, 0.732)
  k.sign(
    0,
    2.019,
    -depth + 0.961,
    2.912,
    0.617,
    books ? '새로 나온 책' : '음료  ·  냉장',
    books ? 'NEW  ARRIVALS' : 'COLD  DRINKS',
    white,
    0,
    books ? 'coffee' : 'mint',
  )
  for (let n = 0; n < 3; n++) {
    const y = 0.266 + n * 0.474
    k.box('metal', wood, 0, y, -depth + 1.009, 3.423, 0.055, 0.294)
    stock(k, rand, 0, y + 0.055, -depth + 1.006, 3.296, books, books ? 24 : 13)
  }
  for (const side of sides) {
    for (let i = 0; i < 3; i++)
      k.box('metal', silver, side * (2.093 + i * 0.642), 0.091, -depth + 0.935, 0.05, 2.213, 0.091)
    k.box('metal', wood, side * 2.742, 0.094, -depth + 0.945, 1.897, 2.21, 0.036)
    for (let j = 0; j < 4; j++) {
      const y = 0.29 + 0.453 * j
      k.box('metal', iron, side * 2.739, y, -depth + 1.01, 1.922, 0.056, 0.138)
      stock(k, rand, side * 2.738, y + 0.045, -depth + 1.009, 1.862, books, books ? 11 : 7)
    }
    k.box('plaster', white, side * (width / 2 - 0.107), 0, -depth / 2, 0.214, ceiling, depth)
    k.at(side * (width / 2 - 0.192), 0, -4.67, (-side * Math.PI) / 2, () => {
      k.box('timber', wood, 0, 0.032, 0.076, 6.85, 2.42, 0.154)
      for (let p = -2; p <= 2; p++)
        k.box('plain', wood, p * 1.678, 0.043, 0.315, 0.056, 2.394, 0.612)
      for (let j = 0; j < 5; j++) {
        const y = 0.081 + j * 0.465
        k.box('plain', wood, 0, y, 0.35, 6.841, 0.052, 0.602)
        k.box('metal', iron, 0, y, 0.639, 6.81, 0.049, 0.031)
        for (let p = -2; p < 2; p++)
          stock(k, rand, (p + 0.5) * 1.678, y + 0.054, 0.473, 1.582, books, books ? 12 : 7)
      }
      k.box('daylight', accent, 0, 2.372, 0.629, 6.836, 0.067, 0.062)
    })
    // A pair of display tables, with an unobstructed middle aisle.
    k.at(side * 1.883, 0, -4.63, (-side * Math.PI) / 2, () => {
      k.box('timber', wood, 0, 0.038, 0, 3.188, 0.711, 0.801)
      k.box('plain', books ? 0x603d34 : iron, 0, 0.737, 0, 3.326, 0.101, 0.876)
      for (let n = -2; n <= 2; n++) {
        const color = goods[Math.floor(rand() * goods.length)]
        if (books)
          for (let j = 0; j < 3; j++) {
            k.box('cloth', color, n * 0.584, 0.838 + j * 0.061, 0.008, 0.382, 0.061, 0.536, {
              yaw: n * 0.083,
            })
            k.box('plain', white, n * 0.584, 0.849 + j * 0.061, 0.008, 0.369, 0.038, 0.539, {
              yaw: n * 0.083,
            })
          }
        else
          for (let j = -1; j <= 1; j++) {
            const x = n * 0.6,
              z = j * 0.231
            k.lathe(
              'plain',
              color,
              x,
              0.838,
              z,
              [
                [0.082, 0],
                [0.095, 0.02],
                [0.095, 0.216],
                [0.059, 0.257],
                [0.041, 0.26],
                [0.041, 0.293],
              ],
              10,
            )
            k.lathe(
              'plain',
              white,
              x,
              0.924,
              z,
              [
                [0.097, 0],
                [0.097, 0.07],
              ],
              10,
            )
            k.lathe(
              'metal',
              silver,
              x,
              1.128,
              z,
              [
                [0.046, 0],
                [0.046, 0.035],
                [0, 0.035],
              ],
              10,
            )
          }
      }
    })
    if (books) {
      // Spun brass shades on fixed cords over the reading tables.
      const x = side * 1.878
      k.box('timber', oak, x, 3.01, -4.25, 0.229, 0.11, 8.43, base)
      for (const z of [-2.05, -4.33, -6.61]) {
        k.box('metal', iron, x, 2.74, z, 0.035, 0.378, 0.035)
        k.lathe(
          'metal',
          0xa37745,
          x,
          2.446,
          z,
          [
            [0.318, 0],
            [0.312, 0.043],
            [0.104, 0.282],
            [0.057, 0.321],
            [0, 0.321],
          ],
          14,
        )
        k.lathe(
          'daylight',
          0xf7cf8d,
          x,
          2.429,
          z,
          [
            [0, 0],
            [0.282, 0],
            [0.289, 0.034],
          ],
          14,
        )
      }
    } else {
      k.box('metal', iron, side * 1.913, 2.998, -4.212, 0.26, 0.11, 7.35, base)
      k.box(
        'daylight',
        books ? 0xf7dbad : 0xc0f4f2,
        side * 1.913,
        2.974,
        -4.212,
        0.183,
        0.049,
        7.21,
        base,
      )
    }
    k.box('plain', wood, side * (width / 4 + 0.625), 0.024, -0.011, width / 2 - 1.25, 0.223, 0.166)
    k.box('metal', iron, side * 1.294, 0, -0.04, 0.091, 2.7, 0.183)
  }
  k.box('metal', iron, 0, 2.68, -0.066, 2.68, 0.439, 0.178, base)
  k.box('daylight', accent, 0, 2.739, 0.035, 2.346, 0.071, 0.038)
}

function windowDisplay(k, span, kind, entry) {
  const [name, en, style, color] = shops[kind]
  const wall = kind === 1 || kind === 2 || kind === 3 ? 0x985c38 : 0x405468
  k.box('metal', iron, 0, 3.121, 0.438, span - 0.033, 1.414, 0.903, base)
  k.sign(0, 3.813, 0.899, span - 0.156, 1.218, name, en, color, 0, style)
  k.box('daylight', color, 0, 3.068, 0.829, span - 0.076, 0.074, 0.082, base)
  if (entry) furniture(k, span, kind === 1)
  else {
    // Shallow displays are sealed by the outer glass, with the stock,
    // reflected ceiling strips and shop names at three distinct depths.
    k.box('plaster', wall, 0, 0.012, -1.131, span - 0.009, 3.106, 0.145)
    k.box('metal', iron, 0, 0.014, -0.521, span, 0.205, 1.14)
    k.box('daylight', color, 0, 2.726, -0.878, span - 0.178, 0.095, 0.067)
    k.box('timber', wall, 0, 0.183, -0.772, span - 0.118, 0.482, 0.621)
    const n = kind % 3
    for (const s of sides) {
      const x = s * span * 0.247
      k.box('metal', iron, x, 0.247, -0.086, 0.06, 2.78, 0.117)
      k.box('plain', white, x, 0.661, -0.738, span * 0.48, 0.067, 0.741)
      if (!n) {
        k.box('metal', 0x1c2836, x, 0.721, -0.857, span * 0.319, 1.768, 0.138)
        k.box(
          'daylight',
          kind === 0 ? 0x71a188 : 0x9f805d,
          x,
          0.862,
          -0.774,
          span * 0.23,
          1.469,
          0.051,
        )
        k.box('plain', iron, x, 1.696, -0.736, span * 0.23, 0.038, 0.05)
      } else {
        for (let p = 0; p < 2; p++) {
          const y = 0.742 + p * 0.779
          k.box('metal', iron, x, y, -0.766, span * 0.398, 0.057, 0.548)
          for (let a = -1; a <= 1; a++) {
            const shade = goods[(kind + p * 3 + a + 2) % goods.length]
            const px = x + span * a * 0.104
            const h = 0.3 + 0.094 * ((kind + a + 1 + p) % 3)
            // Facing the glass only. Box returns are recessed behind the jamb.
            const w = span * 0.044
            k.face('plain', shade, [
              [px - w, y + 0.057, -0.506],
              [px + w, y + 0.057, -0.506],
              [px + w, y + h, -0.506],
              [px - w, y + h, -0.506],
            ])
          }
        }
      }
    }
    k.box('metal', iron, 0, 0.213, -0.075, 0.104, 2.78, 0.176)
    k.box('metal', silver, 0, 0.804, 0.036, 0.12, 0.527, 0.048)
  }
  for (const s of sides) {
    k.box('metal', iron, s * (span / 2 - 0.069), 0.012, -0.548, 0.128, 3.101, 1.16)
    k.box('metal', silver, s * (span / 2 - 0.058), 0.123, 0.037, 0.05, 2.891, 0.034)
  }
  k.box('metal', iron, 0, 2.923, -0.042, span, 0.212, 0.156)
}
export function storefront(k, lot) {
  const { w, d, s, kind, open } = lot
  k.box('metal', iron, 0, ceiling, 0, w, 5 - ceiling, d, base)
  if (open) {
    k.box('metal', iron, (s * depth) / 2, 0, -pier / 2, w - depth, ceiling, d - pier)
    const extra = (d - lot.span / 3) / 2
    for (const e of sides) {
      const bay = extra - (e === 1 ? pier : 0)
      k.box(
        'metal',
        iron,
        s * ((depth + pier - w) / 2),
        0,
        e * (lot.span / 6 + bay / 2),
        depth - pier,
        ceiling,
        bay,
      )
    }
  } else k.box('metal', iron, (s * pier) / 2, 0, -pier / 2, w - pier, ceiling, d - pier)
  // The shared corner pier closes both returns without coplanar faces.
  for (const x of sides)
    for (const z of sides) {
      if (z === -1 && x === s) continue
      k.box(
        'ashlar',
        0x819198,
        ((w - pier) * x) / 2,
        -0.044,
        ((d - pier) * z) / 2,
        pier,
        ceiling + 0.044,
        pier,
      )
    }
  elevations(lot, (yaw, v, len, primary, walkIn) => {
    const span = (len - 2 * pier) / 3
    k.at(0, 0, 0, yaw, () => {
      for (let i = -1; i <= 1; i++) {
        const type =
          i === 0
            ? primary
            : walkIn
              ? kind === 1
                ? i < 0
                  ? 6
                  : 2
                : i < 0
                  ? 5
                  : 3
              : (kind + 8 + i * (yaw ? 3 : 1)) % 8
        k.at(i * span, 0, v, 0, () => windowDisplay(k, span, type, !i && walkIn))
      }
      const [, , , tone, vertical] = shops[primary]
      const u = -len * 0.35
      k.box('metal', iron, u, 4.95, v + 0.623, 1.744, 7.56, 1.243, base)
      for (let a = 0; a < 4; a++)
        k.sign(
          u,
          11.515 - a * 1.856,
          v + 1.267,
          1.691,
          1.789,
          vertical[a],
          '',
          tone,
          0,
          shops[primary][2],
        )
    })
  })
}
