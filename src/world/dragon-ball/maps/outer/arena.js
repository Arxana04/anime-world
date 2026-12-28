import { circle, ring, column, beam, moving, outcrop } from '../../../province-craft.js'

const { PI, hypot, sin, cos } = Math
const copper = 0xcb7650,
  gold = 0xffc463,
  ivory = 0xf3dab0,
  ink = 0x25203e,
  azure = 0x397fa8
const turn = 2 * PI

function drum(s) {
  s.disk(0, 0, 8.5, 1.3)
  s.disk(0, 0, 7.1, 31, 1.29).deck = true
  s.draw((k) => {
    k.lathe(
      'metal',
      copper,
      0,
      0,
      0,
      [
        [8.5, 0],
        [8.5, 0.4],
        [7.7, 0.8],
        [7.7, 1.3],
        [6.8, 1.3],
      ],
      72,
    )
    for (const [i, c] of [azure, copper, ivory, azure].entries()) {
      const h = 1.3 + i * 7.4
      k.lathe(
        'plaster',
        c,
        0,
        h,
        0,
        [
          [6.95, 0],
          [7, 0.18],
          [7, 7.24],
          [6.95, 7.4],
        ],
        72,
      )
      k.lathe(
        'metal',
        ink,
        0,
        h,
        0,
        [
          [7.03, 0],
          [7.03, 0.11],
        ],
        72,
      )
      circle(12, (a) =>
        k.at(0, h, 0, a, () => {
          k.box('metal', ink, 0, 0.14, 7, 0.112, 7.1, 0.028)
          for (const y of [0.43, 6.98]) k.box('metal', gold, 0, y, 7.04, 0.19, 0.18, 0.048)
          for (const side of [-1, 1]) k.box('metal', gold, 0.17 * side, 0.22, 7, 0.047, 6.98, 0.028)
          k.at(
            0,
            3.7,
            7.026,
            0,
            () => {
              k.box('metal', gold, 0, -0.56, 0, 1.12, 1.12, 0.077)
              k.box('metal', ink, 0, -0.45, 0.052, 0.9, 0.9, 0.064)
              k.box('daylight', i % 2 ? 0xffdf79 : 0x7cf6fd, 0, -0.19, 0.096, 0.38, 0.38, 0.061)
            },
            0,
            PI / 4,
          )
        }),
      )
      for (const y of [0.22, 6.76])
        k.lathe(
          'metal',
          gold,
          0,
          h + y,
          0,
          [
            [7.01, 0],
            [7.09, 0.069],
            [7.09, 0.18],
            [7.01, 0.24],
          ],
          72,
        )
      circle(72, (a, j) =>
        k.at(0, h, 0, a, () => {
          if (j % 6) k.box('metal', ink, 0, 0.51, 6.998, 0.087, j % 3 ? 0.27 : 0.75, 0.037)
        }),
      )
    }
    k.lathe(
      'metal',
      gold,
      0,
      30.9,
      0,
      [
        [7.1, 0],
        [7.1, 0.1],
        [0, 0.1],
      ],
      72,
    )
    ring(k, 'metal', ink, 0, 31.02, 0, 6.2, 1, 72)
  })
  s.move((group, mats) => {
    const scale = moving(group, mats, (k) => {
      k.lathe(
        'metal',
        ink,
        0,
        0,
        0,
        [
          [7.02, -0.38],
          [7.32, -0.26],
          [7.32, -0.03],
          [7.02, 0],
        ],
        72,
      )
      k.lathe(
        'daylight',
        0xffca73,
        0,
        -0.22,
        0,
        [
          [7.33, 0],
          [7.33, 0.093],
        ],
        72,
      )
      circle(60, (a, i) =>
        k.at(0, 0, 0, a, () => {
          k.box(
            i % 5 ? 'metal' : 'daylight',
            i % 5 ? gold : 0xffffbf,
            0,
            0,
            7.23,
            i % 5 ? 0.071 : 0.23,
            i % 5 ? 0.48 : 1.16,
            0.08,
          )
        }),
      )
    })
    return (t) => {
      scale.position.y = 14.7 + 4 * sin(t * 0.15)
      scale.rotation.y = 0.052 * t
    }
  })
}

