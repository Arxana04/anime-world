import * as T from 'three/webgpu'
import { circle, ring, disc, column, moving, shelves } from '../../../province-craft.js'

const { PI, sin, cos, hypot } = Math
const white = 0xfff5eb,
  gold = 0xffb226,
  blue = 0x2e508a,
  green = 0x29c693,
  rose = 0xbd79b6

// Invert each sloping band of the roof for a landing at any radius.
function dome(s, y, profile, n) {
  const height = profile.at(-1)[1]
  const deck = s.disk(0, 0, profile[0][0], y + height, y)
  deck.deck = true
  deck.roof = (x, z) => {
    const d = hypot(x, z)
    for (let i = profile.length - 1; i > 0; i--) {
      const [r, h] = profile[i],
        [outer, base] = profile[i - 1]
      if (d <= outer && outer > r) return s.y + y + h + ((base - h) * (d - r)) / (outer - r)
    }
    return s.y + y
  }
  s.draw((k) => k.lathe('metal', gold, 0, y, 0, profile, n))
}

function dial(s, r) {
  s.draw((k) => {
    disc(k, 'metal', gold, 0, 0, 0, r, 0.37, 48)
    disc(k, 'plain', white, 0, 0, 0.36, r * 0.88, 0.06, 48)
    circle(60, (a, i) =>
      k.at(
        0,
        0,
        0.43,
        0,
        () => {
          const length = r * (i % 5 ? 0.067 : 0.17)
          k.box('metal', blue, 0, r * 0.82 - length, 0, r * (i % 5 ? 0.016 : 0.043), length, 0.035)
        },
        0,
        a,
      ),
    )
    disc(k, 'metal', gold, 0, 0, 0.58, 0.135, 0.05)
  })
  s.move((group, mats) => {
    const hand = (color, w, h, z) =>
      moving(group, mats, (k) => k.box('metal', color, 0, -r * 0.13, z, w * r, h * r, 0.054))
    const minute = hand(blue, 0.042, 0.88, 0.49),
      hour = hand(0xc23642, 0.082, 0.61, 0.55)
    return (t) => {
      minute.rotation.z = -0.82 - t * 0.043
      hour.rotation.z = 1.63 - t * 0.41
    }
  })
}

function hourglass(s) {
  s.disk(0, 0, 4.34, 1.26).deck = true
  s.disk(0, 0, 3.61, 14.8, 1.26)
  s.disk(0, 0, 4.28, 15.62, 14.8).deck = true
  dome(
    s,
    15.55,
    [
      [4.27, 0],
      [0.51, 2.6],
      [0.2, 3.37],
      [0, 3.75],
    ],
    48,
  )
  s.draw((k) => {
    k.lathe(
      'metal',
      gold,
      0,
      0,
      0,
      [
        [4.34, 0],
        [4.34, 0.34],
        [3.96, 0.56],
        [3.96, 1],
        [4.17, 1.26],
        [0, 1.26],
      ],
      48,
    )
    k.lathe(
      'metal',
      gold,
      0,
      14.8,
      0,
      [
        [0, 0],
        [4.27, 0],
        [4.27, 0.75],
      ],
      48,
    )
    k.lathe(
      'plain',
      green,
      0,
      0,
      0,
      [
        [3.23, 1.26],
        [3.14, 2.62],
        [0.17, 4.09],
        [0.089, 4.1],
        [0.089, 8],
        [0.48, 8.41],
        [2.65, 10.9],
        [3.21, 12.87],
        [0, 12.87],
      ],
      36,
    )
    circle(8, (a, i) =>
      k.at(0, 0, 0, a, () => {
        k.lathe(
          'metal',
          i % 2 ? gold : white,
          0,
          1.26,
          3.62,
          [
            [0.19, 0],
            [0.11, 0.72],
            [0.11, 12.92],
            [0.19, 13.54],
          ],
          8,
        )
      }),
    )
    for (const y of [1.31, 14.48, 15.17])
      k.lathe(
        'metal',
        blue,
        0,
        y,
        0,
        [
          [3.79, 0],
          [3.79, 0.22],
        ],
        40,
      )
  })
  s.move((group) => {
    const shape = new T.LatheGeometry(
      [
        [3.31, 1.26],
        [3.32, 3.66],
        [2.91, 5.14],
        [0.44, 7.82],
        [0.44, 8.17],
        [2.86, 10.84],
        [3.32, 12.6],
        [3.31, 14.8],
      ].map((p) => new T.Vector2(...p)),
      48,
    )
    const glass = new T.Mesh(
      shape,
      new T.MeshPhysicalMaterial({
        color: 0xa7f7ea,
        transparent: true,
        opacity: 0.28,
        roughness: 0.17,
        depthWrite: false,
        side: T.DoubleSide,
      }),
    )
    group.add(glass)
    const grains = new T.InstancedMesh(
      new T.OctahedronGeometry(0.064),
      new T.MeshBasicMaterial({ color: 0xc7ff69 }),
      44,
    )
    group.add(grains)
    const transform = new T.Matrix4()
    return (t) => {
      for (let i = 0; i < 44; i++)
        grains.setMatrixAt(
          i,
          transform.makeTranslation(
            0.127 * sin(i * 23),
            8 - ((i / 11 + t * 3.27) % 4),
            0.124 * cos(i * 44),
          ),
        )
      grains.instanceMatrix.needsUpdate = true
    }
  })
}

