import { random } from '../../../shared/terrain-math.js'
const seaBed = -4.5,
  sea = -1.8
const { sin, cos, hypot, min, max, abs } = Math
const clamp = (x) => min(1, max(0, x))

// The shoreline mesh and the movement surface both use this height table.
// Z increases toward the open sea. The east landing has a gentler profile.
function lookout(x, z) {
  const u = x + 56,
    v = z - 316
  const r = hypot(u / 42, v / 28)
  const ledge = sin(x * 0.54 + v * 0.41) + cos(v * 0.67) + sin(x * 0.62 - v * 0.4)
  const edge = 1 - r + 0.07 * sin(0.25 * x) + 0.056 * sin(v * 0.53) + 0.036 * ledge
  const cliff = min(11.5, edge * 44 - 1.9 + ledge * 0.79)
  const trail = min(11.5, (z - 284) * 0.435 - 1.3)
  const blend = clamp((6 - abs(x + 36)) / 3) * clamp((328 - z) / 10)
  return cliff * (1 - blend) + trail * blend
}
function headland(x, z) {
  const near = 1 - hypot((x - 80) / 68, (z - 363) / 54)
  const far = 1 - hypot((x - 137) / 55, (z - 352) / 47)
  const peak = 1 - hypot((x - 73) / 39, (z - 382) / 41)
  return (
    max(near * 26, far * 25, peak * 46) - 3.7 + 2.1 * cos(x * 0.23 + z * 0.38) + sin(z * 0.19) * 3.7
  )
}
function mesh(x0, z0, n, m, step, fn) {
  const rows = Array.from({ length: m + 1 }, (_, j) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const x = x0 + i * step,
        z = z0 + j * step
      return [x, i && i < n && j && j < m ? max(seaBed, fn(x, z)) : seaBed, z]
    }),
  )
  return { x0, z0, n, m, step, rows }
}
const islands = [mesh(-108, 270, 52, 46, 2, lookout), mesh(0, 284, 52, 38, 4, headland)]

export function islandFloor(x, z) {
  for (const { x0, z0, n, m, step, rows } of islands) {
    const u = (x - x0) / step,
      v = (z - z0) / step
    if (u < 0 || u >= n || v < 0 || v >= m) continue
    const i = Math.floor(u),
      j = Math.floor(v)
    const a = rows[j][i][1],
      b = rows[j][i + 1][1],
      c = rows[j + 1][i][1],
      d = rows[j + 1][i + 1][1]
    const p = u - i,
      q = v - j
    return p + q <= 1 ? a + (b - a) * p + (c - a) * q : d + (c - d) * (1 - p) + (b - d) * (1 - q)
  }
  return seaBed
}
export function drawIslands(g) {
  for (const { rows, n, m, step } of islands)
    for (let j = 0; j < m; j++)
      for (let i = 0; i < n; i++) {
        const [x, y, z] = rows[j][i]
        if (y <= sea) continue
        g.fillStyle = y > 7 ? '#48654f' : '#989180'
        g.fillRect(x - step / 2, z - step / 2, step, step)
      }
}

const ink = 0x1b2d35,
  white = 0xd4cfc0,
  blue = 0x316477,
  red = 0xbc422a,
  wood = 0x693e2a,
  gilt = 0xdba851
const tau = Math.PI * 2,
  sides = [-1, 1]

