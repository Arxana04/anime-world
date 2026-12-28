import {
  sides,
  brass,
  iron,
  ivory,
  beam,
  column,
  ring,
  PI,
  circle,
  sin,
  cos,
} from '../../../province-craft.js'
import { hipRoof } from '../../../streetscape.js'
import { seal, luminous } from './seal.js'

const vermilion = 0xb53827,
  pearl = 0xe9e5d6,
  lapis = 0x193a61
function terrace(s, r) {
  const floor = s.disk(0, 0, r, 0, -7)
  floor.deck = true
  floor.soffit = (x, z) => s.y - 2 - 5 * (1 - Math.hypot(x, z) / r)
  s.draw((k) => {
    k.lathe(
      'plaster',
      pearl,
      0,
      0,
      0,
      [
        [0, -7],
        [r * 0.46, -5],
        [r * 0.9, -2.8],
        [r, -2],
        [r, -0.31],
        [0, -0.31],
      ],
      64,
    )
    k.lathe(
      'paving',
      ivory,
      0,
      0,
      0,
      [
        [r, -0.31],
        [r, 0],
        [0, 0],
      ],
      64,
    )
    k.lathe(
      'metal',
      brass,
      0,
      -1.55,
      0,
      [
        [r + 0.04, 0],
        [r + 0.04, 0.38],
      ],
      64,
    )
    for (const radius of [r * 0.45, r * 0.48, r * 0.94])
      ring(k, 'metal', brass, 0, 0.012, 0, radius, 0.23, 64)
  })
}
function gateway(s) {
  for (const d of sides) {
    s.disk(6 * d, 0, 0.68, 10)
    s.draw((k) => {
      column(k, d * 6, 0, 0, 0.6, 10, vermilion)
      k.box('metal', iron, d * 6, 0, 0, 1.52, 1.35, 1.52)
      k.box('glass', 0xffca65, d * 4.8, 6.45, 0, 0.77, 1.35, 0.77)
    })
    s.lamp(d * 4.8, 0, 0)
  }
  s.block('timber', vermilion, 0, 7.8, 0, 16, 0.63, 0.8)
  s.block('timber', iron, 0, 9.97, 0, 19, 0.61, 1.54)
  s.draw((k) => {
    k.box('metal', brass, 0, 9.7, 0, 17, 0.27, 1.05)
    k.box('timber', vermilion, 0, 8.37, 0, 1.62, 1.42, 0.79)
    seal(k, 0, 9, 0.42, 0.63)
    k.sign(-4, 3.45, 0.78, 3.25, 0.73, 'White dunes', 'WEST', brass)
    k.sign(4, 3.45, 0.78, 3.25, 0.73, 'Winter road', 'EAST', 0xa9e7ff)
    for (const d of sides) k.box('metal', iron, d * 5.22, 3.38, 0.7, 1.55, 0.15, 0.12)
  })
}
export function palace(p) {
  const gate = p.site(0, 107)
  gateway(gate)
  gate.draw((k) => {
    k.box('paving', 0xbab6b1, 0, -0.12, 8, 9, 0.14, 38)
    for (const d of sides) {
      k.box('ashlar', 0x878583, d * 4.52, -0.09, 8, 0.23, 0.14, 38)
      k.box('paving', 0xbab6b1, d * 6.6, -0.12, -5, 4.22, 0.14, 4)
      k.box('paving', 0xbab6b1, d * 9, -0.12, -19, 3.7, 0.15, 32)
    }
  })
  for (const d of sides) {
    for (const z of [6, 13, 20]) {
      const post = gate.at(d * 5.56, z)
      post.disk(0, 0, 0.36, 1.93)
      post.lamp(0, 0, 0)
      post.draw((k) => {
        column(k, 0, 0, 0, 0.26, 1.3, iron, 8)
        k.box('glass', 0xffca66, 0, 1.3, 0, 0.49, 0.51, 0.49)
        k.box('metal', iron, 0, 1.81, 0, 0.71, 0.16, 0.71)
      })
    }
  }
  // Short rigid treads leave headroom on the east-west road below.
  for (let i = 0; i < 320; i++) {
    const z = 96 - (i + 0.5) * 0.55,
      h = (i + 1) * 0.19
    const s = p.site(0, z, 4 + h)
    s.block('ashlar', i % 16 ? pearl : ivory, 0, -0.84, 0, 9, 0.84, 0.553).deck = true
    if (i % 16 === 0)
      for (const d of sides) {
        const x = d * 4.22
        s.disk(x, 0, 0.24, 1.48, -0.5)
        const rail = s.hit(x, -4.4, 0.15, 8.81, 4.13, 0.94)
        rail.soffit = (u, v) => s.y + 0.92 + ((4.4 - v) * 0.19) / 0.55
        rail.roof = (u, v) => s.y + 1.07 + ((4.4 - v) * 0.19) / 0.55
        s.draw((k) => {
          column(k, x, 0, 0, 0.19, 1.32, lapis, 8)
          k.box('glass', 0xffd269, x, 1.32, 0, 0.38, 0.27, 0.38)
          beam(k, 'metal', brass, [x, 1, 0], [x, 4.04, -8.8], 0.13)
          beam(k, 'metal', lapis, [x, -0.34, 0.27], [x, 2.7, -8.53], 0.54, 0.32)
        })
        s.lamp(x, 0, 0)
      }
    if (i % 48 === 16)
      for (const d of sides) {
        const stand = p.site(d * 6.3, z, 4 + h)
        stand.disk(0, 0, 0.88, 13, -2)
        stand.draw((k) => {
          column(k, 0, -2, 0, 0.74, 15, pearl)
          k.box('metal', brass, 0, 12.96, 0, 1.54, 0.36, 1.54)
          k.box('metal', lapis, -d * 1.25, -1.03, 0, 2.62, 0.61, 1.65)
        })
      }
  }
  const court = p.site(0, -114, 64.8)
  terrace(court, 34)
  court.block('paving', pearl, 0, -0.72, 33, 9, 0.732, 2.04).deck = true
  for (const d of sides) {
    const garden = court.at(75 * d, 0)
    terrace(garden, 17)
    court.block('paving', pearl, 46 * d, -0.66, 0, 27, 0.671, 6).deck = true
    for (const a of sides) {
      court.block('timber', vermilion, 46 * d, 0, a * 2.89, 27, 0.89, 0.18)
      for (let i = 0; i < 6; i++) {
        const x = (34 + i * 4.8) * d
        court.draw((k) => k.box('metal', brass, x, 0, a * 2.89, 0.32, 1.19, 0.32))
      }
      for (const x of [-6, 0, 6]) {
        const z = a * 8
        garden.disk(x, z, 0.47, 5)
        p.trees.push({
          x: garden.x + x,
          z: garden.z + z,
          y: garden.y,
          type: d > 0 ? 'blush' : 'amber',
          size: 1.21,
          angle: x,
        })
        garden.draw((k) => ring(k, 'ashlar', lapis, x, 0.035, z, 1.86, 0.46))
      }
    }
    for (const j of [-1, 1])
      for (const x of [5, 10]) {
        const post = court.at(x * d, j * 8)
        post.disk(0, 0, 0.55, 10)
        post.draw((k) => column(k, 0, 0, 0, 0.52, 10, vermilion))
        post.lamp(0, 0, 0)
      }
    for (const z of [15, 22, 29]) {
      court.disk(d * 6, z, 0.94, 15)
      court.draw((k) => column(k, d * 6, 0, z, 0.81, 15, pearl))
    }
  }
  hipRoof(court, 24, 19, 10, 5, lapis, 1.85)
  court.block('timber', vermilion, 0, 13, 0, 14, 5, 11)
  hipRoof(court, 15, 12, 18, 4, lapis, 1.36)
  // Folding paper screen, warm pendant lights and a red-lacquer beam canopy.
  for (const d of sides) {
    court.block('timber', vermilion, d * 7.6, 0, -6.4, 4.1, 6, 0.21, -d * 0.32)
    for (let i = 0; i < 4; i++) court.lamp(d * 5, 0, 7 - i * 4, 0xffb448, 4)
    for (const z of [-5, 5]) {
      court.block('timber', vermilion, d * 6.36, 0, z, 3.43, 0.54, 0.86)
      court.draw((k) => {
        for (const j of [-1, 1]) k.box('metal', brass, d * 6.36 + j * 1.44, 0.48, z, 0.12, 0.49, 1)
        k.box('timber', iron, d * 6.36, 0.53, z, 3.48, 0.11, 0.9)
      })
    }
    for (const z of [13, 19, 25]) {
      court.disk(d * 4, z, 0.46, 2.6)
      court.draw((k) => {
        column(k, 4 * d, 0, z, 0.26, 1.53, lapis)
        k.lathe(
          'metal',
          iron,
          d * 4,
          2.19,
          z,
          [
            [0.79, 0],
            [0.27, 0.33],
            [0, 0.59],
          ],
          8,
        )
      })
      court.lamp(4 * d, 0, z, 0xffbe72, 3)
    }
  }
  court.block('timber', 0x512723, 0, 0.03, -7, 11.46, 6, 0.38)
  luminous(court, (k) => {
    for (const d of sides) {
      for (const z of [13, 19, 25]) k.box('plain', 0xffc174, 4 * d, 1.53, z, 0.65, 0.66, 0.65)
      for (const x of [3, 7, 10])
        k.lathe(
          'plain',
          0xff8241,
          d * x,
          6.9,
          8.22,
          [
            [0, 0],
            [0.43, 0.22],
            [0.52, 0.71],
            [0.43, 1.12],
            [0, 1.29],
          ],
          12,
        )
    }
    for (let i = -5; i <= 5; i++) k.box('plain', 0xf2b364, i, 1, -6.78, 0.94, 4.5, 0.07)
  })
  court.draw((k) => {
    for (let j = 0; j < 9; j++) k.box('timber', 0x532620, 0, 1.19 + j * 0.5, -6.69, 11, 0.05, 0.1)
    for (let i = -5; i <= 5; i++) {
      const h = 1.1 + 0.78 * cos(i * 0.92)
      k.box('timber', vermilion, i, 0.21, -6.54, 0.94, h, 0.2)
      k.box('metal', brass, i, h + 0.17, -6.51, 0.96, 0.081, 0.28)
    }
    for (let i = -7; i <= 7; i++) {
      k.box('timber', iron, i * 1.54, 9.12, 9.68, 0.42, 0.69, 2.2)
      k.box('metal', brass, i * 1.54, 9.2, 10.83, 0.31, 0.4, 0.18)
      k.box('metal', brass, i, 14.71, 5.56, 0.14, 2.76, 0.24)
    }
    k.box('timber', iron, 0, 14.54, 5.6, 14.4, 0.21, 0.29)
    k.box('metal', brass, 0, 17.48, 5.56, 14.51, 0.2, 0.41)
    k.box('metal', brass, 0, 8.81, 8.39, 22, 0.17, 0.32)
    for (const d of sides) {
      for (const x of [3, 7, 10]) {
        k.box('metal', iron, d * x, 8.1, 8.22, 0.062, 0.98, 0.062)
        for (const y of [6.8, 8.12]) k.box('metal', brass, d * x, y, 8.22, 0.49, 0.12, 0.49)
      }
      k.box('timber', vermilion, d * 11.8, 9.56, 0, 0.31, 0.38, 20)
      beam(k, 'timber', vermilion, [d * 11.8, 9.73, 9.94], [d * 14, 11.04, 10.71], 0.36)
      k.box('metal', brass, d * 14, 10.86, 10.71, 0.61, 0.61, 0.61)
    }
    for (const y of [4.36, 4.59, 5.61, 6.46, 6.63])
      k.lathe(
        'metal',
        0x602f25,
        0,
        y,
        0,
        [
          [1.46, 0],
          [2.49 - (y - 4) * 0.25, 0],
          [2.49 - (y - 4) * 0.25, 0.081],
          [1.46, 0.081],
        ],
        32,
      )
    for (const r of [1.9, 2.4, 3.1]) ring(k, 'metal', vermilion, 0, 0.018, 0, r, 0.08)
    seal(k, 0, 15.96, 5.84, 0.98)
    k.lathe(
      'metal',
      brass,
      0,
      4,
      0,
      [
        [0, 0],
        [2.47, 0],
        [2.12, 0.63],
        [1.75, 3],
        [1.34, 3.62],
        [0.4, 4],
        [0.24, 6],
      ],
      32,
    )
    for (const y of [4.29, 6.77])
      k.lathe(
        'metal',
        iron,
        0,
        y,
        0,
        [
          [0, 0],
          [y < 5 ? 2.37 : 1.86, 0],
          [y < 5 ? 2.37 : 1.86, 0.16],
        ],
        32,
      )
    k.box('timber', vermilion, 0, 9, 0, 22, 1, 17)
  })
  court.disk(0, 0, 2.47, 10, 4)
  const crown = court.at(0, -64, 42)
  crown.disk(0, 0, 10, 53, -10)
  crown.draw((k) => {
    k.lathe(
      'metal',
      lapis,
      0,
      0,
      0,
      [
        [0, -10],
        [7, 0],
        [8, 48],
        [0, 53],
      ],
      32,
    )
    for (let i = 0; i < 6; i++) {
      const r = 9 + i * 0.56
      k.lathe(
        'plaster',
        ivory,
        0,
        i * 8,
        0,
        [
          [6, 0],
          [r, 4],
          [r, 5],
          [6, 7],
        ],
        32,
      )
      k.lathe(
        'metal',
        brass,
        0,
        i * 8 + 4,
        0,
        [
          [r + 0.02, 0],
          [r + 0.02, 0.29],
        ],
        32,
      )
    }
    circle(48, (a, i) =>
      beam(
        k,
        'daylight',
        0xffe3ae,
        [34 * sin(a), 22 + 34 * cos(a), -8],
        [34 * sin(a + PI / 24), 22 + 34 * cos(a + PI / 24), -8],
        i % 6 ? 0.39 : 1.27,
      ),
    )
  })
}
