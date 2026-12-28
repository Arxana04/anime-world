import { beam, disc } from '../../province-craft.js'
import { random } from '../../../shared/terrain-math.js'
import { base, sides } from './street-detail.js'
import { pineTree } from './greenery.js'
const wood = 0x673e29,
  pine = 0x9e7048,
  ink = 0x272728,
  iron = 0x464844,
  red = 0xa3472c,
  linen = 0xe0cba6
const cx = -144,
  cz = -137
const eave = 3.58,
  run = 5.77,
  slope = 0.36

export function hutFloor(x, z) {
  const dx = Math.abs(cx - x),
    v = z - cz
  if (dx < 5 && Math.abs(v) < 4.5) return 0.187
  if (dx < 2.32 && v >= 4.5 && v < 5.41) return 0.097
  return -Infinity
}
function logs(k, x, z, count) {
  for (let j = 0; j < count; j++)
    for (let i = 0; i < count - j; i++) {
      const u = x + (i - (count - j - 1) / 2) * 0.328
      const y = 0.184 + 0.287 * j,
        d = z + 0.05 * Math.sin(i * 3.42 + j)
      disc(k, 'timber', wood, u, y, d - 0.939, 0.167, 1.94, 9)
      disc(k, 'plain', pine, u, y, d + 1.001, 0.141, 0.018, 9)
      disc(k, 'plain', 0x794e29, u, y, d + 1.019, 0.073, 0.009, 7)
    }
}
function walls(k) {
  const rand = random(84701)
  // Open transom facing the path and a narrow row of clerestory lights.
  for (let i = -13; i <= 13; i++) {
    const u = i * 0.365
    const c = [0x68412b, 0x815334, 0x795035, 0x895c3f][Math.floor(rand() * 4)]
    const h = eave + (run - Math.abs(u)) * slope - 0.063
    k.box('timber', c, u, 0, -4.449, 0.357, h, 0.167, base)
    if (Math.abs(i) > 3) {
      const gap = Math.abs(i) >= 6 && Math.abs(i) <= 10
      k.box('timber', c, u, 0, 4.452, 0.357, gap ? 1.14 : h, 0.146, base)
      if (gap) k.box('timber', c, u, 2.583, 4.452, 0.357, h - 2.583, 0.146, base)
    } else k.box('timber', c, u, 2.973, 4.452, 0.357, h - 2.973, 0.146, base)
  }
  for (const s of sides) {
    const x = 2.92 * s
    for (const y of [1.077, 2.526]) k.box('timber', ink, x, y, 4.524, 2.084, 0.106, 0.268, base)
    for (const y of [1.46, 2.126]) k.box('timber', wood, x, y, 4.535, 1.895, 0.065, 0.122, base)
    for (let j = -2; j <= 2; j++)
      k.box('timber', wood, x + j * 0.456, 1.144, 4.506, 0.059, 1.42, 0.112, base)
    for (let j = -12; j <= 12; j++) {
      const z = j * 0.365
      const c = [wood, pine, 0x724129, 0x8c5f38][Math.floor(rand() * 4)]
      k.box('timber', c, 4.909 * s, 0, z, 0.186, 3.868, 0.358, base)
    }
    k.box('timber', ink, 1.287 * s, 0, 4.459, 0.143, 3.118, 0.294)
    for (let j = -1; j <= 1; j++) {
      k.box('timber', ink, 4.854 * s, 0, j * 4.427, 0.273, 3.763, 0.293)
      k.box('timber', ink, 0, 3.539, j * 4.427, 10.061, 0.202, 0.21, base)
    }
    for (let j = -2; j <= 2; j++) {
      const z = 2.174 * j
      beam(
        k,
        'timber',
        wood,
        [0, eave + run * slope - 0.192, z],
        [s * 5.557, eave - 0.133, z],
        0.216,
      )
    }
    // Weathered sheet panels with seams folded over each rafter.
    for (let j = -9; j <= 9; j++) {
      const z = j * 0.557
      beam(
        k,
        'metal',
        j % 4 === 0 ? 0x694436 : 0x474949,
        [0, eave + run * slope, z],
        [s * run, eave, z],
        0.552,
        0.119,
      )
      beam(
        k,
        'metal',
        0x3c3132,
        [0, eave + run * slope + 0.057, z + 0.275],
        [s * run, eave + 0.057, z + 0.275],
        0.049,
        0.122,
      )
    }
  }
  k.box('metal', ink, 0, eave + run * slope, 0, 0.281, 0.149, 10.702, base)
  k.box('timber', ink, 0, 2.969, 4.476, 2.73, 0.147, 0.279)
  beam(k, 'timber', wood, [0, 3.98, -4.432], [0, 3.98, 4.432], 0.194)
}
function meals(k) {
  for (const a of sides)
    for (const b of sides)
      k.box('timber', wood, 2.749 + a * 1.242, 0.187, -2.968 + b * 0.487, 0.096, 0.793, 0.121)
  k.box('timber', pine, 2.749, 0.979, -2.968, 2.82, 0.102, 1.274, base)
  for (const s of sides) {
    k.box('plain', 0x6f3729, 2.194 + s * 0.218, 1.081, -2.838, 0.424, 0.018, 0.62)
    k.box('plain', linen, 2.194 + s * 0.217, 1.099, -2.838, 0.404, 0.049, 0.591)
    for (let i = 0; i < 9; i++) {
      const z = -3.066 + i * 0.056
      k.box(
        'plain',
        i === 8 ? red : ink,
        2.194 + s * 0.217,
        1.148,
        z,
        0.283 + 0.04 * Math.sin(i),
        0.004,
        0.012,
      )
      if (s === 1) k.box('plain', red, 2.632, 1.081, z, 0.029, 0.014, 0.023)
    }
  }
  k.box('metal', ink, 2.753, 1.081, -2.833, 0.018, 0.019, 0.392)
  k.lathe(
    'plain',
    linen,
    3.479,
    1.081,
    -2.861,
    [
      [0, 0],
      [0.204, 0],
      [0.251, 0.045],
      [0, 0.052],
    ],
    13,
  )
  for (let j = 0; j < 2; j++) {
    k.box('plain', 0xb9712d, 3.479 + j * 0.023, 1.132 + j * 0.051, -2.863, 0.258, 0.051, 0.267)
    k.box('plain', 0xf2d295, 3.479 + j * 0.023, 1.181 + j * 0.051, -2.863, 0.228, 0.005, 0.242)
  }
  k.lathe(
    'metal',
    red,
    3.943,
    1.081,
    -2.889,
    [
      [0.098, 0],
      [0.107, 0.187],
      [0.059, 0.207],
      [0.074, 0.258],
      [0, 0.259],
    ],
    9,
  )
  k.box('plain', linen, 3.943, 1.128, -2.781, 0.124, 0.081, 0.026)
  k.box('metal', 0x303330, 2.63, 1.321, -4.271, 2.81, 1.51, 0.083)
  for (let j = 0; j < 5; j++) {
    k.box('plain', linen, 1.639 + j * 0.489, 1.503 + (j % 2) * 0.17, -4.211, 0.412, 0.823, 0.042)
    for (let i = 0; i < 6; i++)
      k.box(
        'plain',
        i ? ink : red,
        1.639 + j * 0.489,
        2.219 - i * 0.097 + (j % 2) * 0.17,
        -4.185,
        0.258,
        0.023,
        0.021,
      )
  }
  k.sign(2.623, 2.668, -4.192, 2.392, 0.283, '未 払 金', '', red)
}
function furnace(k) {
  const x = -3.373,
    z = -2.862
  k.box('ashlar', 0x555156, x, 0.187, z, 2.229, 0.114, 2.045)
  k.box('metal', ink, x, 0.301, z, 1.274, 1.007, 0.826)
  k.box('metal', iron, x, 1.278, z, 1.369, 0.092, 0.924)
  k.box('metal', 0x28130d, x, 0.497, z + 0.43, 0.896, 0.524, 0.046)
  k.box('daylight', 0xf57836, x, 0.542, z + 0.461, 0.786, 0.399, 0.029)
  for (let j = -3; j <= 3; j++)
    k.box('metal', ink, x + j * 0.1, 0.537, z + 0.48, 0.031, 0.434, 0.049)
  k.lathe(
    'metal',
    0x484748,
    x - 0.343,
    1.371,
    z,
    [
      [0.179, 0],
      [0.168, 0.308],
      [0.13, 0.362],
      [0.13, 4.45],
      [0.198, 4.481],
      [0.198, 4.587],
      [0, 4.604],
    ],
    12,
  )
  k.lathe(
    'metal',
    ink,
    x + 0.274,
    1.37,
    z,
    [
      [0.196, 0],
      [0.246, 0.084],
      [0.239, 0.24],
      [0.202, 0.332],
      [0.063, 0.361],
      [0, 0.391],
    ],
    11,
  )
  beam(k, 'metal', iron, [x + 0.445, 1.455, z], [x + 0.632, 1.676, z], 0.083)
  for (const s of sides)
    beam(k, 'metal', iron, [x + 0.274, 1.581, z + 0.172 * s], [x + 0.274, 1.928, z], 0.034)
}
export function forester({ at, box, wall, solid, getKit }) {
  const rand = random(8841)
  at(-134.91, -106.68, () => {
    wall(0, 0, 0, 0.162, 1.433, 0.169, wood, 'timber')
    box(0, 0.771, 0, 2.166, 0.567, 0.184, wood, 'timber')
    getKit()?.sign(0, 1.064, 0.112, 2.037, 0.487, '← 木こり道', '', pine)
  })
  // A shared cross section keeps the footpath continuous around bends.
  at(cx, -131.72, () => {
    let left = [-1.15, 0.018, 0],
      right = [1.19, 0.018, 0]
    for (let i = 1; i <= 21; i++) {
      const x = 3.36 * Math.sin(i * 0.27) + rand() * 0.25,
        w = 1.04 + rand() * 0.22
      const a = [x - w, 0.018, i],
        b = [x + w, 0.018, i]
      getKit()?.face('plaster', 0x70533a, [left, a, b, right])
      left = a
      right = b
    }
  })
  for (const s of sides)
    for (let i = 0; i < 7; i++) {
      const x = cx + s * (9 + rand() * 3.11),
        z = -144 + i * 4.52
      const h = 6.43 + rand() * 3.46
      solid(x, z, 0.512, 0.512, h)
      at(x, z, () => pineTree(getKit(), 0, 0, 0, h, 4681 + i + 10 * s, 'street'))
    }
  for (let i = 0; i < 10; i++) {
    const x = -162 + i * 4.27,
      z = -146.6 + Math.sin(i * 1.88)
    const h = 6.2 + 3.4 * rand()
    solid(x, z, 0.432, 0.432, h)
    at(x, z, () => pineTree(getKit(), 0, 0, 0, h, 7581 + i, 'street'))
  }
  at(cx, cz, () => {
    box(0, 0, 0, 9.889, 0.187, 9.046, pine, 'timber')
    box(0, 0, 4.952, 4.666, 0.097, 0.923, wood, 'timber')
    for (const s of sides) {
      solid(cx + s * 4.891, cz, 0.231, 9.084, 3.76)
      solid(cx + s * 3.11, cz + 4.452, 3.651, 0.163, 3.61)
    }
    solid(cx, cz - 4.449, 9.88, 0.173, 3.688)
    solid(cx, cz + 4.475, 2.827, 0.296, 3.713, 2.964)
    for (let j = -12; j <= 12; j++) {
      const x = (j * run * 2) / 25
      solid(cx + x, cz, (2 * run) / 25, 10.58, eave + (run - Math.abs(x)) * slope + 0.091, 3.539)
    }
    solid(cx + 2.75, cz - 2.968, 2.82, 1.274, 1.081)
    solid(cx - 3.373, cz - 2.862, 1.369, 0.924, 1.37)
    solid(cx - 3.716, cz - 2.862, 0.295, 0.295, 5.972)
    wall(-3.493, 0.187, 1.347, 1.728, 0.34, 3.428, 0x53605a, 'cloth')
    box(-3.49, 0.527, 1.045, 1.703, 0.174, 2.696, 0x7c6245, 'cloth')
    box(-3.489, 0.527, 2.752, 1.121, 0.212, 0.504, linen, 'cloth')
    wall(3.608, 0.187, 0.93, 0.662, 1.926, 2.226, wood, 'timber')
    for (let i = 0; i < 3; i++) box(3.263, 0.521 + i * 0.501, 0.934, 0.076, 0.038, 1.91, ink)
    for (const [x, z, n] of [
      [-6.02, 2.26, 7],
      [-6.039, -1, 6],
      [5.966, 3.4, 5],
    ]) {
      solid(cx + x, cz + z, n * 0.328, 2.071, n * 0.287 + 0.077)
      if (getKit()) logs(getKit(), x, z, n)
    }
    for (const [x, z, h] of [
      [0, 1.35, 2.677],
      [2.744, -2.722, 2.844],
      [1.623, 4.751, 2.201],
    ]) {
      const top = z > 4.5 ? 3.245 : 3.948
      box(x, h + 0.394, z, 0.021, top - h - 0.394, 0.025, ink)
      if (z > 4.5) box(x, top, 4.621, 0.074, 0.068, 0.642, ink)
      else if (x !== 0) box(x, top, z, 0.086, 0.766, 0.099, wood)
      box(x, h, z, 0.227, 0.362, 0.242, 0xffbc62, 'daylight')
      box(x, h + 0.362, z, 0.427, 0.095, 0.409, ink)
    }
    // A sawbuck, strapped log and splitting stump mark the outer clearing.
    solid(cx - 4.72, cz + 7.402, 2.861, 1.107, 1.163)
    solid(cx + 4.953, cz + 6.742, 0.957, 0.934, 0.78)
    const k = getKit()
    if (!k) return
    for (const a of sides)
      for (const b of sides)
        beam(
          k,
          'timber',
          wood,
          [-4.72 + a * 1.099, 0, 7.402 + b * 0.524],
          [-4.72 + a * 1.099, 1.206, 7.402 - b * 0.308],
          0.139,
        )
    k.at(-6.473, 0.988, 7.402, Math.PI / 2, () => {
      disc(k, 'timber', wood, 0, 0, 0, 0.217, 3.52, 11)
      disc(k, 'plain', pine, 0, 0, 3.52, 0.185, 0.01, 11)
      disc(k, 'plain', pine, 0, 0, -0.011, 0.185, 0.01, 11)
    })
    k.lathe(
      'timber',
      wood,
      4.953,
      0,
      6.742,
      [
        [0.529, 0],
        [0.411, 0.72],
        [0, 0.729],
      ],
      10,
    )
    k.lathe(
      'plain',
      pine,
      4.953,
      0.729,
      6.742,
      [
        [0.364, 0],
        [0, 0.012],
      ],
      10,
    )
    beam(k, 'timber', pine, [4.971, 0.844, 6.742], [5.799, 1.411, 6.742], 0.071)
    k.box('metal', iron, 4.969, 0.708, 6.742, 0.39, 0.24, 0.093, { rz: -0.46 })
    for (let i = 0; i < 7; i++) {
      k.box(
        'timber',
        pine,
        5.122 + i * 0.241,
        0.01,
        7.117 + 0.131 * Math.sin(i),
        0.166,
        0.147,
        0.551,
        { yaw: i * 0.312 },
      )
    }
    walls(k)
    furnace(k)
    meals(k)
  })
}
