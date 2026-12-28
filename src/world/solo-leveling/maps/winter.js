import { dark, iron, rod, frost, shard, sides, slab } from './depth.js'
import { random } from '../../../shared/terrain-math.js'
import { put, seed, solid } from './plan.js'
const { PI, sin, cos } = Math
const snow = 0xe2efff,
  silver = 0xabc3dc,
  bark = 0x503e41

// Drooping boughs with a dark lower edge. Adjacent whorls overlap at the
// trunk, but are staggered around it and carry different amounts of snow.
export function spruce(k, h, id, distant = false) {
  const rng = random(seed + 23 * id)
  const bark = 0x443e4a
  const needles = [0x183440, 0x1c424d, 0x204b50, 0x315865]
  const drifts = [0xc9dded, 0xe1f0fc, 0xb7d2e0, 0xadc5de]
  k.lathe(
    'timber',
    bark,
    0,
    -0.52,
    0,
    [
      [0.42, 0],
      [0.31, 1.35],
      [0.095, h * 0.91],
    ],
    6,
  )
  const azimuth = rng() * PI * 2
  const spread = 0.17 + rng() * 0.095
  const layers = distant ? (h > 11 ? 5 : 4) : h > 13 ? 6 : h > 9 ? 5 : 4
  for (let level = 0; level < layers; level++) {
    const progress = level / (layers - 1)
    const count = distant
      ? 6 - Math.round(progress * 2)
      : 6 + Math.floor(layers / 3) - Math.round(progress * 2)
    const y = h * (0.36 + progress * 0.558)
    const len = h * spread * (1 - progress * 0.725)
    const phase = azimuth + level * 1.43
    for (let j = 0; j < count; j++) {
      const angle = phase + (2 * PI * j) / count
      const reach = len * (0.79 + rng() * 0.31)
      const tip = y - h * (0.096 + 0.096 * rng()) * (1 - progress * 0.475)
      const point = (t, d, alt) => [reach * d * sin(angle + t), alt, reach * d * cos(angle + t)]
      const width = (PI * 1.18) / count
      const back = point(0, 0, y + h * 0.082)
      const peak = point(0.03, 0.7, tip + h * 0.082)
      const left = point(-width, 0.58, tip + h * 0.028)
      const right = point(width, 0.66, tip + h * 0.019)
      const end = point(0, 1, tip)
      const shade = needles[(id + j + level) % 4]
      const snow = drifts[(id + level + j) % 3]
      if (distant) {
        const under = point(0, 1.04, tip - h * 0.037)
        k.face('plain', snow, [left, end, back])
        k.face('plain', drifts[(j + 1) % 4], [back, end, right])
        k.face('plain', shade, [right, under, left])
        k.face('plain', shade, [back, right, left])
        continue
      }
      k.face('plain', snow, [left, peak, back])
      k.face('plain', drifts[(j + level) % 4], [peak, right, back])
      k.face('plain', snow, [left, end, peak])
      k.face('plain', drifts[(j + 1) % 4], [peak, end, right])
      // Expose the undersides and needle tips at eye height.
      const low = point(-0.018, 1.036, tip - h * 0.051)
      k.face('plain', shade, [right, low, left])
      k.face('plain', shade, [left, low, end])
      k.face('plain', shade, [end, low, right])
      k.face('plain', shade, [back, right, left])
    }
  }
  k.lathe(
    'plain',
    0xd5e6f3,
    0,
    h * 0.91,
    0,
    [
      [h * 0.033, 0],
      [0, h * 0.09],
    ],
    6,
  )
}

