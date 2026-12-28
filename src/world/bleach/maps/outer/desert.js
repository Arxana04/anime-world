import {
  beam,
  sides,
  iron,
  arch,
  ring,
  pavement,
  sin,
  cos,
  PI,
  brass,
  disc,
  outcrop,
} from '../../../province-craft.js'
import { naturalArch } from '../../../strata.js'
import { seal, luminous } from './seal.js'

const chalk = 0xe9ecf4,
  shade = 0x66768d,
  quartz = 0x909bac
function tree(s, h) {
  s.disk(0, 0, h * 0.043, h * 0.57, -1)
  s.draw((k) => {
    beam(k, 'rock', shade, [0, -1, 0], [0, h * 0.44, 0], h * 0.068)
    for (const d of sides) {
      const q = [d * h * 0.19, h * (d > 0 ? 0.57 : 0.69), 0]
      beam(k, 'rock', quartz, [0, h * 0.39, 0], q, h * 0.048)
      beam(k, 'rock', quartz, q, [d * h * 0.23, h, h * 0.05], h * 0.031)
      beam(k, 'rock', quartz, q, [d * h * 0.49, h * 0.84, -h * 0.18], h * 0.024)
      beam(
        k,
        'rock',
        chalk,
        [d * h * 0.34, h * 0.71, -h * 0.09],
        [d * h * 0.37, h * 0.93, -h * 0.1],
        h * 0.015,
      )
    }
  }, 239)
}
function tower(s, r, h) {
  const base = s.disk(0, 0, r * 1.71, h)
  base.roof = (u, v) =>
    s.y + (Math.hypot(u, v) <= r ? h : Math.max(0, (1.71 - Math.hypot(u, v) / r) * h * 0.32))
  s.draw((k) => {
    k.lathe(
      'plaster',
      chalk,
      0,
      0,
      0,
      [
        [1.71 * r, -0.8],
        [1.21 * r, h * 0.1],
        [r, h * 0.22],
        [r, h],
        [0, h],
      ],
      32,
    )
    k.lathe(
      'metal',
      shade,
      0,
      h - 3,
      0,
      [
        [r + 0.06, 0],
        [r + 0.06, 0.61],
      ],
      32,
    )
    for (let j = 0; j < 12; j++)
      k.at(0, 0, 0, (j * PI) / 6, () => {
        k.box('plain', iron, 0, h - 14, r - 0.01, 0.43, 8, 0.12)
        k.box('plain', shade, 0, h * 0.26, r - 0.03, 0.18, h * 0.31, 0.11)
      })
  })
}
function hall(s) {
  for (const d of sides) {
    s.block('plaster', chalk, 32 * d, 0, 60, 53, 21, 8)
    s.block('plaster', chalk, 59 * d, 0, 0, 7, 21, 120)
    s.block('plaster', chalk, 32 * d, 0, -60, 58, 21, 8)
    for (const z of [-59, 59]) tower(s.at(59 * d, z), 9, z > 0 ? 61 : 81)
    tower(s.at(d * 41, 3), 7.5, 48)
    s.block('ashlar', chalk, d * 25, 0, 0, 3, 18, 47)
    s.block('plaster', chalk, d * 15, 0, 23, 20, 18, 3)
    for (const z of [-16, -8, 0, 8, 16, 32, 40, 48]) {
      const t = s.at(9 * d, z)
      t.disk(0, 0, 1.09, 18)
      t.draw((k) => {
        k.lathe(
          'plaster',
          chalk,
          0,
          0,
          0,
          [
            [1.51, 0],
            [1.51, 0.6],
            [1.02, 1.7],
            [0.93, 16],
            [1.53, 18],
            [0, 18],
          ],
          12,
        )
        k.lathe(
          'metal',
          iron,
          0,
          0.76,
          0,
          [
            [1.48, 0],
            [1.48, 0.2],
          ],
          12,
        )
      })
    }
    s.block('plaster', chalk, d * 9, 17, 40, 4, 1, 36)
    for (const z of [26, 39, 52]) s.lamp(d * 5, 0, z, 0x83caff, 6)
  }
  s.block('plaster', chalk, 0, 15, 60, 12, 6, 8)
  s.block('plaster', chalk, 0, 12, 23, 11, 6, 3)
  s.block('plaster', chalk, 0, 0, -23, 49, 18, 3)
  s.block('plaster', chalk, 0, 18, 0, 53, 3, 50)
  s.block('plain', 0x272c42, 0, 0, -21.36, 27, 17, 0.29)
  // The instrument sits beyond the floor rings. A cutaway crescent and
  // plumb lines mark the height of a suspended stone above the well.
  s.disk(0, -18.47, 3.86, 1.45)
  s.disk(0, -18.47, 2.02, 9, 3)
  s.draw((k) => {
    k.lathe(
      'ashlar',
      shade,
      0,
      0,
      -18.47,
      [
        [3.85, 0],
        [3.85, 0.34],
        [3.41, 0.36],
        [3.41, 0.8],
        [3, 0.86],
        [3, 1.43],
        [0, 1.43],
      ],
      32,
    )
    k.lathe(
      'metal',
      brass,
      0,
      1.44,
      -18.47,
      [
        [2.82, 0],
        [2.38, 0],
      ],
      36,
    )
    k.lathe(
      'rock',
      0x252842,
      0,
      3,
      -18.47,
      [
        [0, 0],
        [1.86, 2.71],
        [1.6, 4.16],
        [0, 6],
      ],
      7,
    )
    for (let i = 0; i < 29; i++) {
      const a = PI * (0.32 + i * 0.047),
        pt = (t) => [7.41 * cos(t), 9 + 7.41 * sin(t), -20.48]
      beam(k, 'metal', brass, pt(a), pt(a + 0.047 * PI), 0.12 + 1.51 * sin((PI * (i + 0.5)) / 29))
    }
    for (const d of sides) {
      for (let i = 0; i < 5; i++) {
        const x = d * (8.7 + i)
        k.box('metal', brass, x, 7 + i, -20.95, 0.054, 11 - i, 0.07)
        disc(k, 'metal', brass, x, 7 + i, -20.87, 0.27)
      }
      for (const z of [24.68, 64.13]) {
        for (let i = 0; i < 3; i++) {
          const x = d * (7.42 + i * 1.05)
          k.box('plaster', shade, x, 0, z, 0.53, 16 - i * 1.51, 0.91)
          k.box('metal', brass, x, 1.07, z, 0.68, 0.17, 1.08)
        }
        k.box('cloth', 0x142244, d * 12, 4, z, 3.05, 12, 0.21)
        seal(k, d * 12, 11, z + 0.17, 1.19)
      }
    }
  })
  luminous(s, (k) => {
    for (const d of sides) beam(k, 'plain', 0x7ad7e8, [0, 3, -18.47], [d * 1.48, 5.71, -17.28], 0.071)
    for (const r of [1.8, 2.07]) ring(k, 'plain', 0xa5f8ff, 0, 1.47, -18.47, r, 0.09)
    for (const d of sides) {
      for (const z of [24.68, 64.13]) k.box('plain', 0x6ce0fe, d * 6.79, 0, z + 0.4, 0.098, 13, 0.21)
      for (const z of [-16, -8, 0, 8, 16, 32, 40, 48])
        k.lathe(
          'plain',
          0x91e4ff,
          d * 9,
          1.93,
          z,
          [
            [1.1, 0],
            [1.1, 0.17],
          ],
          12,
        )
      for (const x of [5.68, 6.06]) k.box('plain', 0x6edaff, d * x, 0.031, 11, 0.072, 0.007, 46)
    }
  })
  for (const d of sides) {
    for (let j = 0; j < 4; j++) {
      const x = d * (13 + j * 3)
      s.block('ashlar', shade, x, 0, -15, 1.39, 3 + j * 2, 4)
      s.draw((k) => k.box('metal', brass, x, 2 + j * 2, -12.9, 1.46, 0.12, 0.39))
    }
    for (const z of [-15, -8, 0, 8, 16]) s.lamp(d * 6, 0, z, 0x6ed6ff, 5)
    for (const z of [-10, 0, 10]) {
      s.block('plaster', chalk, d * 15, 0, z, 3.7, 1.3, 4.8)
      s.draw((k) => {
        k.box('metal', iron, d * 15, 1.32, z, 3.81, 0.29, 4.93)
        k.box('rock', shade, d * 15, 1.61, z, 1.19, 5, 1.19, { yaw: PI / 4 })
      })
    }
  }
  s.lamp(0, 0, -15, 0x66d8ff, 8)

  s.disk(0, 0, 24, 32, 21)
  pavement(s, 0, 0, 49, 46, 0xb4bfcb)
  pavement(s, 0, 44, 14, 42, 0x9eacbb)
  s.draw((k) => {
    arch(k, 0, 9, 64.12, 5.52, 0.77, 1.3, shade)
    arch(k, 0, 6.92, 24.77, 5, 0.62, 0.64, shade)
    for (const d of sides) {
      k.box('metal', iron, d * 5.81, 0, 64.13, 0.76, 9.3, 1.35)
      for (let i = 0; i < 9; i++) {
        const x = d * (10 + i * 4.4)
        k.box('plain', shade, x, 0, 64.03, 0.24, 18, 0.16)
        k.box('plain', iron, x, 14, 64.09, 0.61, 4, 0.14)
      }
      for (const z of [26, 64.1]) k.box('plain', shade, d * 32, 18.2, z, 49, 0.32, 0.32)
      k.box('metal', iron, d * 5.3, 0.038, 17, 0.28, 0.012, 94)
      k.box('glass', 0x5bcbe9, d * 10, 0, -21.12, 0.47, 17, 0.32)
    }
    k.lathe(
      'plaster',
      chalk,
      0,
      21,
      0,
      [
        [24, 0],
        [23, 3],
        [19, 7],
        [13, 9],
        [6, 10.5],
        [0, 11],
      ],
      48,
    )
    for (const r of [6.8, 7.4, 8.6]) ring(k, 'metal', iron, 0, 0.051, 0, r, 0.17, 48)

    for (let i = -4; i <= 4; i++) k.box('plain', shade, 0, 16.96, i * 4.8, 49, 1.1, 0.38)
  })
}
export function desert(p) {
  for (let i = 0; i < 140; i++) {
    const x = -380 + p.rand() * 240,
      z = -109 + p.rand() * 204
    if (
      Math.abs(x + 240) < 7 ||
      Math.abs(z - 74) < 6 ||
      (Math.abs(z + 45) < 10 && Math.abs(x + 240) < 19)
    )
      continue
    tree(p.site(x, z, p.ground(x, z), p.rand() * PI), 3 + p.rand() * 7)
  }
  for (const d of sides)
    for (let j = 0; j < 17; j++) {
      const x = -240 + d * (7 + p.rand() * 14),
        z = 56 - j * 8
      if (Math.abs(z + 45) < 9) continue
      outcrop(p.site(x, z), 1.7 + p.rand(), 1.5, 1 + p.rand() * 2, [shade, quartz, chalk], j, 6)
    }
  for (const d of sides)
    for (let i = 0; i < 7; i++) {
      const x = -240 + d * 5.9,
        z = 58 - i * 22,
        t = p.site(x, z)
      t.block('plaster', shade, 0, 0, 0, 0.47, 1.53, 0.47)
      t.draw((k) => k.box('glass', 0xa0eafa, 0, 1.24, 0, 0.51, 0.14, 0.51))
      t.lamp(0, 0, 0, 0x8caaff, 4)
    }
  naturalArch(p.site(-240, -45), {
    width: 18,
    depth: 9,
    height: 14,
    clear: 10,
    rock: shade,
    wall: quartz,
    cap: chalk,
  })
  hall(p.site(-240, -196))
  for (const d of sides)
    for (let i = 0; i < 3; i++) {
      const s = p.site(-240 + d * (19 + i * 17), -110 + i * 7)
      s.block('plaster', chalk, 0, -0.8, 0, 9, 6 + i, 9)
      s.draw((k) => k.box('plain', iron, 0, 0, 4.54, 2, 3.21, 0.11))
    }
}
