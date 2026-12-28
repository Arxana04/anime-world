import { put, solid, places } from './plan.js'
import { band, dark, gold, iron, rod, sides, PI, sin, cos } from './depth.js'

const stone = 0x423855,
  blue = 0x233958,
  jade = 0x51e7ca,
  lamp = 0xffb954
const cx = -565,
  cz = -72
// Finite bases keep these interior solids in the motion grid and off the
// surface atlas. The floor is level throughout this part of the island.
function panel(x, z, w, d, height, y = 0, color = stone) {
  solid(x, z, w, d, y + height, y || -1)
  put(x, z, (k) => k.box('ashlar', color, 0, y, 0, w, height, d, { base: y > 0 }))
}

export function chartRoom(wall, z, h, d) {
  const turn = -89.4
  const gap = 5
  for (const s of sides) {
    const edge = z + (s * d) / 2,
      jamb = turn + (s * gap) / 2
    const span = Math.abs(edge - jamb)
    // Retain the surface footprint and the old amber moulding.
    solid(wall, (edge + jamb) / 2, 1.38, span, h)
    put(wall, (edge + jamb) / 2, (k) => {
      k.box('ashlar', stone, 0, 0, 0, 1.38, h, span)
      k.box('daylight', 0xffc653, -0.75, 0.7, 0, 0.16, 0.15, span)
    })
  }
  panel(wall, turn, 1.38, gap, h - 4.6, 4.6)
  panel(-571, turn - 2.95, 17, 0.9, 5.4)
  panel(-573.5, turn + 2.95, 12, 0.9, 5.4)
  panel(cx + 2.95, turn, 0.9, 6.8, 5.4)
  panel(-571, turn + 0.225, 17, 6.35, 0.8, 4.6, dark)
  put(-571, turn, (k) => {
    k.box('slate', blue, 0, -0.24, 0.225, 17, 0.262, 6.35)
    for (const s of sides) {
      k.box('metal', gold, 0, 0.026, s * 1.67, 16, 0.02, 0.069)
      for (let j = 0; j < 4; j++) {
        const x = -8.17 + j * 3.68
        k.box('metal', iron, x, 0, s * 2.41, 0.43, 4.59, 0.17)
        k.box('daylight', jade, x - 0.22, 1.1, s * 2.41, 0.046, 1.84, 0.083)
        k.box('metal', gold, x, 3.83, s * 2.41, 0.51, 0.12, 0.26)
      }
    }
    for (let j = 0; j < 21; j++) {
      const x = 6 - 1.39 * j
      k.box('metal', gold, x, 0.025, 0, 0.36, 0.016, 0.36, { yaw: PI / 4 })
      k.box('daylight', jade, x, 0.042, 0, 0.18, 0.011, 0.18, { yaw: PI / 4 })
    }
    for (let j = 1; j < 7; j++)
      k.box('daylight', jade, 6, 0.044, j * 1.39, 0.19, 0.018, 0.19, { yaw: PI / 4 })
  })
  for (const s of sides) {
    panel(cx + 11 * s, cz, 1, 28, 11)
    panel(cx + 6.75 * s, cz - 14, 8.5, 1, 11)
  }
  panel(cx, cz - 14, 5, 1, 6.4, 4.6)
  panel(cx, cz + 14, 22, 1, 11)
  panel(cx, cz, 23, 29, 1, 10, dark)
  put(cx, cz, (k) => {
    k.box('slate', dark, 0, -0.24, 0, 22, 0.262, 28)
    for (let j = -6; j <= 6; j++)
      for (let i = -5; i <= 5; i++)
        k.face(
          'paving',
          (i + j) % 2 ? 0x30314b : 0x393954,
          [
            [-1, 1],
            [1, 1],
            [1, -1],
            [-1, -1],
          ].map(([x, z]) => [i * 2 + x * 0.988, 0.04, j * 2 + z * 0.988]),
        )
    for (const r of [3.3, 4.28, 4.52]) band(k, 'metal', gold, r, 0.063, 0.043, 48)
    for (const s of sides) {
      k.box('metal', gold, s * 5, 0.046, 0, 0.082, 0.013, 26)
      k.box('metal', gold, 0, 0.046, s * 6, 20, 0.013, 0.082)
    }
    for (let j = 0; j < 24; j++)
      k.at(0, 0, 0, (j * PI) / 12, () => {
        k.box(
          j % 6 ? 'metal' : 'daylight',
          j % 6 ? gold : jade,
          0,
          0.048,
          3.83,
          0.1,
          0.014,
          j % 6 ? 0.31 : 0.84,
        )
      })
  })
  for (const s of sides) {
    for (const t of sides) {
      pier(cx + s * 5.5, cz + t * 6)
      cabinet(cx + 9.87 * s, cz + 6 * t, s)
    }
    arch(cx, cz + 6 * s, 5.5, 0)
    arch(cx + 5.5 * s, cz, 6, PI / 2)
  }
  put(-592.4, -89.4, (k) => {
    for (let i = 1; i <= 6; i++) {
      const x = 0,
        z = 1.37 * i
      k.box('metal', gold, x, 0.025, z, 0.32, 0.015, 0.32, { yaw: PI / 4 })
      k.box('daylight', jade, x, 0.042, z, 0.16, 0.011, 0.16, { yaw: PI / 4 })
    }
  })
  starCeiling()
  clock()
  chart()
}

