import { put, solid } from './plan.js'
const { sin, cos, hypot, PI } = Math

// Sweep a tapered six-sided rib through points on the cave section. The
// separate colour strip follows the inner curve like a vein in the shell.
function shell(k, profile, side, tint) {
  let previous
  for (let i = 0; i < profile.length; i++) {
    const [x, y, z, r] = profile[i]
    const [a, b] = profile[Math.max(0, i - 1)]
    const [u, v] = profile[Math.min(i + 1, profile.length - 1)]
    const delta = i === profile.length - 1 && x === 0 ? 0 : v - b
    const len = hypot(u - a, delta)
    const ring = Array.from({ length: 6 }, (_, j) => {
      const angle = (j * PI) / 3
      return [
        side * (x + (r * cos(angle) * delta) / len),
        y - (r * cos(angle) * (u - a)) / len,
        z + r * sin(angle),
      ]
    })
    if (previous)
      for (let j = 0; j < 6; j++) {
        const n = (j + 1) % 6
        const q = [previous[j], ring[j], ring[n], previous[n]]
        const glow = j === 2 && i % 3 !== 1 && sin(y + z * 3) > -0.34
        k.face(
          glow ? 'daylight' : 'rock',
          glow ? tint : j % 2 ? 0x392839 : 0x51343c,
          side > 0 ? q : q.reverse(),
        )
      }
    previous = ring
  }
}

export function vault(z, w, h, d, tint) {
  for (let j = -2; j <= 2; j++) {
    const v = z + (j * d) / 5
    const drift = sin(j * 17) * 0.7
    for (const s of [-1, 1]) {
      const shift = sin(s * 4.52 + j * 2.69),
        bend = cos(j * 7.9 + s)
      const line = [
        [w * 0.29, -0.08, 0, 1.89],
        [w * 0.29 + 0.54 * shift, h * 0.16, 0.52 * bend, 1.11 + 0.28 * shift],
        [w * 0.296 + shift * 1.76, h * 0.38, drift + bend, 1.02 + 0.26 * shift],
        [w * 0.274 + shift * 1.24, h * 0.51 + 1.1 * bend, drift + 1.6 * bend, 1.27],
        [w * 0.211 + shift, h * 0.675 + 0.67 * bend, drift * 1.32, 0.86],
        [w * 0.152 + 0.64 * shift, h * 0.798 + 0.87 * bend, drift * 0.71, 1.17],
        [w * 0.084 + 0.36 * bend, h * 0.922, drift * 0.42, 0.73],
        [0, h, 0, 0.653],
      ]
      if (s < 0) solid(0, v, 1.44, 1.32, h, h - 0.653)
      solid(s * w * 0.29, v, 3.56, 3.56, h * 0.38)
      for (let i = 3; i < line.length; i++) {
        const [a, b, c, r] = line[i - 1],
          [u, y, p, l] = line[i]
        const left = Math.max(0.72, Math.min(a, u) - l * 0.62)
        const right = Math.max(a, u) + r * 0.74
        solid((s * (left + right)) / 2, v + (p + c) / 2, right - left, r + l, Math.min(h, y + l), b - r)
      }
      put(0, v, (k) => {
        shell(k, line, s, tint)
        for (let i = 2; i <= 5; i++) {
          const [x, y, q] = line[i]
          const length = 1.3 + 0.67 * sin(i * 2 + j * 7)
          shell(
            k,
            [
              [x, y, q, 0.78],
              [x - 0.42, y - 0.73, q + 0.73, 0.46],
              [x - 1.1, y - length, q + 0.97, 0.032],
            ],
            s,
            tint,
          )
        }
      })
    }
  }
}

export function resin(k, d, s) {
  for (let j = -6; j <= 6; j++) {
    const z = (j * d) / 14
    const lateral = 1.4 + 0.8 * sin(3.7 * j + s)
    const line = [
      [s * 8, z - 1],
      [s * 6.7, z + 1.65],
      [s * 4.6, z + 2.1],
      [s * 3.46, z + 0.46],
      [s * lateral, z + 0.53],
    ]
    for (let i = 0; i < line.length - 1; i++) {
      const [x, a] = line[i],
        [u, b] = line[i + 1]
      const width = 0.31 - i * 0.074
      const face = (y, w) => [
        [x, y, a + w],
        [x, y, a - w],
        [u, y, b - w * 0.74],
        [u, y, b + w * 0.74],
      ]
      for (const [skin, c, y, w] of [
        ['metal', 0x311a2e, 0.033, width],
        ['daylight', 0x992f20, 0.046, width * 0.12],
      ]) {
        const points = face(y, w)
        k.face(skin, c, s > 0 ? points : points.reverse())
      }
    }
  }
}