// Split heel and toe impressions on the flat ice between the return gate and
// the throne. No independent meshes or per-frame transforms are required.
for (let i = 0; i < 225; i++) {
  if (i % 23 > 19) continue
  const z = 97 - i * 0.805
  const side = i % 2 ? 1 : -1
  const x = 600 + sin(z * 0.096) * 1.24 + side * 0.129
  put(x, z, (k) =>
    k.at(0, 0, 0, 0.12 * cos(z * 0.096) - side * 0.104, () => {
      k.face('plain', 0x839fbd, [
        [-0.065, 0.012, 0.021],
        [0.065, 0.012, 0.021],
        [0.067, 0.012, -0.102],
        [0.044, 0.012, -0.162],
        [-0.044, 0.012, -0.162],
        [-0.067, 0.012, -0.102],
      ])
      k.face('plain', 0x97b0c7, [
        [-0.049, 0.012, 0.154],
        [0.049, 0.012, 0.154],
        [0.056, 0.012, 0.065],
        [-0.056, 0.012, 0.065],
      ])
    }),
  )
}
// Wind deposits in the lee of the formation, clear of the walkable aisle.
for (const s of [-1, 1])
  for (let j = 0; j < 58; j++) {
    const z = 93 - j * 3.07
    const x = 600 + s * (6.4 + 2.2 * sin(j * 0.83) + 1.6 * cos(j * 2.35))
    const r = 0.85 + 0.46 * cos(j * 5.3)
    solid(x, z, r * 0.72, r * 0.72, 0.153)
    put(x, z, (k) => {
      k.lathe(
        'plain',
        0xbfd6ea,
        0,
        -0.024,
        0,
        [
          [r, 0],
          [r * 0.47, 0.16],
          [0, 0.216],
        ],
        6,
      )
      if (j % 3 === 0)
        for (let i = 0; i < 5; i++) {
          const t = (2 * i * PI) / 5
          const p = [0.41 * sin(t), 0.31 + 0.074 * i, 0.41 * cos(t)]
          k.face('timber', 0x536072, [[-0.038, 0, 0], [0.038, 0, 0], p])
          k.face('timber', 0x536072, [[0.038, 0, 0], [-0.038, 0, 0], p])
        }
    })
  }

// Ice collects at the outer edge of the stone lintel, above the clear lane.
for (const side of [-1, 1])
  for (let j = 0; j < 11; j++) {
    const x = 600 + side * (1.37 + j * 0.563)
    const length = 1.02 + 0.73 * cos(j * 5.7 + side)
    solid(x, -55.61, 0.46, 0.46, 13, 12.94 - length)
    put(x, -55.61, (k) => {
      k.lathe(
        'metal',
        0x89c2d9,
        0,
        12.94 - length,
        0,
        [
          [0, 0],
          [0.13, length * 0.46],
          [0.247, length * 1.08],
        ],
        5,
      )
      k.lathe(
        'daylight',
        0x608da7,
        0,
        12.94 - length,
        0,
        [
          [0.009, 0],
          [0.142, length * 0.46],
          [0.253, length],
        ],
        1,
        { from: 0, to: 0.33 },
      )
    })
  }

// Broken basalt faces have a sharp vertical break near the lip, then a
// heavy shelf of wind-packed snow. Preserve the irregular lower stone.
function escarpment(x, z, r, h, rand) {
  const spans = 8
  const rim = []
  for (let i = 0; i < spans; i++) {
    const a = (i * PI * 2) / spans
    rim.push([cos(a), sin(a), 0.82 + 0.22 * rand(), 0.83 + rand() * 0.17])
  }
  solid(x, z, r * 1.71, r * 1.71, h - 0.36)
  put(x, z, (k) => {
    const ring = (i, scale, y, stagger = 1) => {
      const [u, v, w, j] = rim[i % spans]
      return [u * r * w * scale, y * h * (1 + (j - 1) * stagger), v * r * w * scale]
    }
    for (let i = 0; i < spans; i++) {
      const layers = [
        [1.17, -0.1],
        [0.87, 0.42],
        [1, 0.63],
        [0.78, 0.92],
        [0.88, 0.95],
        [0.69, 1],
      ]
      for (let j = 0; j < 5; j++) {
        const a = ring(i, ...layers[j]),
          b = ring(i + 1, ...layers[j]),
          c = ring(i + 1, ...layers[j + 1]),
          d = ring(i, ...layers[j + 1])
        k.face(
          j < 3 ? 'slate' : 'plain',
          j >= 3 ? 0xe3f4ff : [0x344462, 0x3e5269, 0x4b627a][(j + i) % 3],
          [b, a, d, c],
        )
      }
      k.face('plain', 0xeaf6fc, [ring(i + 1, 0.69, 1), ring(i, 0.69, 1), [0, h, 0]])
    }
  })
}