function pier(x, z) {
  solid(x, z, 1.57, 1.57, 10, -1)
  put(x, z, (k) => {
    k.box('ashlar', iron, 0, 0, 0, 1.58, 0.37, 1.58)
    k.lathe(
      'slate',
      0x67586a,
      0,
      0.36,
      0,
      [
        [0.76, 0],
        [0.74, 0.38],
        [0.47, 0.58],
        [0.41, 4.43],
        [0.74, 4.8],
        [0.79, 5.12],
        [0, 5.16],
      ],
      10,
    )
    for (const y of [0.67, 1.24, 4.58, 5.37])
      k.lathe(
        'metal',
        gold,
        0,
        y,
        0,
        [
          [0.45, 0],
          [0.8, 0.059],
          [0.81, 0.14],
          [0.45, 0.223],
        ],
        10,
      )
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, (i * PI) / 4, () => {
        k.box('metal', iron, 0, 1.57, 0.44, 0.11, 2.93, 0.107)
        k.box('daylight', lamp, 0, 1.64, 0.491, 0.044, 2.74, 0.029)
      })
  })
}

// Quadratic quarter-arches meet above the aisles. Give each segment its
// own overhead bound so the follow camera stays clear of the springers.
function arch(x, z, span, yaw) {
  for (const s of sides) {
    const p = (t) => [s * span * (1 - t * t), 5.5 + 4.28 * (2 * t - t * t), 0]
    for (let i = 0; i < 7; i++) {
      const a = p(i / 7),
        b = p((i + 1) / 7)
      const u = (a[0] + b[0]) / 2,
        len = Math.abs(a[0] - b[0]) + 0.42
      solid(x + u * cos(yaw), z - u * sin(yaw), yaw ? 0.69 : len, yaw ? len : 0.69, 10, a[1] - 0.37)
      put(x, z, (k) =>
        k.at(0, 0, 0, yaw, () => {
          rod(k, 'ashlar', i % 2 ? 0x615669 : 0x52495e, a, b, 0.67)
          for (const side of sides)
            rod(k, 'metal', gold, [a[0], a[1], side * 0.34], [b[0], b[1], side * 0.34], 0.09)
        }),
      )
    }
  }
}
function cabinet(x, z, s) {
  solid(x, z, 1.21, 5.46, 4.8, -1)
  put(x, z, (k) => {
    k.box('timber', 0x4c3035, s * 0.53, 0, 0, 0.14, 4.77, 5.4)
    for (const a of sides) k.box('timber', 0x723f36, 0, 0, 2.62 * a, 1.16, 4.73, 0.17)
    for (let i = 0; i < 5; i++) {
      const h = 0.28 + i * 1.07
      k.box('timber', 0x694039, 0, h, 0, 1.17, 0.13, 5.43, { base: true })
      k.box('metal', gold, -s * 0.59, h + 0.04, 0, 0.035, 0.055, 5.44)
      if (i === 4) break
      for (let j = 0; j < 10; j++) {
        const v = -2.21 + j * 0.49,
          tall = 0.46 + 0.32 * Math.abs(sin(i + j * 2.13))
        const color = [0x763245, 0x255051, 0xad723f, blue][(j + i * 3) % 4]
        k.box('cloth', color, 0, h + 0.131, v, 0.92, tall, 0.434)
        for (const y of [0.22, 0.31])
          k.face('metal', gold, [
            [-s * 0.465, h + y, v - 0.193 * s],
            [-s * 0.465, h + y, v + 0.193 * s],
            [-s * 0.465, h + y + 0.039, v + 0.193 * s],
            [-s * 0.465, h + y + 0.039, v - 0.193 * s],
          ])
      }
    }
  })
}

