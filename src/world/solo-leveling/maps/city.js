import { put, solid, rng, gates, hanBridges, deckHeight } from './plan.js'
import { vehicle } from './vehicle.js'
const { PI } = Math
const steel = 0x273044,
  gold = 0xeeb061,
  stone = 0x9eabbc,
  cyan = 0x62dffb,
  white = 0xdde7ed
const base = { base: true }
const offices = [
  [-22, -22, '헌터 협회', 'HUNTERS ASSOCIATION', cyan],
  [22, -22, '서울 종합병원', 'SEOUL GENERAL', 0x6ef3bd],
  [-66, -66, '헌터스 길드', 'HUNTERS GUILD', gold],
  [66, 22, '야시장', 'NIGHT MARKET', 0xff6287],
  [-66, 66, '한강 아파트', 'RIVERSIDE RESIDENCES', 0xad97ff],
  [66, -66, '합정역', 'HAPJEONG STATION', 0x68e4af],
]
const shops = [
  ['약국', 'PHARMACY'],
  ['서점', 'BOOKS'],
  ['카페', 'COFFEE'],
  ['분식', 'DINER'],
  ['편의점', '24 HOURS'],
  ['노래방', 'KARAOKE'],
  ['미용실', 'HAIR'],
  ['호텔', 'HOTEL'],
]
function skyline(k, w, d, h, accent, name) {
  k.box('glass', 0x546482, 0, 5, 0, w, h - 5, d, base)
  for (const s of [-1, 1]) {
    for (const turn of [0, 1])
      k.at(0, 0, 0, (turn * PI) / 2 + (s < 0 ? PI : 0), () => {
        const v = (turn ? w : d) / 2,
          u = turn ? d : w
        k.box('metal', steel, 0, 4.65, v + 0.14, u + 0.34, 0.5, 0.67, base)
        for (const edge of [-1, 1]) {
          k.box('metal', stone, edge * (u / 2 - 0.36), 5, v, 0.68, h - 4, 0.47)
          k.box('daylight', accent, edge * (u / 2 - 0.82), 5, v + 0.08, 0.08, h - 5, 0.12)
        }
        for (let y = 17; y < h - 1; y += 15)
          k.box('metal', steel, 0, y, v + 0.14, u, 0.4, 0.49, base)
        if (turn === 0) {
          k.box('metal', steel, 0, h - 4, v + 0.1, 11, 3, 0.24)
          k.sign(0, h - 2.5, v + 0.26, 10.73, 2.84, name[0], name[1], accent)
        }
      })
  }
  k.box('metal', steel, 0, h, 0, w + 0.45, 0.47, d + 0.45)
  k.box('metal', 0x536379, 0, h + 0.47, 0, w * 0.52, 2.9, d * 0.45)
  for (const s of [-1, 1]) {
    k.box('metal', steel, s * w * 0.31, h + 0.46, -2, 0.14, 5, 0.14)
    k.box('daylight', 0xff342b, s * w * 0.31, h + 5.45, -2, 0.26, 0.41, 0.26)
  }
}
function roof(x, z, w, d, h) {
  solid(x, z, w + 0.45, d + 0.45, h + 0.47, h)
  solid(x, z, w * 0.52, d * 0.45, h + 3.37, h + 0.47)
  for (const s of [-1, 1]) solid(x + s * w * 0.31, z - 2, 0.26, 0.26, h + 5.86, h + 0.46)
}
// Street-facing fittings share the tower batch and leave a four metre aisle.
function entrance(k, i, accent) {
  const labels = [
    ['접수', 'REGISTRATION'],
    ['응급실', 'EMERGENCY'],
    ['임무', 'MISSIONS'],
    ['영업중', 'OPEN'],
    ['101동', 'LOBBY'],
    ['2호선', 'LINE 2'],
  ]
  k.box('metal', steel, 0, 0.003, 15.23, 4.28, 0.022, 2.39)
  for (let j = -8; j <= 8; j++)
    k.box('metal', 0x8091a1, j * 0.234, 0.025, 15.23, 0.035, 0.012, 2.23)
  for (const s of [-1, 1]) {
    k.box('metal', 0x526375, s * 2.15, 0, 14.23, 0.21, 4.27, 0.52)
    k.box('daylight', white, s * 2.15, 0.14, 14.51, 0.042, 3.72, 0.04)
    k.box('metal', steel, s * 3.73, 1.26, 14.13, 2.4, 1.01, 0.14)
    k.sign(s * 3.73, 1.77, 14.21, 2.29, 0.97, ...labels[i], accent)
    k.box('daylight', white, s * 3.5, 4.17, 16.12, 6.73, 0.085, 0.16, base)
    // Recessed strips in the side glazing and a sill over the service grilles.
    for (let j = 0; j < 4; j++) {
      k.box('metal', 0x8294ae, s * (8 + j * 2.18), 1.06, 14.081, 0.066, 2.73, 0.05)
      k.box('daylight', accent, s * (8 + j * 2.18), 3.68, 14.126, 1.93, 0.059, 0.068)
    }
    for (let j = 0; j < 3; j++)
      k.box('metal', 0x526677, s * 9, 0.12 + 0.096 * j, 14.08, 13.63, 0.03, 0.12)
    const u = s * 6
    if (i === 1) {
      k.box('metal', white, u, 1.17, 14.26, 1.66, 1.66, 0.31)
      k.box('daylight', 0xf62235, u, 1.35, 14.44, 0.44, 1.3, 0.08)
      k.box('daylight', 0xf62235, u, 1.78, 14.44, 1.3, 0.44, 0.09)
    } else if (i === 3) {
      for (let j = 0; j < 4; j++) {
        const a = s * (3.5 + 0.95 * j)
        k.box('metal', steel, a, 3.59, 15.47, 0.041, 0.68, 0.04)
        k.lathe(
          'daylight',
          j % 2 ? 0xff7933 : 0xff3247,
          a,
          2.93,
          15.47,
          [
            [0, 0],
            [0.18, 0.04],
            [0.304, 0.21],
            [0.304, 0.62],
            [0.17, 0.77],
            [0, 0.77],
          ],
          8,
        )
        for (const y of [2.93, 3.64]) k.box('metal', steel, a, y, 15.47, 0.39, 0.084, 0.39, base)
      }
    } else if (i === 5) {
      k.box('metal', 0x257360, u, 0, 14.35, 1.48, 3.62, 0.6)
      k.sign(u, 2.67, 14.67, 1.32, 1.51, '2', '', accent)
      k.sign(u, 1.27, 14.67, 1.39, 0.83, '합정', 'HAPJEONG', accent)
    } else if (i === 4) {
      for (let j = 0; j <= 8; j++)
        k.box('timber', 0x996748, s * (5.3 + j * 0.19), 0, 14.25, 0.097, 4.26, 0.28)
    } else {
      k.box('metal', steel, u, 0, 14.22, 1.66, 4.26, 0.32)
      k.at(
        u,
        2.34,
        14.42,
        0,
        () => {
          k.box('daylight', accent, 0, -0.548, 0, 1.096, 1.096, 0.093)
          k.box('metal', steel, 0, -0.444, 0.05, 0.888, 0.888, 0.08)
          k.box('daylight', accent, 0, -0.27, 0.1, 0.54, 0.54, 0.07)
        },
        0,
        PI / 4,
      )
    }
  }
}
function hall([x, z, jp, name, accent], i) {
  const w = 32,
    d = 28
  const h = [61, 33, 45, 5.24, 38, 17][i]
  solid(x, z - 13.75, w, 0.5, 5)
  solid(x, z, w, d, h, 5)
  if (i !== 3) roof(x, z, w, d, h)
  solid(x, z + 15.2, 14, 3, 4.68, 4.26)
  solid(x, z + 14.49, 13, 0.31, 7.3, 4.6)
  for (let n = -4; n <= 4; n++) solid(x + n * 3.35, z, 0.21, d, 5, 4.7)
  for (const s of [-1, 1]) {
    if (i !== 3) solid(x + s * 6, z + 14.28, 1.76, 0.59, 4.26)
    else solid(x + s * 4.92, z + 15.47, 3.47, 0.61, 4.26, 2.93)
    solid(x + 15.75 * s, z, 0.5, d, 5)
    solid(x + 9 * s, z + 13.78, 14, 0.44, 5)
  }
  put(x, z, (k) => {
    entrance(k, i, accent)
    if (i !== 3) skyline(k, w, d, h, accent, [jp, name])
    else k.box('metal', steel, 0, 5, 0, w, 0.24, d, base)
    k.box('paving', 0x69788f, 0, -0.08, 0, w, 0.11, d)
    k.box('plaster', 0x8595a6, 0, 0, -13.75, w, 5, 0.5)
    k.box('metal', steel, 0, 1.88, -13.4, 11, 2.29, 0.18)
    k.sign(0, 3, -13.29, 10.9, 2.17, jp, name, accent)
    for (let n = -4; n <= 4; n++) {
      k.box('metal', steel, n * 3.35, 4.76, 0, 0.21, 0.24, d, base)
      k.box('daylight', white, n * 3.35, 4.7, 0, 0.165, 0.07, d - 1, base)
    }
    for (const s of [-1, 1]) {
      k.box('plaster', 0x93a2b0, 15.75 * s, 0, 0, 0.5, 5, d)
      k.box('metal', steel, 9 * s, 0, 13.78, 14, 5, 0.44)
      for (let j = 0; j < 5; j++) {
        k.box('metal', 0x52718b, (3.4 + j * 2.8) * s, 0.41, 14.02, 2.64, 3.5, 0.08)
        k.box('daylight', accent, (3.4 + j * 2.8) * s, 0.94, 14.075, 2.63, 0.056, 0.05)
        k.box('timber', 0x6f4637, 15.39 * s, 0.1, 5 * j - 10, 0.22, 4.51, 0.39)
      }
      k.box('daylight', accent, 2 * s, 0, 14, 0.09, 4.6, 0.15)
      k.box('metal', steel, s * 5, 3.87, 15, 0.12, 0.44, 2.43, base)
    }
    k.box('metal', steel, 0, 4.26, 15.2, 14, 0.42, 3, base)
    k.box('daylight', accent, 0, 4.28, 16.726, 13.9, 0.085, 0.066)
    k.box('metal', steel, 0, 4.6, 14.49, 13, 2.7, 0.31, base)
    k.sign(0, 5.96, 14.66, 12.84, 2.5, jp, name, accent)
  })
  for (const s of [-1, 1])
    for (let j = 0; j < 3; j++) {
      const a = x + s * 8,
        b = z + 7 - j * 7
      const bed = i === 1,
        ticket = i === 5,
        shop = i === 3
      solid(
        a,
        b,
        bed ? 5 : ticket ? 6.4 : 8,
        bed ? 3 : ticket ? 1.3 : 2.4,
        shop ? 3.35 : ticket ? 2.82 : 1.48,
      )
      put(a, b, (k) => {
        if (bed) {
          for (const e of [-1, 1])
            for (const f of [-1, 1])
              k.box('metal', steel, 2.13 * e, 0.03, 1.24 * f, 0.13, 0.62, 0.13)
          k.box('plain', white, 0, 0.6, 0, 5, 0.41, 3)
          k.box('cloth', 0x35767d, 0.52, 1.01, 0, 3.76, 0.13, 3)
          k.box('cloth', white, -1.86, 1.015, 0, 0.95, 0.22, 2.55)
          k.box('metal', steel, -2.35, 1.01, 0, 0.09, 0.51, 2.98)
        } else if (ticket) {
          for (let q = -1; q <= 1; q++) {
            k.box('metal', steel, q * 2.16, 0.03, 0, 2.09, 2.77, 1.28)
            k.box('daylight', cyan, q * 2.16, 1.23, 0.66, 1.35, 0.77, 0.04)
            k.box('metal', 0x889aaa, q * 2.16, 0.78, 0.73, 1.38, 0.32, 0.23)
            k.box('metal', 0x111329, q * 2.16, 0.89, 0.86, 0.76, 0.086, 0.04)
          }
        } else {
          k.box('timber', 0x613f32, 0, 0.03, 0, 7.84, 0.98, 2.25)
          k.box('metal', stone, 0, 0.99, 0, 8, 0.12, 2.4)
          k.box('daylight', accent, 0, 0.86, 1.138, 7.72, 0.052, 0.046)
          if (shop) {
            for (const q of [-1, 1]) k.box('metal', steel, q * 3.8, 1.11, 0, 0.11, 1.98, 0.14)
            for (let q = -5; q <= 5; q++)
              k.box('cloth', q % 2 ? accent : white, q * 0.72, 3, 0, 0.716, 0.25, 2.57, base)
            for (let q = -6; q <= 6; q++)
              for (let a = 0; a < 3; a++)
                k.lathe(
                  'plain',
                  [0xd86047, 0xe5a333, 0x98c953][a],
                  q * 0.52,
                  1.11,
                  a * 0.53 - 0.54,
                  [
                    [0.12, 0],
                    [0.23, 0.13],
                    [0.15, 0.31],
                    [0, 0.36],
                  ],
                  6,
                )
          } else
            for (const q of [-1, 1]) {
              k.box('metal', steel, q * 2, 1.11, 0, 0.12, 0.48, 0.1)
              k.box('metal', 0x141929, q * 2, 1.34, 0, 1.07, 0.61, 0.11)
              k.box('daylight', accent, q * 2, 1.39, -0.06, 0.93, 0.5, 0.02)
            }
        }
      })
    }
}
offices.forEach(hall)
for (const s of [-1, 1])
  for (let i = 0; i < 4; i++)
    for (let j = -4; j <= 3; j++) {
      const x = s * (22 + 44 * i),
        z = 22 + j * 44
      if (z === 110 || offices.some((o) => o[0] === x && o[1] === z) || (z === -110 && i === 0))
        continue
      const h = 17 + Math.floor(rng() * 18) * 3,
        w = 24 + rng() * 7,
        d = 24 + rng() * 6
      const accent = [0x82bbff, 0xe8ae64, 0xff4873, 0x77e4c3][Math.floor(4 * rng())]
      const name = shops[Math.floor(8 * rng())]
      solid(x, z, w, d, h)
      roof(x, z, w, d, h)
      put(x, z, (k) => {
        skyline(k, w, d, h, accent, name)
        k.box('metal', steel, 0, -0.13, 0, w, 5.13, d)
        for (const turn of [0, (-s * PI) / 2])
          k.at(0, 0, 0, turn, () => {
            const u = turn ? d : w,
              v = (turn ? w : d) / 2
            for (let p = -3; p <= 3; p++) {
              k.box('metal', 0x3d5267, (p * u) / 7, 0.17, v + 0.024, u / 7 - 0.15, 3.04, 0.09)
              k.box(
                'daylight',
                p % 2 ? accent : gold,
                (p * u) / 7,
                2.74,
                v + 0.079,
                u / 7 - 0.31,
                0.13,
                0.05,
              )
            }
            k.box('metal', steel, 0, 3.08, v + 0.54, u, 1.42, 1.15, base)
            for (let p = -1; p <= 1; p++)
              k.sign(
                (p * u) / 3,
                3.79,
                v + 1.13,
                u / 3 - 0.24,
                1.37,
                p ? name[0] : name[1],
                '',
                accent,
              )
            k.box('metal', steel, -u * 0.35, 5, v + 0.74, 1.91, 7.74, 1.31, base)
            for (let a = 0; a < 4; a++)
              k.sign(
                -u * 0.35,
                11.73 - a * 1.88,
                v + 1.42,
                1.84,
                1.82,
                (name[0] + '서울')[a] || '가',
                '',
                accent,
              )
          })
      })
    }
