import { put, solid } from './plan.js'
import { PI, cos, sin, rod, dark, iron, frost, gold, band, sides, slab, flame, base } from './depth.js'
import { arch, disc } from '../../province-craft.js'

const ocean = 0x338aff,
  garnet = 0x85213d,
  warm = 0xff8633,
  brass = 0x95653a,
  steel = 0x5f607d

function lamp(x, z, fire, height = 1) {
  solid(x, z, 1.22, 1.22, height + 1.17)
  put(x, z, (k) => {
    k.lathe(
      'ashlar',
      iron,
      0,
      0.025,
      0,
      [
        [0.84, 0],
        [0.79, 0.12],
        [0.36, 0.31],
        [0.27, height],
        [0.67, height + 0.14],
      ],
      8,
    )
    k.lathe(
      'metal',
      gold,
      0,
      height,
      0,
      [
        [0.48, 0],
        [0.78, 0.13],
        [0.77, 0.22],
        [0, 0.22],
      ],
      10,
    )
    flame(k, 0, height + 0.21, 0, 0.38, 1.12, fire)
    band(k, 'metal', brass, 1.07, 0.11, 0.051, 12)
  })
}

// The lower bronze disks turn into projecting half-shells over the doorway.
// Keep the sightline through the centre of both galleries clear.
function orrery(k, u, y, v, r, c) {
  k.at(u, y, v, 0, () => {
    if (r < 2) {
      k.at(
        0,
        0,
        0,
        0,
        () => {
          band(k, 'metal', brass, r, r, 0.14, 16)
          band(k, 'slate', dark, r * 0.91, r * 0.91, 0.15, 16)
          band(k, 'daylight', c, r * 0.77, 0.056, 0.165, 16)
          for (let i = 0; i < 8; i++)
            k.at(0, 0, 0, (i * PI) / 4, () => {
              k.face('metal', gold, [
                [0, 0.17, r * 0.72],
                [0.15, 0.17, 0.26],
                [0, 0.17, 0],
                [-0.15, 0.17, 0.26],
              ])
            })
        },
        PI / 2,
      )
      return
    }
    disc(k, 'metal', brass, 0, 0, 0, r, 0.36, 48)
    disc(k, 'slate', dark, 0, 0, 0.36, r * 0.936, 0.14, 48)
    k.at(
      0,
      0,
      0.55,
      0,
      () => {
        for (const f of [1, 0.9, 0.68, 0.57, 0.21])
          band(k, 'daylight', f === 0.68 ? gold : c, r * f, r * 0.016)
        for (let i = 0; i < 36; i++)
          k.at(0, 0, 0, (i * PI) / 18, () => {
            k.box('metal', gold, 0, 0.01, 0.79 * r, r * 0.022, 0.04, r * (i % 3 ? 0.083 : 0.19))
            if (i % 3 === 0)
              k.face('daylight', i % 2 ? c : gold, [
                [0, 0.085, r * 0.59],
                [r * 0.077, 0.085, r * 0.26],
                [0, 0.085, r * 0.13],
                [-r * 0.077, 0.085, r * 0.26],
              ])
          })
        k.lathe(
          'daylight',
          c,
          0,
          0,
          0,
          [
            [r * 0.155, 0],
            [r * 0.13, 0.17],
            [0, 0.34],
          ],
          10,
        )
      },
      PI / 2,
    )
  })
}