function balcony(s) {
  s.block('metal', ink, 0, -1.8, 0, 21, 1.8, 10).deck = true
  for (const side of [-1, 1]) {
    for (const z of [-4, 4]) {
      s.disk(side * 9, z, 0.58, 6)
      s.draw((k) => column(k, side * 9, 0, z, 0.54, 6, ivory))
    }
    for (let i = 0; i < 3; i++) {
      const z = -3 + i * 2
      s.block('cloth', 0x942751, side * 5, 0.3, z, 5.7, 0.26, 0.87)
      s.block('metal', copper, side * 5, 0, z - 0.39, 5.7, 1.27, 0.18)
      s.draw((k) => {
        k.box('metal', gold, side * 5, 1.27, z - 0.39, 5.78, 0.064, 0.21)
        for (let j = -2; j <= 2; j++) {
          const x = side * 5 + j * 1.12
          k.box('metal', ink, x - 0.52, 0.04, z, 0.061, 0.71, 1)
          k.box('cloth', 0x782340, x, 0.56, z - 0.282, 0.98, 0.61, 0.12)
          k.box('metal', ink, x, 0.26, z - 0.51, 0.93, 0.82, 0.092)
          k.box('metal', gold, x, 0.39, z - 0.576, 0.73, 0.51, 0.054)
          k.box('metal', azure, x, 0.45, z - 0.608, 0.61, 0.39, 0.048)
          for (const d of [-1, 1])
            k.box('daylight', ivory, x + 0.15 * d, 0.55, z - 0.646, 0.08, 0.19, 0.052)
        }
      }, 105)
    }
  }
  s.block('metal', ink, 0, 6, 0, 23, 0.58, 11).deck = true
  s.draw((k) => {
    for (const d of [-1, 1]) {
      k.box('metal', ink, d * 1.91, 0.029, 0, 0.19, 0.033, 9.89)
      k.box('metal', gold, d * 1.91, 0.063, 0, 0.087, 0.012, 9.89)
    }
    for (const z of [-5.52, 5.52]) {
      k.box('metal', gold, 0, 6, z, 23, 0.15, 0.13)
      for (let i = -10; i <= 10; i++) k.box('daylight', 0xffc792, i, 6.25, z, 0.52, 0.11, 0.09)
    }
    for (let i = -5; i <= 5; i++) k.box('metal', copper, i * 2, 5.83, 0, 0.2, 0.2, 10)
  })
}

