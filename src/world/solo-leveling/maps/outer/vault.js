import { column, circle, disc, PI, sin, cos, sides } from '../../../province-craft.js'
import { halos, motes } from './sky.js'
import { gold, silver, basalt, ice, iris, ink, crystal, seal } from './stone.js'

const wax = 0xffd995
// A suspended lamp wheel. The hoops carry alternating short and long drops.
function wheel(k, y, z, r, drop, c) {
  k.lathe(
    'metal',
    gold,
    0,
    y,
    z,
    [
      [r - 0.12, 0],
      [r, 0],
      [r, 0.17],
      [r - 0.12, 0.17],
      [r - 0.12, 0],
    ],
    24,
  )
  k.lathe(
    'daylight',
    c,
    0,
    y,
    z,
    [
      [r + 0.02, 0.06],
      [r + 0.02, 0.115],
    ],
    24,
  )
  circle(12, (a, i) => {
    const x = r * sin(a),
      v = z + r * cos(a),
      h = i % 2 ? 0.84 : 1.4
    if (i % 3 === 0) k.box('metal', gold, x, y, v, 0.065, drop, 0.065)
    crystal(k, x, y - h, v, 0.165, h, c)
    k.box('daylight', wax, x, y + 0.16, v, 0.11, 0.38, 0.11)
  })
}

function candles(k, x, z, height) {
  k.lathe(
    'metal',
    gold,
    x,
    0,
    z,
    [
      [0.53, 0],
      [0.5, 0.15],
      [0.18, 0.47],
      [0.095, height - 0.15],
      [0.41, height],
      [0, height],
    ],
    7,
  )
  circle(5, (a, i) => {
    const u = x + 0.3 * sin(a),
      v = z + 0.3 * cos(a),
      h = 0.19 + 0.098 * i
    k.lathe(
      'plain',
      0xf5e0c3,
      u,
      height,
      v,
      [
        [0.071, 0],
        [0.074, h],
        [0, h],
      ],
      6,
    )
    crystal(k, u, height + h, v, 0.055, 0.24, wax)
  })
}

function candlePath(s, x, positions, lights) {
  for (const d of sides)
    for (const [i, z] of positions.entries()) {
      const h = i % 2 ? 0.81 : 1.28
      s.disk(d * x, z, 0.46, h + 0.73)
      s.lamp(d * x, 0, z, wax, 2.6)
      s.draw((k) => candles(k, d * x, z, h), 92)
      lights.push([d * x, h + 0.52, z, 1.23, 0xff9049])
    }
}

export function archiveDecor(s, d) {
  const c = d === 1 ? ice : iris
  s.disk(0, 1, 4.75, 8.12, 4.73)
  for (const z of [-7, 7]) s.hit(0, z, 22, 0.58, 10, 8.82)
  const lights = [
    [0, 4.6, -12, 5, c],
    [0, 5, 1, 4, c],
  ]
  candlePath(s, 3.5, [-9, -6, -2, 2, 6], lights)
  motes(s, 192, 19, 9, 21, c, 702 + d)
  for (const t of sides) {
    for (const v of [-10, -4, 2, 8]) {
      s.disk(t * 8.23, v, 0.55, 10)
      s.draw((k) => {
        column(k, t * 8.23, 0, v, 0.42, 10, silver, 8)
        if (t === 1) k.box('metal', gold, 0, 9.51, v, 22, 0.28, 0.13)
      })
    }
    s.draw((k) => {
      for (const y of [0.32, 1.28, 7.7, 8.11, 9.4]) k.box('metal', gold, t * 7.8, y, -13.05, 6.1, 0.12, 0.19)
      for (let j = 0; j < 6; j++) {
        const x = t * (5.7 + j * 0.85)
        k.box('metal', silver, x, 1.46, -13.08, 0.42, 5.92, 0.22)
        k.box('daylight', c, x, 1.55, -12.93, 0.11, 4.84, 0.08)
      }
      for (const x of [1.53, 1.78, 2.75]) k.box('metal', gold, x * t, 0.081, 0, 0.068, 0.015, 29)
      for (let j = 0; j < 17; j++)
        k.box('metal', silver, 2.25 * t, 0.083, -11 + j * 1.44, 0.41, 0.015, 0.41, { yaw: PI / 4 })
      k.box('cloth', d > 0 ? 0x346081 : 0x712c66, t * 7.81, 2.95, 8, 2.82, 5.5, 0.06)
      for (const x of [-1.21, 1.21]) k.box('metal', gold, t * 7.81 + x, 2.95, 8, 0.082, 5.5, 0.095)
      k.at(t * 7.81, 5.57, 8.07, 0, () => seal(k, 0, 0, 0, 1.06), PI / 2)
    })
  }
  s.draw((k) => {
    k.box('cloth', d > 0 ? 0x294468 : 0x58335f, 0, 0.051, 0, 5.74, 0.019, 29)
    wheel(k, 6.13, 1, 3.11, 3.89, c)
    wheel(k, 7.96, 1, 4.71, 2.06, gold)
    disc(k, 'metal', gold, 0, 4.7, -13.18, 4.52)
    disc(k, 'plain', ink, 0, 4.7, -13.04, 4.41)
    k.at(0, 4.7, -12.88, 0, () => seal(k, 0, 0, 0, 4.14), PI / 2)
    for (const v of [-7, 7]) {
      k.box('ashlar', basalt, 0, 8.91, v, 22, 1.1, 0.56, { base: true })
      k.box('metal', gold, 0, 8.82, v, 22, 0.12, 0.58, { base: true })
    }
  })
  halos(s, lights)
}