// A clerestory of stone screens makes the square shell read as a drum.
// Short ribs turn inward above the line of giant carved plinths.
function drum() {
  const x = -600,
    z = -8,
    r = 24.5
  for (let i = 0; i < 28; i++) {
    const a = (PI * i) / 14
    const u = x + r * sin(a),
      v = z + r * cos(a)
    solid(u, v, 1.17, 1.17, 21, 12.2)
    put(x, z, (k) =>
      k.at(0, 0, 0, a, () => {
        const w = 2 * r * Math.tan(PI / 28)
        k.box('ashlar', iron, 0, 13, r, w + 0.02, 8.68, 0.53, base)
        for (const h of [13, 17.42, 21]) {
          k.box('metal', brass, 0, h, r - 0.39, w, 0.22, 0.39, base)
          k.box('daylight', ocean, 0, h + 0.21, r - 0.51, w, 0.063, 0.14, base)
        }
        k.box('ashlar', steel, w * 0.5, 12.54, r - 0.33, 0.58, 9.3, 1, base)
        k.box('metal', gold, 0, 13.45, r - 0.69, 0.27, 3, 0.26)
        k.box('metal', iron, 0, 15.93, r - 0.95, 0.81, 0.51, 0.94, base)
        flame(k, 0, 16.45, r - 0.95, 0.38, 1.2, frost)
        for (const s of sides)
          rod(k, 'metal', gold, [s * w * 0.45, 18, r - 0.34], [0, 20.79, r - 0.34], 0.133)
      }),
    )
  }
  // Piecewise clearance beneath the entire ring including the lip.
  for (let i = 0; i < 56; i++) {
    const a = (i * PI) / 28
    solid(x + r * sin(a), z + r * cos(a), 3.11, 3.11, 22, 12.57)
  }
  solid(x, z - 22.3, 11.5, 1.24, 20, 9)
  put(x, z, (k) => {
    orrery(k, 0, 14.54, -22.91, 5.42, frost)
    for (const s of sides) {
      k.box('cloth', 0x29205e, s * 6.78, 2, -28.9, 1.83, 17, 0.13)
      for (const t of sides) k.box('metal', gold, s * 6.78 + t * 0.82, 2, -28.79, 0.089, 17, 0.08)
      k.box('daylight', frost, s * 6.78, 4, -28.79, 0.161, 9, 0.08)
    }
  })
  // Break the circle at the four approaches to allow entering and leaving.
  for (let i = 0; i < 24; i++) {
    if (i % 6 === 0) continue
    const a = (i * PI) / 12
    lamp(x + 8.76 * sin(a), -17 + 8.76 * cos(a), i % 3 ? ocean : warm, 0.48)
  }
  for (const s of sides)
    for (const z of [-19, -8, 3, 14]) {
      put(x + s * 12, z, (k) => {
        for (let j = 0; j < 3; j++)
          k.lathe(
            'metal',
            j === 1 ? gold : brass,
            0,
            1.63 + j * 0.46,
            0,
            [
              [1.81 - j * 0.05, 0],
              [1.81 - j * 0.05, 0.091],
            ],
            8,
          )
        for (const t of sides) {
          k.box('metal', gold, t * 1.71, 0.14, 1.99, 0.14, 1.38, 0.11)
          k.box('metal', gold, 1.88, 0.14, t * 1.81, 0.093, 1.38, 0.13)
        }
        k.at(0, 0, 0, (-s * PI) / 2, () => {
          for (let j = -2; j <= 2; j++)
            k.box('metal', j ? steel : gold, j * 0.38, 10.1, 0, 0.27, 1.26 - 0.37 * Math.abs(j), 0.47)
          k.box('metal', brass, 0, 9.92, 0, 2.07, 0.31, 1.01)
        })
      })
      solid(x + s * 12, z, 2.19, 1.33, 11.36, 9.84)
    }
}