export function arena(p, s) {
  const deck = s.disk(0, 0, 62, 0, -59)
  deck.deck = true
  deck.soffit = (u, v) => s.y - 59 + Math.min(54, hypot(u, v) * 0.88)
  s.draw((k) => {
    k.lathe(
      'metal',
      ink,
      0,
      0,
      0,
      [
        [0, -59],
        [6, -53.72],
        [41, -22.92],
        [62, -4.44],
        [62, 0],
        [0, 0],
      ],
      144,
    )
    for (const r of [6, 14, 24, 36, 48, 58.5]) {
      k.lathe(
        'metal',
        copper,
        0,
        -59 + 0.88 * r,
        0,
        [
          [r, 0],
          [r + 1.6, 0.78],
          [r + 1.6, 1.41],
        ],
        96,
      )
    }
    k.lathe(
      'metal',
      copper,
      0,
      0,
      0,
      [
        [62.06, -4.48],
        [62.06, -0.05],
        [61.96, 0.02],
        [56, 0.02],
      ],
      144,
    )
    for (const y of [-4.14, -0.67])
      k.lathe(
        'daylight',
        gold,
        0,
        y,
        0,
        [
          [62.09, 0],
          [62.09, 0.17],
        ],
        144,
      )
    circle(72, (a, i) => {
      for (const [r, d] of [
        [13, 13],
        [26, 16],
        [42, 14],
      ]) {
        const from = a + 0.00072,
          to = a + turn / 72 - 0.00072
        k.lathe(
          'paving',
          i % 2 ? ivory : azure,
          0,
          0.024,
          0,
          [
            [r + d - 0.036, 0],
            [r, 0],
          ],
          2,
          { from, to },
        )
      }
      k.at(0, 0, 0, a, () => {
        k.box('metal', gold, 0, 0.026, 58.7, 0.19, 0.018, i % 6 ? 2.3 : 4.4)
        k.box('metal', ink, 0, -3.97, 62.04, 0.094, 3.32, 0.094)
        k.box('metal', gold, 0, -3.47, 62.075, 1.41, 0.099, 0.091)
        k.box('metal', gold, 0, -1.15, 62.075, 1.41, 0.099, 0.091)
        for (const z of [15, 38, 52]) {
          k.at(0, 0.032, z, PI / 4, () => {
            k.box('metal', ink, 0, 0, 0, 0.72, 0.012, 0.72)
            k.box('metal', gold, 0, 0.012, 0, 0.52, 0.012, 0.52)
            k.box('metal', ink, 0, 0.024, 0, 0.27, 0.011, 0.27)
          })
        }
      })
    })
    ring(k, 'metal', copper, 0, 0.035, 0, 13, 5, 72)
    for (const r of [9.6, 11.9, 21, 30, 38, 46, 52]) {
      ring(k, 'metal', ink, 0, 0.038, 0, r, 0.1, 144)
      ring(k, 'metal', gold, 0, 0.041, 0, r + 0.13, 0.066, 144)
    }
    for (const r of [13, 25.98, 41.97, 56, 61.5]) ring(k, 'metal', gold, 0, 0.04, 0, r, 0.18, 144)
  })
  drum(s)
  balcony(s.at(0, -52))
  // A broken field along the margins keeps the central meridians open.
  for (const side of [-1, 1])
    for (let j = 0; j < 5; j++) {
      const a = side * (0.82 + j * 0.36),
        r = 43 + 7 * p.rand()
      const x = sin(a) * r,
        z = cos(a) * r
      outcrop(s.at(x, z), 5, 4, 4 + p.rand() * 10, [0x372c46, 0x6a555c, 0x95817d, 0xbc9880], a)
      for (let i = 0; i < 8; i++) {
        const q = p.rand() * turn,
          d = p.rand() * 6 + 4,
          h = 0.32 + p.rand() * 1.5
        outcrop(
          s.at(x + d * sin(q), z + d * cos(q)),
          h,
          h * 0.65,
          h,
          [0x574353, 0x786257, 0x987973, 0xcaab93],
          q,
          5,
        )
      }
    }
  circle(12, (a, i) => {
    const b = s.at(sin(a) * 92, cos(a) * 92, 4 + 3 * (i % 3), a + PI)
    b.draw((k) => {
      k.lathe(
        'metal',
        ink,
        0,
        0,
        0,
        [
          [0, -9],
          [8, -4],
          [9, -1],
          [9, 0],
          [0, 0],
        ],
        24,
      )
      k.lathe(
        'daylight',
        i % 2 ? 0xff7595 : 0x7aebfd,
        0,
        -1,
        0,
        [
          [9.03, 0],
          [9.03, 0.34],
        ],
        24,
      )
      for (const side of [-1, 1]) beam(k, 'metal', gold, [0, -7, 0], [7 * side, -1, 0], 0.26)
    })
    const base = b.disk(0, 0, 9, 0, -9)
    base.deck = true
    base.soffit = (x, z) => b.y - 9 + Math.max(0.625 * hypot(x, z), 3 * hypot(x, z) - 19)
    for (let row = 0; row < 5; row++) {
      const z = 4 - row * 2
      b.block('metal', row % 2 ? copper : gold, 0, -0.09, z, 14, 0.1 + row * 0.39, 2).deck = true
      b.draw((k) => {
        for (let n = -5; n <= 5; n++) {
          k.box('cloth', i % 2 ? 0x953664 : 0x38447a, n * 1.2, row * 0.39, z, 0.98, 0.48, 1)
          k.box('metal', ink, n * 1.2, row * 0.39, z - 0.45, 1.07, 1.1, 0.19)
          k.box('metal', gold, n * 1.2, row * 0.39 + 1.1, z - 0.45, 1.09, 0.062, 0.21)
          k.box('metal', copper, n * 1.2 - 0.54, row * 0.39 + 0.44, z, 0.09, 0.24, 0.89)
          k.box(
            'cloth',
            i % 2 ? 0xae4769 : 0x42558d,
            n * 1.2,
            row * 0.39 + 0.48,
            z - 0.29,
            0.91,
            0.55,
            0.16,
          )
        }
      }, 127)
      b.hit(0, z, 13.1, 1.1, 1.1 + row * 0.39, row * 0.39)
    }
  })
  s.move((group, mats) => {
    const shards = moving(group, mats, (k) => {
      circle(80, (a, i) => {
        // Keep the whole orbit outside the spectator islands at r = 92.
        const r = 112 + ((i * 17) % 52),
          h = 1 + (i % 6)
        k.at(
          sin(a) * r,
          ((i * 23) % 59) - 13,
          cos(a) * r,
          a,
          () => {
            k.lathe(
              'rock',
              0x77516c,
              0,
              0,
              0,
              [
                [0, -h],
                [h * 0.52, 0],
                [h * 0.35, h * 0.65],
                [0, h],
              ],
              5,
            )
          },
          i * 0.63,
        )
      })
    })
    return (t) => {
      shards.rotation.y = t * 0.008
      shards.position.y = 1.4 * sin(t * 0.45)
    }
  })
}
