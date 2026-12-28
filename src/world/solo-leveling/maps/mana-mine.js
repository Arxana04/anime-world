import { put, solid, seed } from './plan.js'
import { random } from '../../../shared/terrain-math.js'
import { PI, cos, sin, rod, dark, gold, iron, shard, sides, slab, base } from './depth.js'

const timber = 0x674738,
  lamp = 0xffba57,
  blue = 0x43dcff
const seam = 0x3967af,
  stone = 0x383349

// X-aligned haulways turn north into a higher excavation. Both doors
// occupy gaps between columns, five to six metres off each column axis.
export function mineDoor(x, z, h, d) {
  const crossing = z === 55 ? 60 : -2
  for (const s of sides) {
    const start = crossing + s * 4
    const end = z + (s * d) / 2
    slab('ashlar', stone, x, (start + end) / 2, 1.38, Math.abs(end - start), h)
    slab('metal', iron, x, start + s * 0.21, 1.95, 0.42, 7.7)
  }
  slab('ashlar', stone, x, crossing, 1.38, 8, h - 7.2, 7.2)
  put(x, crossing, (k) => {
    for (const t of sides) {
      k.box('metal', gold, t * 0.74, 7.44, 0, 0.16, 0.34, 9.1)
      for (const s of sides) k.box('daylight', blue, t * 0.98, 0.12, s * 4.2, 0.08, 6.74, 0.15)
    }
  })
}

// Offset only the exposed edge of each broken stratum. The collision slab
// follows its deepest projection and the rear wall closes small corner gaps.
function wall(a, b, x, z, h, side, rand) {
  const alongX = a !== x
  const span = alongX ? x - a : z - b
  const count = Math.ceil(Math.abs(span) / 3.7)
  const length = span / count
  for (let i = 0; i < count; i++) {
    const u = a + (alongX ? (i + 0.5) * length : 0),
      v = b + (alongX ? 0 : (i + 0.5) * length)
    const w = Math.abs(length)
    const rocks = []
    for (let j = 0; j < 4; j++) {
      const y = (h * j) / 4,
        reach = 0.3 + rand() * 1.2
      rocks.push([y, reach, rand() - 0.5, rand() - 0.5])
      const depth = reach + 0.45
      solid(
        u + (alongX ? 0 : side * (depth / 2 - 0.45)),
        v + (alongX ? side * (depth / 2 - 0.45) : 0),
        alongX ? w : depth,
        alongX ? depth : w,
        y + h / 4,
        j ? y : -Infinity,
      )
    }
    put(u, v, (k) =>
      k.at(0, 0, 0, alongX ? (side > 0 ? 0 : PI) : (side * PI) / 2, () => {
        for (const [y, r, jitter, t] of rocks) {
          const e = w / 2 + 0.04,
            rise = h / 4
          const low = [
            [-e, y, 0],
            [-e * 0.55 + jitter * 0.33, y, r * 0.88],
            [e * 0.57, y, r],
            [e, y, 0.21],
          ]
          const high = [
            [-e, y + rise, 0],
            [-e * 0.75, y + rise, r * 0.59],
            [e * 0.4 + t * 0.5, y + rise, r * 0.68],
            [e, y + rise, 0.28],
          ]
          for (let j = 0; j < 3; j++)
            k.face('slate', j === 1 ? stone : iron, [low[j], low[j + 1], high[j + 1], high[j]])
          k.face('slate', dark, low)
          k.face('slate', stone, high.reverse())
        }
        k.box('slate', dark, 0, 0, -0.34, w + 0.09, h, 0.53)
      }),
    )
  }
}

