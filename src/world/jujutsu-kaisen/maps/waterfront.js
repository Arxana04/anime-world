import { stones, harborSteps } from './coast.js'
const steel = 0x41505b,
  red = 0xb23d32,
  cream = 0xf4e8cd

function beacon(k) {
  k.at(-60, 0, 129, 0, () => {
    for (const { run, drop } of harborSteps) {
      k.box('ashlar', 0x988e80, 0, -drop - 0.208, -19 - run / 2, 4.8 + 2 * run, 0.208, 28 - run)
      k.box('ashlar', 0xb5aaa0, 0, -drop - 0.208, -1, 8 + 2 * run, 0.208, 8 + 2 * run)
    }
    for (const s of [-1, 1]) {
      k.box('rubble', 0x4b555a, s * 2, -3.25, -19, 4.8, 1.62, 28)
    }
    k.box('rubble', 0x4b555a, 0, -3.25, -1, 12.6, 1.62, 12.6)
    for (const s of [-1, 1]) {
      k.box('plain', 0xe7c77c, s * 2.24, 0.004, -19, 0.11, 0.012, 27.8)
      for (const z of [-29, -23, -17, -11]) {
        k.lathe(
          'metal',
          steel,
          2.02 * s,
          0,
          z,
          [
            [0.24, 0],
            [0.24, 0.07],
            [0.12, 0.08],
            [0.12, 0.36],
            [0.2, 0.37],
            [0.2, 0.45],
            [0, 0.45],
          ],
          12,
        )
      }
    }
    k.lathe(
      'ashlar',
      cream,
      0,
      0,
      0,
      [
        [1.55, 0],
        [1.55, 0.49],
        [1.31, 0.61],
        [0.94, 7.23],
        [1.44, 7.52],
        [1.44, 7.77],
        [0, 7.77],
      ],
      32,
    )
    k.lathe(
      'metal',
      red,
      0,
      0,
      0,
      [
        [1.06, 5.61],
        [1.01, 6.54],
      ],
      32,
    )
    k.lathe(
      'daylight',
      0xffd370,
      0,
      7.78,
      0,
      [
        [0.78, 0],
        [0.78, 1.25],
      ],
      20,
    )
    k.lathe('metal', steel, 0, 9, 0, [
      [0.97, 0],
      [0.97, 0.16],
      [0.23, 0.62],
      [0.09, 0.73],
      [0.04, 1.21],
      [0, 1.22],
    ])
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6
      k.at(0, 0, 0, a, () => {
        k.box('metal', steel, 0, 7.76, 1.35, 0.044, 0.89, 0.044)
        for (const y of [8.21, 8.62]) k.box('metal', steel, 0, y, 1.35, 0.74, 0.042, 0.042)
        k.box('metal', steel, 0, 7.78, 0.79, 0.055, 1.24, 0.055)
      })
    }
    k.box('metal', steel, 0, 0, -1.28, 0.99, 2.24, 0.13)
    k.box('metal', red, 0, 0.07, -1.38, 0.82, 2.06, 0.08)
    k.box('metal', cream, -0.27, 0.98, -1.46, 0.19, 0.041, 0.056)
    k.sign(0, 2.66, -1.26, 1.21, 0.37, '渡嘉敷港', 'Harbor Light', red, Math.PI)
    for (let j = 0; j < 4; j++)
      k.box('metal', steel, 0, 2.87 + j * 1.1, 1.16 - j * 0.06, 0.31, 0.46, 0.21)
  })
}

function crossing(k, z) {
  const c = z === 12 ? red : steel
  k.at(45, 2.6, z, 0, () => {
    k.box('paving', 0xa0978c, 0, -0.4, 0, 16, 0.41, 8, { base: true })
    for (const s of [-1, 1]) {
      k.box('ashlar', 0x797373, s * 7.25, -5.6, 0, 1.5, 5.21, 8)
      // Closed approach wedges with the same 2.6 m rise as the controller.
      k.at(8 * s, 0, 0, s === 1 ? 0 : Math.PI, () => {
        k.face('paving', 0xa0978c, [
          [0, 0, 4],
          [5, -2.6, 4],
          [5, -2.6, -4],
          [0, 0, -4],
        ])
        k.face('ashlar', 0x75695f, [
          [0, -2.64, 4],
          [5, -2.64, 4],
          [5, -2.6, 4],
          [0, 0, 4],
        ])
        k.face('ashlar', 0x75695f, [
          [5, -2.64, -4],
          [0, -2.64, -4],
          [0, 0, -4],
          [5, -2.6, -4],
        ])
        for (const t of [-1, 1]) {
          for (let j = 1; j <= 4; j++)
            k.box('metal', steel, 1.25 * j, -0.65 * j, t * 3.9, 0.1, 1.14, 0.1)
          for (const y of [0.42, 1.1])
            k.box('metal', c, 2.5, y - 1.3, t * 3.9, 5.66, 0.095, 0.1, {
              rz: -Math.atan(0.52),
              base: true,
            })
        }
      })
      for (let i = -8; i <= 8; i += 2) k.box('metal', steel, i, -0.13, 3.9 * s, 0.15, 1.37, 0.15)
      for (let i = -31; i <= 31; i++)
        if (i % 8) k.box('metal', steel, i * 0.25, 0, 3.9 * s, 0.044, 1.12, 0.045)
      for (const y of [0.4, 0.73, 1.1]) k.box('metal', c, 0, y, 3.9 * s, 16, 0.1, 0.1)
      k.box('metal', c, 0, -0.51, 3.94 * s, 16, 0.27, 0.12, { base: true })
      for (const u of [-5, 0, 5])
        k.box('daylight', 0xffcc81, u, -0.45, 3.34 * s, 0.96, 0.09, 0.25, { base: true })
    }
  })
}

export function waterfront(at, bridges) {
  for (const z of bridges) crossing(at(45, z), z)
  for (const [x, z] of stones)
    at(x, z).lathe(
      'rubble',
      0x887e73,
      x,
      -2.7,
      z,
      [
        [0.48, 0],
        [0.53, 2.54],
        [0.49, 2.62],
        [0, 2.62],
      ],
      10,
    )
  beacon(at(-60, 118))
  const k = at(-178, 54)
  k.at(-178, 0, 54, 0, () => {
    for (let i = 0; i < 48; i++)
      k.box('timber', i % 3 ? 0x916440 : 0xa66f41, -5.875 + i * 0.25, -0.15, 0, 0.243, 0.167, 8)
    for (const s of [-1, 1]) {
      for (let i = -6; i <= 6; i += 2)
        k.box('timber', 0x584338, i, -3.1, s * 3.96, 0.16, 4.31, 0.16)
      for (const y of [0.39, 0.76, 1.16])
        k.box('timber', 0x805439, 0, y, s * 3.96, 12.18, 0.081, 0.138)
    }
    for (let i = -2; i <= 2; i += 2) k.box('timber', 0x584338, -6, -3.1, i, 0.15, 4.3, 0.15)
    for (const y of [0.39, 0.76, 1.16]) k.box('timber', 0x805439, -6, y, 0, 0.14, 0.082, 8.11)
    k.sign(-5.89, 0.89, 0, 1.95, 0.49, '展望台', 'Western Headland', 0xc39155, Math.PI / 2)
  })
}
