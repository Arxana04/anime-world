import { random } from '../../../shared/terrain-math.js'
import { put, seed, solid } from './plan.js'
const { PI, sin, cos } = Math

// Drooping boughs with a dark lower edge. Adjacent whorls overlap at the
// trunk, but are staggered around it and carry different amounts of snow.
export function spruce(k, h, id) {
  const rng = random(seed + 23 * id)
  const bark = 0x443e4a
  const needles = [0x183440, 0x1c424d, 0x204b50, 0x315865]
  const drifts = [0xc9dded, 0xe1f0fc, 0xb7d2e0, 0xadc5de]
  k.lathe(
    'timber',
    bark,
    0,
    -0.52,
    0,
    [
      [0.42, 0],
      [0.31, 1.35],
      [0.095, h * 0.91],
    ],
    6,
  )
  const azimuth = rng() * PI * 2
  const spread = 0.17 + rng() * 0.095
  const layers = h > 13 ? 6 : h > 9 ? 5 : 4
  for (let level = 0; level < layers; level++) {
    const progress = level / (layers - 1)
    const count = 6 + Math.floor(layers / 3) - Math.round(progress * 2)
    const y = h * (0.36 + progress * 0.558)
    const len = h * spread * (1 - progress * 0.725)
    const phase = azimuth + level * 1.43
    for (let j = 0; j < count; j++) {
      const angle = phase + (2 * PI * j) / count
      const reach = len * (0.79 + rng() * 0.31)
      const tip = y - h * (0.096 + 0.096 * rng()) * (1 - progress * 0.475)
      const point = (t, d, alt) => [reach * d * sin(angle + t), alt, reach * d * cos(angle + t)]
      const width = (PI * 1.18) / count
      const back = point(0, 0, y + h * 0.082)
      const peak = point(0.03, 0.7, tip + h * 0.082)
      const left = point(-width, 0.58, tip + h * 0.028)
      const right = point(width, 0.66, tip + h * 0.019)
      const end = point(0, 1, tip)
      const shade = needles[(id + j + level) % 4]
      const snow = drifts[(id + level + j) % 3]
      k.face('plain', snow, [left, peak, back])
      k.face('plain', drifts[(j + level) % 4], [peak, right, back])
      k.face('plain', snow, [left, end, peak])
      k.face('plain', drifts[(j + 1) % 4], [peak, end, right])
      // Expose the undersides and needle tips at eye height.
      const low = point(-0.018, 1.036, tip - h * 0.051)
      k.face('plain', shade, [right, low, left])
      k.face('plain', shade, [left, low, end])
      k.face('plain', shade, [end, low, right])
      k.face('plain', shade, [back, right, left])
    }
  }
  k.lathe(
    'plain',
    0xd5e6f3,
    0,
    h * 0.91,
    0,
    [
      [h * 0.033, 0],
      [0, h * 0.09],
    ],
    6,
  )
}

// Split heel and toe impressions on the flat ice between the return gate and
// the throne. No independent meshes or per-frame transforms are required.
for (let i = 0; i < 225; i++) {
  if (i % 23 > 19) continue
  const z = 97 - i * 0.805
  const side = i % 2 ? 1 : -1
  const x = 600 + sin(z * 0.096) * 1.24 + side * 0.129
  put(x, z, (k) =>
    k.at(0, 0, 0, 0.12 * cos(z * 0.096) - side * 0.104, () => {
      k.face('plain', 0x839fbd, [
        [-0.065, 0.012, 0.021],
        [0.065, 0.012, 0.021],
        [0.067, 0.012, -0.102],
        [0.044, 0.012, -0.162],
        [-0.044, 0.012, -0.162],
        [-0.067, 0.012, -0.102],
      ])
      k.face('plain', 0x97b0c7, [
        [-0.049, 0.012, 0.154],
        [0.049, 0.012, 0.154],
        [0.056, 0.012, 0.065],
        [-0.056, 0.012, 0.065],
      ])
    }),
  )
}
// Wind deposits in the lee of the formation, clear of the walkable aisle.
for (const s of [-1, 1])
  for (let j = 0; j < 58; j++) {
    const z = 93 - j * 3.07
    const x = 600 + s * (6.4 + 2.2 * sin(j * 0.83) + 1.6 * cos(j * 2.35))
    const r = 0.85 + 0.46 * cos(j * 5.3)
    solid(x, z, r * 0.72, r * 0.72, 0.153)
    put(x, z, (k) => {
      k.lathe(
        'plain',
        0xbfd6ea,
        0,
        -0.024,
        0,
        [
          [r, 0],
          [r * 0.47, 0.16],
          [0, 0.216],
        ],
        6,
      )
      if (j % 3 === 0)
        for (let i = 0; i < 5; i++) {
          const t = (2 * i * PI) / 5
          const p = [0.41 * sin(t), 0.31 + 0.074 * i, 0.41 * cos(t)]
          k.face('timber', 0x536072, [[-0.038, 0, 0], [0.038, 0, 0], p])
          k.face('timber', 0x536072, [[0.038, 0, 0], [-0.038, 0, 0], p])
        }
    })
  }

// Ice collects at the outer edge of the stone lintel, above the clear lane.
for (const side of [-1, 1])
  for (let j = 0; j < 11; j++) {
    const x = 600 + side * (1.37 + j * 0.563)
    const length = 1.02 + 0.73 * cos(j * 5.7 + side)
    solid(x, -55.61, 0.46, 0.46, 13, 12.94 - length)
    put(x, -55.61, (k) => {
      k.lathe(
        'metal',
        0x89c2d9,
        0,
        12.94 - length,
        0,
        [
          [0, 0],
          [0.13, length * 0.46],
          [0.247, length * 1.08],
        ],
        5,
      )
      k.lathe(
        'daylight',
        0x608da7,
        0,
        12.94 - length,
        0,
        [
          [0.009, 0],
          [0.142, length * 0.46],
          [0.253, length],
        ],
        1,
        { from: 0, to: 0.33 },
      )
    })
  }
