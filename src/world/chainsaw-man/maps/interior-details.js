// Coordinates in this file are local to the named landmark. Box Y marks the
// underside except for rotated strips, which turn about their own centres.
const ink = 0x17212c,
  cream = 0xffedce,
  silver = 0x98a7ac,
  brass = 0xc58a46,
  red = 0xb8382b,
  navy = 0x27485a,
  teal = 0x367e7b,
  walnut = 0x542d21
const sides = [-1, 1],
  palette = [red, teal, cream, brass, navy]
const turn = Math.PI * 2
function stroke(box, x, y, z, u, v, width, color) {
  box((x + u) / 2, (y + v) / 2, z, Math.hypot(u - x, v - y), width, 0.018, color, 'metal', {
    rz: Math.atan2(v - y, u - x),
  })
}
// Overlapping bars form a faceted dial without another mesh or texture.
function dial(box, x, y, z, r, color) {
  for (let i = 0; i < 6; i++)
    box(x, y, z, r * 1.93, r * 0.52, 0.024, color, 'metal', { rz: (i * turn) / 12 })
}
function clock({ box }, x, y, z) {
  box(x, y - 0.192, z - 0.076, 0.438, 0.39, 0.155, ink)
  dial(box, x, y, z, 0.45, ink)
  dial(box, x, y, z + 0.026, 0.4, cream)
  for (let i = 0; i < 12; i++) {
    const a = (i * turn) / 12
    box(
      x + 0.337 * Math.cos(a),
      y + 0.337 * Math.sin(a),
      z + 0.048,
      0.066,
      0.028,
      0.02,
      ink,
      'metal',
      { rz: a },
    )
  }
  stroke(box, x, y, z + 0.065, x - 0.18, y + 0.09, 0.037, ink)
  stroke(box, x, y, z + 0.087, x + 0.19, y + 0.226, 0.025, red)
}
function files(box, x, y, z, count) {
  for (let j = 0; j < count; j++) {
    const h = 0.28 + ((j * 13) % 6) * 0.021
    box(x + j * 0.075, y, z, 0.071, h, 0.24, palette[j % 5], 'cloth')
    box(x + j * 0.075, y + h - 0.11, z + 0.125, 0.045, 0.068, 0.013, cream)
  }
}
function notices(box, x, y, z) {
  box(x, y + 0.073, z - 0.072, 3.38, 1.39, 0.158, walnut)
  box(x, y, z, 3.65, 1.63, 0.15, walnut, 'timber')
  box(x, y + 0.068, z + 0.087, 3.52, 1.49, 0.067, 0xb2875b)
  for (let i = 0; i < 6; i++) {
    const u = x + (i - 2.5) * 0.54,
      v = y + 0.39 + (i % 3) * 0.092
    box(u, v, z + 0.13, 0.458, 0.72, 0.022, i % 2 ? cream : 0xd9ddc4)
    box(u, v + 0.65, z + 0.154, 0.041, 0.041, 0.021, red)
    box(u, v + 0.48, z + 0.148, 0.38, 0.089, 0.012, i % 2 ? navy : red)
    for (let j = 0; j < 4; j++)
      box(u, v + 0.094 + j * 0.092, z + 0.148, 0.214 + j * 0.042, 0.024, 0.011, navy)
  }
}
function dispatch({ box, lamp }, back) {
  for (const s of sides)
    for (const row of [4, 9])
      for (const z of [-6, -1.5, 3.5]) {
        const x = s * row
        files(box, x - 0.96, 1.01, z - 0.24, row === 4 ? 5 : 3)
        box(x + 0.55, 1.01, z + 0.417, 0.65, 0.035, 0.182, cream)
        for (let i = 0; i < 3; i++)
          box(x + 0.52, 1.045, z + 0.36 + i * 0.053, 0.52, 0.009, 0.032, 0x89877a)
        for (let i = 0; i < 4; i++) {
          const width = i === 1 ? 0.18 : 0.346 - i * 0.03
          box(x + 0.36 + width / 2, 1.34 - i * 0.05, z + 0.31, width, 0.017, 0.009, navy)
        }
        lamp(x + 0.81, 1.065, z + 0.289, 0.026, 0.018, 0.022, 0x67ff9e)
        // Red desk telephone with a black receiver.
        box(x - 1, 1.01, z + 0.26, 0.36, 0.13, 0.321, red)
        box(x - 1, 1.14, z + 0.176, 0.413, 0.076, 0.097, ink)
        for (const a of sides) box(x - 1 + a * 0.159, 1.085, z + 0.176, 0.099, 0.108, 0.155, ink)
        for (let i = 0; i < 3; i++)
          box(x - 1, 1.14, z + 0.253 + i * 0.053, 0.154, 0.008, 0.024, cream)
      }
  for (const s of sides) notices(box, s * 6.2, 2.79, back - 0.124)
  clock({ box }, 0, 3.53, back - 0.084)
}
function listeningBar({ box, pillar, wall, sign, lamp }, back) {
  for (const s of sides) {
    const x = s * 5.65
    wall(x, 0, back + 0.44, 4.18, 1.07, 1.07, walnut, 'timber')
    for (let j = 0; j < 4; j++) {
      files(box, x - 1.88 + j, 1.07, back + 0.24, 11)
      // Original two-colour record sleeves.
      const u = x - 1.5 + j
      box(u, 1.73, back - 0.083, 0.927, 0.926, 0.23, palette[j])
      dial(box, u, 2.2, back + 0.043, 0.392, ink)
      dial(box, u, 2.2, back + 0.071, 0.115, palette[4 - j])
      box(u, 2.497, back + 0.099, 0.64, 0.042, 0.028, cream)
    }
    box(x, 1.634, back, 4.18, 0.1, 0.47, brass)
    box(x, 2.726, back - 0.136, 3.321, 0.782, 0.146, ink)
    sign(
      x,
      3.116,
      back - 0.058,
      3.23,
      0.676,
      s === 1 ? '深 夜 放 送' : '本 日 の 一 枚',
      s === 1 ? 'FM   84.0    /    MIDNIGHT' : 'BLUE HOUR   /   MONO',
      brass,
    )
    const u = s * 3.49
    box(u, 2.39, back + 0.095, 0.654, 1.19, 0.627, walnut, 'timber')
    for (const [y, r] of [
      [2.73, 0.261],
      [3.29, 0.142],
    ]) {
      dial(box, u, y, back + 0.419, r, ink)
      dial(box, u, y, back + 0.45, r * 0.42, silver)
    }
  }
  for (const z of [-4.8, 0, 4.8]) {
    box(-4.8, 0.82, z - 0.464, 0.41, 0.32, 0.04, walnut)
    sign(-4.8, 0.988, z - 0.433, 0.384, 0.198, '珈 琲', '¥ 350', brass)
    for (const s of sides) {
      pillar(-4.8 + s * 0.47, 1, z, 0.088, 0.006, walnut)
      box(-4.8 + s * 0.47, 0.91, z + 0.108, 0.041, 0.053, 0.066, cream)
    }
  }
  for (const z of [-4.71, -1.57, 1.57, 4.71]) {
    const x = 4.32
    box(x, 1.22, z, 0.54, 0.082, 1.3, ink)
    for (const s of sides) {
      const a = z + s * 0.314
      pillar(x, 1.302, a, 0.157, 0.097, brass)
      lamp(x, 1.399, a, 0.151, 0.08, 0.152, 0xff6918)
      pillar(x + 0.169, 1.302, a, 0.023, 0.651, brass)
      box(x + 0.08, 1.86, a, 0.235, 0.054, 0.064, ink)
      pillar(x, 1.479, a, 0.103, 0.051, walnut)
      pillar(x, 1.53, a, 0.162, 0.14, walnut)
      pillar(x, 1.67, a, 0.151, 0.107, silver)
      pillar(x, 1.777, a, 0.075, 0.127, ink)
      pillar(x, 1.904, a, 0.118, 0.243, 0x83abb0)
      pillar(x, 2.147, a, 0.133, 0.037, ink)
      box(x - 0.126, 1.926, a, 0.016, 0.2, 0.024, cream)
    }
  }
  for (let j = -4; j <= 4; j++) box(3.343, 0.12, j * 1.31, 0.08, 0.905, 0.054, brass)
  box(3.332, 0.155, 0, 0.087, 0.067, 11.92, brass)
}

