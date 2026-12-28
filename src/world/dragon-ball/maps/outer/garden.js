import * as T from 'three/webgpu'
import { channel } from '../../../province.js'
import { circle, column, ring, moving, beam } from '../../../province-craft.js'
import { random } from '../../../../shared/terrain-math.js'

const { sin, cos, PI, hypot } = Math
const violet = 0x522b78,
  plum = 0x361e58,
  gold = 0xffc65f,
  pearl = 0xffdfcd,
  jade = 0x3dd9c9
const crown = new T.DodecahedronGeometry(1)
const fruit = new T.IcosahedronGeometry(1)

function tree(s) {
  const rand = random(982)
  // The taper follows the local axis of each bone. Vary the radii of the
  // ridges around that axis to keep long furrows in the trunk.
  function branch(start, end, r, tip, level) {
    const [x, y, z] = start,
      [u, v, w] = end
    const dx = u - x,
      dy = v - y,
      dz = w - z,
      d = hypot(dx, dy, dz)
    const n = r > 2 ? 14 : 7
    s.draw((k) =>
      k.at(
        x,
        y,
        z,
        Math.atan2(dx, dz),
        () => {
          const point = (a, h, size) => [sin(a) * size, h, cos(a) * size]
          circle(n, (a, i) => {
            const b = a + (PI * 2) / n,
              ra = i % 2 ? 0.91 : 1.03,
              rb = i % 2 ? 1.03 : 0.91
            k.face('rock', [0x905269, 0xaf7681, 0xd39a97, 0xd9afa8][i % 4], [
              point(a, 0, r * ra),
              point(b, 0, r * rb),
              point(b, d, tip * rb),
              point(a, d, tip * ra),
            ])
          })
          if (tip > 0.36) k.shape('rock', 0xc48a92, crown, 0, d, 0, [tip * 1.09, tip, tip * 1.09])
        },
        Math.atan2(hypot(dx, dz), dy),
      ),
    )
    if (r > 0.58) {
      const steps = Math.ceil(d / r)
      for (let i = 0; i < steps; i++) {
        const t = (i + 0.5) / steps,
          size = r + (tip - r) * t
        s.disk(x + t * dx, z + t * dz, size, y + t * dy + size, y + t * dy - size)
      }
    }
    if (!level) return
    for (const sign of [-1, 1]) {
      const a = Math.atan2(dx, dz) + sign * (0.41 + rand() * 0.64)
      const reach = d * (0.41 + rand() * 0.42)
      branch(
        end,
        [u + sin(a) * reach, v + d * (rand() * 0.66 + 0.05), w + cos(a) * reach],
        tip,
        tip * (level === 1 ? 0.09 : 0.65),
        level - 1,
      )
    }
  }
  for (const side of [-1, 1]) {
    branch([side * 7, -1, 0], [side * 3.5, 16, 3 * side], 5.4, 5.7, 0)
    branch([side * 3.5, 16, 3 * side], [-side * 2, 30, side * 3], 5.7, 4.4, 0)
    branch([-side * 2, 30, side * 3], [-side * 5, 44, side], 4.4, 2.8, 0)
    for (let i = 0; i < 3; i++) {
      const a = side * (0.59 + i * 1.1),
        y = 27 + i * 7
      branch(
        [-side * 3, y, side * 2],
        [-side * 3 + sin(a) * 14, y + 6 + i * 2, side * 2 + cos(a) * 14],
        3.24,
        2.05,
        4,
      )
    }
    for (let i = 0; i < 4; i++) {
      const a = side * (0.49 + i * 0.66)
      branch([side * 6, 5, 0], [side * 6 + sin(a) * 16, -0.4, cos(a) * 15], 3.5, 0.35, 0)
    }
  }
}