// Sealed brood recess above the north end of the chamber. Projecting layers
// remain behind the z=503 walk limit.
solid(0, 500.84, 17.3, 2.13, 15.4)
solid(0, 502.15, 2.58, 1.36, 10.4, 5.27)
for (const side of [-1, 1]) solid(side * 8.78, 500.53, 2.42, 2.35, 13)
put(0, 500, (k) => {
  k.at(
    0,
    7.72,
    0,
    0,
    () => {
      k.lathe(
        'metal',
        0x311e2c,
        0,
        0,
        0,
        [
          [7.54, 0],
          [7.45, 0.65],
          [6.26, 1.22],
          [5.75, 1.14],
          [3.3, 0.18],
          [0, 0.19],
        ],
        32,
      )
      k.lathe(
        'daylight',
        0xc14224,
        0,
        0,
        0,
        [
          [6.47, 1.15],
          [6.25, 1.25],
          [6, 1.22],
        ],
        32,
      )
      k.lathe(
        'daylight',
        0xe2823f,
        0,
        0,
        0,
        [
          [3.91, 0.53],
          [3.53, 0.88],
          [2.5, 1.38],
          [0, 1.66],
        ],
        24,
      )
      for (let i = 0; i < 15; i++) {
        const t = (i * PI) / 7.5,
          length = 3.8 + sin(i * 4.2) * 1.1
        k.lathe(
          'metal',
          i % 2 ? 0x432237 : 0x5d3843,
          0,
          0,
          0,
          [
            [7.88, 0],
            [7.1, 1.5],
            [5.46, 1.75],
            [length, 1.72],
          ],
          2,
          { from: t, to: t + 0.243 },
        )
      }
    },
    PI / 2,
  )
  for (const side of [-1, 1]) {
    shell(
      k,
      [
        [8.1, 0, 0.67, 1.24],
        [8.7, 3, 0.71, 1.03],
        [7.4, 6, 0.91, 0.7],
        [6.2, 8.6, 1, 1.08],
        [6.7, 12, 0.94, 0.46],
        [3.1, 15.47, 0.7, 0.005],
      ],
      side,
      0xb93826,
    )
    shell(
      k,
      [
        [6.5, 0, 0.7, 1],
        [4, 2.5, 1.34, 1.12],
        [3.46, 5, 1.44, 0.85],
        [1.6, 6.66, 1.58, 0.006],
      ],
      side,
      0xf2782c,
    )
  }
  k.lathe(
    'metal',
    0x3b1f37,
    0,
    5.27,
    1.54,
    [
      [0.09, 0],
      [1.29, 2.28],
      [0.088, 5.13],
    ],
    8,
  )
  k.lathe(
    'daylight',
    0xab381b,
    0,
    6.01,
    2.42,
    [
      [0.028, 0],
      [0.36, 1.67],
      [0.01, 3.62],
    ],
    7,
  )
})

// The lighter membrane is exposed between curved bands of hard cuticle.
// Small clutches nest against the shell on either side of its mineral foot.
export function brood(x, z, s, j) {
  const size = 0.68 + 0.3 * (0.5 + 0.5 * cos(j * 3.48 + s))
  solid(x, z, 3.18 * size, 3.18 * size, 4.24 * size)
  put(x, z, (k) =>
    k.at(0, 0, 0, j * 1.7, () => {
      k.m.scale({ x: size, y: size, z: size })
      k.lathe(
        'metal',
        0x41263e,
        0,
        0,
        0,
        [
          [1.79, 0],
          [1.67, 0.32],
          [1.46, 0.48],
          [1, 0.49],
        ],
        12,
      )
      const contour = [
        [1.39, 0.34],
        [1.58, 1.31],
        [1.34, 3],
        [0.66, 4],
        [0.025, 4.24],
      ]
      const point = (angle, [radius, y]) => [sin(angle) * radius, y, cos(angle) * radius]
      for (let q = 0; q < 5; q++) {
        const t = q * PI * 0.4
        for (let m = 0; m < 4; m++) {
          const a = t + 0.166 * m * s,
            b = a + 0.166 * s
          const width = 0.35 + 0.12 * cos(2 * m + q)
          k.face('metal', 0x4d283a, [
            point(a, contour[m]),
            point(a + width, contour[m]),
            point(b + width, contour[m + 1]),
            point(b, contour[m + 1]),
          ])
        }
      }
      k.lathe(
        'daylight',
        j % 2 ? 0x863e27 : 0x82251c,
        0,
        0,
        0,
        [
          [1, 0],
          [1.52, 1.31],
          [1.25, 3],
          [0.62, 4],
          [0, 4.21],
        ],
        12,
      )
    }),
  )
  for (let n = 0; n < 3; n++) {
    const t = j * 0.91 + 0.66 * n
    const a = x + s * cos(t) * 1.78 * size,
      b = z + sin(t) * 1.78 * size
    const h = 0.64 + 0.11 * n + 0.35 * size
    solid(a, b, 0.83, 0.83, h)
    put(a, b, (k) => {
      k.lathe(
        'metal',
        0x401d2e,
        0,
        0,
        0,
        [
          [0.48, 0],
          [0.409, h * 0.36],
          [0, h * 0.38],
        ],
        5,
      )
      k.lathe(
        'daylight',
        n % 2 ? 0xa54b2a : 0x82251c,
        0,
        0,
        0,
        [
          [0.27, 0.18],
          [0.386, h * 0.58],
          [0.187, h * 0.91],
          [0, h],
        ],
        5,
      )
    })
  }
}