function apartment({ box, pillar, wall, lamp }, back) {
  wall(-3, 0, -2, 0.64, 0.039, 0.51, walnut)
  // Paper screens glow behind a continuous rail and two banks of books.
  box(0, 0.04, back - 0.048, 21.6, 3.71, 0.325, walnut, 'timber')
  for (let i = -4; i <= 4; i++) {
    const x = i * 2.36
    lamp(x, 0.24, back + 0.117, 2.25, 3.29, 0.056, i % 2 ? 0xf5bb80 : 0xffd594)
    for (let j = -2; j <= 2; j++) box(x + j * 0.442, 0.24, back + 0.172, 0.036, 3.29, 0.056, walnut)
  }
  for (let j = 0; j < 8; j++) box(0, 0.48 + j * 0.395, back + 0.198, 21.42, 0.046, 0.058, walnut)
  for (const s of sides) {
    const x = s * 9.69
    wall(x, 0, back + 0.6, 1.75, 2.55, 0.83, walnut, 'timber')
    for (let i = 0; i < 5; i++)
      files(box, x - 0.678, 0.093 + i * 0.484, back + 1.11, 11 + (i % 3) * 3)
    for (let j = 0; j < 5; j++) box(x, 0.028 + j * 0.484, back + 1.102, 1.75, 0.065, 0.34, brass)
  }
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const x = 1.28 + i * 1.77,
        z = -5.72 + j * 1.83
      box(x, 0.03, z, 1.769, 0.011, 1.829, 0x38463c, 'cloth')
      box(x, 0.041, z, 1.65, 0.01, 1.808, (i + j) % 2 ? 0x9b965b : 0xb5ad76, 'cloth')
    }
  for (const s of sides) {
    box(3 + s * 1.76, 0.051, -4, 0.653, 0.124, 0.72, navy, 'cloth')
    pillar(3 + s * 0.69, 0.46, -4, 0.169, 0.036, cream)
    pillar(3 + s * 0.69, 0.496, -4, 0.103, 0.136, teal)
    pillar(3 + s * 0.69, 0.632, -4, 0.094, 0.01, walnut)
    stroke(box, 3, 1.752, -7, 3 + s * 0.481, 2.36, 0.017, ink)
    box(3 + s * 0.86, 0.821, -7, 0.366, 0.61, 0.453, ink)
    dial(box, 3 + s * 0.86, 1.085, -6.75, 0.144, silver)
  }
  pillar(3, 0.46, -4, 0.173, 0.245, ink)
  pillar(3, 0.705, -4, 0.139, 0.049, brass)
  pillar(3, 0.754, -4, 0.053, 0.045, ink)
  box(3.176, 0.582, -4, 0.232, 0.081, 0.071, ink, 'metal', { rz: 0.48 })
  for (const s of sides) box(3, 0.701, -4 + s * 0.137, 0.037, 0.247, 0.035, brass)
  box(3, 0.939, -4, 0.037, 0.037, 0.298, brass)
  // Low receiver, tuner, and cassette slot in front of the CRT.
  box(3, 0.131, -6.579, 1.8, 0.417, 0.078, ink)
  box(3, 0.223, -6.534, 0.734, 0.198, 0.041, silver)
  box(3, 0.343, -6.503, 0.544, 0.037, 0.021, ink)
  for (let j = 0; j < 4; j++)
    lamp(3.49 + j * 0.053, 0.378, -6.525, 0.035, 0.029, 0.047, j === 3 ? 0xf14222 : 0xffb63a)
}
function recovery({ box, pillar, wall, lamp, sign }, back) {
  for (const s of sides) {
    notices(box, s * 5.59, 1.66, back - 0.155)
    for (const z of [-5, 2]) {
      const x = s * 7,
        a = x - s * 1.68
      // Ceiling posts, headboard service panel, rails, and foot chart.
      box(s * 9.12, 3.941, z, 0.124, 0.082, 4.293, silver)
      for (const b of sides) {
        pillar(s * 9.12, 4.023, z + b * 1.893, 0.029, 0.477, silver)
        pillar(x + b * 2.34, 4.07, z, 0.03, 0.43, silver)
        pillar(x + b * 0.944, 0.647, z - 0.135, 0.034, 0.47, silver)
        pillar(x + b * 0.944, 0.637, z - 1.342, 0.034, 0.48, silver)
        box(x + b * 0.944, 1.095, z - 0.74, 0.075, 0.079, 1.312, cream)
      }
      box(x, 1.15, z - 1.74, 2.03, 0.61, 0.14, cream)
      lamp(x, 1.614, z - 1.66, 1.618, 0.06, 0.051, 0xd8fff8)
      for (let j = -2; j <= 2; j++)
        box(x + j * 0.277, 1.301, z - 1.659, 0.126, 0.133, 0.054, j === 2 ? red : teal)
      box(x, 0.36, z + 1.793, 2.054, 0.645, 0.114, silver)
      box(x, 0.476, z + 1.858, 0.487, 0.469, 0.047, cream)
      box(x, 0.911, z + 1.888, 0.221, 0.072, 0.031, teal)
      for (let j = 0; j < 4; j++) box(x, 0.58 + j * 0.064, z + 1.889, 0.321, 0.021, 0.023, navy)
      wall(a, 0, z - 1.16, 0.812, 0.927, 0.82, teal, 'metal')
      for (let i = 0; i < 3; i++) box(a, 0.142 + 0.262 * i, z - 0.738, 0.694, 0.214, 0.046, cream)
      box(a, 0.927, z - 1.19, 0.717, 0.547, 0.47, cream)
      box(a, 0.996, z - 0.947, 0.61, 0.422, 0.032, ink)
      for (let j = -6; j <= 6; j++) {
        const h = [0.017, 0.026, 0.041, 0.164, 0.075, 0.017, 0.026][j + 6] ?? 0.017
        lamp(a + 0.04 * j, 1.144 - h * 0.2, z - 0.92, 0.032, h, 0.022, 0x87ffc0)
      }
      sign(a, 1.327, z - 0.921, 0.48, 0.101, 'ECG     72', '', teal)
    }
  }
}
function corridor({ box, sign, lamp }, back, _w, d) {
  for (const s of sides) {
    for (const y of [0.164, 3.08, 4.03]) {
      box(s * 2.154, y, 0, 0.22, 0.18, d - 0.41, ink)
      box(s * 2.031, y + 0.08, 0, 0.05, 0.049, d - 0.41, brass)
    }
    for (let j = -2; j <= 2; j++) {
      const z = j * 3.72
      box(s * 2.084, 0.288, z, 0.077, 0.213, 1.57, brass)
      box(s * 2.078, 0.856, z + 0.65, 0.106, 0.481, 0.142, brass)
      box(s * 1.994, 1.52, z, 0.086, 0.072, 0.078, brass)
      for (const a of sides) {
        box(s * 2.112, 0.576, z + a * 0.48, 0.049, 1.41, 0.06, brass)
        box(s * 2.19, 2.331 + a * 0.216, z - 1.27, 0.45, 0.048, 0.34, ink)
        box(s * 2.181, 0.285, z + a * 1.805, 0.166, 2.811, 0.092, walnut, 'timber')
      }
      for (const y of [0.576, 1.946]) box(s * 2.109, y, z, 0.069, 0.059, 1.018, brass)
      box(s * 2.109, 3.257, z, 0.127, 0.792, 3.43, 0x45242a, 'cloth')
      // Repeating diamond pattern leads back to the same room.
      for (let i = -3; i <= 3; i++) {
        const a = z + i * 0.483
        box(s * 1.431, 0.064, a, 0.202, 0.012, 0.202, brass, 'cloth', { yaw: 0.785 })
        box(s * 1.431, 0.073, a, 0.125, 0.01, 0.125, ink, 'cloth', { yaw: 0.785 })
      }
    }
    box(s * 1.977, 0.048, back - 0.09, 0.221, 4.342, 0.29, brass)
    box(s * 0.884, 0.048, back - 0.152, 1.746, 3.476, 0.096, navy)
    for (let j = 0; j < 4; j++)
      box(s * (0.122 + j * 0.452), 0.05, back - 0.079, 0.034, 3.43, 0.022, brass)
  }
  for (const y of [0.356, 1.58, 2.82]) box(0, y, back - 0.158, 3.55, 0.06, 0.121, ink)
  lamp(0, 0.047, back - 0.066, 0.022, 3.4, 0.022, 0xff513a)
  box(0, 3.53, back - 0.14, 2.02, 0.575, 0.142, ink)
  sign(0, 3.842, back - 0.064, 1.955, 0.475, '▲   8   ▼', '', red)
  box(2.156, 1.008, -1.627, 0.213, 0.733, 0.212, ink)
  lamp(2.044, 1.279, -1.627, 0.036, 0.102, 0.101, 0xff3f24)
  box(2.194, 1.778, -1.642, 0.119, 0.286, 0.846, ink)
  sign(2.128, 1.912, -1.642, 0.82, 0.264, '業 務 用', 'SERVICE   /   8', brass, -Math.PI / 2)
}