function bed(x, z, size, n, rand) {
  const splinters = []
  for (let j = 0; j < n; j++) {
    const theta = j * 2.38,
      u = cos(theta) * size * 0.27,
      v = sin(theta) * size * 0.24
    const r = (0.057 + rand() * 0.08) * size
    splinters.push([u, v, r, (j === 0 ? 1 : 0.28 + rand() * 0.55) * size, theta])
  }
  solid(x, z, size * 0.69, size * 0.69, size)
  put(x, z, (k) => {
    k.lathe(
      'slate',
      stone,
      0,
      0,
      0,
      [
        [size * 0.42, 0],
        [size * 0.29, size * 0.17],
        [0, size * 0.23],
      ],
      7,
    )
    for (const [u, v, r, h, a] of splinters) {
      k.at(u, 0.01, v, a, () =>
        shard(k, 0, 0, 0, r, h, cos(a) * 0.18 * size, seam, a > 11 ? 0x5686e7 : blue),
      )
    }
  })
}

function brace(x, z, width, h, turned = false) {
  const beam = 0.46
  solid(x, z, turned ? 0.7 : width + 0.8, turned ? width + 0.8 : 0.7, h, h - 0.7)
  for (const d of sides) {
    const r = width * 0.5 * d
    solid(x + (turned ? 0 : r), z + (turned ? r : 0), 0.78, 0.78, h)
    for (let i = 0; i < 3; i++) {
      const t = (i + 0.5) / 3
      const v = r - d * 1.76 * t
      solid(
        x + (turned ? 0 : v),
        z + (turned ? v : 0),
        0.9,
        0.9,
        h - 1.76 + t * 1.8,
        h - 2.79 + t * 1.8,
      )
    }
  }
  put(x, z, (k) =>
    k.at(0, 0, 0, turned ? PI / 2 : 0, () => {
      k.box('timber', timber, 0, h - 0.7, 0, width + 0.8, 0.7, 0.63, base)
      for (const s of sides) {
        const u = (s * width) / 2
        k.box('timber', timber, u, 0, 0, beam, h, 0.57)
        for (const y of [0.29, 1.19, h - 2.81, h - 1.24]) {
          k.box('metal', iron, u, y, 0, 0.63, 0.34, 0.67)
          for (const t of sides) k.box('metal', gold, u, y + 0.11, t * 0.344, 0.09, 0.11, 0.046)
        }
        rod(k, 'timber', timber, [u, h - 2.29, 0], [u - s * 1.76, h - 0.53, 0], 0.39)
        k.box('metal', dark, u - s * 0.38, 2.1, 0, 0.39, 0.92, 0.41)
        k.box('daylight', lamp, u - s * 0.42, 2.22, 0, 0.36, 0.59, 0.42)
        for (const t of sides) k.box('metal', dark, u - s * 0.42, 2.18, t * 0.219, 0.064, 0.68, 0.05)
      }
    }),
  )
}

function cart(x, z, yaw) {
  const w = 1.71,
    d = 2.82
  solid(x, z, yaw ? d : w, yaw ? w : d, 2.1)
  put(x, z, (k) =>
    k.at(0, 0, 0, yaw, () => {
      k.box('metal', dark, 0, 0.44, 0, 1.35, 0.32, 2.5, base)
      k.box('metal', timber, 0, 0.73, 0, 1.54, 0.89, 2.67)
      for (const s of sides) {
        for (const v of [-0.91, 0.91]) {
          k.at(
            s * 0.68,
            0.36,
            v,
            0,
            () => {
              k.lathe(
                'metal',
                iron,
                0,
                0,
                0,
                [
                  [0, -0.1],
                  [0.38, -0.1],
                  [0.38, 0.1],
                  [0, 0.1],
                ],
                10,
              )
              k.lathe(
                'metal',
                gold,
                0,
                0,
                0,
                [
                  [0.113, -0.14],
                  [0.113, 0.14],
                  [0, 0.14],
                ],
                8,
              )
            },
            0,
            (-s * PI) / 2,
          )
          k.box('metal', iron, s * 0.78, 0.54, v, 0.091, 1.13, 0.13)
        }
        k.box('metal', gold, s * 0.79, 1.56, 0, 0.096, 0.14, 2.79)
        k.box('metal', iron, 0, 1.56, s * 1.37, 1.64, 0.14, 0.096)
        for (const y of [0.78, 1.13]) k.box('metal', iron, s * 0.78, y, 0, 0.079, 0.061, 2.61)
      }
      for (let i = 0; i < 14; i++)
        shard(
          k,
          0.45 * sin(i * 2.2),
          1.5,
          (i - 7) * 0.16,
          0.23,
          0.49 + 0.13 * cos(i),
          0.16,
          seam,
          blue,
          i,
        )
    }),
  )
}