// Split the diagonal exactly as in islandFloor. Localising the faces to
// their own batch keeps the bay out of the city's inland views.
function land({ at, getKit }) {
  for (const { rows, n, m, x0, z0, step } of islands) {
    const cx = x0 + n * step * 0.5,
      cz = z0 + m * step * 0.5
    at(cx, cz, () => {
      const k = getKit()
      if (!k) return
      const local = ([x, y, z]) => [x - cx, y, z - cz]
      function face(a, b, c) {
        const lo = min(a[1], b[1], c[1]),
          hi = max(a[1], b[1], c[1])
        if (hi < sea - 1.8) return
        const steep = hi - lo > step * 0.64
        const shore = lo < -0.23
        const u = (a[0] + b[0] + c[0]) / 3,
          v = (a[2] + b[2] + c[2]) / 3
        const trail = (abs(u + 36) < 2 && v < 314) || (u > -61 && u < -36 && v >= 308 && v < 314)
        const color = shore
          ? 0x5b5856
          : steep
            ? lo > 2
              ? 0x686159
              : 0x8d8271
            : trail
              ? 0xa68c6b
              : lo < 3
                ? 0x78714b
                : 0x485c38
        k.face(trail ? 'paving' : 'plaster', color, [local(a), local(b), local(c)])
        // Keep every diagonal in the same paving grid.
        if (trail && k.uv) {
          let offset = k.uv.length - 6
          for (const [x, , z] of [a, b, c]) {
            k.uv[offset++] = x
            k.uv[offset++] = z
          }
        }
      }
      for (let j = 0; j < m; j++)
        for (let i = 0; i < n; i++) {
          const a = rows[j][i],
            b = rows[j][i + 1],
            c = rows[j + 1][i],
            d = rows[j + 1][i + 1]
          face(a, c, b)
          face(b, c, d)
        }
    })
  }
}
function forest({ at, getKit, pillar, solid }) {
  const rng = random(8072)
  // Leave the seaward view, uphill trail and summit promenade open.
  for (let i = 0; i < 460; i++) {
    const x = -98 + rng() * 85,
      z = 287 + rng() * 59,
      y = islandFloor(x, z)
    if (
      y < 0.68 ||
      (x > -36 && x < -24 && z > 303 && z < 314) ||
      (abs(x + 36) < 4.5 && z < 329) ||
      (abs(z - 312) < 6 && x > -65 && x < -34) ||
      hypot(x + 56, z - 316) < 7
    )
      continue
    const h = 2.27 + rng() * 2.94
    const color = [0x1e3935, 0x315142, 0x324535, 0x455436, 0x2d4939][i % 5]
    solid(x, z, 0.35, 0.35, y + h)
    at(x, z, () => {
      pillar(0, y - 0.57, 0, 0.165, h + 0.26, wood, 'timber')
      const k = getKit()
      if (!k) return
      const r = 0.83 + h * 0.166
      k.lathe(
        'plain',
        color,
        0,
        y + h,
        0,
        [
          [0, -0.86],
          [r, -0.37],
          [r * 0.75, 0.57],
          [0, 1.21],
        ],
        6,
      )
      for (let j = 0; j < 3; j++) {
        const angle = i + (j * tau) / 3,
          shift = r * (0.787 + 0.19 * sin(i + j))
        const top = y + h - 0.28 + 0.54 * cos(i * 2 + j * 3)
        k.lathe(
          'plain',
          [0x385638, 0x52613c, 0x293d32][j],
          sin(angle) * shift,
          top,
          cos(angle) * shift,
          [
            [0, -0.76],
            [r * 0.88, -0.19],
            [r * 0.71, 0.42],
            [0, 0.85],
          ],
          6,
        )
        k.box('timber', wood, 0, top - 1.16, 0, 0.094, hypot(shift, 1.08), 0.117, {
          rx: Math.atan2(shift, 1.08),
          yaw: angle,
        })
      }
      if (i % 2 === 0)
        k.lathe(
          'plain',
          0x425a2c,
          0,
          y,
          0,
          [
            [0.304, -0.58],
            [1.049, 0.218],
            [0.631, 0.56],
            [0, 0.74],
          ],
          6,
        )
    })
  }
}
function tower({ at, wall, solid, box, lamp, sign, getKit, pillar }) {
  const x = -56,
    z = 316,
    y = islandFloor(x, z)
  at(x, z, () => {
    wall(0, y - 0.18, 0, 5.25, 3.76, 5.25, white, 'plaster')
    wall(0, y + 3.58, 0, 5.59, 0.37, 5.59, ink, 'metal')
    box(0, y, -2.658, 1.8, 2.57, 0.127, ink)
    for (const a of sides) {
      box(a * 0.406, y + 0.13, -2.738, 0.768, 2.352, 0.091, blue)
      box(a * 0.406, y + 1.34, -2.792, 0.598, 0.939, 0.054, ink)
      lamp(a * 1.547, y + 1.98, -2.718, 0.164, 0.46, 0.239)
    }
    sign(0, y + 3, -2.653, 3.291, 0.671, '潮 見 灯 台', 'SHIOMI    /    LIGHT', gilt, Math.PI)
    solid(x, z, 3.5, 3.5, y + 20.41)
    solid(x, z, 1.58, 1.58, y + 22.546)
    solid(x, z, 6.3, 6.3, y + 20.41, y + 16)
    const k = getKit()
    if (!k) return
    k.lathe(
      'metal',
      white,
      0,
      y,
      0,
      [
        [1.76, 3.92],
        [1.001, 13.8],
        [1.2, 16.13],
        [3.398, 17.35],
      ],
      16,
    )
    for (let i = 0; i < 3; i++)
      k.at(0, y, 0, i === 0 ? 0 : i === 1 ? Math.PI / 2 : -Math.PI / 2, () => {
        box(0, 0.13, 2.68, 5.28, 0.584, 0.152, blue)
        box(0, 1.23, 2.684, 4.279, 1.729, 0.147, ink)
        for (let j = -2; j <= 2; j++) {
          lamp(0.827 * j, 1.344, 2.777, 0.728, 1.499, 0.066, j === 0 ? 0xb56733 : 0xf8b860)
          box(0.827 * j, 2.26, 2.818, 0.809, 0.073, 0.062, ink)
        }
        box(0, 2.953, 2.773, 4.591, 0.089, 0.407, red)
        box(0, 1.113, 2.75, 4.48, 0.118, 0.316, ink)
      })
    // A pair of interleaved helices rises and flares around the shaft.
    for (let i = 0; i < 12; i++) {
      const a = (i * tau) / 12
      for (const s of sides)
        for (let j = 0; j < 4; j++) {
          const point = (q) => {
            const r = 1.7 + 0.095 * (q - 1) ** 2,
              angle = a + s * q * 0.325
            return [sin(angle) * r, y + 3.942 + q * 3.34, cos(angle) * r]
          }
          const [x0, y0, z0] = point(j),
            [x1, y1, z1] = point(j + 1)
          const run = hypot(x1 - x0, z1 - z0)
          box(x0, y0, z0, 0.13, hypot(run, y1 - y0), 0.142, s === 1 ? white : blue, 'metal', {
            base: true,
            yaw: Math.atan2(x1 - x0, z1 - z0),
            rx: Math.atan2(run, y1 - y0),
          })
        }
      box(3.1 * sin(a), y + 17.46, 3.1 * cos(a), 0.153, 1.871, 0.196, ink)
      lamp(3.321 * sin(a), y + 19.656, 3.321 * cos(a), 0.261, 0.226, 0.257, 0xff7e34)
    }
    for (let j = 0; j < 4; j++) {
      const r = 1.7 + 0.095 * (j - 1) ** 2,
        t = 3.942 + j * 3.34
      k.lathe(
        'metal',
        white,
        0,
        y,
        0,
        [
          [r + 0.06, t],
          [r + 0.06, t + 0.14],
        ],
        20,
      )
    }
    k.lathe(
      'metal',
      ink,
      0,
      y,
      0,
      [
        [0.72, 16.41],
        [3.457, 17.12],
        [3.457, 17.61],
        [2.932, 17.61],
        [2.932, 19.15],
        [3.49, 19.15],
        [3.49, 19.631],
        [2.61, 20.41],
        [0, 20.41],
      ],
      24,
    )
    k.lathe(
      'daylight',
      0xffbe64,
      0,
      y,
      0,
      [
        [3.04, 17.79],
        [3.04, 19.04],
      ],
      24,
    )
    k.lathe(
      'daylight',
      0xff6942,
      0,
      y,
      0,
      [
        [3.499, 19.29],
        [3.499, 19.46],
      ],
      24,
    )
    pillar(0, y + 20.41, 0, 0.926, 0.66, ink)
    pillar(0, y + 21.07, 0, 0.718, 1.21, 0xffefc0, 'daylight')
    pillar(0, y + 22.28, 0, 0.958, 0.266, red)
    pillar(0, y + 22.536, 0, 0.097, 2.26, white)
    pillar(0, y + 24.782, 0, 0.159, 0.247, 0xff3320, 'daylight')
  })
}
function trail({ getKit, at, solid, pillar, box, lamp }) {
  for (const x of [-52, -47, -42])
    for (const z of [307, 315]) {
      const y = islandFloor(x, z)
      solid(x, z, 0.36, 0.36, y + 1.47)
      at(x, z, () => {
        pillar(0, y - 0.24, 0, 0.178, 1.31, ink)
        box(0, y + 1.035, 0, 0.488, 0.078, 0.488, red)
        lamp(0, y + 1.113, 0, 0.312, 0.241, 0.312)
        box(0, y + 1.354, 0, 0.574, 0.121, 0.574, ink)
      })
    }
  const rng = random(8317)
  at(-36, 310, () => {
    for (let i = 0; i < 640; i++) {
      const x = -28 + 39 * rng(),
        z = -22 + 35 * rng()
      if (
        (x > 0 && z > -6 && z < 3) ||
        abs(x) < 2.616 ||
        (x < 0 && z > -2.31 && z < 4.4) ||
        hypot(x + 20, z - 6) < 4.34
      )
        continue
      const y = islandFloor(x - 36, z + 310)
      if (y < -0.26) continue
      const k = getKit()
      if (!k) return
      k.lathe(
        'plain',
        [0x82914b, 0x6c7837, 0x48632b, 0x516a45][i % 4],
        x,
        y - 0.184,
        z,
        [
          [0.19, 0],
          [0.42, 0.271],
          [0.159, 0.421 + rng() * 0.36],
          [0, 0.653],
        ],
        5,
      )
    }
  })
  for (let i = 0; i < 6; i++)
    for (const s of sides) {
      const x = -36 + s * 2.48,
        z = 289 + i * 4.4,
        y = islandFloor(x, z)
      solid(x, z, 0.35, 0.35, y + 0.97)
      at(x, z, () => {
        pillar(0, y - 0.32, 0, 0.15, 1.043, ink)
        lamp(0, y + 0.723, 0, 0.25, 0.176, 0.25)
        box(0, y + 0.899, 0, 0.37, 0.071, 0.37, ink)
      })
    }
}