function throneHall() {
  const x = -600
  for (const s of sides) {
    for (const z of [-61, -68, -75, -82]) {
      lamp(x + s * 5.42, z, warm, 1.48)
      solid(x + s * 8.72, z, 1.5, 1.5, 13.2)
      put(x + s * 8.72, z, (k) => {
        k.lathe(
          'ashlar',
          iron,
          0,
          0,
          0,
          [
            [1, 0],
            [0.98, 0.41],
            [0.54, 0.73],
            [0.51, 12],
            [0.92, 12.67],
            [0, 13.19],
          ],
          8,
        )
        k.box('metal', gold, 0, 11.81, 0.69, 3.14, 0.08, 0.079)
        k.box('cloth', garnet, 0, 3.2, 0.72, 2.56, 8.59, 0.091)
        for (const t of sides) {
          k.box('metal', gold, t * 1.18, 3.2, 0.784, 0.054, 8.64, 0.093)
          rod(k, 'metal', gold, [0, 4.3, 0.81], [t * 0.91, 6.2, 0.81], 0.084)
          rod(k, 'metal', gold, [0, 8.1, 0.81], [t * 0.91, 6.2, 0.81], 0.084)
        }
      })
    }
    solid(x + s * 6.8, -92, 2.6, 2.5, 15.29)
    put(x + s * 6.8, -92, (k) => {
      k.lathe(
        'ashlar',
        iron,
        0,
        0,
        0,
        [
          [1.22, 0],
          [1.22, 1.43],
          [0.78, 2.4],
          [0.78, 12.2],
          [1.3, 12.78],
          [0, 15.3],
        ],
        8,
      )
      for (const y of [0.83, 1.64, 11.33, 11.94])
        k.lathe(
          'metal',
          gold,
          0,
          y,
          0,
          [
            [1.28, 0],
            [1.32, 0.22],
            [1.21, 0.33],
          ],
          8,
        )
    })
  }
  put(x, -75, (k) => {
    k.box('cloth', garnet, 0, 0.036, 6, 4.13, 0.025, 34)
    for (const s of sides) {
      for (const i of [1.49, 1.86, 2]) k.box('metal', gold, s * i, 0.063, 6, 0.044, 0.014, 34)
      for (let j = 0; j < 33; j++)
        k.box('metal', brass, s * 1.68, 0.064, j - 10, 0.142, 0.014, 0.142, { yaw: PI / 4 })
    }
  })
  solid(x, -96.5, 14, 0.98, 15.54, 1.89)
  put(x, -96.9, (k) => {
    orrery(k, 0, 8.89, 0, 6.67, warm)
    for (const d of sides)
      for (let j = 0; j < 6; j++) {
        const u = (8.4 + j * 1.93) * d
        k.box('metal', brass, u, 1, 0.16, 0.87, 14 - j * 1.6, 0.44)
        k.box('daylight', warm, u, 1.43, 0.41, 0.18, 13.34 - j * 1.6, 0.071)
      }
  })
  put(x, -89, (k) => {
    orrery(k, 0, 8.6, 0.02, 1.61, warm)
    for (let j = 0; j < 5; j++) {
      for (const h of [0.05, 0.33])
        k.box('metal', gold, 0, j * 0.41 + h, 3.017 - j * 0.48, 13.98 - j, 0.048, 0.035)
    }
    for (const d of sides)
      for (let j = 0; j < 3; j++) {
        k.box('metal', gold, d * (2.05 - 0.13 * j), 3.21, -0.083, 0.05, 7.54, 0.11)
      }
  })
}

export function courts() {
  for (const [a, b] of [
    [22, 28],
    [-51, -38],
  ]) {
    const z = (a + b) * 0.5
    slab('ashlar', iron, -600, z, 18, b - a, 1.22, 11.19)
    for (const s of sides) slab('ashlar', iron, -600 + s * 8.43, z, 1.24, b - a, 11.2)
  }
  for (const side of sides) {
    for (const z of [36, 48, 66, 76]) lamp(-600 + side * 5.33, z, frost, 1.22)
    for (let j = 0; j < 7; j++) {
      const v = 33 + j * 7.3
      if (Math.abs(v - 60) < 6.1 && side > 0) continue
      put(-600 + side * 14, v, (k) =>
        k.at(0, 0, 0, (-side * PI) / 2, () => {
          k.box('metal', dark, 0, 0.24, 0, 6, 9, 0.27)
          for (const d of sides) {
            k.box('metal', gold, d * 2.7, 0.29, 0.17, 0.12, 9, 0.11)
            k.box('daylight', ocean, d * 2.55, 0.62, 0.17, 0.063, 7.9, 0.1)
          }
          arch(k, 0, 5.52, 0.19, 2.38, 0.27, 0.38, steel, 11)
          orrery(k, 0, 4.38, 0.21, 1.49, frost)
        }),
      )
    }
  }
  for (const z of [35, 46, 67, 78]) {
    for (const s of sides) solid(-600 + s * 6.92, z, 3.31, 0.88, 10.72, 6.02)
    solid(-600, z, 10.7, 0.88, 10.72, 8.76)
    put(-600, z, (k) => {
      // A segmented vault, compressed vertically to clear the low ceiling.
      k.at(0, 6.01, 0, 0, () => {
        k.m.scale({ x: 1, y: 0.571, z: 1 })
        arch(k, 0, 0, 0, 7.25, 0.72, 0.79, steel, 17)
      })
    })
  }
  // A carved apron leads from the blue return threshold into the court.
  put(-600, 88, (k) => {
    k.box('paving', 0x4b4e64, 0, -0.14, 0, 13, 0.176, 12.1)
    for (const s of sides) {
      for (const x of [3.14, 4.56, 5.85]) k.box('metal', gold, s * x, 0.039, 0, 0.084, 0.012, 12)
      for (let i = 0; i < 7; i++) {
        k.box('metal', iron, s * 3.83, 0.041, -5 + i * 1.61, 0.7, 0.012, 0.7, { yaw: PI / 4 })
        k.box('daylight', frost, s * 3.83, 0.057, -5 + i * 1.61, 0.21, 0.014, 0.21, { yaw: PI / 4 })
      }
    }
  })
  for (const s of sides) {
    lamp(-600 + s * 5.33, 90, frost, 1.64)
    lamp(-600 + s * 4.43, 1, frost, 1.03)
    lamp(-600 + s * 4.43, -5, frost, 1.03)
  }
  judgement()
  drum()
  throneHall()
}