function iceNeedle(x, z, h, r) {
  solid(x, z, r * 2.09, r * 2.09, h)
  put(x, z, (k) => {
    k.lathe(
      'slate',
      0x324366,
      0,
      0,
      0,
      [
        [r * 1.14, 0],
        [r * 0.98, h * 0.27],
        [r * 0.92, h * 0.58],
        [0, h * 0.61],
      ],
      8,
    )
    k.lathe(
      'plain',
      snow,
      0,
      h * 0.52,
      0,
      [
        [r * 0.94, 0],
        [r * 1.1, 0.53],
        [r * 1.14, 1.17],
        [r * 0.69, 1.45],
        [0, 1.5],
      ],
      8,
    )
    k.lathe(
      'metal',
      0x6599b5,
      0,
      h * 0.55,
      0,
      [
        [r * 0.77, 0],
        [r * 0.61, h * 0.12],
        [0, h * 0.45],
      ],
      8,
    )
    for (let j = 0; j < 6; j++)
      k.at(0, 0, 0, (j * PI) / 3, () => {
        k.box('metal', silver, 0, 0.35, r * 0.95, 0.28, h * 0.52, 0.34)
        k.box('daylight', 0x448eb7, 0.37, h * 0.11, r * 0.94, 0.14, h * 0.29, 0.12)
        const reach = 0.17 * h + (j % 2) * 1.75
        k.lathe(
          'metal',
          0x97c8dc,
          0,
          h * 0.53,
          r * 0.93,
          [
            [r * 0.16, 0],
            [0, reach],
          ],
          4,
        )
        k.lathe(
          'plain',
          snow,
          0,
          h * 0.51,
          r * 0.97,
          [
            [0, -1.3],
            [0.19, 0.54],
          ],
          4,
        )
        k.lathe(
          'daylight',
          0x609dce,
          0,
          h * 0.56,
          r * 0.72,
          [
            [0.141, 0],
            [0, h * 0.31],
          ],
          4,
        )
      })
    for (const y of [0.12, 0.23, 0.41])
      k.lathe(
        'plain',
        snow,
        0,
        h * y,
        0,
        [
          [r * 1.03, 0],
          [r * 1.07, 0.25],
          [r * 0.94, 0.42],
        ],
        8,
      )
  })
}

