import { sides, beam, brass, PI, sin, cos, pavement, outcrop, spire } from '../../../province-craft.js'
import { seal, luminous } from './seal.js'
const blue = 0x263e71,
  night = 0x112245,
  frost = 0xe2efff,
  silver = 0x94badc
function rib(s, h, width) {
  for (const d of sides) {
    const x = d * width
    s.block('plain', frost, x, 0, 0, 1.3, h, 1.25)
    s.draw((k) => {
      k.box('glass', 0x92e1ff, x, 0.35, 0.68, 0.29, h - 0.35, 0.13)
      k.box('metal', silver, x, 0, 0, 2.1, 1.45, 2.04)
      beam(k, 'metal', silver, [x, h, 0], [0, h + 8, 0], 1.23)
      beam(k, 'glass', 0x81caf7, [x, h - 1, 0], [0, h + 7, 0], 0.24)
    })
  }
}
function cathedral(s) {
  pavement(s, 0, 0, 40, 80, 0x657e9e)
  s.draw((k) => {
    k.box('cloth', blue, 0, 0.021, 7, 10, 0.023, 89)
    for (const d of sides) {
      k.box('metal', brass, d * 4.61, 0.045, 7, 0.095, 0.019, 89)
      for (let i = 0; i < 14; i++)
        k.box('cloth', silver, d * 4.1, 0.05, -32 + i * 6, 0.33, 0.017, 0.33, { yaw: PI / 4 })
    }
  })
  for (const d of sides) {
    s.block('ashlar', frost, d * 19, 0, 0, 3, 29, 82)
    s.block('plaster', frost, d * 13, 0, 40, 15, 28, 4)
    s.block('plain', blue, d * 17.39, 0, 0, 0.28, 27, 77)
    for (let j = -4; j <= 4; j++) {
      s.draw((k) => {
        const z = j * 8
        for (const t of sides) {
          k.box('plain', silver, d * 17, 0.32, z + t * 2, 0.69, 26, 0.39)
          beam(k, 'plain', silver, [d * 17, 14, z + t * 2], [d * 17, 19, z], 0.46)
        }
        k.box('plain', 0x6cbdff, d * 17.16, 4, z, 0.31, 12, 0.38)
      })
    }
    for (const z of [-30, 0, 30]) {
      const keep = s.at(d * 34, z)
      const h = z ? 32 : 45
      keep.block('plaster', frost, 0, 0, 0, 25, h, 24)
      keep.block('metal', silver, 0, h - 2, 0, 27, 2, 26)
      keep.draw((k) => {
        for (let i = -3; i <= 3; i++) {
          k.box('plain', blue, i * 3, 5, 12.06, 1.27, h - 11, 0.18)
          k.box('plain', silver, i * 3 + 1.5, 0, 12.16, 0.38, h - 1, 0.59)
        }
        for (const x of sides) spire(k, x * 10, h, 10, 2.13, 9, blue)
        spire(k, 0, h, 0, 9, 20, silver)
      })
    }
  }
  for (let i = -4; i <= 4; i++) {
    const arc = s.at(0, i * 8)
    rib(arc, 18, 8)
    for (const d of sides) arc.lamp(7 * d, 0, 0, 0x74c9ff, 7)
  }
  for (const d of sides) {
    for (const z of [-24, -16, -8, 0, 8, 16, 24, 32]) {
      s.block('metal', blue, d * 12, 0, z, 5, 0.59, 1.04)
      s.block('plain', silver, d * 12, 0.59, z + 0.49, 5, 1.08, 0.24)
      s.draw((k) => {
        k.box('metal', brass, d * 12, 1.67, z + 0.49, 5, 0.084, 0.25)
        for (const t of sides) k.box('metal', blue, d * 12 + t * 2.41, 0.59, z, 0.2, 0.35, 1.15)
      })
    }
    for (const z of [-21, -5, 11, 27]) {
      s.draw((k) => {
        k.box('cloth', night, d * 6.87, 10, z, 2.38, 7.74, 0.16)
        k.box('metal', brass, d * 6.87, 17.73, z, 3.33, 0.12, 0.16)
        k.box('metal', silver, d * 6.87, 13.42, z + 0.15, 1.51, 1.51, 0.19, { rz: PI / 4 })
        k.box('metal', blue, d * 6.87, 13.75, z + 0.28, 0.91, 0.91, 0.13, { rz: PI / 4 })
      })
    }
    for (let i = 0; i < 4; i++) {
      const x = d * (6.53 + i * 3.54)
      s.block('metal', blue, x, 0.02, 42.16, 0.52, 12 + i * 3, 1.15)
      s.draw((k) => {
        k.box('plain', silver, x, 0, 42.47, 1.12, 1.68, 1.31)
        spire(k, x, 11.96 + i * 3, 42.16, 0.6, 3, blue)
      })
    }
  }
  for (let j = 0; j < 6; j++)
    s.block('paving', silver, 0, 0, -30.5 - j * 0.57, 13 - j, j * 0.18 + 0.18, 0.58).deck = true
  s.disk(0, -32, 2.46, 13.8, 3.2)
  s.lamp(0, 0, -28, 0x7ce7ff, 10)
  luminous(s, (k) => {
    for (let i = 0; i < 9; i++)
      k.box(
        'plain',
        i % 2 ? 0x447ddd : 0x79c6ec,
        (i - 4) * 3.1,
        1,
        -37.96,
        1.55,
        21 - Math.abs(i - 4) * 2.3,
        0.13,
      )
    for (const d of sides) {
      beam(k, 'plain', 0x6ad7ff, [0, 3.2, -31.8], [d * 1.39, 9.2, -29.74], 0.26)
      for (let j = -4; j <= 4; j++) {
        k.box('plain', 0xa1e0ff, d * 8, 0.35, j * 8 + 0.79, 0.13, 17.69, 0.12)
        k.box('plain', 0xa1e0ff, d * 8, 1.34, j * 8, 2.14, 0.08, 2.11)
      }
      for (let i = 0; i < 4; i++)
        k.box('plain', 0x9cdfff, d * (6.53 + i * 3.54), 1.69, 42.76, 0.16, 10 + i * 3, 0.09)
      for (let i = 0; i < 10; i++) k.box('plain', 0xb8f5ff, d * 6, 1.45, 244 - i * 19, 0.68, 0.63, 0.68)
    }
  })
  s.block('metal', night, 0, 0, -40, 39, 29, 3)
  s.block('plaster', frost, 0, 16, 40, 12, 12, 4)
  s.block('plain', night, 0, 27, 0, 39, 2, 80)
  s.block('ashlar', frost, 0, 29, 0, 44, 2, 87)
  s.block('plaster', frost, 0, 31, -12, 32, 17, 53)
  s.draw((k) => {
    // The northern window has a cracked radial tracery and a hanging
    // prism, with the clear central aisle continuing to the choir steps.
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 3.1,
        y = 23 - Math.abs(i - 4) * 2.3
      k.box('plain', silver, x, 0, -38.32, 2.64, y, 0.28)
      k.box('metal', blue, x, 0, -38.12, 2.17, y - 0.33, 0.28)
      for (const d of sides) beam(k, 'metal', silver, [x + d * 1.3, y, -38.32], [x, y + 2, -38.32], 0.24)
    }
    k.lathe(
      'rock',
      silver,
      0,
      3.2,
      -32,
      [
        [0, 0],
        [2.46, 6],
        [1.51, 8],
        [0, 10.6],
      ],
      6,
    )
    for (const d of sides) {
      beam(k, 'metal', brass, [d * 2.3, 9, -32], [d * 6, 26, -32], 0.11)
      for (let j = 0; j < 4; j++)
        beam(k, 'metal', silver, [0, 2, -31], [d * (4 + j), 5 + j * 3, -32], 0.26)
    }
    seal(k, 0, 22, 42.11, 4.5)
    for (let i = -4; i <= 4; i++) k.box('plain', blue, i * 3, 32, 14.59, 1.93, 13, 0.28)
    k.box('metal', silver, 0, 48, -12, 39, 2, 58)
    for (const d of sides) spire(k, 12 * d, 50, 8, 3, 13, silver)
  })
}
export function winter(p) {
  const s = p.site(240, -196)
  cathedral(s)
  for (const d of sides) {
    for (let i = 0; i < 14; i++) {
      const a = i * 0.087,
        b = a + 0.087
      const at = (t) => [d * 75 * cos(t), 92 * sin(t), 0]
      const width = 7 - i * 0.41
      s.draw((k) => {
        beam(k, 'rock', i % 2 ? silver : frost, at(a), at(b), width, 8)
        beam(
          k,
          'glass',
          0x91dfff,
          [d * 72 * cos(a), 89 * sin(a), 4],
          [d * 72 * cos(b), 89 * sin(b), 4],
          0.33,
        )
        if (i % 3 === 0) beam(k, 'metal', silver, at(a), [d * 66 * cos(a), 77 * sin(a) + 2, 0], 2)
      })
    }
    s.disk(d * 75, 0, 4, 21)
    for (let j = 0; j < 31; j++) {
      const x = 240 + d * (13 + p.rand() * 66),
        z = 53 - p.rand() * 195
      outcrop(
        p.site(x, z),
        2 + p.rand() * 4,
        2 + p.rand() * 3,
        4 + p.rand() * 24,
        [blue, 0x5884ab, silver, frost],
        j,
        6,
      )
    }
    for (let i = 0; i < 10; i++) {
      const lamp = p.site(6 * d + 240, 48 - i * 19)
      lamp.block('metal', blue, 0, 0, 0, 0.81, 1.41, 0.81)
      lamp.draw((k) => {
        k.box('glass', 0xb4ffff, 0, 1.41, 0, 0.62, 0.96, 0.62)
        k.box('metal', silver, 0, 2.37, 0, 0.84, 0.14, 0.84)
      })
      lamp.lamp(0, 0, 0, 0x93d3ff, 6)
    }
  }
  pavement(s, 0, 66, 14, 50, 0x7895b2)
  for (let i = 0; i < 4; i++) rib(s.at(0, 52 + i * 9), 13 - i, 7)
}