function orchard(s, seed, size) {
  const rand = random(seed)
  s.disk(0, 0, 0.46 * size, 4 * size)
  s.draw((k) => {
    k.lathe(
      'rock',
      0x62446a,
      0,
      -0.23,
      0,
      [
        [0.81 * size, 0],
        [0.38 * size, size],
        [0.34 * size, size * 4],
      ],
      7,
    )
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4,
        r = Math.sqrt(i) * size,
        h = (6.8 - i * 0.25 + rand()) * size
      k.shape(
        'plain',
        [0x285181, 0x31649c, 0x257a93, 0x469bb0][i % 4],
        crown,
        sin(a) * r,
        h,
        cos(a) * r,
        [size * 2.19, size * 1.79, size * 1.97],
        [a, 0, a * 0.43],
      )
    }
  })
  s.draw((k) => {
    circle(16, (a, i) => {
      const r = (2 + rand() * 1.72) * size
      const h = (2.8 + rand() * 1.28) * size
      const x = sin(a) * r,
        z = cos(a) * r
      beam(k, 'timber', 0x684957, [0, 3.57 * size, 0], [x, h + 0.58, z], 0.098)
      k.box('plain', 0x264c65, x, h, z, 0.036, 0.62, 0.036)
      k.shape('metal', i % 3 ? 0xff9870 : gold, fruit, x, h, z, [0.21, 0.28, 0.22])
    })
  }, 76)
}

function waterGarden(pool, side) {
  const rand = random(490 + side)
  pool.draw((k) => {
    for (let cluster = 0; cluster < 9; cluster++) {
      const x = (cluster % 2 ? 1 : -1) * (7 + rand() * 3.7),
        z = cluster * 3.22 - 13
      for (let j = 0; j < 5; j++) {
        const a = rand() * PI * 2,
          r = 0.24 + rand() * 0.45
        const u = x + cos(a) * j * 0.38,
          v = z + sin(a) * j * 0.38
        k.lathe(
          'plain',
          j % 2 ? 0x538e74 : 0x469e85,
          u,
          0.165 + j * 0.004,
          v,
          [
            [r, 0],
            [0, 0],
          ],
          11,
          { from: a, to: a + 5.8 },
        )
      }
      k.at(x, 0.198, z, 0, () => {
        circle(9, (a, i) =>
          k.at(0, 0, 0, a, () => {
            const apex = [0, 0.24 + (i % 2) * 0.11, 0.59]
            const centre = [0, 0.148, 0.32]
            for (const d of [-1, 1]) {
              const tri = [[0, 0, 0], [d * 0.144, 0.135, 0.3], centre]
              const top = [centre, tri[1], apex]
              k.face('plain', 0xf896d2, d > 0 ? tri.reverse() : tri)
              k.face('plain', 0xffdee4, d > 0 ? top.reverse() : top)
            }
          }),
        )
        k.shape('daylight', gold, fruit, 0, 0.15, 0, [0.11, 0.12, 0.11])
      })
    }
  }, 94)
}

// Layer ground cover against the pool rims and fruit trees. Short folded
// leaves have a pale face on one side and a cool shadow along the crease.
function verge(s, seed, spread, count) {
  const rand = random(1909 + seed)
  s.draw((k) => {
    for (let i = 0; i < count; i++) {
      const x = (rand() - 0.5) * spread,
        z = (rand() - 0.5) * 1.45,
        h = 0.16 + rand() * 0.46
      const a = rand() * PI * 2
      for (let j = 0; j < 6; j++) {
        const q = a + 2.4 * j,
          w = 0.05 + rand() * 0.12,
          reach = 0.23 + rand() * 0.35
        const u = sin(q),
          v = cos(q),
          root = [x, 0.022, z]
        const tip = [x + u * reach, h * (0.61 + 0.54 * rand()), z + v * reach]
        const mid = [x + u * 0.16, h * 0.52, z + v * 0.16]
        const left = [mid[0] + v * w, mid[1] - 0.056, mid[2] - u * w]
        const right = [mid[0] - v * w, mid[1] - 0.056, mid[2] + u * w]
        k.face('plain', j % 2 ? 0x23696a : 0x2b5968, [root, right, tip])
        k.face('plain', j % 3 ? 0x509f96 : 0x69aeb3, [root, tip, left])
      }
      if (i % 3 === 0) {
        k.box('plain', 0x295460, x, 0.021, z, 0.025, h + 0.11, 0.025)
        k.shape('plain', i % 2 ? 0xffc991 : 0xf490c6, fruit, x, h + 0.15, z, [0.12, 0.15, 0.12])
      }
    }
  }, 83)
}