function readingDesk(s) {
  const walnut = 0x774453
  s.hit(0, 0, 1.55, 2.7, 1.26)
  s.draw((k) => {
    k.box('timber', walnut, 0, 0.83, 0, 1.55, 0.13, 2.7, { base: true })
    k.box('metal', gold, 0, 0.79, 0, 1.56, 0.05, 2.71)
    for (const a of [-1, 1])
      for (const b of [-1, 1]) {
        k.box('timber', walnut, a * 0.64, 0, b * 1.19, 0.16, 0.8, 0.16)
        k.box('metal', gold, a * 0.64, 0, b * 1.19, 0.18, 0.14, 0.18)
      }
    for (const d of [-1, 1]) {
      k.box('cloth', blue, 0, 0.96, d * 0.27, 0.8, 0.065, 0.53, { rx: d * 0.08 })
      k.box('plain', white, 0, 1.02, d * 0.27, 0.77, 0.046, 0.5, { rx: d * 0.08 })
      for (let i = -3; i <= 3; i++)
        k.box('plain', 0x927880, i * 0.079, 1.082, d * 0.26, 0.017, 0.008, 0.31, { rx: d * 0.08 })
    }
    for (let i = 0; i < 3; i++)
      k.box('cloth', [blue, rose, 0x276977][i], 0, 0.96 + i * 0.11, 0.93, 0.75, 0.105, 0.43, {
        yaw: 0.21 * i,
      })
    k.lathe(
      'metal',
      gold,
      0,
      0.96,
      -0.91,
      [
        [0.25, 0],
        [0.25, 0.073],
        [0.044, 0.18],
        [0.044, 0.59],
        [0.17, 0.67],
      ],
      12,
    )
    k.lathe(
      'daylight',
      0xffd973,
      0,
      1.63,
      -0.91,
      [
        [0.26, 0],
        [0.29, 0.05],
        [0.16, 0.32],
        [0, 0.33],
      ],
      16,
    )
  })
}

