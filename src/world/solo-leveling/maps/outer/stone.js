import { PI, circle, sides, sin, cos, ring } from '../../../province-craft.js'

export const basalt = 0x292440,
  ink = 0x151327,
  silver = 0xbcc9eb,
  iris = 0xb77aff,
  ice = 0x78ecff,
  gold = 0xecbe84
export function crystal(k, x, y, z, r, h, c = iris) {
  k.lathe(
    'daylight',
    c,
    x,
    y,
    z,
    [
      [0, 0],
      [r, h * 0.27],
      [r * 0.64, h * 0.71],
      [0, h],
    ],
    5,
  )
}

export function beacon(s, x, z) {
  s.disk(x, z, 0.52, 2.76, -0.2)
  s.lamp(x, 0, z, iris, 3.3)
  s.draw((k) => {
    k.lathe(
      'metal',
      basalt,
      x,
      0,
      z,
      [
        [0.59, 0],
        [0.5, 0.2],
        [0.29, 0.32],
        [0.2, 1.1],
        [0.53, 1.35],
        [0, 1.36],
      ],
      8,
    )
    k.lathe(
      'metal',
      silver,
      x,
      1.29,
      z,
      [
        [0.51, 0],
        [0.54, 0.15],
        [0, 0.15],
      ],
      8,
    )
    crystal(k, x, 1.41, z, 0.32, 1.34, ice)
    for (const d of sides) crystal(k, x + d * 0.32, 1.38, z, 0.12, 0.66)
  }, 152)
}

// Flat terraces are landable. The fluted lantern and its tapered crown
// narrow toward the tip, including in the flight collision query.
export function tower(s, r, h) {
  const body = h * 0.62
  s.disk(0, 0, r, body, -2).deck = true
  s.disk(0, 0, 0.48, h + 3, h - 0.1)
  const cap = s.disk(0, 0, r * 0.94, h, body)
  cap.roof = (x, z) => s.y + h - (h - body) * Math.min(1, Math.hypot(x, z) / (r * 0.94))
  circle(10, (a, i) => {
    if (!(i % 2)) return
    const angle = a + PI / 10
    s.disk(r * sin(angle), r * cos(angle), r * 0.125, body + h * 0.15, body - 0.28)
  })
  s.draw((k) => {
    k.lathe(
      'ashlar',
      basalt,
      0,
      0,
      0,
      [
        [r, -2],
        [r, body],
        [0, body],
      ],
      10,
    )
    for (const level of [0.12, 0.68, 0.92, 1]) {
      const y = body * level
      k.lathe(
        'metal',
        level === 1 ? silver : ink,
        0,
        y,
        0,
        [
          [r * 0.96, -1],
          [r * 1.12, -0.45],
          [r * 1.12, -0.08],
          [r * 0.96, 0],
        ],
        10,
      )
    }
    k.lathe(
      'metal',
      ink,
      0,
      body,
      0,
      [
        [r * 0.94, 0],
        [0, h - body],
      ],
      10,
    )
    circle(10, (a, i) => {
      k.at(0, 0, 0, a + PI / 10, () => {
        k.box('metal', i % 2 ? silver : 0x796994, 0, 0, r * 0.955, r * 0.087, body, r * 0.098)
        for (const [y, f] of [
          [0.19, 0.4],
          [0.72, 0.14],
        ]) {
          k.box('daylight', i % 2 ? iris : ice, r * 0.15, body * y, r * 0.954, r * 0.055, body * f, 0.078)
        }
        if (i % 2)
          k.lathe(
            'metal',
            silver,
            0,
            body - 0.28,
            r,
            [
              [r * 0.145, 0],
              [0, h * 0.15],
            ],
            4,
          )
      })
    })
    crystal(k, 0, h - 0.1, 0, 0.48, 3.1)
  })
}

