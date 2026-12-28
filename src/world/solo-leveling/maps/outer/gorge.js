import { PI, sides, pavement } from '../../../province-craft.js'
import { basalt, beacon, gold, ice, ink, iris, seal, sentinel, silver } from './stone.js'
import { falls, motes, halos, afterglow } from './sky.js'

export function gorge(p) {
  const s = p.site(0, 32, 3)
  afterglow(p.site(0, 32, -1.985))
  s.block('ashlar', basalt, 0, -1.41, 0, 16, 1.45, 122).deck = true
  s.draw((k) => {
    k.box('paving', 0x545582, 0, 0.04, 0, 15.99, 0.021, 122)
    seal(k, 0, 0.08, 0, 4.6)
  })
  for (const d of sides) {
    s.draw((k) => {
      for (const x of [4.8, 5.21, 7.81])
        k.box('metal', x === 5.21 ? gold : silver, d * x, 0.061, 0, 0.117, 0.012, 122)
      k.box('daylight', iris, d * 8, -0.78, 0, 0.08, 0.13, 122)
    })
    for (let j = -5; j <= 5; j++) {
      const z = j * 11
      if (j % 2 === 0) {
        const pier = j === 0 ? 6 : z
        s.disk(d * 6.5, pier, 1.52, -1.41, -12)
        s.draw((k) =>
          k.lathe(
            'ashlar',
            ink,
            d * 6.5,
            0,
            pier,
            [
              [1.63, -12],
              [1.45, -3],
              [2, -1.41],
            ],
            8,
          ),
        )
        beacon(s.at(0, 0, 0.05), d * 6.45, z)
      } else sentinel(s.at(d * 6.45, z, 0.05, (-d * PI) / 2), d)
    }
    for (const z of [21, 43]) {
      s.block('metal', silver, d * 7.81, 0.061, z, 0.28, 0.67, 20)
      s.block('metal', silver, d * 7.81, 0.061, -z, 0.28, 0.67, 20)
    }
    for (const z of [-61, -48, -35, 102, 113, 144, 155, 166]) {
      for (let rank = 0; rank < 2; rank++)
        sentinel(p.site(d * (8.7 + rank * 3.1), z + rank * 2, 3, -d * 0.72), d)
      beacon(p.site(0, z, 3), d * 5.72, 0)
    }

    // Split the fan at the foot of each fall to leave the water accessible.
    for (let j = -17; j <= 17; j++) {
      const v = j * 3.36,
        core = Math.abs(j) < 5
      const x = core ? 103 : 98 - Math.abs(v) * 0.19 + p.rand() * 4
      const height = core ? 32 : 23 + p.rand() * 25 + Math.cos(0.26 * v) * 6
      const a = s.at(d * x, v, -5)
      a.disk(0, 0, 1.94, height, -7).deck = true
      a.draw((k) => {
        k.lathe(
          'rock',
          j % 3 ? 0x393359 : 0x564b72,
          0,
          0,
          0,
          [
            [2.22, -7],
            [2.02, height - 0.81],
            [1.84, height],
            [0, height],
          ],
          6,
        )
      })
      if (!core) {
        for (let i = 1; i < 4; i++) {
          const b = s.at(d * (x - i * 3.51), v, -5)
          const y = height * (1 - i * 0.24) * (0.61 + p.rand() * 0.39)
          b.disk(0, 0, 1.94, y, -7).deck = true
          b.draw((k) =>
            k.lathe(
              'rock',
              i === 1 ? basalt : 0x494568,
              0,
              0,
              0,
              [
                [2.19, -7],
                [2.1, y - 0.52],
                [1.72, y],
                [0, y],
              ],
              6,
            ),
          )
        }
      }
    }
    const plunge = p.site(d * 100.8, 32, -2, (-d * PI) / 2)
    falls(plunge)
    halos(plunge, [
      [0, 1, 3, 8, ice],
      [-9, 2, 3, 5, iris],
      [9, 2, 3, 5, iris],
    ])
    motes(plunge, 251, 27, 8, 11, ice, 242 + d)
    for (const t of sides) {
      const shore = p.site(d * 57, 32 + t * 65, 3)
      p.meadow(shore.x, shore.z, 48, 11, 219, [ice, iris, 0xffe7ec], 1.42)
      for (let n = 0; n < 6; n++)
        p.plant(d * (35 + n * 8), shore.z + t * (5 + p.rand() * 6), 'blush', 1.4 + p.rand())
    }
    for (const z of [117, 159, -48]) {
      const bed = z < 0 ? 36 : 18
      motes(p.site(d * bed, z, 3), 133, 21, 6, 31, 0xffd3e9, 342 + z + d)
      p.meadow(d * (bed + 3), z, 19, 32, 303, [iris, ice, 0xf2bfff], 1.58)
      for (let j = 0; j < 4; j++)
        p.plant(d * (bed + j * 4.7), z + Math.sin(j * 7) * 10, 'blush', 1.2 + j * 0.23)
    }
    p.meadow(d * 54, -60, 44, 21, 572, [0xffc4e4, ice, iris], 1.27)
    for (let j = 0; j < 6; j++) p.plant(d * (36 + j * 8), -58, 'blush', 1.42 + (j % 2) * 0.38)
  }
  // The west spur opens a clear view of the falls.
  const walk = s.at(-30, -5)
  walk.block('paving', 0x66577d, 0, -0.91, 0, 44, 0.957, 5.9).deck = true
  walk.draw((k) => {
    for (const t of sides) {
      k.box('metal', gold, 0, 0.047, t * 2.82, 44, 0.033, 0.13)
      k.box('daylight', ice, 0, -0.28, t * 2.96, 44, 0.08, 0.07)
    }
  })
  for (const x of [-16, -5, 6, 17]) {
    walk.disk(x, 0, 1.12, -0.91, -12)
    walk.draw((k) =>
      k.lathe(
        'ashlar',
        ink,
        x,
        0,
        0,
        [
          [1.2, -12],
          [0.93, -2],
          [1.84, -0.91],
        ],
        8,
      ),
    )
    for (const t of sides) beacon(walk, x, t * 2.64)
  }
  const lookout = s.at(-58, -5)
  lookout.disk(0, 0, 7, 0.05, -11).deck = true
  lookout.draw((k) => {
    k.lathe(
      'ashlar',
      basalt,
      0,
      0,
      0,
      [
        [3, -11],
        [4, -3],
        [7, -1],
        [7, 0.05],
        [0, 0.05],
      ],
      32,
    )
    seal(k, 0, 0.076, 0, 6.5)
  })
  for (const t of sides) beacon(lookout, 1, t * 5.71)
  pavement(s, 0, 109, 13, 96, 0x514268)
  pavement(s, 0, -95, 14, 68, 0x534a72)
  pavement(s, 0, -118, 52, 12, 0x50416a, 0.031)
}
