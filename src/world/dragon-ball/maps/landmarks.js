import * as T from 'three/webgpu'
import { jetty, islandTrim } from './island.js'
import { cityTower, boulevard } from './boulevard.js'
import { angle, profiles } from './terrain.js'
const white = 0xfff3d5,
  red = 0xc74434,
  ink = 0x193850,
  gold = 0xf8ac29,
  sky = 0x4ac9de,
  jade = 0x14a280,
  coal = 0x30374b,
  clay = 0xbe4f24
const { PI } = Math
const base = { base: true }
function ring(k, r, y, h, c, lip = 0.09, n = 40) {
  k.lathe(
    'metal',
    c,
    0,
    y,
    0,
    [
      [r - lip, 0],
      [r, 0],
      [r, h],
      [r - lip, h],
    ],
    n,
  )
}
function globe(k, x, y, z, w, h, d, c) {
  k.shape('plain', c, new T.SphereGeometry(1, 24, 16), x, y, z, [w, h, d])
}
function finial(k, y, r = 1) {
  k.lathe(
    'metal',
    gold,
    0,
    y,
    0,
    [
      [r * 0.65, 0],
      [r * 0.65, 0.19],
      [r * 0.37, 0.29],
      [r * 0.52, 0.72],
      [0.12, 1.37],
      [0.01, 2.8],
    ],
    20,
  )
}
function port(k, w, y, h, d) {
  k.box('metal', ink, 0, y, d, w, h, 0.22)
  k.box('metal', 0x306785, 0, y + 0.08, d + 0.13, w - 0.26, h - 0.23, 0.08)
  for (const s of [-1, 1]) k.box('metal', gold, 0.12 * s, y + 0.87, d + 0.25, 0.055, 0.62, 0.09)
  k.box('metal', ink, 0, y, d + 0.186, 0.046, h, 0.044)
  k.box('metal', white, 0, h + y, d + 0.27, w + 0.54, 0.18, 0.86, base)
}
function dome(k, r, h, c) {
  k.lathe(
    'plaster',
    white,
    0,
    0,
    0,
    [
      [r, 0],
      [r, h],
      [0, h],
    ],
    32,
  )
  for (const y of [0.09, h - 0.41, h - 0.16]) ring(k, r + 0.18, y, 0.13, gold, 0.2)
  globe(k, 0, h, 0, r * 1.035, r * 0.74, r * 1.035, c)
  ring(k, r * 1.05, h, 0.2, ink, 0.23)
  finial(k, h + r * 0.74)
  if (h > 2) port(k, 1.72, 0, 2.35, r)
  for (let j = 1; j < 10; j++)
    k.at(0, 0, 0, (j * PI) / 5, () => {
      k.box('metal', ink, 0, h * 0.32, r, 0.85, 1.25, 0.09)
      k.box('metal', sky, 0, h * 0.32 + 0.1, r + 0.061, 0.62, 1.06, 0.04)
      k.box('metal', white, 0, h * 0.32 + 0.58, r + 0.09, 0.68, 0.05, 0.03)
    })
}
function pillar(k, x, z, h, r) {
  k.lathe(
    'plaster',
    white,
    x,
    0,
    z,
    [
      [r, 0],
      [r, 0.36],
      [r * 0.74, 0.55],
      [r * 0.64, h - 0.59],
      [r, h - 0.35],
      [r, h],
    ],
    14,
  )
  for (const y of [0.32, 0.55, h - 0.61, h - 0.23])
    k.lathe(
      'metal',
      gold,
      x,
      y,
      z,
      [
        [r * 0.88, 0],
        [r * 1.03, 0.1],
        [r * 0.98, 0.17],
      ],
      14,
    )
}
function floating(k, kind) {
  if (kind === 'column') {
    k.lathe(
      'ashlar',
      white,
      0,
      0,
      0,
      [
        [3, 0],
        [2.4, 1],
        [2, 2],
        [2, 54],
        [4, 57],
      ],
      32,
    )
    for (let j = 0; j < 14; j++) {
      ring(k, 2.1, j * 3.7, 0.24, red, 0.19)
      ring(k, 2.11, j * 3.7 + 0.32, 0.09, gold, 0.18)
      for (let i = 0; i < 12; i++)
        k.at(0, j * 3.7 + 1.82, 0, (i * PI) / 6, () => {
          k.box('metal', 0x2a839c, 0, -0.47, 1.982, 0.67, 0.67, 0.12, { rz: PI / 4 })
        })
    }
    return
  }
  if (kind === 'scale') {
    k.lathe('plaster', white, 0, 0, 0, profiles[3.3], 16)
    ring(k, 3.33, -0.36, 0.24, red, 0.1, 16)
    ring(k, 2.98, 0.005, 0.011, gold, 0.11, 16)
    return
  }
  if (kind === 'planet') {
    k.lathe('plain', 0x84bd44, 0, 0, 0, profiles[25], 64)
    ring(k, 21.5, 0.02, 0.03, coal, 5, 64)
    for (let j = 0; j < 48; j++)
      k.at(0, 0, 0, (j * PI) / 24, () => k.box('plain', white, 0, 0.053, 19, 1.35, 0.018, 0.12))
    for (const s of [-1, 1]) {
      if (s === 1) {
        k.box('metal', red, 8, 0.33, -1, 2.44, 0.71, 4.26)
        k.box('metal', ink, 8, 1, -1, 2, 0.86, 2.43)
        k.box('metal', red, 8, 1.84, -1, 2.11, 0.11, 2.43)
        k.box('metal', 0xb4cadd, 8, 0.42, 1.18, 2.46, 0.14, 0.15)
        k.box('metal', ink, 8, 0.62, 1.15, 1.12, 0.32, 0.14)
        for (let i = -3; i <= 3; i++)
          k.box('metal', white, 8 + i * 0.141, 0.62, 1.23, 0.051, 0.31, 0.035)
        k.box('metal', 0x334c63, 8, 1.11, 0.243, 1.91, 0.67, 0.03)
        for (const side of [-1, 1]) {
          k.box('metal', red, 8 + side * 0.986, 1.04, 0.15, 0.084, 0.79, 0.12)
          k.box('metal', red, 8 + side * 1.012, 1.04, -1.14, 0.073, 0.79, 0.12)
          k.box('metal', white, 8 + side * 1.24, 0.83, -0.91, 0.047, 0.056, 3.95)
          globe(k, 8 + side * 0.89, 0.84, 1.16, 0.18, 0.18, 0.087, 0xffdf81)
        }
      }
      for (const z of [-2.35, 0.35]) {
        globe(k, 8 + s * 1.18, 0.45, z, 0.19, 0.44, 0.44, ink)
        globe(k, 8 + s * 1.34, 0.45, z, 0.047, 0.25, 0.25, white)
      }
    }
    return
  }
  const high = kind === 'temple',
    r = high ? 31 : 14
  k.lathe('paving', white, 0, 0, 0, profiles[r], 80)
  ring(k, r + 0.12, -1.1, 0.9, red, 0.27, 80)
  ring(k, r + 0.13, -0.27, 0.22, gold, 0.26, 80)
  ring(k, r - 1.2, 0.01, 0.014, gold, 0.34, 80)
  ring(k, r * 0.39, 0.014, 0.014, 0x237d89, 0.19, 80)
  for (let j = 0; j < 48; j++) {
    const a = (j * PI) / 24
    k.at(0, 0, 0, a, () => {
      k.box('metal', gold, 0, -1.27, r, 0.28, 1.19, 0.38)
      if (j % 3 === 0 && j !== 0 && j !== 24) {
        k.box('metal', red, 0, 0, r - 0.53, 0.34, 0.72, 0.34)
        globe(k, 0, 0.82, r - 0.53, 0.26, 0.26, 0.26, gold)
      }
    })
  }
  if (!high) {
    for (const s of [-1, 1]) for (const z of [-8, 0, 8]) pillar(k, s * 7, z, 6, 0.48)
    k.lathe(
      'tile',
      0x2ea5a5,
      0,
      6,
      0,
      [
        [0, -0.17],
        [12, -0.17],
        [12, 0.13],
        [6, 3.4],
        [0, 4.5],
      ],
      48,
    )
    ring(k, 12, 5.83, 0.29, gold, 0.27)
    // Fitted ribs, relief in the soffit, and small bells around the eave.
    for (const r of [2.7, 6.2, 10.3]) ring(k, r, 5.72, 0.12, gold, 0.12)
    for (let i = 0; i < 24; i++)
      k.at(0, 0, 0, (i * PI) / 12, () => {
        k.box('metal', gold, 0, 5.765, 6.65, 0.075, 0.09, 10.25, base)
        if (i % 2) return
        k.box('metal', gold, 0, 5.31, 11.58, 0.033, 0.47, 0.033)
        k.lathe(
          'metal',
          red,
          0,
          5.02,
          11.58,
          [
            [0.2, 0],
            [0.15, 0.08],
            [0.126, 0.27],
            [0, 0.31],
          ],
          10,
        )
        k.box('metal', gold, 0, 4.83, 11.58, 0.041, 0.21, 0.041)
        k.box('cloth', white, 0, 4.39, 11.58, 0.13, 0.46, 0.033)
      })
    finial(k, 10.5, 1.5)
    return
  }
  for (const s of [-1, 1]) {
    for (const z of [-8, -13, -18]) pillar(k, 3.8 * s, z, 5, 0.4)
    for (let j = 0; j < 4; j++) pillar(k, (4.2 + j * 2.9) * s, -5, 4.4, 0.32)
    k.box('plaster', white, s * 9, 4.4, -5, 11, 0.53, 1.05, base)
    k.box('metal', gold, s * 9, 4.9, -5, 11.15, 0.18, 1.25, base)
    k.box('metal', gold, s * 4.1, 0.018, 7, 0.1, 0.02, 26)
  }
  k.box('plaster', white, 0, 0, -19, 11, 5.4, 2)
  k.box('metal', ink, 0, 0, -17.95, 3.1, 3.86, 0.14)
  k.box('daylight', sky, 0, 0, -17.84, 2.8, 3.72, 0.08)
  k.box('metal', white, 0, 5, -13, 11, 0.65, 14, base)
  k.box('metal', gold, 0, 5.62, -13, 11.3, 0.21, 14.27, base)
  k.at(0, 5.82, -14, 0, () => dome(k, 5, 1.36, gold))
  k.sign(0, 4.19, -5.37, 3.44, 0.74, '天   空', 'SKY COURT', gold)
  k.box('metal', red, 0, 3.71, -5.48, 3.6, 1, 0.18, base)
}
function cottage(k, kind, w, d) {
  const lodge = kind === 'lodge'
  const beach = kind === 'cottage',
    color = lodge ? 0xe9f2dc : beach ? 0xff9291 : 0xffdb81
  const h = beach || lodge ? 4 : 4.5
  k.box('plaster', color, 0, -0.16, -d / 2 + 0.12, w, h + 0.16, 0.24)
  k.box('plaster', color, 0, 2.86, d / 2 - 0.12, w, h - 2.86, 0.24, base)
  k.box('timber', 0x995330, 0, -0.071, 0, w, 0.12, d)
  k.box('timber', white, 0, h - 0.13, 0, w, 0.14, d, base)
  k.box('daylight', 0xffde8a, 0, h - 0.23, 0, 1.28, 0.15, 0.6, base)
  k.box('timber', 0x5e3017, 0, 0.9, -d / 2 + 0.28, 2.6, 2.31, 0.07)
  k.sign(0, 2.07, -d / 2 + 0.32, 2.43, 1.93, lodge ? '空' : beach ? '海' : '武', '', gold)
  for (const s of [-1, 1]) {
    k.box('plaster', color, s * (w / 4 + 0.6), -0.16, d / 2 - 0.12, w / 2 - 1.2, h + 0.16, 0.24)
    k.box('timber', ink, s * 1.19, 0, d / 2 + 0.049, 0.15, 2.84, 0.18)
    k.box('timber', clay, s * (w / 2 - 1.33), 0.03, 0, 1.35, 0.5, d - 2.7)
    k.box('cloth', beach ? sky : red, s * (w / 2 - 1.33), 0.53, 0, 1.37, 0.19, d - 2.7)
    k.box('cloth', white, s * (w / 2 - 1.33), 0.72, 1 - d / 2 + 0.82, 1.14, 0.18, 0.65)
    for (let i = 0; i < 4; i++)
      k.box('timber', white, s * (w / 2 - 0.29), 1.22 + i * 0.55, 0, 0.12, 0.098, d - 1.1)
  }
  for (let i = 0; i < 6; i++)
    k.box('paving', 0xecc98c, 0, 0, d / 2 + 0.63 + i * 1.09, 2.18, 0.034, 0.91)

  if (lodge) {
    // A low flared roof with a striped copper cap distinguishes the
    // training lodge from the cottage on Kame Island.
    k.at(0, h, 0, 0, () => {
      k.lathe(
        'tile',
        0xf4c244,
        0,
        0,
        0,
        [
          [0, -0.03],
          [6.24, -0.03],
          [6.43, 0.14],
          [5.42, 0.44],
          [4.18, 1.18],
          [2.25, 2.23],
          [0.39, 2.73],
          [0, 2.74],
        ],
        48,
      )
      ring(k, 6.45, 0.06, 0.13, red, 0.17, 48)
      ring(k, 5.47, 0.41, 0.1, clay, 0.22, 48)
      ring(k, 4.22, 1.17, 0.085, red, 0.16, 48)
      for (let i = 0; i < 24; i++)
        k.at(0, 0, 0, (i * PI) / 12, () => {
          k.box('metal', clay, 0, -0.095, 5.06, 0.074, 0.09, 2.26, base)
        })
      globe(k, 0, 2.77, 0, 0.47, 0.25, 0.47, red)
      k.box('metal', gold, 0, 2.89, 0, 0.079, 1.73, 0.079)
      globe(k, 0, 4.66, 0, 0.16, 0.16, 0.16, red)
    })
    for (const s of [-1, 1]) {
      k.box('timber', clay, s * (w / 2 - 0.21), 0, d / 2 + 0.14, 0.25, h, 0.33)
      k.box('timber', red, s * (w / 4 + 0.6), 0.24, d / 2 + 0.035, w / 2 - 1.2, 0.15, 0.13)
      k.box('metal', ink, s * 1.64, 2.12, d / 2 + 0.23, 0.17, 0.57, 0.26)
      k.box('daylight', 0xffbc44, s * 1.64, 2.19, d / 2 + 0.31, 0.14, 0.41, 0.19)
    }
  } else
    k.gable('tile', beach ? red : jade, 0, h, 0, w, d, 2.45, { yaw: 0, wall: color, trim: white })
  for (const s of [-1, 1]) {
    k.box('timber', white, (w / 2 - 0.1) * s, 0, 0, 0.21, h, d + 0.24)
    for (const z of [-1.48, 1.48]) {
      k.box('metal', ink, s * (w / 2 + 0.13), 1.13, z, 0.06, 1.54, 1.36)
      k.box('timber', white, s * (w / 2 + 0.17), 1.13, z, 0.052, 1.54, 0.05)
      k.box('timber', white, s * (w / 2 + 0.17), 1.84, z, 0.052, 0.06, 1.34)
    }
    for (let i = 0; i < (w > 14 ? 4 : 1); i++) {
      const x = s * (2.46 + i * 1.97)
      k.box('timber', white, x, 1.16, d / 2 + 0.039, 1.57, 1.32, 0.14)
      k.box('metal', 0x235678, x, 1.26, d / 2 + 0.11, 1.43, 1.12, 0.055)
      for (let j = -1; j <= 1; j++)
        k.box('timber', white, x + j * 0.34, 1.26, d / 2 + 0.146, 0.057, 1.12, 0.031)
      k.box('timber', white, x, 1.81, d / 2 + 0.16, 1.42, 0.059, 0.042)
    }
  }
  k.box('timber', ink, 0, 2.78, d / 2 + 0.072, 2.7, 0.18, 0.24, base)
  const signHeight = beach ? 0.592 : 0.96
  k.box('metal', white, 0, 2.94, d / 2 + 0.089, w * 0.71, signHeight, 0.13, base)
  k.sign(
    0,
    2.94 + signHeight / 2,
    d / 2 + 0.163,
    w * 0.68,
    signHeight - 0.05,
    lodge ? '北 の 道 場' : beach ? 'ISLAND HOUSE' : w > 14 ? '天 下 一 武 道 会' : '包 子 山',
    lodge ? 'NORTH COURT' : beach ? 'SOUTH SEA' : w > 14 ? 'WORLD TOURNAMENT' : 'MOUNTAIN SCHOOL',
    beach ? red : gold,
  )
  if (lodge) return
  if (beach) islandTrim(k)
  k.box('brick', clay, -w * 0.29, h, 0, 0.78, 3, 0.78)
  k.box('ashlar', white, -w * 0.29, h + 3, 0, 0.94, 0.23, 0.94)
}
function radarBase(k) {
  k.box('paving', 0x929aa1, 0, -0.18, 0, 48, 0.23, 44)
  k.box('plain', 0x484f55, 0, 0.052, 3, 9.5, 0.022, 37.8)
  for (let j = 0; j < 10; j++) k.box('plain', white, 0, 0.078, 20.5 - 3.27 * j, 0.12, 0.011, 1.61)
  k.box('metal', coal, 0, -0.28, -15, 18, 12, 9)
  for (let i = 1; i < 6; i++) {
    k.box('metal', 0x6195b2, 0, i * 2, -10.44, 17, 0.74, 0.18)
    for (let j = -4; j <= 4; j++) k.box('metal', ink, j * 1.89, i * 2, -10.33, 0.12, 0.74, 0.09)
  }
  k.box('metal', red, 0, 11.32, -15, 18.44, 0.4, 9.4, base)
  for (const s of [-1, 1]) {
    k.box('plain', gold, s * 4.37, 0.075, 3, 0.136, 0.014, 37.9)
    k.box('ashlar', coal, s * 6, 0, 9, 2, 9, 2)
    k.box('metal', ink, s * 6, 0.04, 9, 2.21, 0.76, 2.22)
    k.box('metal', red, s * 6, 5.9, 9, 2.13, 0.39, 2.16)
    k.box('metal', ink, s * 6, 2.86, 10.1, 0.96, 2.42, 0.36, base)
    for (let j = 0; j < 3; j++) {
      k.box('metal', coal, s * 6, 3.59 + j * 0.73, 10.39, 0.87, 0.1, 0.46, base)
      globe(k, s * 6, 3.27 + j * 0.73, 10.29, 0.27, 0.27, 0.14, j === 0 ? jade : 0x65231c)
    }
    for (let i = 0; i < 5; i++) {
      k.box('metal', coal, s * (3.34 - i * 0.63), 0.078, 11.5, 0.32, 0.017, 1.33, {
        yaw: s * -0.55,
      })
      k.box('plain', gold, s * (3.66 - i * 0.63), 0.079, 11.5, 0.28, 0.015, 1.25, {
        yaw: s * -0.55,
      })
    }
    // Roof-mounted listening dishes, pointed at different azimuths.
    k.at(5.4 * s, 11.72, -15, s * 0.56, () => {
      k.lathe(
        'metal',
        ink,
        0,
        0,
        0,
        [
          [1.34, 0],
          [1.34, 0.46],
          [0.5, 0.78],
          [0.41, 2.93],
          [0, 2.93],
        ],
        16,
      )
      k.at(
        0,
        2.92,
        0,
        0,
        () => {
          const profile = [
            [0, 0],
            [1.46, 0.18],
            [2.32, 0.49],
            [2.9, 0.95],
          ]
          k.lathe('metal', 0x7c8a92, 0, 0, 0, profile, 32)
          k.lathe('metal', white, 0, 0, 0, profile, 32, { inside: true })
          ring(k, 2.95, 0.9, 0.13, red, 0.11, 32)
          k.lathe(
            'metal',
            ink,
            0,
            0,
            0,
            [
              [0.124, 0],
              [0.083, 2.12],
              [0.28, 2.16],
              [0.26, 2.54],
              [0, 2.54],
            ],
            12,
          )
          for (let i = 0; i < 8; i++)
            k.at(0, 0, 0, (i * PI) / 4, () =>
              k.box('metal', coal, 0, -0.068, 0, 0.07, 0.086, 2.98, { rx: -0.32, base: true }),
            )
        },
        0.84,
      )
    })
  }
  k.box('metal', red, 0, 7, 9, 15, 2.5, 2.3, base)
  k.box('metal', ink, 0, 7, 9, 15.1, 0.18, 2.37, base)
  k.box('metal', ink, 0, 9.34, 9, 15.1, 0.16, 2.37, base)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 4; i++)
      k.box('metal', 0xffd4a0, s * (4.63 + i * 0.62), 7.78, 10.18, 0.25, 1.11, 0.1, { rz: s * 0.4 })
  }
  k.sign(0, 8.26, 10.17, 7.62, 2.1, 'RR', 'NORTHERN COMMAND', red)
}