function wing(s, library) {
  const walnut = 0x744255,
    trim = library ? blue : 0x914d84
  s.block('plaster', white, 0, 0, -5, 10, 5, 0.4)
  s.draw((k) => {
    k.box('cloth', trim, 0, 0.009, 0, 2.48, 0.028, 9.42)
    for (const d of [-1, 1]) {
      k.box('cloth', gold, d * 1.106, 0.038, 0, 0.063, 0.012, 9.42)
      k.box('metal', gold, d * 1.79, 0, 5.221, 0.12, 4.17, 0.11)
      k.box('metal', trim, d * 3.41, 0.51, 5.21, 2.45, 3.22, 0.15)
      k.box('plain', white, d * 3.41, 0.6, 5.32, 2.24, 3.04, 0.13)
      disc(k, 'metal', gold, d * 3.41, 2.17, 5.39, 0.76, 0.08)
      disc(k, 'plain', trim, d * 3.41, 2.17, 5.47, 0.64, 0.07)
      k.box('metal', gold, d * 3.41, 1.9, 5.57, 0.54, 0.54, 0.04, { rz: PI / 4 })
    }
    for (let i = -4; i <= 4; i++)
      k.at(0, 0.05, i, PI / 4, () => k.box('cloth', gold, 0, 0, 0, 0.23, 0.012, 0.23))
    for (const y of [0.09, 1.12, 4.42, 4.76]) {
      k.box('timber', y < 1 ? walnut : trim, 0, y, -4.72, 9.5, 0.14, 0.18)
      k.box('metal', gold, 0, y + 0.14, -4.64, 9.5, 0.041, 0.07)
    }
    for (let i = -4; i <= 4; i++) k.box('timber', walnut, i, 4.81, 0, 0.12, 0.15, 9.66)
  })
  for (const side of [-1, 1]) {
    s.block('plaster', white, side * 4.9, 0, 0, 0.32, 5, 10)
    s.block('plaster', white, side * 3.38, 0, 5, 3.24, 5, 0.4)
    s.draw((k) => {
      for (const y of [0.09, 1.12, 4.42, 4.76]) {
        k.box('timber', trim, side * 4.67, y, 0, 0.16, 0.14, 9.56)
        k.box('metal', gold, side * 4.59, y + 0.14, 0, 0.08, 0.041, 9.56)
      }
      for (const z of [-4.54, -1.58, 1.58, 4.54]) {
        column(k, side * 4.51, 0, z, 0.126, 4.59, trim)
      }
      for (const z of [-3, 0, 3]) {
        k.at(side * 4.64, 0, z, (-side * PI) / 2, () => {
          k.box('metal', gold, 0, 1.62, 0, 1.74, 2.42, 0.13)
          k.box('cloth', trim, 0, 1.7, 0.079, 1.58, 2.26, 0.09)
          disc(k, 'daylight', 0xffc973, 0, 2.91, 0.129, 0.41, 0.039)
          for (const dy of [1.98, 2.17]) k.box('metal', gold, 0, dy, 0.14, 1.24, 0.045, 0.06)
        })
      }
    })
    if (library) {
      readingDesk(s.at(side * 3.12, 0.68))
      s.hit(side * 2.32, -4, 4.45, 0.69, 2.64)
      s.draw((k) => {
        shelves(k, side * 2.32, -4, 4.45, 2.64)
        for (const y of [2.64, 2.86]) k.box('timber', walnut, side * 2.32, y, -4, 4.56, 0.11, 0.81)
        k.box('metal', gold, side * 2.32, 2.75, -4, 4.55, 0.11, 0.77)
        for (let i = -1; i <= 1; i++) {
          const x = side * 2.32 + i * 1.28
          k.box('metal', trim, x, 3.31, -4.66, 1.03, 0.79, 0.16)
          for (let j = -2; j <= 2; j++)
            k.box('metal', gold, x + j * 0.147, 3.43, -4.54, 0.039, 0.31 + 0.16 * cos(i + j), 0.07)
        }
      })
    } else {
      s.block('timber', walnut, side * 2.7, 0, -3.19, 2.44, 1.43, 0.19)
      s.block('timber', walnut, side * 0.86, 0, -3.1, 0.89, 0.78, 0.82)
      s.block('timber', 0x743e47, side * 2.7, 0, -1, 2.28, 0.47, 4.27)
      s.draw((k) => {
        const x = side * 2.7
        k.box('cloth', trim, x, 1.63, -4.56, 2.39, 2.41, 0.08)
        for (const d of [-1, 1]) {
          k.box('metal', gold, x + d * 1.082, 1.63, -4.49, 0.041, 2.42, 0.048)
          k.box('timber', walnut, x + d * 1.12, 0, -3.19, 0.14, 1.57, 0.21)
          k.box('metal', gold, x + d * 1.12, 1.57, -3.19, 0.16, 0.13, 0.22)
        }
        disc(k, 'metal', gold, x, 2.9, -4.48, 0.73, 0.05)
        disc(k, 'cloth', trim, x + 0.19, 3.04, -4.41, 0.62, 0.034)
        k.lathe(
          'metal',
          gold,
          side * 0.86,
          0.78,
          -3.1,
          [
            [0.24, 0],
            [0.24, 0.09],
            [0.04, 0.29],
            [0.04, 0.63],
            [0.15, 0.72],
          ],
          12,
        )
        k.lathe(
          'daylight',
          0xffdb87,
          side * 0.86,
          1.5,
          -3.1,
          [
            [0.31, 0],
            [0.36, 0.09],
            [0.22, 0.42],
            [0, 0.45],
          ],
          16,
        )
        for (const z of [0.43, 0.59, 0.82]) k.box('cloth', gold, x, 0.83, z, 2.25, 0.014, 0.071)
        for (let j = -4; j <= 4; j++)
          k.box('cloth', trim, x + j * 0.24, 0.45, 1.119, 0.031, 0.37, 0.026)
        for (const y of [0.06, 0.41]) {
          k.box('timber', 0xab7061, side * 0.86, y, -2.68, 0.79, 0.28, 0.046)
          disc(k, 'metal', gold, side * 0.86, y + 0.14, -2.644, 0.063, 0.092, 12)
        }
        k.box('cloth', white, side * 2.7, 0.47, -1, 2.22, 0.25, 4.21)
        k.box('cloth', rose, side * 2.7, 0.72, -0.32, 2.24, 0.11, 2.87)
        k.box('cloth', white, side * 2.7, 0.72, -2.48, 1.74, 0.25, 0.75)
      })
      s.hit(side * 2.7, -1, 2.28, 4.27, 0.85)
    }
  }
  s.block('plaster', white, 0, 4.24, 5, 4, 0.76, 0.4)
  s.draw((k) => k.box('metal', trim, 0, 4.13, 5.28, 3.88, 0.29, 0.28))
  const roof = s.hit(0, 0, 10.8, 10.8, 7.5, 5)
  roof.roof = (x) => s.y + 5 + 2.5 * Math.sqrt(Math.max(0, 1 - (x / 5.4) ** 2))
  roof.deck = true
  s.draw((k) => {
    k.box('plain', white, 0, 5, 0, 10.8, 0.21, 10.8, { base: true })
    for (let i = 0; i < 20; i++) {
      const point = (n, z) => [5.4 * cos((n * PI) / 20), 5 + 2.5 * sin((n * PI) / 20), z]
      k.face('metal', i % 2 ? rose : 0xda93c2, [
        point(i, 5.4),
        point(i, -5.4),
        point(i + 1, -5.4),
        point(i + 1, 5.4),
      ])
      for (const d of [-1, 1]) {
        const tri = [[0, 5, d * 5.4], point(i, d * 5.4), point(i + 1, d * 5.4)]
        k.face('plaster', white, d > 0 ? tri : tri.reverse())
      }
    }
    k.box('metal', gold, 0, 4.86, 5.41, 10.84, 0.29, 0.18)
    k.box('daylight', 0xffda83, 0, 4.82, 0, 3, 0.16, 1)
  })
}