function track(x, z, length, yaw) {
  put(x, z, (k) =>
    k.at(0, 0, 0, yaw, () => {
      for (const s of sides) {
        k.box('metal', iron, s * 0.68, 0.092, 0, 0.12, 0.085, length)
        k.box('metal', 0xabadba, s * 0.68, 0.177, 0, 0.158, 0.024, length)
      }
      const n = Math.floor(length / 1.13)
      for (let j = 0; j < n; j++) {
        const v = ((j + 0.5) / n - 0.5) * length
        k.box('timber', timber, 0, 0, v, 2.04, 0.093, 0.23)
        for (const t of sides) k.box('metal', gold, t * 0.83, 0.093, v, 0.1, 0.048, 0.1)
      }
    }),
  )
  // The rail bed lifts the feet by 17 cm and stays off every spawn point.
  for (const t of sides)
    solid(
      x + (yaw ? 0 : t * 0.68),
      z + (yaw ? t * 0.68 : 0),
      yaw ? length : 0.12,
      yaw ? 0.12 : length,
      0.18,
    )
}

export function mine() {
  const rand = random(seed + 864)
  for (const [z, start] of [
    [60, -585],
    [-2, -570.5],
  ]) {
    const end = -545,
      mid = (start + end) * 0.5,
      len = end - start
    slab('slate', dark, mid, z, len, 10, 1.6, 8.2)
    slab('slate', stone, -545, z, 1.1, 10.3, 5.2, 9.8)
    for (const s of sides) wall(start, z + s * 5, end, z + s * 5, 8.2, -s, rand)
    for (let u = start + 3; u < end; u += 8) brace(u, z, 6.6, 8.2, true)
    track((start - 533) / 2, z - 1.65, -533 - start, PI / 2)
  }
  slab('slate', dark, -533, 29, 24.5, 79.5, 2.3, 15)
  for (const z of [-10, 68]) wall(-545, z, -521, z, 15, z === 68 ? -1 : 1, rand)
  wall(-521, -10, -521, 68, 15, -1, rand)
  for (const [a, b] of [
    [-10, -7],
    [3, 55],
    [65, 68],
  ])
    wall(-545, a, -545, b, 15, 1, rand)
  put(-533, 29, (k) => k.box('rock', 0x312f42, 0, -0.24, 0, 23.64, 0.276, 77.91))
  track(-530.65, 27.35, 57.3, 0)
  // Arc each rail into the long shaft with a shared centre of curvature.
  for (const s of sides)
    for (const t of sides) {
      const z = 27.35 + s * 28.65
      put(-533, z, (k) => {
        const sweep = { from: s > 0 ? 0 : PI / 2, to: s > 0 ? PI / 2 : PI }
        const r = 2.35 + t * 0.68
        k.lathe(
          'metal',
          0xabadba,
          0,
          0,
          0,
          [
            [r - 0.06, 0.09],
            [r - 0.06, 0.201],
            [r + 0.06, 0.201],
            [r + 0.06, 0.09],
          ],
          10,
          { ...sweep, inside: true },
        )
      })
      for (let j = 0; j < 10; j++) {
        const a = ((j + 0.5) * PI) / 20
        const r = 2.35 + t * 0.68
        solid(-533 + r * sin(a), z + s * r * cos(a), 0.44, 0.44, 0.18)
      }
    }
  for (const z of [9, 32, 50]) brace(-533, z, 14.72, 14.5)
  for (const s of sides) {
    for (let j = 0; j < 21; j++) {
      const z = -5 + j * 3.46
      if (s < 0 && (Math.abs(z + 2) < 6 || Math.abs(z - 60) < 6)) continue
      bed(-533 + s * (8.95 + rand()), z, 2.5 + rand() * 3.6, 8, rand)
      if (j % 3 === 1) bed(-533 + s * 5.94, z, 1.26 + rand(), 6, rand)
    }
  }
  for (let i = 0; i < 10; i++) bed(-542 + i * 2, -7, 4 + rand() * 4.1, 9, rand)
  // Short roof clusters vary the colour up high. Their low points stay
  // well above the loaded carts and below the sealed outer cap.
  for (let j = 0; j < 45; j++) {
    const x = -533 + sin(j * 7.231) * 9.21,
      z = rand() * 72 - 7
    const h = rand() * 3.49 + 1.63
    solid(x, z, 2.55, 2.55, 15, 15 - h)
    put(x, z, (k) =>
      k.at(
        0,
        15,
        0,
        j * 2.39,
        () => {
          k.lathe(
            'slate',
            iron,
            0,
            0,
            0,
            [
              [1.72, 0],
              [0.72, h * 0.45],
              [0, h],
            ],
            5,
          )
          shard(k, 0.52, 0, 0.61, 0.51, h * 0.91, 0.38, seam, 0x467fbe)
        },
        PI,
      ),
    )
  }
  for (const z of [18, 42]) cart(-530.65, z, 0)
  cart(-558, 58.35, PI / 2)
}