// An astronomical dial fills the blind end. The suspended plumb comes
// down over the central city in the same direction as the pointer.
function clock() {
  solid(cx, cz + 12.99, 9, 1.1, 9.96, -1)
  put(cx, cz + 13, (k) =>
    k.at(
      0,
      5,
      0,
      0,
      () => {
        k.lathe(
          'metal',
          blue,
          0,
          -0.37,
          0,
          [
            [4.46, 0],
            [4.46, 0.34],
            [0, 0.34],
          ],
          32,
        )
        for (const r of [4.41, 4.19, 3.15, 2.94, 1.48]) band(k, 'metal', gold, r, 0.103, 0.015)
        for (let i = 0; i < 36; i++)
          k.at(0, 0, 0, (i * PI) / 18, () => {
            k.box(
              'daylight',
              i % 3 ? lamp : jade,
              0,
              0.04,
              3.61,
              i % 3 ? 0.066 : 0.129,
              0.08,
              i % 3 ? 0.34 : 0.84,
            )
            if (i % 3 === 0)
              k.face('metal', gold, [
                [-0.39, 0.13, 0.26],
                [0, 0.13, 2.82],
                [0.39, 0.13, 0.26],
              ])
          })
        k.lathe(
          'daylight',
          jade,
          0,
          0.12,
          0,
          [
            [0.67, 0],
            [0.61, 0.16],
            [0, 0.34],
          ],
          12,
        )
      },
      -PI / 2,
    ),
  )
}
function chart() {
  // Overlap narrow strips to follow the round lip.
  for (let i = -5; i <= 5; i++) {
    const r = Math.sqrt(2.62 ** 2 - (i * 0.47) ** 2)
    solid(cx, cz + 0.47 * i, r * 2, 0.47, 1.02, -1)
  }
  solid(cx, cz, 1.22, 1.22, 10, 3.68)
  put(cx, cz, (k) => {
    k.lathe(
      'slate',
      iron,
      0,
      0,
      0,
      [
        [2.57, 0],
        [2.57, 0.29],
        [1.93, 0.48],
        [1.91, 0.72],
        [2.61, 0.91],
        [2.61, 1.02],
        [0, 1.02],
      ],
      32,
    )
    for (const y of [0.18, 0.93])
      k.lathe(
        'metal',
        gold,
        0,
        y,
        0,
        [
          [2.62, 0],
          [2.62, 0.079],
        ],
        32,
      )
    band(k, 'daylight', jade, 2.39, 0.027, 1.029)
    for (let j = 0; j < 4; j++)
      k.at(0, 0, 0, (j * PI) / 2, () => k.box('metal', gold, 0, 1.028, 0.91, 0.065, 0.016, 1.29))
    places.forEach(([x, z], i) => {
      const tone = [lamp, 0xb77aff, 0xa8edff, 0xff5829, 0x76c58e][i]
      k.at(x / 370, 1.021, z / 370, 0, () => {
        k.lathe(
          'metal',
          tone,
          0,
          0,
          0,
          [
            [0.536, 0],
            [0.46, 0.097],
            [0, 0.097],
          ],
          10,
        )
        band(k, 'daylight', tone, 0.484, 0.041, 0.103, 16)
        // A colonnade, frozen peaks, a fiery crenellated keep and a
        // volcanic caldera mark the directions around the city model.
        if (i === 1) {
          for (let n = -1; n <= 1; n++) {
            k.box('metal', blue, n * 0.267, 0.1, 0, 0.115, 0.365, 0.31)
            k.box('daylight', tone, n * 0.267, 0.428, 0, 0.145, 0.037, 0.33)
          }
          k.box('slate', iron, 0, 0.465, 0, 0.74, 0.092, 0.39)
          k.gable('metal', tone, 0, 0.557, 0, 0.78, 0.44, 0.19, {
            eave: 0.036,
            end: 0.024,
            thick: 0.033,
            trim: gold,
          })
          return
        }
        if (i === 3) {
          k.box('slate', dark, 0, 0.095, 0, 0.45, 0.38, 0.45)
          for (const a of sides)
            for (const b of sides) {
              k.box('metal', iron, a * 0.23, 0.095, b * 0.23, 0.154, 0.5, 0.154)
              k.box('daylight', tone, a * 0.23, 0.595, b * 0.23, 0.138, 0.088, 0.138)
            }
          k.lathe(
            'daylight',
            tone,
            0,
            0.475,
            0,
            [
              [0.139, 0],
              [0, 0.42],
            ],
            6,
          )
          return
        }
        if (i === 4) {
          k.lathe(
            'rock',
            iron,
            0,
            0.095,
            0,
            [
              [0.414, 0],
              [0.28, 0.27],
              [0.175, 0.28],
              [0.119, 0.159],
            ],
            9,
          )
          k.lathe(
            'daylight',
            0xff7225,
            0,
            0.314,
            0,
            [
              [0.151, 0],
              [0, 0],
            ],
            9,
          )
          band(k, 'metal', tone, 0.29, 0.094, 0.377, 9)
          return
        }
        for (let n = -1; n <= 1; n++) {
          const h = 0.57 - Math.abs(n) * 0.24
          if (!i) k.box('metal', blue, n * 0.186, 0.1, 0, 0.152, h, 0.18)
          else
            k.lathe(
              'slate',
              tone,
              n * 0.184,
              0.1,
              0,
              [
                [0.134, 0],
                [0.048, h * 0.73],
                [0, h],
              ],
              5,
            )
          k.box('daylight', tone, n * 0.184, 0.1 + h, 0, 0.054, 0.083, 0.054)
        }
      })
    })
    k.lathe(
      'metal',
      gold,
      0,
      4.72,
      0,
      [
        [0.061, 0],
        [0.061, 4.79],
        [0.64, 5.08],
        [0.64, 5.28],
      ],
      8,
    )
    k.lathe(
      'daylight',
      jade,
      0,
      3.68,
      0,
      [
        [0, 0],
        [0.45, 0.78],
        [0, 1.29],
      ],
      6,
    )
  })
}

