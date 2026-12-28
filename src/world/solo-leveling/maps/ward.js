import { beam, disc, sides } from '../../province-craft.js'
import { put, solid } from './plan.js'

const shell = 0xe6e4d8,
  lacquer = 0xc89461,
  linen = 0xf8f3e9,
  cotton = 0xc4dfd6
const steel = 0x8297a2,
  ink = 0x29343b,
  teal = 0x398981
const base = { base: true }

// Bow a row of cover panels over the rounded edge of the mattress. Narrow
// changes in the top profile break the reflection along the folded sheet.
function cover(k, x, w, h, r, tint, creases) {
  const ends = []
  for (const s of sides) {
    const row = []
    for (let j = 0; j <= 12; j++) {
      const a = (Math.PI * j) / 12
      row.push([x + (w * s) / 2, h + r * Math.sin(a), r * 5 * Math.cos(a)])
    }
    ends.push(row)
  }
  const lift = (i, j) =>
    0.026 *
    Math.sin(i * 1.91 + j * 0.54) *
    Math.sin((i * Math.PI) / creases) *
    Math.sin((j * Math.PI) / 12)
  const points = Array.from({ length: creases + 1 }, (_, i) =>
    ends[0].map(([u, y, z], j) => [u + (w * i) / creases, y + lift(i, j), z]),
  )
  for (let i = 0; i < creases; i++)
    for (let j = 0; j < 12; j++)
      k.face('cloth', tint, [
        points[i][j],
        points[i + 1][j],
        points[i + 1][j + 1],
        points[i][j + 1],
      ])
  k.face('cloth', tint, ends[0])
  k.face('cloth', tint, ends[1].reverse())
}
function recoveryBed(k, side, j) {
  // Positive local X always points towards a window.
  k.at(0, 0, 0, side === 1 ? 0 : Math.PI, () => {
    for (const s of sides) {
      for (const x of [-1.74, 0.77]) {
        disc(k, 'plain', ink, x, 0.093, s * 0.523, 0.093, 0.068, 10)
        disc(k, 'metal', steel, x, 0.093, s * 0.523 + 0.069, 0.049, 0.012, 8)
        k.box('metal', steel, x, 0.124, s * 0.523, 0.088, 0.297, 0.09)
      }
      k.box('metal', steel, -0.48, 0.325, s * 0.525, 2.76, 0.133, 0.096, base)
      beam(k, 'metal', shell, [-1.5, 0.42, s * 0.518], [0.28, 0.622, s * 0.518], 0.092)
      beam(k, 'metal', shell, [0.56, 0.42, s * 0.518], [-1.19, 0.62, s * 0.518], 0.092)
      for (const x of [-0.19, 0.798]) k.box('metal', steel, x, 0.716, s * 0.76, 0.048, 0.404, 0.049)
      k.box('plain', shell, 0.305, 1.077, s * 0.76, 1.075, 0.084, 0.09, base)
    }
    k.box('plain', shell, -0.47, 0.61, 0, 3.208, 0.159, 1.53, base)
    k.box('cloth', linen, -0.47, 0.763, 0, 3.035, 0.165, 1.477)
    cover(k, 0.641, 0.678, 0.92, 0.116, linen, 4)
    cover(k, -0.95, 2.079, 0.913, 0.15, j === 1 ? 0xc5dce4 : cotton, 10)
    cover(k, 0.093, 0.31, 0.95, 0.151, linen, 3)
    for (const s of sides) {
      const x = -0.47 + s * 1.574,
        h = s === 1 ? 1.387 : 1.143
      k.box('plain', shell, x, 0.62, 0, 0.093, h - 0.756, 1.56)
      k.box('timber', lacquer, x, 0.727, 0, 0.104, h - 0.92, 1.337)
      for (const q of sides) {
        k.box('plain', shell, x, h - 0.17, q * 0.731, 0.109, 0.184, 0.093)
        beam(k, 'plain', shell, [x, h, q * 0.744], [x, h + 0.094, q * 0.396], 0.069, 0.107)
      }
      k.box('plain', shell, x, h + 0.061, 0, 0.119, 0.072, 0.83, base)
    }
    // The wheeled services cabinet carries a monitor, vital strip and sockets.
    k.box('timber', lacquer, 1.674, 0.046, 0.476, 0.843, 0.912, 1.098)
    k.box('plain', shell, 1.676, 0.956, 0.476, 0.856, 0.069, 1.12, base)
    for (let n = 0; n < 3; n++) {
      k.box('plain', 0xd6ddcf, 1.245, 0.11 + n * 0.263, 0.476, 0.042, 0.241, 0.964)
      k.box('metal', steel, 1.209, 0.26 + n * 0.263, 0.476, 0.038, 0.034, 0.343)
    }
    k.box('metal', steel, 1.668, 1.019, 0.44, 0.081, 0.303, 0.107)
    k.box('plain', ink, 1.667, 1.22, 0.44, 0.125, 0.557, 0.916)
    const pulse = [0, 0, 0.21, -0.39, 0.86, -0.5, 0.13, 0, 0.04, 0]
    for (let i = 0; i < pulse.length - 1; i++) {
      const p = (n) => [1.588, 1.485 + pulse[n] * 0.204, 0.079 + n * 0.081]
      beam(k, 'daylight', 0x5feabd, p(i), p(i + 1), 0.014)
    }
    k.box('daylight', 0x6cbcef, 1.591, 1.309, 0.44, 0.019, 0.025, 0.69)
    for (const z of sides)
      for (const x of sides)
        k.box('metal', ink, -1.33 + x * 0.175, 0.008, 1.204 + z * 0.166, 0.038, 0.47, 0.038)
    k.lathe(
      'cloth',
      0x74a693,
      -1.33,
      0.458,
      1.204,
      [
        [0.257, 0],
        [0.268, 0.045],
        [0.247, 0.106],
        [0, 0.106],
      ],
      12,
    )
  })
}