function frozenCourt() {
  // Behind the original seat a fan-shaped organ of ice curls upward
  // against the snow. The two side aisles remain open to either side.
  slab('ashlar', 0x2c3e59, 600, -103, 43, 3, 23)
  for (let i = -7; i <= 7; i++) {
    const x = 600 + i * 2.23,
      h = 30 - 1.91 * Math.abs(i) + sin(i * 3.41) * 2.13
    solid(x, -101, 2.18, 2.15, h)
    put(x, -101, (k) => {
      k.lathe(
        'metal',
        i % 2 ? 0x66aac1 : 0x9eb1cf,
        0,
        0,
        0,
        [
          [1.33, 0],
          [1.29, h * 0.68],
          [0, h],
        ],
        5,
      )
      k.box('daylight', 0x3c99c4, 0, 0.97, 1.07, 0.26, h * 0.62, 0.38)
      shard(k, 0, 0.1, 1.43, 0.87, h * 0.44, i * 0.14, 0x8bacc4, frost)
    })
  }
  for (const s of sides) {
    iceNeedle(600 + 19 * s, -99, 38, 3.71)
    iceNeedle(600 + 26 * s, -74, 27, 3.89)
    iceNeedle(600 + 35 * s, -61, 34, 4.43)
    for (let j = 0; j < 3; j++) {
      const v = -72.5 - j * 9
      slab('slate', 0x33425d, 600 + 18 * s, v, 1.1, 9, 14)
      slab('plain', snow, 600 + 18 * s, v, 1.91, 9, 1.22, 14)
      put(600 + 18 * s, v, (k) =>
        k.at(0, 0, 0, (-s * PI) / 2, () => {
          k.box('cloth', 0x234c72, 0, 3, 0.71, 4.91, 10, 0.08)
          for (const d of sides) {
            k.box('metal', silver, d * 2.26, 3, 0.79, 0.13, 10, 0.15)
            rod(k, 'metal', silver, [0, 5, 0.91], [1.91 * d, 8, 0.91], 0.13)
            rod(k, 'metal', silver, [0, 11, 0.91], [1.91 * d, 8, 0.91], 0.13)
          }
          k.box('daylight', frost, 0, 5.81, 0.95, 0.12, 5, 0.08)
        }),
      )
    }
  }
  for (const z of [-68, -77, -86, -95]) {
    solid(600, z, 28, 1.34, 18.4, 13.45)
    put(600, z, (k) => {
      for (const s of sides) {
        rod(k, 'metal', silver, [14 * s, 13.86, 0], [0, 17.91, 0], 0.65)
        rod(k, 'plain', snow, [14 * s, 14.31, 0], [0, 18.36, 0], 0.39)
        for (let i = 0; i < 9; i++) {
          const h = 17.66 - i * 0.44
          k.lathe(
            'metal',
            0x80b9d2,
            s * (i + 0.31) * 1.51,
            h,
            0,
            [
              [0, -0.69 - (i % 3) * 0.4],
              [0.31, 0.19],
            ],
            5,
          )
        }
      }
      shard(k, 0, 14.3, 0, 0.69, 4.06, 0, 0x6aacc6, frost)
    })
  }
  for (const s of sides) {
    for (let i = 0; i < 6; i++) {
      const z = -82 + 4 * i
      solid(600 + s * 5.5, z, 0.98, 0.98, 2.42)
      put(600 + s * 5.5, z, (k) => {
        k.lathe(
          'slate',
          0x375275,
          0,
          0,
          0,
          [
            [0.69, 0],
            [0.43, 0.34],
            [0.26, 1.25],
            [0.53, 1.41],
            [0, 1.41],
          ],
          6,
        )
        shard(k, 0, 1.41, 0, 0.32, 1.12, 0, 0x638fbc, frost)
      })
    }
  }
  put(600, -74, (k) => {
    for (const s of sides) {
      k.box('metal', silver, s * 3.58, 0.034, 0, 0.15, 0.024, 29)
      k.box('plain', 0x5890a4, s * 3.86, 0.034, 0, 0.28, 0.026, 29)
      for (let j = 0; j < 16; j++)
        k.box('metal', 0x5b718a, s * 3.14, 0.031, j * 1.71 - 12, 0.29, 0.032, 0.29, { yaw: PI / 4 })
    }
    for (let j = 0; j < 6; j++)
      k.at(0, 0, 0, (j * PI) / 3, () => {
        k.box('metal', 0x8bafc5, 0, 0.061, 2.5, 0.12, 0.024, 5)
        for (const d of sides)
          for (const f of [2.4, 3.42]) {
            k.box('metal', 0x8bafc5, d * 0.48, 0.061, f, 0.12, 0.024, 1.45, { yaw: d * 0.72 })
          }
      })
  })
}

