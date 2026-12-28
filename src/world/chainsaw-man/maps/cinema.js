// A two-colour ticket hall and a layered, camera-facing program card.
// The drawing shares the building's static vertex buffer and sign atlas.
const ink = 0x141925,
  wine = 0x611527,
  brass = 0xc58a48

export function ticketWindows({ wall, box, sign, lamp }, front) {
  for (const s of [-1, 1]) {
    const x = s * 4.53,
      z = front + 0.83
    wall(x, 0, z, 2.38, 3.23, 1.02, wine, 'timber')
    box(x, 0.94, z + 0.52, 2.26, 1.58, 0.06, brass)
    lamp(x, 1, z + 0.56, 2.12, 1.46, 0.035, 0x965539)
    for (const side of [-1, 1]) {
      box(x + side * 0.68, 1, z + 0.61, 0.064, 1.49, 0.084, ink)
      lamp(x + side * 1.12, 0.22, z + 0.54, 0.034, 0.54, 0.062)
    }
    box(x, 0.9, z + 0.61, 2.43, 0.116, 0.52, brass)
    box(x, 1.017, z + 0.596, 0.6, 0.22, 0.062, ink)
    for (let j = -3; j <= 3; j++)
      box(x, 1.72 + j * 0.041, z + 0.59, 0.31 - Math.abs(j) * 0.047, 0.023, 0.032, ink)
    sign(
      x,
      2.84,
      z + 0.531,
      2.16,
      0.54,
      s < 0 ? '切 符 売 場' : '前 売 券',
      s < 0 ? 'TICKETS   /   ¥ 1,200' : 'ADVANCE   /   21:40',
      brass,
    )
  }
}

export function auditorium({ wall, box, lamp, sign, pillar, seat, kit }, back, width) {
  box(0, 0.031, 0, width - 0.74, 0.012, 19.42, 0x311f31, 'cloth')
  for (const s of [-1, 1]) {
    box(s * 1.28, 0.044, 0, 0.044, 0.009, 19.3, brass)
    for (let row = 0; row < 5; row++) {
      const z = -3.9 + row * 2.22
      for (let i = 0; i < 6; i++) {
        const x = s * (2 + i * 1.42)
        seat(x, z, wine)
        box(x, 0.5, z + 0.478, 0.96, 0.459, 0.053, ink, 'cloth')
        box(x, 0.75, z + 0.51, 0.19, 0.081, 0.025, brass)
      }
      lamp(s * 1.51, 0.17, z + 0.48, 0.12, 0.055, 0.04)
      const edge = s * (width / 2 - 0.44)
      box(edge, 0, z, 0.19, 4.5, 0.69, wine, 'cloth')
      lamp(edge - s * 0.11, 1.9, z, 0.11, 0.65, 0.31)
      for (const y of [1.86, 2.55]) box(edge - s * 0.12, y, z, 0.14, 0.05, 0.4, brass)
    }
    for (let i = 0; i < 6; i++) pillar(s * (7.85 + i * 0.61), 0, back, 0.5, 4.48, wine, 'cloth')
  }
  wall(0, 0, back - 0.009, 23.15, 0.39, 0.47, ink, 'timber')
  box(0, 0.28, back + 0.239, 23, 0.048, 0.035, brass)
  wall(0, 0.39, back, 15, 3.84, 0.28, ink)
  for (const s of [-1, 1]) wall(s * 9.39, 0, back - 0.105, 4.03, 4.48, 0.47, wine, 'cloth')
  box(0, 4.08, back + 0.22, 15.76, 0.39, 0.38, wine, 'cloth')
  // A stylised sunset behind the elevated commuter train.
  const z = back + 0.17
  lamp(0, 0.62, z, 14.54, 3.29, 0.09, 0xdd673c)
  const sun = Array.from({ length: 36 }, (_, j) => {
    const a = (Math.PI * j) / 18
    return [3.36 + 1.24 * Math.cos(a), 2.49 + 1.24 * Math.sin(a), z + 0.068]
  })
  kit?.face('daylight', 0xffd989, sun)
  for (let i = -14; i <= 14; i++) {
    const h = 0.42 + ((i * i + 3) % 13) * 0.066
    box(i * 0.5, 0.62, z + 0.086, 0.496, h, 0.014, 0x572a38)
  }
  box(0, 1.53, z + 0.11, 14.54, 0.14, 0.016, ink)
  for (let i = -4; i <= 4; i++) box(i * 1.66, 0.62, z + 0.11, 0.16, 0.91, 0.016, ink)
  for (let j = 0; j < 4; j++) {
    const x = 0.59 + j * 1.65
    box(x, 1.67, z + 0.11, 1.59, 0.43, 0.018, ink)
    for (let i = -2; i <= 2; i++) lamp(x + i * 0.29, 1.83, z + 0.13, 0.192, 0.16, 0.013)
  }
  sign(-3.47, 2.79, z + 0.15, 5.56, 1.18, '最 終 電 車', 'THE LAST EXPRESS    /    35 mm', brass)
}