export function ward(x, z) {
  for (const s of sides) {
    solid(x + s * 15.293, z, 0.418, 26.7, 4.3)
    for (let j = 0; j < 3; j++) {
      const a = x + s * 8,
        b = z + 7 - j * 7
      solid(a - s * 0.47, b, 3.267, 1.6, 1.15)
      solid(a + s * 1.104, b, 0.119, 1.566, 1.519)
      solid(a + s * 1.674, b + s * 0.476, 0.856, 1.12, 1.025)
      solid(a + s * 1.667, b + s * 0.44, 0.14, 0.916, 1.777, 1.025)
      solid(a - s * 1.33, b + s * 1.204, 0.536, 0.536, 0.564)
      put(a, b, (k) => recoveryBed(k, s, j))
    }
  }
}
export function wardWalls(k) {
  for (const s of sides) {
    k.at(s * 15.5, 0, 0, (-s * Math.PI) / 2, () => {
      k.box('plaster', 0xe4d8c2, 0, 0.003, 0.095, 26.7, 4.552, 0.216)
      k.box('timber', lacquer, 0, 0.617, 0.214, 26.7, 0.147, 0.137)
      k.box('metal', teal, 0, 0.078, 0.193, 26.68, 0.161, 0.093)
      for (let j = -1; j <= 1; j++) {
        const x = 7 * j
        k.box('metal', steel, x, 1.23, 0.22, 5.671, 2.659, 0.099)
        k.box('facade', 0x84abbf, x, 1.358, 0.274, 5.386, 2.411, 0.064)
        for (const q of [-1, 0, 1])
          k.box('metal', shell, x + 1.347 * q, 1.296, 0.312, 0.077, 2.532, 0.068)
        k.box('metal', shell, x, 2.905, 0.314, 5.441, 0.074, 0.087)
        k.box('plain', shell, x, 1.269, 0.3, 5.692, 0.095, 0.203, base)
        k.box('metal', steel, x, 4.08, 0.298, 6.394, 0.052, 0.097)
        for (const q of sides)
          for (let r = 0; r < 6; r++) {
            const u = x + q * (2.41 + r * 0.119),
              depth = 0.392 + 0.029 * (r % 2)
            const v = x + q * (2.63 + r * 0.066)
            beam(
              k,
              'cloth',
              r % 2 ? 0x639fa9 : 0x96bdc1,
              [u, 4.09, depth],
              [v, 2.03, depth],
              0.134,
              0.086,
            )
            beam(
              k,
              'cloth',
              r % 2 ? 0x639fa9 : 0x96bdc1,
              [v, 2.06, depth],
              [u, 1.17, depth],
              0.127,
              0.081,
            )
          }
        for (const q of sides) k.box('plain', teal, x + q * 2.795, 2.027, 0.411, 0.444, 0.124, 0.17)
      }
    })
    k.box('paving', 0x769ca3, s * 3.02, 0.027, 0, 0.134, 0.005, 26.91)
    k.box('paving', 0x769ca3, s * 3.24, 0.027, 0, 0.052, 0.005, 26.91)
    for (let n = -1; n <= 1; n++) {
      k.box('paving', 0x769ca3, s * 4.115, 0.027, n * 7, 1.936, 0.006, 0.13)
      k.box('plain', shell, s * 4.72, 0.026, n * 7, 0.227, 0.013, 0.649)
      k.box('plain', shell, s * 4.72, 0.026, n * 7, 0.643, 0.012, 0.238)
    }
  }
}