// The ceiling echoes the compass on the ground. The dots and hairlines
// are faces on the underside so even a near-vertical camera sees the vault.
function starCeiling() {
  put(cx, cz, (k) =>
    k.at(
      0,
      10,
      0,
      0,
      () => {
        for (const r of [1.46, 1.64, 4.18, 4.44, 6.97, 8.92])
          band(k, 'metal', gold, r, 0.065, 0.012, 48)
        const star = (x, z, w, c) =>
          k.face('daylight', c, [
            [x - w, 0.046, z],
            [x, 0.046, z + w],
            [x + w, 0.046, z],
            [x, 0.046, z - w],
          ])
        for (let i = 0; i < 116; i++) {
          const x = 10 * sin(i * 73.4),
            z = 12.9 * cos(i * 3.14 * 0.887)
          star(x, z, i % 7 ? 0.052 : 0.104, i % 4 ? 0xb8d9ff : lamp)
        }
        for (let j = 0; j < 12; j++)
          k.at(0, 0, 0, (PI * j) / 6, () => {
            const r = j % 3 ? 6.2 : 8.27
            k.face('metal', gold, [
              [-0.56, 0.017, 1.71],
              [0, 0.017, 3.89],
              [0.56, 0.017, 1.71],
            ])
            k.face('daylight', jade, [
              [-0.12, 0.021, 1.96],
              [0, 0.021, 3.49],
              [0.12, 0.021, 1.96],
            ])
            for (const side of sides)
              k.face('metal', gold, [
                [side * 0.79 - 0.038, 0.029, 4.56],
                [side * 0.18 - 0.038, 0.029, r],
                [side * 0.18 + 0.038, 0.029, r],
                [side * 0.79 + 0.038, 0.029, 4.56],
              ])
            star(0, r, 0.26, j % 3 ? lamp : jade)
          })
      },
      PI,
    ),
  )
  // Narrow lantern screens between the bookcases, behind the reading aisle.
  for (const s of sides) {
    const x = cx + s * 10.32
    solid(x, cz, 0.46, 4.43, 9, -1)
    put(x, cz, (k) => {
      k.box('metal', iron, 0, 0, 0, 0.42, 9, 4.36)
      for (const t of sides) {
        k.box('metal', gold, -s * 0.22, 0.51, t * 1.97, 0.08, 7.86, 0.087)
        for (let j = 0; j < 4; j++) {
          const y = 1.24 + 1.52 * j
          rod(k, 'metal', gold, [-s * 0.23, y, 0], [-s * 0.23, y + 0.76, 1.34 * t], 0.086)
          rod(k, 'metal', gold, [-s * 0.23, y + 1.52, 0], [-s * 0.23, y + 0.76, 1.34 * t], 0.086)
        }
      }
      for (let j = -4; j <= 4; j++)
        k.box(
          'daylight',
          lamp,
          -s * 0.22,
          1.05 + 0.26 * Math.abs(j),
          j * 0.36,
          0.026,
          6.45 - 0.52 * Math.abs(j),
          0.063,
        )
    })
  }
}
