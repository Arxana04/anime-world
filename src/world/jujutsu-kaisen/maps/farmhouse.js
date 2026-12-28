// Local metres, +Z faces the yard. Geometry and obstacles share this cut list.
export const shell = [
  [0, -3.92, 10, 0.16],
  [-4.92, 0, 0.16, 8],
  [4.92, 0, 0.16, 8],
  [-3, 3.92, 4, 0.16],
  [3, 3.92, 4, 0.16],
]
export const furniture = [
  [-2.6, -1.2, 2.25, 1.28],
  [3.8, -3.32, 1.8, 0.8],
]
const cedar = 0x503328,
  walnut = 0x2d2226,
  pine = 0x985f38,
  stone = 0x85807a
export function lantern(k, x, y, z) {
  k.lathe(
    'glass',
    0xffc474,
    x,
    y,
    z,
    [
      [0.12, 0],
      [0.21, 0.08],
      [0.23, 0.29],
      [0.21, 0.5],
      [0.12, 0.58],
    ],
    12,
  )
  for (let i = 0; i <= 6; i++) {
    const r = i === 0 || i === 6 ? 0.155 : 0.235,
      h = i === 0 || i === 6 ? 0.055 : 0.008
    k.lathe(
      'metal',
      walnut,
      x,
      y + i * 0.096,
      z,
      [
        [r, -h / 2],
        [r, h / 2],
      ],
      12,
    )
  }
}
export function farmhouse(
  k,
  { x, z, yaw = 0, roof = 0x394354, wall = 0xe2cead, cloth = 0x334972 },
) {
  k.at(x, 0, z, yaw, () => {
    const wood = (x, y, z, w, h, d, c = cedar) =>
      k.box('timber', c, x, y, z, w, h, d, { base: true })
    k.box('rubble', stone, 0, -0.24, 0.5, 10, 0.5, 9)
    wood(0, 0.26, 0.5, 10, 0.05, 9)
    for (let i = -2; i <= 2; i++) wood(i * 2.4, 0.28, -3.93, 0.21, 3.2, 0.24)
    for (const [u, v, w, d] of shell) k.box('plaster', wall, u, 0.29, v, w, 3.2, d)
    for (const s of [-1, 1]) {
      for (let i = -2; i <= 2; i++) wood(s * 4.93, 0.25, i * 1.95, 0.23, 3.25, 0.19)
      wood(s * 4.91, 0.3, 0, 0.24, 0.69, 8)
      wood(s * 4.91, 3.18, 0, 0.27, 0.29, 8)
      wood(s * 3, 0.29, 3.98, 4, 0.68, 0.19)
      for (const u of [1.05, 3, 4.91]) wood(s * u, 0.26, 3.94, 0.16, 3.2, 0.24)
      for (const v of [3.81, 4.03]) {
        k.box('glass', 0xffdb9f, s * 3, 1.01, v, 3.7, 1.51, 0.038)
        for (let i = -8; i <= 8; i++)
          wood(s * 3 + i * 0.214, 1, v + 0.04 * Math.sign(v - 4), 0.029, 1.54, 0.04, walnut)
        for (let i = 0; i <= 5; i++)
          wood(s * 3, 0.96 + i * 0.31, v + 0.04 * Math.sign(v - 4), 3.78, 0.046, 0.048)
      }
      wood(s * 4.82, 0.3, 4.84, 0.17, 2.64, 0.17)
      for (let i = 0; i < 4; i++) wood(s * 3, 0.31, 4.15 + i * 0.233, 4, 0.04, 0.221, pine)
      wood(s * 3, 0.08, 5.18, 4, 0.1, 0.36)
    }
    for (const v of [-3.95, 3.95]) wood(0, 3.16, v, 10.48, 0.34, 0.33)
    wood(0, 2.58, 3.96, 10.15, 0.16, 0.3)
    k.box('plaster', wall, 0, 2.74, 3.92, 2, 0.48, 0.16)
    wood(0, 2.88, 4.84, 10.52, 0.16, 0.19)
    k.gable('slate', roof, 0, 3.46, 0, 10, 8, 2.15, { wall, eave: 1.08, end: 0.68, trim: walnut })
    for (let i = -12; i <= 12; i++) wood(i * 0.45, 2.8, 4.57, 0.074, 0.096, 1.01, pine)
    for (const v of [-1, 1]) {
      for (let i = -18; i <= 18; i++)
        k.box('tile', roof, i * 0.307, 4.39, v * 2.54, 0.07, 0.08, 5.76, {
          rx: v * Math.atan(2.15 / 4),
        })
      wood(0, 2.85, v * 5.09, 11.4, 0.145, 0.14, walnut)
    }
    wood(0, 2.63, 4.29, 2.6, 0.06, 0.06)
    for (let i = -2; i <= 2; i++) {
      k.box('cloth', cloth, i * 0.474, 2.11, 4.29, 0.46, 0.54, 0.024)
      k.box('cloth', 0xeedbb0, i * 0.474, 2.16, 4.307, 0.46, 0.021, 0.009)
    }
    for (const s of [-1, 1]) {
      wood(s * 1.4, 2.59, 4.84, 0.025, 0.31, 0.025)
      lantern(k, s * 1.4, 2, 4.84)
    }
    for (let i = 0; i < 5; i++)
      for (let j = 0; j < 7; j++) {
        k.box('cloth', 0xb6a778, (i - 2) * 1.88, 0.31, (j - 3) * 1.04, 1.85, 0.038, 1.015)
      }
    for (let i = -2; i <= 2; i++) wood(i * 1.96, 3.08, 0, 0.16, 0.23, 8.1)
    wood(0, 3.32, 0, 9.9, 0.09, 7.9)
    const [tx, tz, w, d] = furniture[0]
    wood(tx, 0.69, tz, w, 0.09, d, pine)
    for (const s of [-1, 1])
      for (const e of [-1, 1]) wood(tx + s * 0.97, 0.34, tz + e * 0.5, 0.09, 0.36, 0.09)
    for (const s of [-1, 1]) {
      k.box('cloth', cloth, tx, 0.35, tz + s * 1.05, 0.7, 0.105, 0.59)
      k.lathe(
        'plain',
        0xe9e1cf,
        tx,
        0.78,
        tz + s * 0.33,
        [
          [0.05, 0],
          [0.073, 0.12],
          [0.062, 0.12],
          [0.055, 0.03],
        ],
        12,
      )
    }
    k.lathe(
      'metal',
      walnut,
      tx + 0.45,
      0.78,
      tz,
      [
        [0.13, 0],
        [0.19, 0.12],
        [0.12, 0.22],
        [0, 0.24],
      ],
      16,
    )
    wood(3.8, 0.34, -3.32, 1.8, 1.3, 0.8)
    for (let i = 0; i < 4; i++) {
      wood(3.8, 0.37 + i * 0.31, -2.9, 1.71, 0.28, 0.05, pine)
      k.box('metal', walnut, 3.8, 0.49 + i * 0.31, -2.85, 0.3, 0.043, 0.06)
    }
    wood(0, 0.02, 5.35, 2, 0.14, 0.7)
    wood(0, 0.16, 5.12, 2, 0.14, 0.28)
  })
}
