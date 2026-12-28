import { put, solid, seed } from './plan.js'
import { random } from '../../../shared/terrain-math.js'
import { PI, sin, cos, dark, iron, gold, rod, shard, slab, flame, base, sides } from './depth.js'
import { arch } from '../../province-craft.js'

const brick = 0x412736,
  steel = 0x2d2027,
  ember = 0xe94511,
  whiteHeat = 0xffb84c

// Leave two ground floors open to the ruined arcade. The upper storeys
// share a continuous shell, with gaps cut into the staggered parapet.
export function ruin(x, z, h, side, index) {
  const levels = 4 + Math.floor((h - 13) / 4)
  const height = levels * 3.42
  slab('ashlar', brick, x, z, 15, 15, height - 6, 6)
  slab('ashlar', dark, x + side * 7.08, z, 0.86, 15, 6)
  for (const t of sides) {
    slab('ashlar', dark, x, z + t * 7.08, 15, 0.82, 6)
    slab('metal', steel, x - side * 6.71, z + t * 4.11, 1, 1, 6)
    slab('metal', iron, x + side * 4.82, z + t * 4, 3.61, 1.92, 1.41)
  }
  // The smelter is set back into each ruined shop. Keep a six-metre
  // cross aisle clear of the crucibles, beam ends and cooling racks.
  solid(x + side * 5.14, z, 3.51, 4.28, 5.51)
  put(x, z, (k) => {
    for (const t of sides) {
      k.box('metal', steel, t * 3.44, 5.12, 0, 0.46, 0.46, 14, base)
      k.box('metal', gold, t * 3.44, 5.05, 0, 0.19, 0.09, 13.9, base)
      k.box('metal', iron, 0, 4.89, t * 4.08, 14.43, 0.59, 0.42, base)
      k.lathe(
        'metal',
        iron,
        2.36 * side,
        0,
        t * 4.03,
        [
          [1.28, 0],
          [1.12, 0.31],
          [0.92, 0.67],
          [1.2, 1.39],
          [0, 1.4],
        ],
        8,
      )
      k.lathe(
        'daylight',
        ember,
        2.36 * side,
        1.46,
        t * 4.03,
        [
          [1.19, 0],
          [0, 0.03],
        ],
        8,
      )
      for (let j = 0; j < 6; j++) {
        const a = (j * PI) / 3
        shard(
          k,
          side * 2.36 + 0.76 * sin(a),
          1.41,
          t * 4.03 + 0.71 * cos(a),
          0.26,
          1.2 + 0.71 * sin(a),
          -0.31,
          steel,
          whiteHeat,
        )
      }
      for (const v of [-2.7, 2.7]) {
        k.box('metal', iron, v, 1.02, t * 6.33, 4.95, 0.29, 0.53)
        k.box('metal', gold, v, 2.88, t * 6.31, 4.95, 0.11, 0.57)
        for (let j = -2; j <= 2; j++) {
          k.box('metal', steel, v + j * 0.91, 1.31, t * 6.33, 0.23, 1.49, 0.23)
          k.box('daylight', ember, v + j * 0.91, 2.02, t * 6.15, 0.11, 0.89, 0.13)
        }
      }
    }
    k.at(5.42 * side, 0, 0, -side * PI * 0.5, () => {
      k.box('ashlar', brick, 0, 0, 0, 4.37, 5.47, 2.16)
      arch(k, 0, 1.87, 1.21, 1.36, 0.53, 0.6, iron, 15)
      k.box('daylight', ember, 0, 0.24, 1.16, 2.61, 1.74, 0.11)
      k.at(
        0,
        1.82,
        1.25,
        0,
        () =>
          k.lathe(
            'daylight',
            ember,
            0,
            0,
            0,
            [
              [1.34, 0],
              [0, 0],
            ],
            18,
          ),
        PI / 2,
      )
      for (let j = -3; j <= 3; j++) k.box('metal', steel, j * 0.36, 0.24, 1.38, 0.11, 2.98, 0.11)
      for (const d of sides) rod(k, 'metal', gold, [d * 1.8, 3.93, 1.21], [0, 5.06, 1.21], 0.112)
    })
    k.box('paving', 0x492c38, 0, -0.18, 0, 15, 0.21, 15)
    k.box('metal', dark, 0, 5.52, 0, 15.42, 0.52, 15.54, base)
    for (const t of sides) {
      for (const v of [-3.9, 3.9]) {
        k.box('daylight', ember, 6.57 * side, 1.89, v, 0.12, 1.91, 0.21)
        k.box('metal', gold, 6.52 * side, 2.14, v, 0.18, 0.12, 0.47)
      }
      k.box('metal', steel, 0, 0.4, t * 6.59, 15, 0.38, 0.17)
      for (const y of [6, height - 0.22]) k.box('metal', iron, 0, y, t * 7.61, 15.54, 0.27, 0.61)
    }
    for (let i = 0; i < 4; i++)
      k.at(0, 0, 0, PI * i * 0.5, () => {
        for (let j = 0; j < levels - 2; j++) {
          const y = 6.62 + j * 3.42
          k.box('metal', iron, 0, y - 0.71, 7.58, 15.32, 0.32, 0.57, base)
          for (let a = -2; a <= 2; a++) {
            const u = a * 2.87
            const hot = sin(77 * a + i * 1.3 + 6 * j + index) > 0.41
            const points = [
              [u - 1.09, y, 7.53],
              [u + 1.09, y, 7.53],
              [u + 1.09, y + 2.19, 7.53],
              [u - 1.09, y + 2.19, 7.53],
            ]
            k.face(hot ? 'daylight' : 'metal', hot ? (a % 2 ? ember : 0x95301a) : 0x110f20, points)
            if (hot)
              k.face('plain', dark, [
                [u - 1.09, y, 7.54],
                [u + 0.48, y, 7.54],
                [u + 0.18, y + 1.5, 7.54],
              ])
          }
        }
        for (let j = -2; j <= 2; j++) {
          const length = 1.3 + 1.21 * sin(j * 14 + 19 * i)
          k.box('metal', steel, j * 3.46, height - 0.21, 7.02, 0.66, length, 1.2)
        }
        k.box('metal', steel, 7.16, 5.82, 7.31, 0.76, height - 5, 0.73)
      })
  })
  solid(x, z, 15.42, 15.54, 6.04, 5.52)
  for (const t of sides) {
    solid(x + t * 3.44, z, 0.46, 14, 5.54, 5.05)
    solid(x, z + t * 4.08, 14.43, 0.42, 5.54, 4.89)
    solid(x + side * 2.36, z + t * 4.03, 2.41, 2.41, 2.81)
    solid(x, z + t * 6.38, 10.53, 0.56, 3.04)
  }
}