for (let i = -3; i <= 3; i++) {
  const n = i * 44
  for (const s of [-1, 1]) {
    for (let j = -7; j <= 7; j++) {
      const p = j * 23
      if (Math.abs(p - 110) > 16 && !(n === 0 && j === 1))
        put(n, p, (k) => k.box('plain', gold, s * 0.136, 0.007, 0, 0.076, 0.012, 3))
      if (n !== 88 || s === -1)
        put(p, n, (k) => k.box('plain', 0xbebfb8, 0, 0.008, s * 0.145, 3.42, 0.012, 0.08))
    }
    for (let j = -3; j <= 3; j++) {
      const p = j * 44
      put(p, n, (k) => {
        for (let a = -5; a <= 5; a++) {
          k.box('plain', 0xe2e6ed, a * 0.82, 0.021, s * 6.1, 0.43, 0.009, 2.57)
          k.box('plain', 0xe2e6ed, s * 6.1, 0.021, a * 0.82, 2.57, 0.009, 0.43)
        }
      })
      const a = p + s * 5.37,
        b = n + s * 9.07
      if (n === 88 && s === 1) continue
      if (gates.some(([u, v]) => Math.abs(a - u) < 7 && Math.abs(b - v) < 0.85)) continue
      solid(a, b, 0.28, 0.28, 6)
      put(a, b, (k) => {
        k.lathe(
          'metal',
          steel,
          0,
          0,
          0,
          [
            [0.21, 0],
            [0.21, 0.64],
            [0.094, 0.85],
            [0.075, 6],
          ],
          8,
        )
        k.box('metal', steel, -s * 1.11, 5.9, 0, 2.38, 0.14, 0.22, base)
        k.box('daylight', gold, -s * 2, 5.8, 0, 0.87, 0.12, 0.3, base)
        k.box('metal', steel, 0, 2.81, 0, 0.91, 1.23, 0.22)
        k.sign(0, 3.47, 0.132, 0.9, 1.17, String(j + 5) + (i + 4), '', cyan)
      })
    }
  }
}
for (const x of hanBridges) {
  for (const side of [-1, 1])
    for (const end of [-1, 1]) solid(x + side * 4.35, 110 + end * 5.45, 0.94, 1.08, 0.92)
  put(x, 110, (k) => {
    for (const [start, end] of [
      [-16, -6],
      [-6, 6],
      [6, 16],
    ]) {
      const a = deckHeight(start + 110),
        b = deckHeight(end + 110)
      // Sheared prisms have vertical ends so no kerb or beam opens up
      // at a kink. Top and underside use exactly the collision profile.
      function run(skin, color, u, width, low, high) {
        const l = u - width / 2,
          r = u + width / 2
        const p = [
          [l, a + low, start],
          [l, b + low, end],
          [r, b + low, end],
          [r, a + low, start],
        ]
        const q = p.map(([x, y, z]) => [x, y + high - low, z])
        k.face(skin, color, q)
        k.face(skin, color, [...p].reverse())
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4
          if (i % 2 && (i === 1 ? end !== 16 : start !== -16)) continue
          k.face(skin, color, [p[i], p[j], q[j], q[i]])
        }
      }
      run('metal', 0x464758, 0, 12, -0.52, 0)
      for (const side of [-1, 1]) {
        run('metal', 0xb25a3e, side * 6, 0.08, -0.49, -0.06)
        run('plain', gold, side * 4.65, 0.102, 0, 0.013)
        run('metal', stone, side * 5.82, 0.16, 0.47, 0.57)
        run('metal', stone, side * 5.82, 0.16, 1.16, 1.26)
        run('daylight', cyan, side * 5.82, 0.08, 1.26, 1.31)
      }
    }
    for (const s of [-1, 1]) {
      for (let j = -8; j <= 8; j++) {
        const z = j * 1.98
        k.box('metal', steel, s * 5.82, deckHeight(z + 110) - 0.018, z, 0.18, 1.26, 0.18)
      }
      for (const end of [-1, 1]) {
        k.box('ashlar', stone, s * 4.35, -4.2, end * 5.45, 0.94, 5.12, 1.08)
        k.box('metal', steel, s * 4.35, 0.46, end * 5.45, 1.38, 0.46, 1.1, base)
        k.box('metal', gold, s * 4.35, -0.46, end * 5.45, 0.99, 0.154, 1.13, base)
      }
    }
  })
}
solid(0, -115, 12, 12, 7)
solid(0, -115, 8, 8, 61, 7)
solid(0, -115, 20, 20, 80, 61)
solid(0, -115, 3, 3, 108, 80)
put(0, -115, (k) => {
  k.lathe(
    'metal',
    stone,
    0,
    0,
    0,
    [
      [6, 0],
      [4, 7],
      [2, 61],
      [11, 63],
      [11, 65],
      [9, 65.6],
      [9, 74],
      [11, 74.5],
      [11, 76],
      [2, 80],
      [1, 97],
      [0.2, 108],
    ],
    32,
  )
  for (let j = 0; j < 3; j++)
    k.lathe(
      'daylight',
      j === 1 ? gold : cyan,
      0,
      65 + j * 4.38,
      0,
      [
        [10.15, 0],
        [10.15, 0.49],
      ],
      32,
    )
  for (let j = 0; j < 24; j++)
    k.at(0, 0, 0, (j * PI) / 12, () => k.box('metal', steel, 0, 65, 9, 0.23, 9, 0.57))
})