// Monumental gate piers shaped like birds of prey. Feathered stone fins
// are chiseled as four-sided folds, with the outer crest above the gallery.
function feather(k, x, y, z, w, h, tilt, c) {
  k.at(
    x,
    y,
    z,
    0,
    () => {
      const bottom = [0, -h, 0],
        l = [-w, -h * 0.21, 0],
        r = [w, -h * 0.21, 0],
        t = [0, 0.07, 0],
        crest = [0, -h * 0.31, w * 0.87]
      for (const [a, b] of [
        [bottom, r],
        [r, t],
        [t, l],
        [l, bottom],
      ])
        k.face('slate', c, [a, b, crest])
      k.face('slate', iron, [bottom, l, t, r])
    },
    0,
    tilt,
  )
}

function gatePier(x, s) {
  const z = -30
  for (let i = 0; i < 4; i++) {
    const w = 9.6 - i * 0.83,
      d = 7.6 - i * 0.74
    solid(x, z, w, d, (i + 1) * 0.46)
    put(x, z, (k) => k.box('ashlar', i % 2 ? steel : iron, 0, 0.46 * i, 0, w, 0.46, d))
  }
  solid(x, z, 5.64, 5.13, 13.81)
  solid(x, z, 7.91, 4.93, 15.32, 6.2)
  solid(x, z + 2.49, 3.79, 3.16, 13.85, 9.31)
  put(x, z, (k) =>
    k.at(0, 0, 0, -s * 0.224, () => {
      const granite = 0x666884
      k.lathe(
        'slate',
        granite,
        0,
        1.84,
        0,
        [
          [2.6, 0],
          [1.89, 2.55],
          [2.62, 5.48],
          [2.36, 7.41],
          [1.34, 8.2],
          [1.64, 10.32],
          [0.21, 11.77],
          [0, 11.79],
        ],
        9,
      )
      for (const d of sides) {
        k.lathe(
          'slate',
          steel,
          1.54 * d,
          1.83,
          0.76,
          [
            [1.17, 0],
            [1.08, 1.15],
            [0.79, 3.44],
            [1.34, 5.71],
            [0, 6.13],
          ],
          6,
        )
        for (let i = 0; i < 3; i++)
          k.lathe(
            'metal',
            gold,
            d * (1.15 + 0.35 * i),
            1.84,
            1.89,
            [
              [0.24, 0],
              [0.29, 0.52],
              [0, 0.79],
            ],
            5,
          )
        // Swept side fins and the overlapping coverts on the breast.
        for (let j = 0; j < 5; j++) {
          feather(
            k,
            d * (1.86 + j * 0.4),
            9.53 - j * 0.37,
            1.14,
            0.59,
            4.97 - j * 0.23,
            d * 0.087,
            j % 2 ? granite : steel,
          )
          feather(
            k,
            d * (1.71 + j * 0.4),
            9.83 - j * 0.17,
            1.51,
            0.56,
            2.61 - j * 0.28,
            d * 0.24,
            j % 2 ? iron : granite,
          )
          feather(
            k,
            d * (1.41 + j * 0.5),
            9.73,
            -0.41,
            0.53,
            2.07 + j * 0.85,
            d * 3.05,
            j % 2 ? steel : granite,
          )
        }
        for (let i = 0; i < 4; i++) {
          feather(
            k,
            d * (0.48 + i * 0.21),
            7.32 + i * 0.52,
            2.41,
            0.45,
            1.79,
            d * 0.43,
            i % 2 ? brass : steel,
          )
        }
        // Deep brow and a slit of reflected light beneath the projecting beak.
        k.box('slate', dark, d * 0.69, 10.87, 2.55, 1.19, 0.73, 0.47, { rz: d * 0.22 })
        k.box('daylight', frost, d * 0.69, 11.08, 2.82, 0.83, 0.16, 0.061, { rz: d * 0.27 })
        rod(k, 'metal', gold, [d * 0.063, 11.31, 2.91], [d * 1.83, 12.03, 2.39], 0.29)
        rod(k, 'slate', granite, [d * 1.43, 11.94, 2.44], [d * 2.08, 12.7, 0.69], 0.51)
        k.lathe(
          'metal',
          brass,
          d * 1.15,
          11.84,
          0.53,
          [
            [0.48, 0],
            [0.67, 0.74],
            [0, 2.79],
          ],
          4,
        )
      }
      k.lathe(
        'slate',
        granite,
        0,
        9.82,
        1.42,
        [
          [0.87, 0],
          [1.49, 0.97],
          [1.63, 2.04],
          [0.74, 3.35],
          [0, 3.57],
        ],
        8,
      )
      feather(k, 0, 11.72, 2.86, 0.61, 2.69, 0, gold)
      feather(k, 0, 8.17, 2.54, 0.58, 2.77, 0, steel)
      k.lathe(
        'daylight',
        ocean,
        0,
        7.15,
        3.016,
        [
          [0, 0],
          [0.25, 0.54],
          [0, 1.24],
        ],
        5,
      )
      k.lathe(
        'metal',
        brass,
        0,
        8.87,
        0,
        [
          [2.51, 0],
          [2.52, 0.24],
          [2.41, 0.42],
        ],
        10,
      )
      k.lathe(
        'daylight',
        ocean,
        0,
        8.88,
        0,
        [
          [2.54, 0],
          [2.54, 0.093],
        ],
        10,
      )
    }),
  )
}