// A sagging row of links below the black span. Alternate their planes
// so that light catches the rim from either end of the avenue.
function chain(k, x, y, z, length, drop) {
  for (let i = 0; i < 19; i++) {
    const t = i / 18 - 0.5
    const h = drop * (4 * t * t - 1)
    k.at(
      x + t * length,
      y + h,
      z,
      0,
      () => {
        const r = length / 29
        k.lathe(
          'metal',
          0x735449,
          0,
          0,
          0,
          [
            [r - 0.16, -0.07],
            [r, -0.07],
            [r, 0.07],
            [r - 0.16, 0.07],
          ],
          6,
        )
      },
      i % 2 ? PI * 0.37 : PI * 0.63,
      Math.atan2(drop * 8 * t, length),
    )
  }
}

function furnace(z, turn) {
  const height = 24 + turn * 3
  for (const d of sides) {
    const x = 14.7 * d
    slab('ashlar', brick, x, z, 5.56, 8, height)
    solid(x, z, 5.21, 7.94, height + 9, height)
    put(x, z, (k) => {
      for (const s of sides) {
        k.box('metal', steel, s * 2.51, 0, 0, 0.87, height + 0.51, 8.34)
        k.box('daylight', ember, s * 2.56, 0.78, 4.22, 0.26, height - 0.67, 0.06)
        for (const v of sides) {
          k.lathe(
            'metal',
            steel,
            s * 2.14,
            height,
            v * 3.41,
            [
              [0.92, 0],
              [0.56, 3.6],
              [0, 6.36],
            ],
            5,
          )
          k.box('metal', gold, s * 2.42, 4, v * 4.19, 0.59, 0.35, 0.16)
        }
      }
      for (const y of [0.7, 4.4, 12, height - 0.49]) {
        k.box('metal', iron, 0, y, 0, 6.45, 0.61, 8.7, base)
        k.box('daylight', ember, 0, y + 0.31, 0, 6.54, 0.09, 8.8)
      }
      flame(k, 0, height, 0, 2.16, 9, ember)
    })
  }
  slab('ashlar', dark, 0, z, 25, 5.32, 3.26, 17.94)
  for (const d of sides) {
    for (let j = 0; j < 6; j++) {
      const x = 1 + 2 * j
      const low = 7 + Math.sqrt(Math.max(0, 11.67 ** 2 - (x + 1) ** 2))
      solid(d * x, z, 2, 5.17, 18.1, low)
    }
  }
  put(0, z, (k) => {
    arch(k, 0, 7, 0, 11.77, 1.49, 4.83, brick, 25)
    for (const t of sides) {
      arch(k, 0, 7, t * 2.49, 11.72, 0.27, 0.25, 0xc96531, 25)
      chain(k, 0, 18.61, t * 3.27, 24, 6.4)
      for (let j = -5; j <= 5; j++) {
        k.box('metal', iron, j * 2.21, 21.17, t * 2.16, 0.86, 1.59, 0.71)
        k.box('daylight', ember, j * 2.21, 18.46, t * 2.68, 0.47, 2.14, 0.11)
      }
    }
  })
  solid(0, z, 7, 7.5, 18.62, 11.5)
  for (const s of sides) solid(s * 7.6, z, 8.57, 7.5, 19, 12.12)
}