function hall(s) {
  // Twin piers leave a passage into the heart of the tree.
  for (const side of [-1, 1]) {
    s.block('ashlar', plum, side * 5, 0, 0, 0.53, 8, 15)
    for (const z of [-6, -2, 2, 6]) {
      s.disk(4.38 * side, z, 0.38, 8)
      s.draw((k) => {
        column(k, 4.38 * side, 0, z, 0.31, 8, pearl)
        for (const y of [0.58, 6.9])
          k.lathe(
            'metal',
            gold,
            4.38 * side,
            y,
            z,
            [
              [0.36, 0],
              [0.36, 0.37],
            ],
            12,
          )
      })
    }
    s.block('metal', violet, side * 3.61, 0, 0, 1.15, 0.56, 6.5)
    s.draw((k) => {
      for (let i = -2; i <= 2; i++) {
        k.box('cloth', 0xbc3359, side * 3.61, 0.56, i * 1.22, 1.19, 0.23, 1.13)
        k.box('metal', gold, side * 3.61, 0.43, i * 1.22, 1.23, 0.08, 1.22)
      }
      for (const z of [-4, 0, 4])
        k.at(4.61 * side, 3.66, z, (-side * PI) / 2, () => {
          k.box('metal', gold, 0, -1.1, 0, 2.2, 2.2, 0.18, { rz: PI / 4 })
          k.box('daylight', jade, 0, -0.72, 0.15, 1.44, 1.44, 0.15, { rz: PI / 4 })
        })
    })
  }
  s.block('metal', plum, 0, 8, 0, 12, 0.83, 17).deck = true
  s.block('ashlar', plum, 0, 0, -7.4, 10, 8, 0.45)
  s.disk(0, -5.6, 1.27, 1.4)
  s.draw((k) => {
    for (const side of [-1, 1]) {
      k.box('metal', gold, side * 3.61, 0.11, 3.31, 1.18, 0.36, 0.08)
      k.box('metal', plum, side * 3.61, 0.18, 3.37, 0.94, 0.2, 0.084)
      k.box('cloth', violet, side * 2.87, 1.14, -7.12, 1.43, 5.76, 0.09)
      for (const y of [1.2, 6.73]) k.box('metal', gold, side * 2.87, y, -7.03, 1.63, 0.096, 0.15)
      for (let j = 0; j < 3; j++)
        k.at(
          side * 2.87,
          2.38 + j * 1.47,
          -7.03,
          0,
          () => {
            k.box('metal', gold, 0, -0.444, 0, 0.888, 0.888, 0.061)
            k.box('plain', plum, 0, -0.36, 0.055, 0.72, 0.72, 0.04)
            k.box('daylight', jade, 0, -0.16, 0.096, 0.32, 0.32, 0.044)
          },
          0,
          PI / 4,
        )
    }
    for (let j = -3; j <= 3; j++)
      k.at(0, 0.091, j * 2, PI / 4, () => {
        k.box('cloth', gold, 0, 0, 0, 0.71, 0.008, 0.71)
        k.box('cloth', plum, 0, 0.009, 0, 0.58, 0.007, 0.58)
      })
    k.box('cloth', 0x85264b, 0, 0.04, 0, 4.58, 0.04, 17)
    for (const x of [-2.1, 2.1]) k.box('cloth', gold, x, 0.08, 0, 0.084, 0.01, 17)
    k.lathe(
      'metal',
      gold,
      0,
      0,
      -5.6,
      [
        [1.27, 0],
        [0.8, 0.25],
        [0.51, 0.99],
        [1.25, 1.31],
        [0, 1.38],
      ],
      24,
    )
    for (const y of [7.56, 8.7]) k.box('metal', gold, 0, y, 8, 13, 0.29, 2)
    for (const z of [-4, 0, 4]) k.box('daylight', 0xffb643, 0, 7.76, z, 9, 0.18, 0.16)
  })
  s.at(0, -5.6).move((group, mats) => {
    const token = moving(group, mats, (k) =>
      k.shape('daylight', jade, new T.OctahedronGeometry(), 0, 0, 0, [0.78, 1.2, 0.78]),
    )
    return (t) => {
      token.position.y = 3.12 + sin(t) * 0.19
      token.rotation.y = t * 0.68
    }
  })
}