function judgement() {
  for (const s of sides) {
    gatePier(-600 + 11.73 * s, s)
    // Meter-wide carved reveals anchor the wheel above the passage.
    for (let i = 0; i < 4; i++) {
      const x = -600 + s * (6.16 + i * 0.75)
      const h = 17.7 - i * 0.87
      slab('ashlar', i % 2 ? steel : iron, x, -31.74, 0.76, 2.42, h)
      put(x, -30.48, (k) => {
        k.box('metal', gold, 0, 0.42, 0.12, 0.24, h - 0.98, 0.22)
        k.box('daylight', ocean, 0, 3.04, 0.24, 0.092, h - 4.17, 0.11)
      })
    }
    lamp(-600 + s * 4.37, -29.73, frost, 2.31)
    for (const z of [-19, -8, 3, 14]) {
      put(-600 + s * 12, z, (k) =>
        k.at(0, 0, 0, -s * 1.17, () => {
          for (const d of sides) {
            feather(k, d * 0.83, 6.84, 1.54, 0.74, 4.3, d * 0.14, steel)
            feather(k, d * 1.36, 7.19, 0.61, 0.65, 2.55, d * 0.12, iron)
            feather(k, d * 0.64, 8.93, 0.81, 0.46, 1.87, d * 0.19, steel)
            k.box('daylight', frost, d * 0.32, 9.17, 0.98, 0.45, 0.083, 0.21, { rz: d * 0.24 })
          }
          feather(k, 0, 9.48, 1.03, 0.32, 1.53, 0, gold)
          k.lathe(
            'metal',
            brass,
            0,
            6.37,
            0,
            [
              [1.86, 0],
              [1.95, 0.26],
              [1.62, 0.4],
            ],
            8,
          )
        }),
      )
    }
  }
  // The stair rises into a suspended lunette, well above a clear passage.
  for (let j = 0; j < 6; j++) {
    const y = 7.48 + 0.33 * j
    slab('ashlar', j % 2 ? iron : steel, -600, -30.78, 13 + j * 0.96, 3.51 - j * 0.41, 0.36, y)
  }
  slab('ashlar', dark, -600, -32.12, 12.54, 1.24, 11.43, 9.46)
}