// Pillowed bands of resin around the clutch sites and freshly split
// shells on the floor. No straight lane marking leads to the recess.
for (const s of [-1, 1]) {
  for (let i = 0; i < 19; i++) {
    const z = 505 + 2.34 * i,
      x = s * (4.36 + sin(i * 0.73) * 1.29)
    const r = 0.44 + 0.21 * cos(i * 0.41)
    const rise = r * (1.11 + sin(i * 1.74) * 0.83)
    solid(x, z, r * 1.77, r * 1.77, rise)
    put(x, z, (k) => {
      k.lathe(
        'metal',
        0x441c38,
        0,
        0.014,
        0,
        [
          [r * 1.84, 0],
          [r, 0.14],
          [r * 0.78, rise * 0.7],
          [0, rise],
        ],
        6,
      )
      for (let j = 0; j < 4; j++) {
        const y = j * PI * 0.5
        const a = [r * sin(y), rise * 0.53, r * cos(y)]
        const b = [r * sin(y + 1.05), rise * 0.59, r * cos(y + 1.05)]
        const c = [0, rise + 0.33, 0]
        k.face('daylight', j % 2 ? 0x952039 : 0xe85834, [a, b, c])
      }
      for (let j = 0; j < 5; j++) {
        const u = s * 0.37 * j,
          v = sin(j * 2.13) * 1.31
        k.face('plain', 0xaa624d, [
          [u, 0.061, v],
          [u + 0.56, 0.061, v - 0.08],
          [u + 0.17, 0.084, v - 0.32],
        ])
      }
    })
  }
  for (let i = 0; i < 19; i++) {
    const z = 563 + i * 2.72 + 0.73 * cos(i * 4.76 + s),
      x = s * (5.11 + sin(i * 4.25 + s) * 1.6)
    const size = 0.77 + 0.42 * sin(3.84 * i + s)
    solid(x, z, 1.76 * size, 1.56 * size, 1.17 * size)
    put(x, z, (k) => {
      k.at(0, 0, 0, i * 1.71, () => {
        k.m.scale({ x: size, y: size, z: size })
        k.lathe(
          'slate',
          0x2f182d,
          0,
          -0.12,
          0,
          [
            [1.21, 0],
            [0.69, 0.44],
            [0, 0.71],
          ],
          5,
        )
        k.lathe(
          'daylight',
          0x942331,
          0,
          0.31,
          0,
          [
            [0.69, 0],
            [0.31, 0.21],
            [0, 0.24],
          ],
          6,
        )
        k.lathe(
          'metal',
          0x561a30,
          0,
          0.53,
          0,
          [
            [0.32, 0],
            [0, 0.64],
          ],
          4,
        )
      })
    })
  }
}

// Irregular scallops between the primary ribs break up the tunnel's flat
// ceiling. A staggered ledge replaces repeated, brightly lit arches.
for (const s of [-1, 1])
  for (let j = 0; j < 23; j++) {
    const z = 561.5 + j * 2.37
    const reach = 4.68 + 1.94 * cos(j * 12.1 + s * 2.6)
    const depth = 2.7 + 1.26 * sin(j * 3.73 + s)
    const x = s * (reach + 2)
    solid(x, z, 4, 2.52, 12, 11.69 - depth)
    put(x, z, (k) => {
      const rim = [
        [s * -2, 11.95, -1.34],
        [s * -2, 11.78, 1.34],
        [s * 0.4, 12 - depth, 1.34],
        [s * 2.1, 10.34, 1.2],
        [s * 2.1, 10.34, -1.25],
        [s * 0.42, 12 - depth, -1.34],
      ]
      const q = [0, 12 - depth - 0.31, 0]
      for (let i = 0; i < 6; i++) {
        const tri = [rim[i], rim[(i + 1) % 6], q]
        k.face('rock', i % 2 ? 0x422331 : 0x281f2d, s === 1 ? tri.reverse() : tri)
      }
    })
  }