export function garden(p, s) {
  for (const [i, [r, y, h]] of [
    [64, -8, 8],
    [53, -17, 9],
    [47, -23, 6],
    [37, -31, 8],
    [28, -38, 7],
    [17, -44, 6],
    [9, -49, 5],
    [4, -56, 7],
  ].entries()) {
    s.block('metal', i % 2 ? plum : violet, 0, y, 0, r * 2, h, r * 2).deck = true
    s.draw((k) => {
      k.box('metal', i % 2 ? 0xa659bc : gold, 0, y + 0.43, 0, r * 2 + 0.12, 0.34, r * 2 + 0.12, {
        base: true,
      })
      if (i === 0) k.box('rock', 0x528991, 0, -0.24, 0, 127.9, 0.26, 127.9)
    })
  }
  const trunk = s.at(0, -31)
  tree(trunk)
  hall(s.at(0, -10))
  for (const side of [-1, 1]) {
    verge(s.at(side * 18, 36), 25 + side, 24, 114)
    verge(s.at(side * 18, 4), 58 + side, 24, 109)
    verge(s.at(side * 32, 20, 0, PI / 2), 61 + side, 29, 136)
    for (let i = -5; i <= 5; i++) {
      orchard(s.at(side * (57 + p.rand() * 4), i * 10), i + 34, 1 + p.rand() * 0.74)
      if (Math.abs(i) > 1) orchard(s.at(i * 10, side * 58), i + 78, 0.85 + p.rand() * 0.71)
      if (i % 2) {
        const stem = s.at(39 * side, i * 8)
        orchard(stem, i + 19, 0.77 + p.rand() * 0.41)
        verge(stem, 95 + i, 4.9, 33)
        stem.draw((k) => {
          ring(k, 'metal', gold, 0, 0.044, 0, 2.82, 0.11, 32)
          ring(k, 'paving', 0x71a89a, 0, 0.033, 0, 2.75, 2.53, 32)
        })
      }
    }
    const pool = s.at(18 * side, 20)
    waterGarden(pool, side)
    pool.draw((k) => k.box('paving', 0x236987, 0, 0, 0, 25, 0.07, 30))
    channel(pool, 25, 30, s.y + 0.15, 0x136b86, 0x5bf1df)
    for (const sign of [-1, 1]) {
      pool.block('metal', gold, sign * 12.5, 0, 0, 0.41, 0.24, 30)
      pool.block('metal', gold, 0, 0, sign * 15, 25, 0.24, 0.41)
    }
    for (const z of [1, 12, 24, 36, 47]) {
      const b = s.at(4.66 * side, z)
      b.disk(0, 0, 0.51, 2.64)
      b.lamp(0, 0, 0, jade)
      b.draw((k) => {
        for (const y of [0.18, 1.44])
          k.lathe(
            'metal',
            gold,
            0,
            y,
            0,
            [
              [0.51, 0],
              [0.51, 0.081],
              [0.19, 0.14],
            ],
            8,
          )
        circle(4, (a) =>
          k.at(0, 0, 0, a, () => {
            k.box('metal', gold, 0, 0.62, 0.185, 0.052, 0.86, 0.037)
            k.box('metal', gold, 0, 1.82, 0.44, 0.041, 0.72, 0.034)
          }),
        )
        k.lathe(
          'metal',
          plum,
          0,
          0,
          0,
          [
            [0.54, 0],
            [0.51, 0.32],
            [0.19, 0.65],
            [0.19, 1.62],
            [0.55, 1.86],
            [0, 1.86],
          ],
          8,
        )
        k.shape('daylight', jade, fruit, 0, 2.23, 0, [0.39, 0.56, 0.39])
        ring(k, 'metal', gold, 0, 1.88, 0, 0.61, 0.25)
      })
    }
  }
  s.draw((k) => {
    for (const d of [-1, 1]) {
      for (const z of [42, -44]) {
        k.box('paving', 0xa8b5a8, d * 26, 0.018, z, 43, 0.024, 4.5)
        for (const e of [-1, 1]) k.box('metal', gold, d * 26, 0.042, z + e * 2.1, 43, 0.012, 0.12)
      }
      k.box('paving', 0xa8b5a8, d * 45, 0.018, 0, 4.8, 0.024, 80)
      for (let i = 0; i < 19; i++)
        k.at(d * 45, 0.045, 4 * i - 36, PI / 4, () => {
          k.box('metal', plum, 0, 0, 0, 0.78, 0.018, 0.78)
          k.box('metal', gold, 0, 0.018, 0, 0.43, 0.013, 0.43)
        })
    }
    k.box('paving', pearl, 0, 0.02, 27, 9, 0.02, 60)
    for (const x of [-4.02, 4.02]) k.box('metal', gold, x, 0.04, 27, 0.22, 0.02, 60)
    for (let i = 0; i < 18; i++)
      k.at(0, 0.05, i * 3, PI / 4, () => k.box('metal', violet, 0, 0, 0, 0.64, 0.02, 0.64))
  })
}