function moorings({ at, solid, box, pillar, lamp, getKit }) {
  // Hulls sit partway below the water plane. Each end tapers towards
  // the bow and stern. Keep the central swimming lane clear.
  for (const [x, z, length] of [
    [-8, 265, 6],
    [-73, 278, 5],
    [2, 284, 4],
    [-88, 275, 4.8],
  ]) {
    solid(x, z, length * 0.95, 1.64, sea + 0.54)
    solid(x, z, 0.127, 0.124, sea + length * 1.23)
    at(x, z, () => {
      const k = getKit()
      if (!k) return
      for (const s of sides) {
        const hull = [
          [s * -0.5, 0.56, 0.06],
          [s * -0.27, 0.51, 0.892],
          [s * 0.33, 0.57, 0.781],
          [s * 0.5, 0.69, 0.034],
        ]
        for (let i = 0; i < 3; i++) {
          const [a, b, h] = hull[i],
            [c, d, r] = hull[i + 1]
          k.face('metal', white, [
            [a * length, sea + b, s * h],
            [a * length * 0.91, sea - 0.32, s * h * 0.722],
            [c * length * 0.91, sea - 0.32, s * r * 0.722],
            [c * length, sea + d, s * r],
          ])
          k.face('timber', wood, [
            [a * length, sea + b, 0],
            [a * length, sea + b, s * h],
            [c * length, sea + d, s * r],
            [c * length, sea + d, 0],
          ])
        }
        box(0, sea + 0.443, s * 0.737, length * 0.584, 0.092, 0.067, red)
      }
      box(0, sea + 0.44, 0, length * 0.413, 0.692, 1.29, white)
      box(0, sea + 0.869, -0.66, length * 0.298, 0.195, 0.04, ink)
      pillar(0, sea + 0.5, 0, 0.053, length * 1.23 - 0.5, ink)
      lamp(0, sea + length * 1.23, 0, 0.12, 0.13, 0.12)
      // Small pennant and a slack, tied sail cover.
      k.face('cloth', red, [
        [0, sea + length * 1.23 - 0.16, 0],
        [length * 0.214, sea + length * 1.23 - 0.33, 0],
        [0, sea + length * 1.23 - 0.54, 0],
      ])
      box(-length * 0.175, sea + 1.381, 0, length * 0.364, 0.24, 0.311, blue)
    })
  }
}
function beach({ at, solid, box, wall, pillar, lamp, sign, getKit }) {
  // A two-lane seafront road. Painted stripes are flush with the path.
  for (let i = -4; i <= 2; i++)
    at(36 * i, 222, () => {
      box(0, 0.001, 0, 36, 0.014, 6.91, 0x36383d, 'plaster')
      for (const s of sides) {
        box(0, 0.015, s * 3.112, 36, 0.005, 0.111, white, 'plain')
        box(0, 0.001, s * 4.352, 36, 0.033, 1.792, 0x887968, 'paving')
      }
      for (let j = 0; j < 6; j++) box(j * 6 - 15, 0.015, 0, 3.3, 0.006, 0.11, gilt, 'plain')
      for (const j of [-1, 1]) {
        const x = j * 13.2
        wall(x, 0, 4.52, 0.196, 4.726, 0.196, ink, 'metal')
        box(x, 4.636, 3.93, 0.096, 0.122, 1.298, ink)
        lamp(x, 4.501, 3.322, 0.592, 0.17, 0.523)
        box(x, 4.672, 3.322, 0.744, 0.092, 0.666, ink)
        box(x, 3.93, 4.52, 1.66, 0.071, 0.067, ink)
        box(x + 0.412, 2.247, 4.52, 0.621, 1.685, 0.053, blue, 'cloth')
        for (const y of [2.85, 3.21, 3.57]) box(x + 0.414, y, 4.557, 0.519, 0.091, 0.036, white)
      }
    })
  at(-36, 222, () => {
    for (let i = -3; i <= 3; i++) box(i * 0.533, 0.024, 0, 0.312, 0.014, 5.99, white, 'plain')
  })
  const stalls = [
    [-66, '魚 市 場', 'FISH MARKET', blue],
    [-49, '波 の 家', 'SURF SHOP', red],
    [-22, '海 風 食 堂', 'SHIRASU   /   LUNCH', blue],
    [-5, '氷 菓 店', 'SHAVED ICE', red],
    [14, '渡 船 場', 'FERRY   /   TICKETS', blue],
    [33, '釣 具', 'BAIT   /   TACKLE', red],
  ]
  for (const [x, jp, en, c] of stalls)
    at(x, 211, () => {
      wall(0, 0, 0, 13.57, 3.4, 8.113, wood, 'timber')
      wall(0, 3.4, 0, 14.07, 0.461, 8.547, c, 'metal')
      box(0, 3.861, 0, 14.149, 0.105, 8.615, white)
      for (const s of sides) {
        for (let j = 0; j < 4; j++) {
          const u = s * (1.77 + j * 1.268)
          box(u, 0.442, 4.089, 1.192, 2.287, 0.132, ink)
          lamp(u, 0.812, 4.18, 1.027, 1.722, 0.054, j % 2 ? 0xb47944 : 0xdf994d)
          for (const y of [1.31, 2.13]) box(u, y, 4.229, 1.128, 0.047, 0.081, wood)
        }
        wall(s * 6.336, 0, 5.742, 0.197, 3.006, 0.192, ink)
      }
      box(0, 0, 4.106, 2.17, 2.764, 0.116, ink)
      for (const s of sides) {
        lamp(s * 0.497, 0.463, 4.187, 0.833, 1.942, 0.079, 0xb27846)
        box(s * 0.196, 1.088, 4.237, 0.07, 0.329, 0.087, white)
        wall(s * 4, 0.01, 4.648, 3.844, 0.86, 0.914, wood, 'timber')
        box(s * 4, 0.87, 4.648, 4.005, 0.097, 1.057, white)
        for (let j = 0; j < 4; j++) {
          pillar(s * (2.65 + j * 0.701), 0.967, 4.718, 0.209, 0.344, j % 2 ? white : c)
          pillar(s * (2.65 + j * 0.701), 1.311, 4.718, 0.217, 0.041, ink)
        }
      }
      for (let i = -10; i <= 10; i++) {
        box(i * 0.643, 2.846, 5, 0.644, 0.18, 1.974, i % 2 ? c : white, 'cloth')
        box(i * 0.643, 2.542, 5.91, 0.638, 0.321, 0.084, i % 2 ? c : white, 'cloth')
      }
      box(0, 3.008, 5.794, 6.086, 1.25, 0.232, ink)
      sign(0, 3.614, 5.926, 5.843, 1.099, jp, en, gilt)
      for (const s of sides) box(s * 2.54, 3.04, 4.941, 0.14, 0.128, 1.834, ink)
    })
  // Surfboards in a timber rack.
  at(-40, 214, () => {
    wall(0, 0, 0, 3.161, 0.367, 0.821, wood, 'timber')
    for (let j = 0; j < 4; j++) {
      const x = (j - 1.5) * 0.734
      solid(-40 + x, 214, 0.661, 0.244, 2.706)
      getKit()?.face('plain', [white, red, blue, gilt][j], [
        [x - 0.241, 0.347, 0.113],
        [x + 0.241, 0.347, 0.113],
        [x + 0.315, 1.534, 0.113],
        [x + 0.225, 2.342, 0.113],
        [x, 2.723, 0.113],
        [x - 0.225, 2.342, 0.113],
        [x - 0.315, 1.534, 0.113],
      ])
      box(x, 0.349, 0.127, 0.072, 2.288, 0.069, ink)
    }
    for (const s of sides) box(s * 1.507, 0.321, 0.225, 0.098, 0.991, 0.084, wood)
    box(0, 1.077, 0.221, 3.114, 0.094, 0.115, wood)
  })
  for (const x of [-110, -75, -53, -16, 4, 22, 58])
    at(x, 230, () => {
      solid(x, 230, 0.172, 0.172, 2.883)
      pillar(0, 0, 0, 0.078, 2.91, wood)
      for (let i = 0; i < 12; i++)
        getKit()?.lathe(
          'cloth',
          i % 2 ? white : x % 2 ? red : blue,
          0,
          0,
          0,
          [
            [1.779, 2.182],
            [1.779, 2.349],
            [0.31, 2.866],
            [0, 2.886],
          ],
          1,
          { from: (i * tau) / 12, to: ((i + 1) * tau) / 12 },
        )
      solid(x, 230, 3.122, 3.122, 2.858, 2.182)
      for (const s of sides) {
        wall(s * 0.831, 0, 0, 0.72, 0.31, 1.961, white, 'cloth')
        for (let j = -1; j <= 1; j++)
          box(s * 0.831 + j * 0.212, 0.3159, 0, 0.097, 0.013, 1.96, blue, 'cloth')
        box(s * 0.831, 0.31, -0.873, 0.73, 0.371, 0.259, wood)
      }
    })
}
export function coast(kit) {
  land(kit)
  forest(kit)
  tower(kit)
  trail(kit)
  moorings(kit)
  beach(kit)
}