function lodge(x, z) {
  // The workshop is open at both ends. Its workbench and woodpile sit
  // against opposite walls so the gate can be seen through the tent.
  for (const d of sides) {
    slab('timber', bark, x + d * 5, z, 0.38, 14, 4.35)
    slab('timber', bark, x + d * 3.86, z, 1.94, 6, 0.97)
    solid(x + d * 3.86, z, 1.94, 6, 1.88, 0.97)
    for (const q of sides) {
      solid(x + 3.58 * d, z + q * 5.36, 1.45, 1.36, 2.36)
      solid(x + d * 4.21, z + q * 6.72, 0.52, 0.52, 3.1, 2.27)
    }
    for (const v of [-6.72, 0, 6.72]) slab('timber', bark, x + d * 4.71, z + v, 0.57, 0.57, 4.57)
    for (let i = 0; i < 6; i++) {
      const u = d * (i + 0.5),
        low = 7 - (i + 1) * 0.56
      solid(x + u, z, 1, 15.83, low + 1.1, low)
    }
  }
  put(x, z, (k) => {
    k.box('timber', bark, 0, -0.23, 0, 9.73, 0.27, 14.02)
    for (let j = -5; j <= 5; j++) k.box('timber', 0x755249, j * 0.83, 0.04, 0, 0.805, 0.037, 14.1)
    k.box('cloth', 0x5b2d48, 0, 0.078, 0, 3.46, 0.018, 11.84)
    for (const s of sides) {
      for (let i = 0; i < 11; i++)
        k.box('cloth', 0xc0a075, s * 1.3, 0.097, i - 5, 0.24, 0.014, 0.24, { yaw: PI / 4 })
      k.box('plain', silver, s * 1.59, 0.097, 0, 0.069, 0.015, 11.81)
      k.box('metal', iron, 3.86 * s, 0.86, 0, 2.03, 0.16, 6.11)
      for (const y of [0.16, 0.39, 0.65]) k.box('timber', 0x895c42, 2.89 * s, y, 0, 0.18, 0.14, 6.09)
      for (const v of [-5.36, 5.36]) {
        k.box('timber', 0x966a48, s * 3.58, 0, v, 1.44, 1.44, 1.33)
        for (const d of sides) {
          k.box('metal', iron, s * 3.58, 0.63 + d * 0.54, v, 1.47, 0.15, 1.37)
          k.box('metal', iron, s * 3.58 + d * 0.47, 0, v, 0.12, 1.51, 1.39)
          k.box('metal', 0xb59168, s * 3.58, 0.72, v + d * 0.68, 0.32, 0.19, 0.043)
        }
        k.lathe(
          'metal',
          0x755540,
          s * 3.58,
          1.48,
          v,
          [
            [0.22, 0],
            [0.26, 0.11],
            [0.089, 0.27],
            [0, 0.29],
          ],
          7,
        )
        k.lathe(
          'daylight',
          0xff8828,
          s * 3.58,
          1.74,
          v,
          [
            [0.13, 0],
            [0.16, 0.36],
            [0, 0.49],
          ],
          6,
        )
        k.lathe(
          'metal',
          iron,
          s * 3.58,
          2.17,
          v,
          [
            [0.24, 0],
            [0, 0.19],
          ],
          6,
        )
      }
      for (const i of [-2, -1, 0, 1, 2]) {
        const v = i * 1.14
        k.box('timber', 0x987350, 4.03 * s, 2.56, v, 1.38, 0.13, 1.16)
        k.lathe(
          'metal',
          iron,
          4.1 * s,
          2.68,
          v,
          [
            [0.33, 0],
            [0.31, 0.13],
            [0.19, 0.17],
            [0.16, 0.56],
            [0.19, 0.67],
            [0, 0.68],
          ],
          8,
        )
        k.lathe(
          'metal',
          0xbba57f,
          4.1 * s,
          2.79,
          v,
          [
            [0.231, 0],
            [0.231, 0.17],
          ],
          8,
        )
      }
      const a = Math.atan(0.56)
      k.at(
        s * 3,
        5.38,
        0,
        0,
        () => {
          k.box('timber', bark, 0, -0.14, 0, 6.94, 0.38, 15.83, { base: true })
          k.box('plain', snow, 0, 0.24, 0, 6.94, 0.41, 15.83, { base: true })
          for (const t of sides)
            k.box('timber', bark, 0, -0.29, 7.9 * t, 7.4, 0.34, 0.21, { base: true })
        },
        0,
        -s * a,
      )
      for (const v of [-6.72, 0, 6.72]) {
        rod(k, 'timber', bark, [4.63 * s, 2.34, v], [2.44 * s, 4.41, v], 0.28)
        for (const h of [0.34, 1.76, 3.72]) k.box('metal', iron, 4.71 * s, h, v, 0.63, 0.17, 0.64)
        k.box('metal', dark, s * 4.21, 2.27, v, 0.46, 0.83, 0.48)
        k.box('daylight', 0xffb55f, s * 4.21, 2.41, v, 0.49, 0.52, 0.5)
      }
      for (let i = 0; i < 9; i++) {
        const a = i * 0.54 - 2.15
        if (s === 1)
          k.at(
            3.67,
            1.14,
            a,
            0,
            () =>
              k.lathe(
                'timber',
                bark,
                0,
                0,
                0,
                [
                  [0, -0.68],
                  [0.21, -0.68],
                  [0.21, 0.68],
                  [0, 0.68],
                ],
                6,
              ),
            0,
            PI / 2,
          )
        else
          k.box('timber', i % 2 ? iron : 0x805346, -3.87, 0.97, a, 0.74, 0.34 + (i % 3) * 0.167, 0.45)
      }
    }
    for (const s of sides) {
      k.box('timber', 0x754e36, 0, 4.12, s * 7.12, 10.12, 0.35, 0.34)
      rod(k, 'timber', bark, [s * 3.16, 4.43, 7.14], [0, 6.53, 7.14], 0.24)
      k.box('timber', bark, 0, 4.22, s * 7.12, 0.37, 2.83, 0.37)
      for (let j = 0; j < 9; j++) {
        const u = (j + 0.21) * s * 0.61,
          y = 6.76 - 0.56 * Math.abs(u) - 1.19 - 0.49 * sin(j * 2.67 + s)
        k.lathe(
          'metal',
          0x84aacc,
          u,
          0,
          7.76,
          [
            [0, y],
            [0.19, 7.62 - 0.56 * Math.abs(u)],
          ],
          5,
        )
      }
    }
    for (const v of [-6.72, 0, 6.72])
      k.box('timber', bark, 0, 4.28, v, 9.61, 0.24, 0.43, { base: true })
  })
  for (const d of sides) {
    solid(x + 4.03 * d, z, 1.38, 5.72, 3.4, 2.56)
    solid(x, z + 7.12 * d, 10.14, 0.34, 4.47, 4.12)
  }
  solid(x, z + 7.76, 10, 0.37, 7.49, 2.51)
  for (const v of [-6.72, 0, 6.72]) solid(x, z + v, 10, 0.43, 4.52, 4.28)
}