// Dust and splinters hide the square cut at the foot of the wall. A sagging
// lamp cable leads through each exit. Keep all the ridges below the treads.
function workings(x, z, length, id) {
  const rand = random(seed + id)
  put(x, z, (k) => {
    k.box('rock', 0x413748, 0, -0.21, 0, length, 0.246, 9.42)
    for (const s of sides) {
      for (let j = 0; j < 65; j++) {
        const u = (rand() - 0.5) * length,
          v = s * (2.93 + rand() * 0.94),
          r = rand() * 0.31 + 0.094
        const a = [u - r, 0.037, v],
          b = [u + r, 0.037, v - r],
          c = [u + r * 0.87, 0.037, v + r],
          t = [u, 0.078 + r * 0.51, v]
        k.face('rock', 0x34293f, [a, t, b])
        k.face('slate', 0x433a57, [b, t, c])
        k.face('rock', 0x3b3249, [c, t, a])
      }
    }
  })
  for (let j = 0; j < Math.floor(length / 8); j++) {
    const u = x - length / 2 + 3 + 8 * j
    if (u + 8 > x + length / 2) break
    const low = 5.91 + rand() * 0.47
    solid(u + 4, z + 1.67, 8, 0.3, 7.56, low - 0.13)
    put(u, z, (k) => {
      const at = (t) => [t * 8, low + (7.47 - low) * (2 * t - 1) ** 2, 1.67]
      for (let q = 0; q < 5; q++) rod(k, 'metal', dark, at(0.2 * q), at(0.2 * (q + 1)), 0.065)
    })
  }
}

function supply(x, z, angle) {
  solid(x, z, 2.36, 1.21, 1.38)
  put(x, z, (k) =>
    k.at(0, 0, 0, angle, () => {
      k.box('timber', timber, 0, 0.01, 0, 2.24, 1.14, 1.11)
      for (const t of sides) {
        k.box('metal', iron, t * 0.72, 0, 0, 0.16, 1.21, 1.19)
        for (const d of sides) {
          k.box('metal', gold, t * 0.72, 0.68, d * 0.62, 0.107, 0.13, 0.04)
          k.box('timber', 0x916344, 0, 0.54 + t * 0.42, d * 0.56, 2.27, 0.14, 0.09)
        }
      }
      k.box('metal', gold, 0, 1.19, 0, 0.52, 0.17, 0.16)
      k.box('metal', dark, 0, 1.22, 0, 0.29, 0.069, 0.18)
    }),
  )
}
workings(-565, 60, 40, 63)
workings(-557.75, -2, 25.5, 182)
for (const x of [-578, -569, -557]) supply(x, 62.41, 0.079)
for (const x of [-564, -551]) supply(x, 0.46, -0.063)
for (const [x, z] of [
  [-536, 33],
  [-540, 32],
  [-538, 35],
]) {
  supply(x, z, 0.21)
}