export function chamber(s) {
  s.block('paving', 0xd7deef, 0, 0, 0, 58, 0.19, 20).deck = true
  s.block('paving', 0xe0dded, 0, 0, 19, 16, 0.19, 18).deck = true
  s.draw((k) => {
    for (const x of [-7.72, 7.72]) k.box('metal', blue, x, 0.19, 19, 0.18, 0.017, 18)
    for (const z of [14, 31, 54])
      for (const r of [4.9, 5.42]) ring(k, 'metal', blue, 0, z < 28 ? 0.21 : 0.024, z, r, 0.096, 64)
    for (let i = -6; i <= 6; i++) {
      k.box('plain', 0xc6cfde, i * 4, 0.018, 45, 0.032, 0.009, 62)
      k.box('plain', 0xc6cfde, 0, 0.018, 45 + i * 4, 48, 0.009, 0.032)
    }
  })
  for (const d of [-1, 1]) {
    hourglass(s.at(d * 23, 0, 0.19))
    wing(s.at(d * 12.4, 0, 0.19), d > 0)
    const pole = s.at(d * 27, 5, 0.19)
    pole.disk(0, 0, 0.34, 6.2)
    pole.draw((k) => {
      k.lathe(
        'metal',
        gold,
        0,
        0,
        0,
        [
          [0.55, 0],
          [0.32, 0.48],
          [0.11, 0.7],
          [0.11, 4.41],
          [0.66, 4.78],
        ],
        20,
      )
      k.lathe(
        'daylight',
        0x8eeede,
        0,
        4.78,
        0,
        [
          [0.66, 0],
          [0.9, 0.59],
          [0.73, 1.16],
          [0, 1.52],
        ],
        24,
      )
    })
  }
  const hall = s.at(0, 0, 0.19)
  circle(12, (a) => {
    if (Math.abs(sin(a)) < 0.02) return
    const b = hall.at(sin(a) * 6.97, cos(a) * 6.97)
    b.disk(0, 0, 0.43, 7.6)
    b.draw((k) => {
      column(k, 0, 0, 0, 0.36, 7.6, white, 18)
      for (const y of [0.59, 6.88])
        k.lathe(
          'metal',
          gold,
          0,
          y,
          0,
          [
            [0.43, 0],
            [0.43, 0.12],
          ],
          18,
        )
    })
  })
  hall.block('plaster', white, 0, 0, -6.53, 7, 7.4, 0.34)
  hall.hit(0, -6.12, 6.91, 0.59, 7)
  for (const side of [-1, 1]) hall.hit(7.12 * side, 0, 0.64, 7.42, 4.36)
  const profile = [
    [8.44, 0],
    [8.44, 0.4],
    [8.1, 0.62],
    [7.6, 2],
    [6.1, 3.44],
    [3.97, 4.32],
    [1.72, 4.88],
    [0.73, 5.69],
    [0.25, 7.18],
    [0, 7.64],
  ]
  hall.disk(0, 0, 8.4, 7.71, 7.38).deck = true
  dome(hall, 7.68, profile, 72)
  hall.draw((k) => {
    // The three dials share a case. Their brass pendulums swing on
    // different periods beneath a single set of hour marks.
    k.box('metal', blue, 0, 0.17, -6.295, 6.81, 6.83, 0.12)
    for (const y of [0.17, 2.36, 4.49, 6.85]) k.box('metal', gold, 0, y, -6.18, 6.93, 0.091, 0.128)
    for (let i = -1; i <= 1; i++) {
      const x = i * 2.19
      k.box('metal', 0x182f63, x, 0.44, -6.18, 1.75, 1.76, 0.13)
      for (const d of [-1, 1]) {
        k.box('metal', gold, x + d * 0.9, 0.37, -6.113, 0.056, 1.92, 0.099)
        k.box('metal', gold, x + d * 1.057, 4.52, -6.113, 0.047, 2.35, 0.082)
      }
      disc(k, 'metal', gold, x, 5.64, -6.145, 0.76, 0.081)
      disc(k, 'plain', blue, x, 5.64, -6.042, 0.67, 0.074)
      circle(12, (a, j) =>
        k.at(
          x,
          5.64,
          -5.94,
          0,
          () => {
            k.box('metal', gold, 0, 0.46, 0, 0.081, j % 3 ? 0.124 : 0.196, 0.063)
          },
          0,
          a,
        ),
      )
      disc(k, 'daylight', 0xffde79, x, 5.64, -5.875, 0.186, 0.054)
    }
    for (const side of [-1, 1]) {
      k.at(7.05 * side, 0, 0, (-side * PI) / 2, () => {
        k.box('metal', blue, 0, 0.38, 0, 7.42, 3.98, 0.079)
        k.box('plaster', white, 0, 0.52, 0.064, 7.13, 3.68, 0.089)
        for (const y of [0.68, 3.89]) k.box('metal', gold, 0, y, 0.147, 7.04, 0.088, 0.054)
        for (let j = -2; j <= 2; j++)
          k.at(
            j * 1.3,
            2.27,
            0.18,
            0,
            () => {
              k.box('metal', gold, 0, -0.39, 0, 0.78, 0.78, 0.054)
              k.box('metal', blue, 0, -0.316, 0.064, 0.632, 0.632, 0.044)
            },
            0,
            PI / 4,
          )
      })
    }
    for (const r of [2.57, 3.61, 5.14]) ring(k, 'metal', blue, 0, 0.024, 0, r, 0.064, 72)
    circle(60, (a, i) =>
      k.at(0, 0, 0, a, () => {
        k.box(
          'metal',
          i % 5 ? blue : gold,
          0,
          0.024,
          4.42,
          i % 5 ? 0.049 : 0.155,
          0.014,
          i % 5 ? 0.38 : 1.21,
        )
      }),
    )
    k.lathe(
      'plain',
      blue,
      0,
      7.38,
      0,
      [
        [0, 0],
        [8.4, 0],
        [8.4, 0.33],
        [0, 0.33],
      ],
      72,
    )
    const rib = profile.slice(0, 7).map(([r, y]) => [r + 0.03, y])
    circle(48, (a) => k.lathe('metal', 0xbc701d, 0, 7.69, 0, rib, 1, { from: a, to: a + 0.014 }))
    k.lathe(
      'daylight',
      0xfff5c0,
      0,
      5.33,
      0,
      [
        [0, 0],
        [0.84, 0.27],
        [1.04, 0.9],
        [0.84, 1.61],
        [0.31, 1.84],
        [0.31, 2.14],
      ],
      24,
    )
    ring(k, 'metal', gold, 0, 0.026, 0, 5.59, 0.22, 60)
  })
  dial(hall.at(0, 8.14, 8.27), 2.17)
  hall.move((g, mats) => {
    const pendulums = [-1, 0, 1].map((i) => {
      const rod = moving(g, mats, (k) => {
        k.box('metal', gold, 0, -1.46, 0, 0.062, 1.46, 0.066)
        disc(k, 'metal', gold, 0, -1.46, 0, 0.292, 0.112)
        disc(k, 'plain', rose, 0, -1.46, 0.114, 0.182, 0.039)
      })
      rod.position.set(i * 2.19, 2.35, -6.03)
      return rod
    })
    return (t) =>
      pendulums.forEach((rod, i) => {
        rod.rotation.z = 0.34 * sin(t * (1.8 + i * 0.15))
      })
  })
  for (let i = -1; i <= 1; i++) dial(hall.at(i * 2.19, -6.12, 3.45), 0.91)
}