// Evacuation cordons keep a clear 4 m approach to the gate. Lamps and
// striped barricades stop short of each signed entrance.
for (const [u, v] of [
  [0, -6],
  [88, 1],
  [-88, -87],
  [44, 79],
]) {
  for (const s of [-1, 1]) {
    const x = u + 3.73 * s,
      z = v + 10
    solid(x, z, 3.56, 0.6, 1.52)
    put(x, z, (k) => {
      for (const end of [-1, 1]) {
        k.box('metal', steel, end * 1.4, 0, 0, 0.19, 1.32, 0.17)
        k.box('metal', steel, end * 1.4, 0, 0, 0.58, 0.11, 0.65)
        k.lathe(
          'daylight',
          0xff4433,
          end * 1.4,
          1.28,
          0,
          [
            [0.104, 0],
            [0.104, 0.21],
            [0, 0.27],
          ],
          9,
        )
      }
      k.box('metal', 0x18202d, 0, 0.5, 0, 3.54, 0.66, 0.21)
      for (let j = -6; j <= 6; j++)
        k.at(
          j * 0.26,
          0.83,
          0.13,
          0,
          () => k.box('plain', 0xffad25, 0, -0.339, 0, 0.131, 0.684, 0.03),
          0,
          -0.38,
        )
      k.sign(0, 1.44, 0, 1.91, 0.54, '통제 구역', 'RESTRICTED', 0xff5533)
    })
    for (let j = 0; j < 2; j++) {
      const a = u + s * (2.2 + j * 0.86),
        b = v + 12 + j * 2
      solid(a, b, 0.48, 0.48, 0.84)
      put(a, b, (k) => {
        k.box('metal', steel, 0, 0, 0, 0.47, 0.055, 0.47)
        k.lathe(
          'plain',
          0xf05423,
          0,
          0.053,
          0,
          [
            [0.197, 0],
            [0.036, 0.76],
            [0, 0.77],
          ],
          9,
        )
        k.lathe(
          'daylight',
          white,
          0,
          0.27,
          0,
          [
            [0.161, 0],
            [0.135, 0.12],
          ],
          9,
        )
      })
    }
  }
}

// Parked taxis and emergency vans. The chassis, axle and lamp covers are
// merged into their street block to avoid per-vehicle draw calls.
vehicle(-4.34, 17, 0, true, white)
vehicle(4.45, 19, PI, false, 0xd57e27)
vehicle(11, -4.9, 0, true, white)
for (const a of [-132, -88, -44, 44, 88, 132])
  for (const b of [-113, -70, -24, 27, 61]) {
    if (Math.abs(a) === 88 && b === -113) continue
    vehicle(a + 3.61, b, PI, false, [0xc28637, 0xda9135, 0x58617a][Math.abs(a + b) % 3])
  }
