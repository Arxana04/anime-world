import { bridges, deck, ground } from './streets.js'
import { coast } from './coast.js'
import { gardens } from './gardens.js'
import { random } from '../../../shared/terrain-math.js'
const black = 0x222839,
  stone = 0x737172,
  red = 0xab3323,
  wood = 0x6d4128,
  gold = 0xbd7b2c
export function riverfront({ at, wall, box, sign, lamp, pillar, paper, solid, getKit }) {
  coast({ at, wall, box, sign, lamp, pillar, solid, getKit })
  const rng = random(8004)
  function tree(x, z, s = 1) {
    const y = ground(x, z)
    if (y < 0) return
    solid(x, z, 0.53, 0.53, 6 * s + y)
    at(x, z, () => {
      pillar(0, y - 0.24, 0, 0.251 * s, 4.85 * s, wood, 'timber')
      for (let j = 0; j < 7; j++) {
        const a = j * 2.4,
          r = j === 0 ? 0 : 1.17 * s
        getKit()?.lathe(
          'plain',
          [0x284837, 0x395035, 0x445439, 0x466145][j % 4],
          Math.cos(a) * r,
          y + (j ? 3.6 : 5) * s,
          Math.sin(a) * r,
          [
            [0, -0.8 * s],
            [1.42 * s, 0],
            [1.12 * s, 1.35 * s],
            [0, 2 * s],
          ],
          6,
        )
      }
    })
  }
  for (let i = -22; i <= 22; i++)
    at(i * 22, 133, () => {
      for (const s of [-1, 1]) {
        box(0, 7.25, s * 2.31, 22.03, 0.35, 0.39, red)
        box(0, 12.23, s * 2.31, 22.03, 0.25, 0.32, red)
        for (let j = -2; j < 2; j++)
          box((j + 0.5) * 5.5, 9.68, s * 2.31, 7.57, 0.2, 0.2, red, 'metal', {
            rz: (j % 2 ? 1 : -1) * 0.738,
            base: true,
          })
        box(0, 7.35, s * 0.91, 22, 0.51, 0.15, black)
        box(-11, 7.52, s * 2.31, 0.37, 4.8, 0.37, red)
      }
      box(-11, 12.24, 0, 0.41, 0.24, 4.48, red)
      box(-11, 6.58, 0, 2.76, 0.48, 5.16, stone, 'ashlar')
      box(0, 7.06, 0, 22, 0.29, 4.72, black)
      wall(-11, -4.54, 0, 2.22, 11.6, 3.95, stone, 'ashlar')
    })
  for (const x of bridges)
    at(x, deck.z, () => {
      box(
        0,
        deck.bottom,
        0,
        2 * deck.halfWidth,
        0.002 - deck.bottom,
        2 * deck.halfLength,
        stone,
        'paving',
      )
      for (const s of [-1, 1]) {
        solid(x + s * 4, deck.z, 0.24, 2 * deck.halfLength, 1.18, deck.bottom)
        for (let i = -9; i <= 9; i++) box(s * 4, 0, i * 2, 0.124, 1.12, 0.124, black)
        for (const y of [0.32, 0.74, 1.12]) box(s * 4, y, 0, 0.12, 0.07, 38, black)
        for (const a of [-1, 1]) {
          box(s * 4, 0.11, a * 18, 0.72, 0.2, 0.72, black)
          box(s * 4, 1.31, a * 18, 0.74, 0.07, 0.74, black)
          box(s * 4, 1.64, a * 18, 0.63, 0.07, 0.63, black)
          sign(s * 4, 0.86, a * 18.34, 0.57, 0.3, '隅田川', 'SUMIDA', gold, a < 0 ? Math.PI : 0)
          wall(s * 4, -0.22, a * 18, 0.65, 1.6, 0.65, stone)
          lamp(s * 4, 1.38, a * 18, 0.48, 0.26, 0.48)
        }
      }
    })
  gardens({ at, wall, box, sign, lamp, pillar, paper, solid, getKit })
  at(88, 173, () => {
    for (let i = 0; i < 53; i++) {
      const a = i * 2.4,
        r = i === 0 ? 0 : 9 + (i % 5) * 4.54,
        x = Math.sin(a) * r,
        z = Math.cos(a) * r
      if (i && Math.abs(x) < 3 && z > 0) continue
      const y = i % 3 ? 7 + (i % 7) * 3 : 0
      if (!y) solid(88 + x, 173 + z, 2, 0.44, 3.47)
      box(x, y, z, 1.91, 3.43, 0.24, i ? 0x502429 : 0x27131b, 'timber')
      for (const s of [-1, 1]) {
        box(x + s * 0.98, y, z, 0.11, 3.56, 0.34, black)
        for (const v of [0.29, 1.89])
          box(x + s * 0.39, y + v, z + 0.138, 0.59, 1.22, 0.049, 0x321621, 'timber')
      }
      box(x, y + 3.42, z, 2.02, 0.14, 0.34, black)
      lamp(x + 0.71, y + 1.31, z + 0.22, 0.14, 0.14, 0.14, 0xff7536)
      lamp(x, y + 0.019, z + 0.145, 1.81, 0.051, 0.042, 0xff321d)
    }
  })
  at(88, 88, () => {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const x = s * (5 + (i % 2) * 5.53),
          z = i < 2 ? -8 : 5
        for (let j = 0; j < (i % 3) + 1; j++) {
          const y = j * 2.68
          wall(x, y, z, 5.31, 2.68, 11, [red, 0x43616b, 0x88632e][(i + j) % 3], 'metal')
          for (let q = -6; q <= 6; q++)
            box(x + 0.392 * q, y + 0.112, z + 5.53, 0.083, 2.43, 0.11, black)
        }
      }
      wall(15 * s, 0, 0, 0.8, 18, 0.8, gold)
    }
    box(0, 17.34, 0, 35, 1.35, 1.66, gold)
    for (const s of [-1, 1]) box(s * 0.67, 9, 0, 0.064, 9, 0.064, black)
    box(0, 8.6, 0, 3, 0.45, 1.07, black)
  })
  for (const s of [-1, 1])
    for (let j = 0; j < 30; j++) tree(s * (166 + rng() * 14), j * 11 - 127, 1 + rng())
  for (let i = 0; i < 45; i++) tree(i * 7 - 154, -121 - rng() * 13, 1 + rng() * 0.73)
  for (let i = 0; i < 39; i++) {
    const x = i * 7 - 142
    if ((x < -76 || x > 42) && Math.abs(x + 88) > 3 && Math.abs(x - 88) > 4)
      tree(x, 209 + rng() * 7, 0.65 + rng())
  }
  for (const s of [-1, 1])
    for (let j = 0; j < 8; j++) tree(-88 + s * (12 + rng() * 5), 159 + j * 5, 0.61 + rng())
}