export function hallDecor(s) {
  const lights = [[0, 5, -17, 5.5, ice]]
  for (const z of [-7, 3, 13]) s.disk(0, z, 3.4, 10.75, 8.81)
  motes(s, 354, 29, 13, 38, iris, 713)
  candlePath(s, 3.7, [-12, -8, -4, 0, 4, 8, 12, 16, 20], lights)
  for (const d of sides) {
    for (const z of [-7, 3, 13]) {
      s.block('timber', ink, d * 12, 0.06, z, 5, 0.65, 1.12)
      s.block('timber', 0x4b3048, d * 12, 0.71, z - 0.43, 5, 1, 0.26)
      s.draw((k) => {
        for (const u of [-2.45, 2.45]) {
          k.box('metal', gold, d * 12 + u, 0.05, z, 0.15, 1.71, 1.25)
          crystal(k, d * 12 + u, 1.74, z - 0.43, 0.21, 0.66, iris)
        }
      })
    }
    s.draw((k) => {
      for (const x of [2.49, 2.62, 4.62, 5.19, 6.71])
        k.box('metal', silver, d * x, 0.057, 6, 0.052, 0.024, 34)
      for (let i = 0; i < 29; i++) {
        const z = i * 1.12 - 9.8
        k.box('metal', gold, d * 2.24, 0.064, z, 0.31, 0.014, 0.31, { yaw: PI / 4 })
        k.box('metal', silver, d * 4.91, 0.059, z, 0.25, 0.008, 0.25, { yaw: PI / 4 })
      }
      for (let i = 0; i < 6; i++) {
        const x = d * (7.73 + i * 1.33),
          h = 14 - i * 1.65
        k.lathe(
          'metal',
          silver,
          x,
          0.05,
          -19,
          [
            [0.65, 0],
            [0.42, 0.71],
            [0.42, h],
            [0.65, h + 0.57],
          ],
          7,
        )
        k.box('daylight', i % 2 ? ice : iris, x, 0.26, -18.56, 0.11, h - 0.14, 0.094)
      }
      if (d === 1)
        for (const y of [0.36, 1.19, 14.94, 15.39]) k.box('metal', gold, 0, y, -20.89, 32, 0.12, 0.18)
    })
  }
  s.draw((k) => {
    for (const z of [-7, 3, 13]) wheel(k, 10.21, z, 3.32, 6.81, iris)
    for (const z of [-15, 15])
      for (const d of sides) {
        k.box('metal', gold, d * 11.72, 16.85, z, 3.11, 0.15, 10, { base: true })
      }
  })
  halos(s, lights)
}
