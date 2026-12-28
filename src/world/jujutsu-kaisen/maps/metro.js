const iron = 0x23273b,
  porcelain = 0xc2c8c7,
  scarlet = 0xc6223c

// A clock and station mark built from metal and glass.
function clock(k, x, y, z) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    k.box('metal', iron, x + 1.08 * Math.sin(a), y + 1.08 * Math.cos(a), z, 0.106, 0.21, 0.1, {
      rz: -a,
    })
  }
  k.box('metal', iron, x, y, z + 0.02, 0.09, 0.89, 0.09)
  k.box('metal', iron, x - 0.32, y, z + 0.02, 0.68, 0.092, 0.09)
}
export function platform(k, x, z) {
  k.at(x, 0, z, 0, () => {
    k.box('paving', 0xa6a398, 0, -0.12, 2.5, 28, 0.14, 7)
    k.box('paving', 0xa6a398, 3.25, -0.12, -3.5, 21.5, 0.14, 5)
    k.box('paving', 0xa6a398, -13.25, -0.12, -3.5, 1.5, 0.14, 5)
    k.box('metal', 0x515768, -10, 0, -5.9, 7.3, 4, 0.2, { base: true })
    for (const u of [-12.61, -7.39]) {
      k.box('metal', iron, u, 0, -3.5, 0.16, 1.15, 5)
      k.box('daylight', 0xffdc67, u, 1.15, -3.5, 0.17, 0.042, 5)
    }
    k.box('metal', iron, -10, 3.06, -0.64, 5.1, 0.76, 0.22, { base: true })
    k.sign(-10, 3.42, -0.52, 5.05, 0.7, '↓   地下鉄   SUBWAY', 'B1 — B5  •  Shibuya', 0xffc23a)
    k.sign(-5, 2.47, 5.77, 3.36, 0.61, '地下鉄   ←   SUBWAY', 'B5', 0xffc23a, Math.PI)
    k.sign(-6, 2.45, 6.48, 4.3, 0.8, '←   地下鉄   Subway', 'B1 — B5', 0xffc23a)
    k.box('plain', 0xffbb36, -5, 0.024, 3.6, 10, 0.018, 0.31)
    k.box('plain', 0xffbb36, -10, 0.023, 1.23, 0.31, 0.018, 4.72)

    k.box('plaster', porcelain, 0, 4, 0, 28, 5, 12, { base: true })
    k.box('metal', iron, 0, 8.98, 0, 29, 0.38, 13, { base: true })
    k.box('metal', iron, 0, 3.64, 6.6, 29, 0.48, 2.4, { base: true })
    k.box('metal', 0x23353c, 0, 4.2, 6.03, 28, 4.3, 0.13)
    k.box('plain', 0xffffff, 0, 4.46, 6.15, 3.76, 3.76, 0.13)
    clock(k, 0, 6.24, 6.27)
    k.box('metal', 0x1d3741, 0, 2.73, 7, 6, 0.88, 0.32, { base: true })
    for (const side of [-1, 1]) {
      k.box('plaster', porcelain, side * 13.8, 0, 0, 0.4, 4, 12)
      k.box('metal', iron, side * 8.5, 0, 6, 11, 3.72, 0.48)
      for (let i = 0; i < 6; i++) {
        const u = side * (4 + i * 1.62)
        k.box('metal', 0x77a5ab, u, 0.38, 6.28, 1.53, 2.78, 0.1)
        k.box('glass', 0xffb274, u, 3.24, 6.28, 1.53, 0.23, 0.1)
        k.box('metal', 0x75969d, u, 4.45, 6.15, 1.48, 3.72, 0.1)
        k.box('metal', iron, u, 6.24, 6.22, 1.5, 0.11, 0.08)
      }
      for (const y of [0.15, 2.48, 3.52])
        k.box('metal', scarlet, side * 8.5, y, 6.36, 11, 0.093, 0.08)
      for (const y of [0.02, 3.56]) k.box('metal', iron, side * 6, y, 1, 0.8, 0.42, 0.8)
      k.box('ashlar', porcelain, side * 6, 0, 1, 0.6, 4, 0.6)
      k.box('metal', scarlet, side * 6, 1.8, 1, 0.64, 0.29, 0.64)
      k.box('glass', 0xe0f5ff, 0, 3.87, 1 + side * 2.62, 27, 0.13, 0.19, { base: true })
    }
    // Suspended wayfinding arrow with inset lights.
    k.box('glass', 0xffda53, -1.98, 2.81, 7.19, 0.73, 0.73, 0.075)
    for (const s of [-1, 1])
      k.box('metal', iron, -1.98 + s * 0.105, 3.27, 7.245, 0.073, 0.37, 0.08, { rz: s * 0.8 })
    k.sign(0.34, 3.14, 7.192, 4.2, 0.76, '渋谷駅   SHIBUYA', '← Subway   /   Trains →', 0xdd3842)
    k.box('metal', iron, 3.25, 0, -5.82, 21.5, 4, 0.32)
    k.box('metal', 0x96a2b0, 3.3, 0.08, -4.45, 20.9, 3.18, 2.9)
    for (const h of [0.61, 2.64]) k.box('metal', scarlet, 3.3, h, -2.98, 20.9, 0.17, 0.12)
    for (let i = -1; i <= 3; i++) {
      const u = i * 3.82
      for (const s of [-1, 1]) {
        k.box('metal', iron, u + s * 0.945, 0.16, -2.93, 1.85, 2.42, 0.08)
        k.box('metal', porcelain, u + s * 0.945, 0.22, -2.87, 1.76, 2.31, 0.08)
        k.box('metal', 0x213243, u + s * 0.945, 1.18, -2.8, 1.36, 1.11, 0.08)
      }
      k.box('glass', 0xf9f3dd, u, 3.46, -2.42, 3.17, 0.1, 0.32, { base: true })
    }
    k.box('plain', 0xe5ac25, 3.35, 0.021, -1.77, 20.8, 0.018, 0.45)
    for (let i = -26; i <= 51; i++)
      k.box('plain', 0xffd571, i * 0.26, 0.04, -1.77, 0.14, 0.014, 0.34)
  })
}
export function signal(k, x, z, side) {
  k.at(x, 0, z, side === 1 ? Math.PI : 0, () => {
    k.lathe(
      'metal',
      iron,
      0,
      0,
      0,
      [
        [0.16, 0],
        [0.16, 0.6],
        [0.092, 0.7],
        [0.09, 5.4],
      ],
      10,
    )
    k.box('metal', iron, 1.35, 4.88, 0, 2.82, 0.12, 0.12, { base: true })
    k.box('metal', iron, 2.45, 4.35, 0, 1.86, 0.79, 0.46, { base: true })
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++) {
        k.box(
          'glass',
          i === 0 ? 0xff3d24 : 0x111c21,
          1.91 + i * 0.54,
          4.55,
          s * 0.26,
          0.4,
          0.4,
          0.1,
        )
      }
  })
}
// Great glazed span between the two commercial blocks above the station.
// End bearings sit inside the two tower footprints, keeping the street clear.
export function concourse(k) {
  k.at(102, 0, -25, 0, () => {
    for (const y of [10.41, 15.37]) {
      k.box('metal', iron, 0, y, 0, 35.4, 0.44, 5.25, { base: true })
      k.box('metal', porcelain, 0, y + 0.28, 0, 35.4, 0.18, 5.58, { base: true })
    }
    for (let i = -8; i <= 8; i++) {
      const u = i * 2
      for (const s of [-1, 1]) {
        k.box('metal', i % 4 ? 0x326085 : 0x456888, u, 10.87, s * 2.38, 1.98, 4.52, 0.16)
        k.box('metal', iron, u - 1, 10.88, s * 2.49, 0.085, 4.49, 0.18)
        k.box('glass', 0xffcf92, u, 11.16, s * 2.48, 1.93, 0.36, 0.084)
        k.box('metal', porcelain, u, 10.88, s * 2.54, 0.11, 4.86, 0.089, {
          rz: i % 2 ? 0.41 : -0.41,
          base: true,
        })
      }
      k.box('metal', iron, u, 10.14, 0, 0.14, 0.28, 5.14, { base: true })
    }
    for (const a of [0, Math.PI])
      k.at(0, 0, 0, a, () => {
        k.box('metal', iron, 0, 11.63, 2.66, 13.7, 2.92, 0.36)
        k.sign(
          0,
          13.08,
          2.86,
          13.54,
          2.84,
          '渋谷   SHIBUYA',
          '駅前広場   /   STATION SQUARE',
          0xff534d,
        )
      })
  })
}
const banners = [
  ['星空劇場', 'SKY THEATRE', 0xf86674],
  ['青空書店', 'BOOKS   /   B1', 0x2cd2e1],
  ['音楽市場', 'RECORDS   6F', 0xc793ff],
  ['珈琲時間', 'COFFEE   02', 0xf9ad50],
  ['写真工房', 'CAMERA   3F', 0x8cdfae],
  ['夜食横丁', 'DINING   8F', 0xff893d],
]
export function billboard(k, x, z, len, v, h, side, s) {
  const i = Math.abs(Math.floor(x * 1.3 + z + side * 2 + s)) % banners.length
  const [jp, en, tint] = banners[i]
  const u = -len * 0.31
  k.box('metal', iron, u, 3.48, v + 0.3, 2.21, 8.7, 0.57)
  for (let j = 0; j < 4; j++) {
    k.sign(u, 11.08 - j * 2.12, v + 0.604, 2.06, 2.11, jp[j], '', tint)
  }
  for (const a of [-1, 1]) k.box('glass', tint, u + a * 1.09, 3.57, v + 0.6, 0.08, 8.51, 0.08)
  const w = len * 0.57
  k.box('metal', iron, len * 0.13, 3.83, v + 0.24, w + 0.21, 1.47, 0.35)
  k.sign(len * 0.13, 4.56, v + 0.427, w, 1.39, en, '', tint)
  if (x < 68 || Math.abs(z) > 33 || h < 15) return
  const y = Math.min(h - 4.43, 12.17)
  k.box('metal', iron, len * 0.12, y - 3.17, v + 0.35, w + 0.34, 6.42, 0.48)
  k.box('daylight', tint, len * 0.12, y - 3.04, v + 0.616, w, 6.16, 0.06)
  for (let j = 0; j < 15; j++) {
    const a = (j * Math.PI) / 7.5
    k.box(
      'glass',
      j % 3 ? 0xffcc99 : tint,
      len * 0.12 + 2.37 * Math.cos(a),
      y - 0.74 + 2.37 * Math.sin(a),
      v + 0.67,
      0.22,
      1.21,
      0.1,
      { rz: a },
    )
  }
  k.sign(len * 0.12, y, v + 0.78, w - 0.18, 2.32, jp, en, tint)
  for (let j = 0; j < 4; j++) {
    const px = len * 0.12 + w * (j - 1.5) * 0.27
    k.box('metal', iron, px, y + 3.23, v + 0.81, 0.08, 0.08, 1.24, { base: true })
    k.box('glass', 0xffe3a5, px, y + 3.12, v + 1.4, 0.48, 0.16, 0.22, { base: true })
  }
}