export function make(k, o) {
  const { kind, w, d } = o
  if (['column', 'scale', 'temple', 'terrace', 'planet'].includes(kind)) return floating(k, kind)
  if (kind === 'pier') return jetty(k)
  if (kind === 'pad') {
    ring(k, 1.18, 0.02, 0.03, gold, 0.09, 24)
    ring(k, 1.03, 0.02, 0.028, sky, 0.064, 24)
    return
  }
  if (kind === 'dome') return dome(k, 3, 3, gold)
  if (kind === 'lab' || kind === 'tower') return cityTower(k, o)
  if (kind === 'cottage' || kind === 'dojo' || kind === 'lodge') return cottage(k, kind, w, d)
  if (kind === 'avenue') {
    for (let i = 0; i < 76; i++)
      k.box('paving', i % 2 ? 0xe3ae69 : 0xe2b571, 0, -0.048, 32 - i * 1.14, 5.36, 0.067, 1.123)
    for (const s of [-1, 1])
      for (let j = 0; j < 5; j++) {
        const x = s * 4.4,
          z = 24 - j * 17
        k.lathe(
          'ashlar',
          ink,
          x,
          0,
          z,
          [
            [0.42, 0],
            [0.42, 0.27],
            [0.23, 0.36],
            [0.19, 1.21],
            [0.42, 1.32],
            [0, 1.33],
          ],
          10,
        )
        k.box('daylight', 0xffaf52, x, 1.32, z, 0.55, 0.59, 0.55)
        k.hip('tile', jade, x, 1.92, z, 0.84, 0.84, 0.37, { eave: 0.07 })
      }
    return
  }
  if (kind === 'grove') {
    for (const s of [-1, 1]) {
      pillar(k, s * 4.1, 5, 5, 0.36)
      k.box('cloth', red, s * 4.1, 4.85, 5, 0.82, 0.11, 0.82)
    }
    k.box('timber', red, 0, 4.73, 5, 10, 0.48, 0.56, base)
    k.hip('tile', jade, 0, 5.21, 5, 10, 1.63, 1.23)
    k.sign(0, 4.47, 5.37, 2.35, 1.15, '空の森', 'SKY GROVE', gold)
    k.box('timber', ink, 0, 3.85, 5.22, 2.62, 1.26, 0.26, base)
    ring(k, 3, 0.03, 0.026, gold, 0.14)
    return
  }
  if (kind === 'city') return boulevard(k)
  if (kind === 'stadium') {
    k.box('ashlar', clay, 0, -0.35, 0, 32, 0.59, 32)
    k.box('paving', white, 0, 0.24, 0, 32, 0.11, 32)
    for (const s of [-1, 1]) {
      k.box('metal', red, 0, 0.35, s * 15.6, 31.38, 0.021, 0.21)
      k.box('metal', red, s * 15.6, 0.35, 0, 0.21, 0.021, 31.38)
      for (let j = 0; j < 8; j++) {
        k.box('ashlar', white, s * (18.5 + j), 0, 0, 1, 0.67 * (j + 1), 35)
        for (let i = -16; i <= 16; i++)
          if (i % 6 !== 0)
            k.box(
              'plain',
              (i + j) % 3 ? red : gold,
              s * (18.5 + j),
              0.67 * (j + 1),
              i,
              0.71,
              0.21,
              0.79,
            )
      }
      for (let i = 0; i < 5; i++) {
        const z = -16 + i * 8
        k.box('metal', ink, s * 25.6, 5, z, 0.11, 4.55, 0.11)
        k.box('cloth', i % 2 ? red : sky, s * 24.65, 8.26, z, 1.92, 1.22, 0.07)
      }
    }
  } else if (kind === 'fort') {
    radarBase(k)
  } else if (kind === 'crater') {
    for (let i = 0; i < 20; i++) {
      const [x, z] = angle((i * PI) / 10)
      k.shape('rubble', clay, new T.IcosahedronGeometry(1), x * 9, 0.43, z * 9, [1.56, 1.28, 1.81])
    }
    k.lathe(
      'rubble',
      coal,
      0,
      0,
      0,
      [
        [9, 0.034],
        [0, 0.035],
      ],
      48,
    )
    ring(k, 4.4, 0.05, 0.04, gold, 0.15)
  } else if (kind === 'bunker') {
    k.lathe(
      'metal',
      coal,
      0,
      0,
      0,
      [
        [5, -0.31],
        [5, 6],
        [4.43, 7],
        [0, 7],
      ],
      24,
    )
    for (let i = 0; i < 3; i++) ring(k, 5.08, i * 1.96 + 1, 0.48, red, 0.15)
    globe(k, 0, 7, 0, 3.13, 3.13, 3.13, white)
    port(k, 1.68, 0, 2.42, 5.12)
  } else if (kind === 'pod') {
    globe(k, 0, 1.85, 0, 4, 4.6, 4, white)
    ring(k, 3.78, 3.75, 0.32, jade, 0.32)
    for (let i = 0; i < 6; i++)
      k.at(0, 0, 0, (i * PI) / 3 + PI / 6, () => {
        k.lathe(
          'plain',
          white,
          2.42,
          4,
          0,
          [
            [0.68, 0],
            [0.08, 3.57],
          ],
          12,
        )
        globe(k, 3.86, 1.94, 0, 0.27, 0.75, 0.75, ink)
      })
    port(k, 1.65, 0, 2.45, 4)
  } else if (kind === 'tree' || kind === 'alien') {
    k.lathe(
      'timber',
      0xa56b40,
      0,
      0,
      0,
      [
        [0.71, -0.74],
        [0.36, 1],
        [0.27, 7],
      ],
      10,
    )
    for (const i of [-1, 0, 1])
      k.shape(
        'plain',
        kind === 'alien' ? 0x1597ba : 0x389445,
        new T.IcosahedronGeometry(1, 1),
        i * 1.4,
        8 - Math.abs(i),
        0,
        [2.66, 2.61, 2.6],
      )
  }
}