function river(x, z, s) {
  put(x, z, (k) => {
    // Overlapping sheets of cooled clinker define the bank. Three bright
    // ribbons split and rejoin inside the channel at different frequencies.
    const at = (i, t, h) => [
      s * (2.15 * sin(i * 0.29) + t * (1.47 + 0.52 * cos(i * 0.38))),
      h,
      4.11 * i,
    ]
    for (let i = 0; i < 44; i++) {
      for (const [w, y, c] of [
        [1.91, 0.042, 0x3c2031],
        [1, 0.053, 0x80221a],
        [0.62, 0.062, ember],
        [0.18, 0.075, whiteHeat],
      ]) {
        const q = [at(i, -w, y), at(i + 1, -w, y), at(i + 1, w, y), at(i, w, y)]
        k.face(w > 1 ? 'slate' : 'daylight', c, s === 1 ? q : q.reverse())
      }
    }
  })
}

export function burningWard() {
  const rand = random(seed + 692)
  // Cooling plates span both runnels at the first row of workshops.
  for (const s of sides)
    put(15 * s, -525, (k) => {
      k.box('metal', steel, 0, 0.01, 0, 17.98, 0.11, 3.79)
      for (let j = -8; j <= 8; j++) {
        k.box('metal', iron, j, 0.122, 0, 0.96, 0.04, 3.77)
        for (const d of sides) k.box('metal', gold, j, 0.164, 1.53 * d, 0.11, 0.02, 0.14)
      }
    })
  furnace(-548, 0)
  furnace(-620, 1)
  for (const s of sides) {
    river(14 * s, -680, s)
    for (let j = 0; j < 34; j++) {
      const x = s * (7 + rand() * 8),
        z = j === 3 ? -527 : -509 - 5.1 * j
      const h = 0.21 + rand() * 1.74
      solid(x, z, 1.67, 1.63, h)
      put(x, z, (k) => {
        k.lathe(
          'slate',
          steel,
          0,
          0,
          0,
          [
            [1.21, -0.05],
            [0.88, h * 0.85],
            [0, h],
          ],
          5,
        )
        if (j % 4 === 0) flame(k, 0, h - 0.12, 0, 0.53, 1.91, ember)
        else shard(k, 0, h * 0.61, 0, 0.46, 0.82, 0.44, 0x775155, ember)
      })
    }
    for (let j = 0; j < 31; j++) {
      const x = 4.11 * s,
        z = -509 - j * 5.33
      put(x, z, (k) => {
        k.box('paving', 0x48343b, 0, -0.26, 0, 3.36, 0.36, 5.19)
        k.box('metal', gold, -s * 1.56, 0.1, 0, 0.085, 0.024, 5.19)
        k.box('metal', steel, s * 1.56, 0.1, 0, 0.15, 0.058, 5.19)
        for (let i = -1; i <= 1; i++)
          k.box('metal', i === 0 ? gold : iron, 0, 0.104, i * 1.5, 0.51, 0.02, 0.51, { yaw: PI / 4 })
      })
    }
  }
  // Twin crucibles throw the highest silhouettes behind the seat.
  for (const t of sides) {
    const x = 15 * t
    solid(x, -702, 17, 17, 85)
    put(x, -702, (k) => {
      k.lathe(
        'ashlar',
        dark,
        0,
        0,
        0,
        [
          [9, 0],
          [8.4, 27],
          [6, 34],
          [7, 35],
          [4.7, 55],
          [7.4, 59],
          [6.3, 63],
          [0, 65],
        ],
        10,
      )
      for (let j = 0; j < 10; j++)
        k.at(0, 0, 0, j * PI * 0.2, () => {
          k.box('daylight', ember, 0, 7, 7.56, 0.26, 22, 0.61)
          k.box('metal', iron, 0, 21, 6.18, 1.19, 42, 0.81)
          k.lathe(
            'metal',
            steel,
            0,
            58,
            5.72,
            [
              [1.67, 0],
              [0, 17 + sin(j * 2.17) * 4],
            ],
            6,
          )
        })
      flame(k, 0, 61, 0, 5.44, 24, ember)
    })
  }
  slab('ashlar', brick, 0, -704, 25, 6, 48)
  put(0, -700.87, (k) => {
    for (const y of [7, 34, 39, 44]) {
      k.box('metal', iron, 0, y, 0, 19, 0.67, 1.61)
      k.box('daylight', ember, 0, y + 0.71, 0.46, 19, 0.13, 0.32)
    }
    for (let i = -3; i <= 3; i++) {
      const h = 29 - 4 * Math.abs(i)
      k.box('metal', gold, i * 1.87, 2, 0, 0.94, h, 0.52)
      k.box('daylight', ember, i * 1.87, 3, 0.33, 0.45, h - 1, 0.22)
    }
    k.at(
      0,
      29,
      1,
      0,
      () => {
        k.lathe(
          'metal',
          gold,
          0,
          0,
          0,
          [
            [6, 0],
            [5.84, 0.36],
            [4, 0.36],
            [3.89, 0],
          ],
          28,
        )
        k.lathe(
          'daylight',
          ember,
          0,
          0.37,
          0,
          [
            [5.46, 0],
            [4.79, 0],
          ],
          28,
        )
        for (let j = 0; j < 12; j++)
          k.at(0, 0, 0, (j * PI) / 6, () => shard(k, 0, 0.43, 5.9, 0.88, 2.3, 0.13, iron, whiteHeat))
      },
      PI / 2,
    )
  })
}