export function highPass() {
  const rand = random(seed + 9931)
  frozenCourt()
  lodge(576, 52)
  for (const s of sides) {
    for (let j = 0; j < 13; j++) {
      const x = 600 + s * (32 + j * 5.41),
        z = -40 - rand() * 13
      escarpment(x, z, 5 + rand() * 3.11, 12 + rand() * 20, rand)
    }
    for (let j = 0; j < 8; j++) escarpment(600 + s * (8 + j * 8.31), -112, 8, 19 + rand() * 31, rand)
    for (let i = 0; i < 6; i++) {
      const z = 88 - i * 19
      const x = 600 + s * (13 + rand() * 2)
      if (s < 0 && z > 37 && z < 67) continue
      for (let j = 0; j < 4; j++) {
        const u = x + s * j * 2.9,
          v = z + sin(j * 6.92) * 5
        const h = 9 + rand() * 10
        solid(u, v, 0.67, 0.67, h)
        put(u, v, (k) => spruce(k, h, 300 + i * 15 + j * 2 + s, true))
      }
    }
    // Narrow flags mark the path in whiteout and interrupt the repeated
    // crystal silhouette well before the entrance comes into view.
    for (let j = 0; j < 4; j++) {
      const z = 77 - j * 31,
        x = 600 + s * (5.41 + (j % 2))
      solid(x, z, 0.35, 0.35, 5.81)
      put(x, z, (k) => {
        k.lathe(
          'timber',
          bark,
          0,
          0,
          0,
          [
            [0.158, 0],
            [0.089, 5.81],
          ],
          6,
        )
        k.box('timber', bark, s * 0.91, 5.35, 0, 2.18, 0.12, 0.14)
        k.box('cloth', 0x903452, s * 0.98, 2.3, 0, 1.71, 3, 0.052)
        for (const t of sides) k.box('metal', silver, s * 0.98 + t * 0.65, 2.3, 0, 0.052, 3, 0.082)
        shard(k, s * 0.98, 3.01, 0, 0.34, 1.62, 0, 0x915560, silver)
      })
    }
  }
}
