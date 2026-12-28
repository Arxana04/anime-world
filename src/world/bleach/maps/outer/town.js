import {
  PI,
  sides,
  ivory,
  iron,
  brass,
  beam,
  pavement,
  counter,
  shelves,
} from '../../../province-craft.js'
import { townHouse, hipRoof, panel } from '../../../streetscape.js'
import { seal, luminous } from './seal.js'

const red = 0xb94836,
  asphalt = 0x525767,
  paint = 0xfff5d6

function books(s) {
  for (const d of sides) {
    s.block('plaster', ivory, d * 6, 0, 0, 0.3, 4.5, 12)
    s.block('timber', 0x6d4235, d * 3.83, 0, 5.9, 4.37, 4.5, 0.3)
    s.hit(d * 5.43, 0, 0.7, 7, 2.48)
    s.draw((k) => {
      k.at(d * 5.45, 0, 0, (-d * PI) / 2, () => shelves(k, 0, 0, 7))
      k.box('glass', 0x334854, d * 3.81, 0.63, 6.08, 3.71, 2.03, 0.08)
      for (let i = -2; i <= 2; i++)
        k.box('timber', 0x372b25, d * 3.81 + i * 0.69, 0.59, 6.14, 0.06, 2.12, 0.08)
      k.box('timber', 0x372b25, d * 3.81, 1.93, 6.14, 3.9, 0.08, 0.08)
      k.lathe(
        'glass',
        0xff995f,
        d * 2.23,
        2.1,
        6.54,
        [
          [0, 0],
          [0.3, 0.16],
          [0.32, 0.66],
          [0.21, 0.86],
          [0, 0.9],
        ],
        12,
      )
      for (const y of [2.1, 2.94]) k.box('metal', iron, d * 2.23, y, 6.54, 0.37, 0.08, 0.37)
    })
    s.lamp(d * 2.2, 0, 6.6, 0xffaa51)
  }
  s.block('plaster', 0xdfcfa6, 0, 0, -5.9, 12, 4.5, 0.3)
  s.block('timber', 0x522c23, 0, 3, 5.9, 4, 1.5, 0.33)
  s.block('plaster', ivory, 0, 4.4, 0, 12, 3.05, 12)
  hipRoof(s, 12, 12, 7.45, 2.86, 0x273455, 0.78, 'tile')
  counter(s, 0, -2.9, 5.4)
  for (const d of sides) {
    s.hit(d * 3.91, -5.13, 3.27, 0.59, 3.1)
    s.block('timber', 0x563627, d * 3.65, 0, 1, 1.4, 0.79, 2.56)
    s.lamp(d * 2.81, 0, 0.55, 0xffb167, 4.3)
    s.draw((k) => {
      shelves(k, d * 3.91, -5.13, 3.27, 3.1)
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < j + 2; i++) {
          const y = 0.795 + i * 0.083,
            z = 0.1 + j * 0.57
          k.box('cloth', [red, ivory, iron, brass][(j + i) % 4], d * 3.65, y, z, 0.67, 0.08, 0.48, {
            yaw: 0.06 * i,
          })
          k.box('plain', ivory, d * 3.63, y + 0.015, z, 0.66, 0.048, 0.46, { yaw: 0.06 * i })
        }
      k.box('timber', 0x583529, d * 2.81, 3.57, 0.55, 0.042, 0.84, 0.044)
      for (const y of [2.93, 3.51]) k.box('metal', iron, d * 2.81, y, 0.55, 0.48, 0.08, 0.48)
      for (let i = 0; i < 6; i++)
        k.box('timber', 0x512c1c, d * (0.37 + i * 0.94), 3.82, 0, 0.127, 0.2, 11.9)
      for (let i = 0; i < 6; i++)
        k.box('timber', 0x59312b, d * (0.37 + i * 0.94), 4.31, 6.63, 0.086, 0.15, 1.65, { rx: 0.24 })
      k.box('timber', 0x452b24, d * 5.78, 0, 6.15, 0.31, 4.31, 0.4)
      k.box('plain', brass, d * 5.78, 0.67, 6.16, 0.34, 0.061, 0.43)
      k.box('plain', 0x773129, d * 3.94, 2.51, 6.32, 3.56, 0.56, 0.1)
      for (let i = 0; i < 6; i++)
        k.box('cloth', i % 2 ? red : 0x9b3527, d * (2.52 + 0.56 * i), 2.35, 6.41, 0.54, 0.59, 0.067)
    })
  }
  luminous(s, (k) => {
    for (const d of sides) {
      k.lathe(
        'plain',
        0xffb969,
        d * 2.81,
        3,
        0.55,
        [
          [0, 0],
          [0.27, 0],
          [0.36, 0.52],
          [0, 0.52],
        ],
        12,
      )
      for (let i = 0; i < 6; i++)
        k.box('plain', 0xffbd70, d * (2.49 + 0.56 * i), 2.54, 6.46, 0.12, 0.12, 0.02, { rz: 0.785 })
    }
  })
  s.draw((k) => {
    k.box('cloth', 0x673531, 0, 0.031, 0.68, 3.09, 0.014, 5.98)
    for (const d of sides) k.box('cloth', brass, d * 1.36, 0.046, 0.68, 0.045, 0.01, 5.91)
    k.box('timber', 0x9f6a4a, 0, -0.08, 0, 12, 0.11, 12)
    k.box('tile', 0x33465b, 0, 4.45, 6.56, 13, 0.2, 1.92, { rx: 0.24, base: true })
    k.sign(0, 3.54, 6.18, 4.91, 1.05, 'Lantern Books', 'BOOKBINDING  •  PRINTS', red)
    seal(k, 0, 2.13, -5.6, 1.38)
    for (const d of sides) {
      k.box('glass', 0x49708a, d * 2.8, 5.13, 6.03, 4.45, 1.68, 0.08)
      for (let i = -2; i <= 2; i++)
        k.box('timber', iron, d * 2.8 + i * 0.87, 5.1, 6.09, 0.065, 1.77, 0.08)
      k.box('timber', 0x41271d, 0, 4, d * 2.81, 12, 0.41, 0.3)
      for (let i = 0; i < 5; i++)
        k.box('cloth', [red, iron, ivory][i % 3], d * 1.77, 1.03 + i * 0.08, -2.9, 0.67, 0.08, 0.45, {
          yaw: i * 0.075,
        })
    }
  })
}
function flats(s, h, tone) {
  s.block('plaster', tone, 0, 0, 0, 14, h, 14)
  s.draw((k) => {
    for (const side of sides)
      for (const a of [0, 1]) {
        k.at(a * side * 7, 0, (1 - a) * side * 7, a ? (side * PI) / 2 : side === 1 ? 0 : PI, () => {
          for (let i = 0; i < h / 3.4; i++) {
            const y = i * 3.4
            panel(k, 'facade', 0x7093af, 0, y + 0.62, 0.034, 12.9, 2.1)
            k.box('plain', ivory, 0, y + 2.86, 0.13, 14.06, 0.31, 0.42)
          }
          for (const x of [-4, -1.5, 1.5, 4]) k.box('metal', iron, x, 0, 0.068, 0.086, h, 0.09)
        })
      }
    k.box('metal', 0x7e8da4, 3, h, 0, 6, 2.7, 8)
    k.lathe(
      'metal',
      0xb9c4ca,
      -4,
      h,
      -2,
      [
        [2.1, 0],
        [2.1, 3],
        [1.5, 3.45],
        [0, 3.45],
      ],
      12,
    )
  })
}
function utilities(s, wire) {
  s.disk(0, 0, 0.18, 9)
  s.draw((k) => {
    k.lathe(
      'plain',
      0x757a82,
      0,
      0,
      0,
      [
        [0.17, 0],
        [0.12, 9],
        [0, 9],
      ],
      8,
    )
    k.box('metal', iron, 0, 8, 0, 2, 0.12, 0.16)
    beam(k, 'metal', iron, [0, 4.9, 0], [-1.57, 5.91, 0], 0.103)
    k.box('glass', paint, -1.87, 5.8, 0, 0.89, 0.16, 0.32)
    for (const x of [-0.78, 0, 0.78]) {
      k.box('plain', ivory, x, 8.12, 0, 0.12, 0.23, 0.12)
      if (wire)
        for (let i = 0; i < 5; i++) {
          const at = (n) => [x, 8.34 - 0.74 * Math.sin((PI * n) / 5), n * 4.8]
          beam(k, 'plain', iron, at(i), at(i + 1), 0.037)
        }
    }
  }, 180)
  s.lamp(-1.8, 0, 0, 0xffdfac, 5)
}
function streetShop(s, name, tone) {
  s.draw((k) => {
    k.box('metal', iron, 0, 2.69, 6.46, 12, 0.21, 1.26)
    k.box('cloth', tone, 0, 2.36, 7.09, 12, 0.44, 0.13)
    for (let j = -5; j <= 5; j++) k.box('cloth', ivory, j, 2.36, 7.17, 0.12, 0.41, 0.056)
    k.sign(0, 3.41, 6.26, 5.73, 0.94, name, '', tone)
    for (const d of sides) {
      k.box('glass', 0x405573, 3.55 * d, 0.56, 6.27, 4.18, 1.78, 0.1)
      k.box('metal', iron, 3.55 * d, 0.47, 6.33, 4.42, 0.11, 0.17)
      k.box('metal', iron, 3.55 * d, 0.52, 6.33, 0.065, 1.77, 0.18)
      k.box('plain', tone, d * 5.75, 0, 6.24, 0.26, 2.74, 0.47)
    }
    k.box('metal', iron, 5.3, 0.04, 6.8, 1.23, 1.96, 0.63)
    k.box('plain', tone, 5.3, 0.15, 7.13, 1.14, 1.81, 0.07)
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++)
        k.box(
          'glass',
          [red, ivory, brass, 0x369b99][(i + j) % 4],
          4.9 + i * 0.153,
          0.98 + j * 0.29,
          7.19,
          0.11,
          0.21,
          0.06,
        )
    k.box('plain', iron, 5.24, 0.44, 7.19, 0.75, 0.21, 0.04)
  }, 141)
  s.hit(5.3, 6.8, 1.23, 0.71, 2)
  s.lamp(4, 0, 7, 0xffb367, 4.9)
}
function bridge(s) {
  luminous(s, (k) => {
    for (const d of sides) {
      for (let i = -15; i <= 15; i += 3) k.box('plain', 0xffbd67, d * 6.87, 1.48, i * 2, 0.22, 0.19, 0.22)
      k.box('plain', 0x7dd6ec, d * 6.68, 0.61, 0, 0.1, 0.07, 60)
    }
  })
  for (let i = -5; i <= 5; i++) s.draw((k) => k.box('plain', paint, 0, 0.046, i * 5, 0.13, 0.012, 2.67))
  for (const z of [-19, 0, 19]) for (const d of sides) s.lamp(5 * d, 0.1, z, 0xffcf8d, 6)
  s.block('plain', asphalt, 0, -0.89, 0, 14, 0.93, 60).deck = true
  for (const d of sides) {
    s.block('metal', iron, d * 6.9, 0, 0, 0.16, 1.2, 60)
    for (const z of [-10, 10]) s.block('ashlar', 0x798696, d * 4, -12, z, 2.4, 11.1, 3)
    s.draw((k) => {
      k.box('paving', 0xa4a9ad, d * 5.57, 0.044, 0, 2.58, 0.1, 60)
      for (let i = -15; i <= 15; i++) k.box('metal', 0xe2ebf1, d * 6.87, 0, i * 2, 0.22, 1.48, 0.22)
      for (const y of [0.48, 1.22]) k.box('metal', 0x498390, d * 6.87, y, 0, 0.23, 0.12, 60)
      for (const z of [-19, 19]) {
        k.box('metal', 0x317587, d * 6.85, -1, z, 0.63, 13, 0.75)
        for (const t of sides)
          for (let i = 0; i < 3; i++)
            beam(
              k,
              'metal',
              0xc3d3d3,
              [d * 6.85, 11 - i * 1.9, z],
              [d * 6.85, 0.85, z + t * (10 - i * 3)],
              0.12,
            )
      }
    })
  }
}
export function town(p) {
  const s = p.site(0, 256)
  pavement(s, 0, 1, 15, 126, asphalt)
  for (const z of [-36, 36]) pavement(s, 0, z, 226, 9, asphalt, 0.026)
  for (const d of sides) {
    pavement(s, d * 6.27, 1, 3.46, 126, 0xa9a7a0, 0.094)
    for (const x of [30, 75]) pavement(s, d * x, 0, 7, 122, asphalt, 0.028)
    for (let j = 0; j < 5; j++)
      utilities(s.at(d * 6.2, -43 + j * 24, 0, d > 0 ? 0 : PI), d > 0 ? j < 4 : j > 0)
    for (const z of [-55, -18, 0, 18, 55]) {
      if (z === 0 && d < 0) books(s.at(-16, 0, 0, PI / 2))
      else {
        const home = s.at(d * 16, z, 0, (-d * PI) / 2)
        const flat = z === -18 || (z === 55 && d > 0)
        townHouse(home, {
          w: 13,
          d: 12,
          roof: d < 0 ? 0x314367 : 0x586475,
          wall: flat ? 0xa3b3b5 : d > 0 ? 0xe5d7bd : 0xd1a180,
          levels: flat ? 4 : z === 0 ? 3 : 2,
          smoke: false,
          pitched: !flat,
          balcony: flat,
        })
        if (z === 18 || z === -55 || z === 0)
          streetShop(
            home,
            z === 0
              ? 'Blue Finch Tea'
              : z === 18
                ? d > 0
                  ? 'Ginkgo Grocery'
                  : 'June Bakery'
                : d > 0
                  ? 'Mori Stationery'
                  : 'Glass River Café',
            d > 0 ? 0x2f8584 : red,
          )
      }
      for (const x of [43, 61, 91]) {
        const b = s.at(d * x, z, 0, (-d * PI) / 2)
        const tone = [0xc4bbb3, 0xe7ded4, 0xcaab9b][Math.floor(p.rand() * 3)]
        if (x === 91 || z === 55 || z === -55) flats(b, 3.4 * (3 + Math.floor(p.rand() * 7)), tone)
        else
          townHouse(b, {
            w: 13,
            d: 13,
            wall: tone,
            roof: 0x405064,
            pitched: p.rand() > 0.32,
            smoke: false,
          })
      }
      if (d > 0 || z !== 0) s.tree(d * 25, z, 'oak', 0.92)
      s.tree(d * 8.98, z + 7.19, z === 18 ? 'blush' : 'oak', 0.83)
      for (let i = 0; i < 2; i++)
        s.draw((k) => k.box('brick', 0x846356, d * 8.95, 0, z + 6.57 + i * 1.24, 1.32, 0.38, 0.17), 112)
      p.meadow(d * 8.95, 256 + z + 7.19, 1.36, 1.29, 28, [0xec8459, 0xffd2af])
    }
    for (let j = -4; j <= 4; j++) {
      s.tree(d * (16 + 11 * (j + 4)), -63, 'blush', 1.23)
      s.tree(d * (16 + 11 * (j + 4)), -126, 'willow', 1.15)
    }
  }
  s.draw((k) => {
    for (let i = -9; i <= 10; i++) k.box('plain', paint, 0, 0.045, i * 6, 0.13, 0.013, 3.4)
    for (const d of sides) {
      k.box('plain', paint, d * 4.18, 0.045, 1, 0.109, 0.014, 126)
      for (let i = -4; i <= 4; i++) k.box('plain', paint, i, 0.064, d * 29, 0.62, 0.015, 3.5)
      k.box('metal', iron, d * 5.25, 0, 31, 0.14, 5, 0.14)
      k.box('metal', iron, d * 3.62, 4.78, 31, 3.28, 0.12, 0.11)
      k.box('metal', iron, d * 2.59, 4.37, 31, 1.65, 0.63, 0.38)
      for (let i = -1; i <= 1; i++)
        k.box('glass', [red, brass, 0x54d4ab][i + 1], d * 2.59 + i * 0.5, 4.47, 31.2, 0.4, 0.4, 0.07)
    }
  })
  bridge(p.site(0, 164, 4))
}