function classroom({ box, wall, sign }, back) {
  clock({ box }, 0, 3.891, back - 0.084)
  box(0, 0.775, back + 0.071, 14.4, 0.075, 0.451, walnut, 'timber')
  box(0, 3.25, back, 14.4, 0.073, 0.248, silver)
  for (const s of sides) {
    box(s * 7.042, 0.852, back, 0.093, 2.41, 0.221, silver)
    notices(box, s * 9.39, 1.36, back - 0.163)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        const x = s * (2 + i * 3.1),
          z = -4.68 + j * 3.26
        if ((i + j + s) % 3 === 0) {
          box(x, 0.78, z, 0.49, 0.047, 0.348, navy)
          box(x, 0.827, z, 0.452, 0.014, 0.301, cream)
          box(x, 0.841, z, 0.016, 0.008, 0.299, ink)
          box(x + 0.331, 0.783, z, 0.021, 0.02, 0.276, red)
        } else {
          box(x, 0.781, z, 0.381, 0.045, 0.299, palette[i])
          box(x, 0.826, z - 0.038, 0.241, 0.009, 0.112, cream)
        }
      }
  }
  const z = back + 0.121
  for (const [x, y, u, v] of [
    [-5.84, 1.28, -3.4, 1.28],
    [-3.4, 1.28, -3.4, 2.83],
    [-3.4, 2.83, -5.84, 1.28],
    [-3.74, 1.28, -3.74, 1.62],
    [-3.74, 1.62, -3.4, 1.62],
  ])
    stroke(box, x, y, z, u, v, 0.031, cream)
  for (let j = -7; j < 7; j++) {
    const y = (i) => 1.24 + 0.03 * i * i
    stroke(box, 0.35 + j * 0.318, y(j), z, 0.35 + (j + 1) * 0.318, y(j + 1), 0.029, cream)
  }
  stroke(box, 0.35, 1.04, z + 0.008, 0.35, 3, 0.024, brass)
  stroke(box, -2.05, 1.395, z + 0.008, 2.76, 1.395, 0.024, brass)
  for (let i = 0; i <= 5; i++) {
    box(4.881, 1.155 + i * 0.348, z, 2.95, 0.027, 0.023, cream)
    box(3.404 + i * 0.59, 1.155, z + 0.009, 0.023, 1.74, 0.022, cream)
  }
  box(3.7, 2.571, z + 0.023, 0.561, 0.297, 0.023, brass)
  wall(-3.79, 0, back + 2.253, 2.918, 0.973, 1.058, walnut, 'timber')
  sign(
    -3.79,
    0.632,
    back + 2.797,
    2.235,
    0.413,
    '数 学   /   二 年',
    'PERIOD  4     •     GEOMETRY',
    teal,
  )
  files(box, -4.72, 0.973, back + 2.25, 6)
}
function concourse({ box, sign, lamp }, back) {
  clock({ box }, 0, 3.658, back - 0.089)
  for (const s of sides) {
    for (const u of [1.51, 8.15]) box(s * u, 3.85, 0, 0.081, 0.65, 0.095, ink)
    box(s * 4.831, 2.619, 0, 7.44, 1.232, 0.396, ink)
    sign(
      s * 4.831,
      3.496,
      0.218,
      7.18,
      0.52,
      s < 0 ? '←   1    各 駅 停 車' : '3    京 都 方 面   →',
      '',
      s < 0 ? 0x63c7d8 : brass,
    )
    sign(
      s * 4.831,
      2.946,
      0.218,
      7.18,
      0.5,
      s < 0 ? '20:42   普 通    東 町' : '20:47   急 行    京 都',
      '',
      teal,
    )
    for (let i = 0; i < 4; i++) {
      const x = s * (1.72 + i * 2.01)
      box(x, 0.042, 1.43, 0.483, 0.957, 0.053, ink)
      lamp(x, 0.741, 1.473, 0.348, 0.087, 0.047, i === 3 ? 0xff5532 : 0x95fabc)
      box(x, 0.244, 1.464, 0.336, 0.226, 0.044, silver)
      box(x, 0.37, 1.493, 0.268, 0.035, 0.021, ink)
    }
    const a = s * 8.42
    box(a, 2.646, back - 0.077, 6.04, 1.49, 0.279, cream)
    for (let j = 0; j < 3; j++) {
      const y = 2.923 + 0.448 * j
      box(a, y, back + 0.092, 5.51, 0.087, 0.072, [teal, red, brass][j])
      for (let q = -3; q <= 3; q++)
        box(a + q * 0.838, y - 0.066, back + 0.147, 0.147, 0.218, 0.078, ink)
    }
    box(a, 2.904, back + 0.196, 0.128, 1.023, 0.041, navy)
    for (const x of [2.73, 4.73, 6.74]) {
      box(x * s, 0.031, 4.316, 0.344, 0.013, 8.63, brass)
      for (const offset of [-0.096, 0, 0.096])
        box(x * s + offset, 0.044, 4.316, 0.034, 0.007, 8.63, cream)
    }
    box(s * 4.731, 0.053, 3.173, 6.596, 0.013, 0.31, brass)
  }
}
function freight({ box, lamp, sign }, back) {
  for (let j = 0; j < 4; j++) {
    const z = -9 + j * 5.6
    box(0, 3.861, z, 27.37, 0.234, 0.244, ink)
    for (const s of sides) {
      stroke(box, s * 1.39, 3.135, z, s * 2.572, 3.897, 0.115, ink)
      box(s * 1.39, 0.63, z + 0.108, 0.239, 0.56, 0.036, brass)
      for (let i = 0; i < 4; i++)
        stroke(
          box,
          s * 1.39 - 0.109,
          0.654 + i * 0.141,
          z + 0.136,
          s * 1.39 + 0.109,
          0.748 + i * 0.141,
          0.062,
          ink,
        )
    }
  }
  for (const s of sides) {
    box(s * 1.61, 0, back, 0.14, 3.811, 0.37, red)
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 5; j++) {
        const x = s * (3 + i * 2.55),
          z = j * 4 - 6.656
        box(x, 0.96, z, 0.714, 0.357, 0.043, cream)
        for (let b = 0; b < 6; b++)
          box(x - 0.248 + b * 0.093, 1.031, z + 0.025, 0.021 + (b % 3) * 0.018, 0.174, 0.019, ink)
        box(x, 0.248, z, 2.34, 0.097, 0.041, j % 2 ? brass : red)
      }
    for (let i = 0; i < 5; i++) {
      const z = i * 4 - 8
      box(s * 1.824, 0.036, z, 0.061, 0.013, 3.271, brass)
      box(s * 0.829, 0.036, z, 0.074, 0.014, 1.297, cream)
    }
  }
  box(0, 3.56, back - 0.098, 3.68, 0.768, 0.222, ink)
  sign(0, 3.945, back + 0.024, 3.586, 0.644, '立 入 禁 止', 'SEALED    /    UNIT   03', red)
  for (let j = -4; j <= 4; j++) lamp(j * 0.347, 3.55, back + 0.104, 0.291, 0.062, 0.061, 0xff3d13)
}
function projection({ box, lamp, sign, wall }, back, w, d) {
  box(0, 4.097, back + 0.53, 15.38, 0.235, 0.194, brass)
  box(0, 4.25, back + 0.48, 15.48, 0.25, 0.49, 0x541629)
  for (let i = -18; i <= 18; i++)
    lamp(i * 0.401, 4.166, back + 0.635, 0.087, 0.087, 0.077, 0xffd08f)
  // The lamps light the proscenium without touching the image plane.
  for (const s of sides) {
    box(s * 7.63, 0.037, back + 0.52, 0.228, 4.11, 0.234, brass)
    for (let j = 0; j < 11; j++)
      lamp(s * 7.63, 0.667 + j * 0.309, back + 0.663, 0.088, 0.088, 0.083, 0xffd085)
    for (let j = 0; j < 5; j++) {
      const z = -3.9 + j * 2.22
      box(s * (w / 2 - 0.478), 0.09, z + 1.1, 0.281, 4.41, 1.381, 0x311724, 'cloth')
      box(s * (w / 2 - 0.622), 0.77, z + 1.1, 0.036, 0.088, 1.381, brass)
    }
    const x = 5.4 * s,
      z = d / 2 - 1.47
    wall(x, 0, z, 4.66, 1.13, 1.348, 0x541629, 'timber')
    box(x, 1.13, z, 4.78, 0.092, 1.485, brass)
    sign(x, 0.756, z - 0.694, 3.757, 0.517, s < 0 ? '映 写 室' : '売 店', '', brass, Math.PI)
    if (s === 1) {
      for (let i = 0; i < 7; i++) {
        const u = x - 1.65 + i * 0.513
        popcorn(u, z)
      }
    } else {
      box(x, 1.222, z, 1.601, 0.345, 0.977, ink)
      box(x, 1.567, z, 1.128, 0.542, 0.684, silver)
      box(x, 1.662, z - 0.498, 0.393, 0.374, 0.397, ink)
      lamp(x, 1.736, z - 0.712, 0.214, 0.205, 0.038, 0xffdf94)
      for (const a of sides) {
        const u = x + a * 0.794
        stroke(box, x, 1.885, z, u, 2.457, 0.107, silver)
        box(u, 2.384, z - 0.047, 0.153, 0.152, 0.134, ink)
        dial(box, u, 2.457, z - 0.085, 0.562, ink)
        dial(box, u, 2.457, z - 0.121, 0.511, brass)
        for (let j = 0; j < 6; j++) {
          const angle = (turn * j) / 6
          dial(
            box,
            u + 0.318 * Math.sin(angle),
            2.457 + 0.318 * Math.cos(angle),
            z - 0.157,
            0.124,
            ink,
          )
        }
      }
    }
  }
  function popcorn(x, z) {
    box(x, 1.222, z, 0.308, 0.412, 0.308, red)
    for (let j = -1; j <= 1; j++) box(x + j * 0.102, 1.224, z - 0.159, 0.042, 0.41, 0.021, cream)
    for (let j = -1; j <= 1; j++)
      box(x + j * 0.092, 1.636, z, 0.09, 0.057 + (j === 0 ? 0.056 : 0), 0.247, 0xffd069)
  }
}

const rooms = {
  bureau: dispatch,
  cafe: listeningBar,
  flat: apartment,
  ward: recovery,
  hotel: corridor,
  school: classroom,
  station: concourse,
  warehouse: freight,
  cinema: projection,
}
export function interiorDetails(kit, type, back, w, d) {
  rooms[type](kit, back, w, d)
}