export function seal(k, x, y, z, r) {
  for (const [f, w, c] of [
    [1, 0.024, silver],
    [0.92, 0.008, gold],
    [0.72, 0.025, iris],
    [0.37, 0.016, ice],
  ])
    ring(k, 'daylight', c, x, y, z, r * f, r * w, 56)
  circle(24, (a, i) => {
    const u = x + r * 0.82 * sin(a),
      v = z + r * 0.82 * cos(a)
    k.box('metal', gold, u, y - 0.012, v, 0.035, 0.018, r * (i % 3 ? 0.06 : 0.13), { yaw: a })
    if (i % 3 === 0)
      k.at(x, y, z, a, () => {
        k.face('daylight', i % 2 ? ice : iris, [
          [0, 0, r * 0.69],
          [r * 0.093, 0, r * 0.28],
          [0, 0, r * 0.06],
          [-r * 0.093, 0, r * 0.28],
        ])
      })
  })
}

// Empty armor is architectural sculpture. Leave a gap under every visor.
export function sentinel(s, dir) {
  s.hit(0, 0, 1.9, 1.56, 4.48)
  s.draw((k) => {
    k.box('ashlar', ink, 0, 0, 0, 1.9, 0.32, 1.56)
    k.lathe(
      'cloth',
      0x432674,
      0,
      0.32,
      -0.15,
      [
        [0.78, 0],
        [0.46, 1.84],
        [0.65, 2.18],
        [0, 2.48],
      ],
      7,
    )
    k.lathe(
      'metal',
      ink,
      0,
      1.48,
      0,
      [
        [0.45, 0],
        [0.81, 0.87],
        [0.28, 1.35],
      ],
      6,
    )
    k.lathe(
      'metal',
      basalt,
      0,
      2.78,
      0,
      [
        [0.32, 0],
        [0.44, 0.54],
        [0, 0.99],
      ],
      6,
    )
    k.box('daylight', ice, 0, 3.05, 0.36, 0.54, 0.057, 0.117)
    for (const d of sides) {
      k.lathe(
        'metal',
        ink,
        d * 0.72,
        1.32,
        0.19,
        [
          [0.18, 0],
          [0.24, 0.85],
          [0.46, 1],
          [0.31, 1.33],
          [0, 1.5],
        ],
        5,
      )
      k.lathe(
        'metal',
        silver,
        d * 0.72,
        2.28,
        0.19,
        [
          [0.46, 0],
          [0.46, 0.081],
        ],
        5,
      )
      k.box('metal', silver, d * 0.28, 3.18, 0, 0.112, 0.89, 0.16, { rz: -d * 0.38 })
      k.box('metal', silver, d * 0.36, 1.87, 0.61, 0.078, 0.69, 0.061, { rz: -d * 0.84 })
    }
    crystal(k, 0, 1.68, 0.647, 0.115, 0.64)
    k.lathe(
      'metal',
      gold,
      0,
      1.49,
      0,
      [
        [0.49, 0],
        [0.56, 0.06],
        [0.51, 0.12],
      ],
      6,
    )
    k.lathe(
      'metal',
      silver,
      0,
      0.36,
      -0.15,
      [
        [0.782, 0],
        [0.77, 0.067],
      ],
      7,
    )
    for (const d of sides) {
      k.box('metal', gold, d * 0.278, 0.42, 0.53, 0.06, 1.15, 0.06, { rz: d * 0.13 })
      for (let j = 0; j < 3; j++)
        k.box(
          'metal',
          j === 1 ? silver : basalt,
          d * (0.77 + j * 0.058),
          2.42 + j * 0.042,
          0.08,
          0.113,
          0.56 - j * 0.057,
          0.21,
          { rz: -d * (0.47 + j * 0.31) },
        )
      k.box('metal', silver, d * 0.141, 2.85, 0.385, 0.029, 0.31, 0.027, { rz: -d * 0.21 })
    }
    k.box('metal', gold, 0, 3.19, 0.42, 0.08, 0.29, 0.062)
    k.lathe(
      'metal',
      ink,
      0,
      3.54,
      0,
      [
        [0.24, 0],
        [0.18, 0.21],
        [0, 0.58],
      ],
      6,
    )
    k.box('metal', gold, dir * 0.85, 0.32, 0.56, 0.069, 3.19, 0.069)
    crystal(k, dir * 0.85, 3.46, 0.56, 0.21, 1.02, ice)
  }, 167)
}
