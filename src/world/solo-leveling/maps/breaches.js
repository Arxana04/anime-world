import { random } from '../../../shared/terrain-math.js'
import { ruin, burningWard } from './emberward.js'
import { coast } from './jeju.js'
import { shard, rod } from './depth.js'
import { chartRoom } from './chart-room.js'
import { courts } from './trials.js'
import { mine, mineDoor } from './mana-mine.js'
import { put, solid, seed, floor, places, portals } from './plan.js'
import { highPass } from './winter.js'
import { spruceAt } from './groves.js'
import { vault, resin, brood } from './hive.js'
const { PI, sin, cos, hypot } = Math
const cyan = 0x4ecffb,
  violet = 0xa27aff,
  ember = 0xff7436,
  amber = 0xffc653,
  rock = 0x423855,
  ink = 0x1c1d30
const base = { base: true }
// Preserve the original dungeon sequence independently of future changes
// to Seoul. The first city plan consumed five values for each of 48 lots.
const rng = random(seed)
for (let i = 0; i < 48 * 5; i++) rng()

function crystal(x, z, h, c) {
  const y = floor(x, z)
  solid(x, z, h * 0.27, h * 0.27, h + y)
  put(
    x,
    z,
    (k) => {
      k.lathe(
        'rubble',
        ink,
        0,
        -0.2,
        0,
        [
          [0.22 * h, 0],
          [0.17 * h, h * 0.14],
          [0, h * 0.16],
        ],
        7,
      )
      if (z > 400) {
        for (let i = 0; i < 4; i++) {
          k.at(0, 0, 0, (i * PI) / 2, () =>
            shard(
              k,
              i ? h * 0.091 : 0,
              0,
              0,
              h * 0.086,
              i ? h * (0.3 + 0.14 * i) : h,
              i ? h * 0.18 : 0,
              0x61293a,
              0x8b221c,
            ),
          )
        }
        return
      }
      for (let i = 0; i < 5; i++) {
        const l = h * (i ? 0.42 + i * 0.061 : 1),
          w = h * (i ? 0.049 : 0.09)
        k.at(
          0,
          0,
          0,
          i * PI * 0.5,
          () => {
            k.lathe(
              i % 2 ? 'metal' : 'daylight',
              c,
              0,
              0,
              0,
              [
                [w * 0.64, 0],
                [w, l * 0.25],
                [w * 0.85, l * 0.73],
                [0, l],
              ],
              5,
            )
          },
          i ? 0.44 : 0,
        )
      }
    },
    y,
  )
}
function pillar(x, z, h, r, c) {
  solid(x, z, r * 2.55, r * 2.55, h)
  put(x, z, (k) => {
    k.lathe(
      'ashlar',
      rock,
      0,
      0,
      0,
      [
        [1.32 * r, 0],
        [1.32 * r, 0.6],
        [r, 1.23],
        [r * 0.8, h * 0.7],
        [r, h - 1],
        [1.35 * r, h - 0.56],
        [1.35 * r, h],
      ],
      12,
    )
    for (const y of [1.07, h - 1.12])
      k.lathe(
        'daylight',
        c,
        0,
        y,
        0,
        [
          [r * 1.075, 0],
          [r * 1.075, 0.128],
        ],
        12,
      )
    for (let i = 0; i < 8; i++)
      k.at(0, 0, 0, PI * i * 0.25, () => {
        k.box('metal', ink, 0, h * 0.19, r * 0.873, 0.19, h * 0.49, 0.36)
        k.box('daylight', c, 0, h * 0.22, r * 1.057, 0.077, h * 0.38, 0.021)
      })
  })
}
function arch(x, z, w, h, c) {
  solid(x, z, w * 1.53, 3.66, h + 1.53, h - 0.14)
  for (const s of [-1, 1]) {
    solid(x, z + s * 1.75, 3.4, 0.5, h + 2.14, h - 1.88)
    for (let n = 0; n < 4; n++) {
      const t = (n + 0.5) / 4 - 0.5
      const y = h * (0.818 + 0.43 * t)
      solid(
        x + s * w * (0.352 - 0.32 * t),
        z,
        1.01 + w * 0.08,
        1.56,
        y + h * 0.054 + 0.35,
        y - h * 0.054 - 0.35,
      )
    }
  }
  for (const s of [-1, 1]) pillar(x + (s * w) / 2, z, h, w * 0.099, c)
  put(x, z, (k) => {
    k.box('ashlar', rock, 0, h - 0.14, 0, w * 1.35, 1.35, 3.1, base)
    k.box('metal', ink, 0, h + 1.17, 0, w * 1.53, 0.36, 3.66, base)
    for (const s of [-1, 1]) {
      k.box('daylight', c, 0, h + 0.82, s * 1.56, w * 1.28, 0.093, 0.11)
      k.at(
        s * w * 0.352,
        h * 0.818,
        0,
        0,
        () => {
          const len = hypot(w * 0.32, h * 0.43)
          k.box('ashlar', rock, 0, -len / 2, 0, 1.05, len, 1.56, base)
          k.box('daylight', c, 0, -len * 0.45, 0.79, 0.13, len * 0.9, 0.06)
        },
        0,
        s * Math.atan2(0.32 * w, 0.43 * h),
      )
      k.at(
        0,
        h + 0.13,
        s * 1.75,
        0,
        () => {
          k.box('metal', ink, 0, -1.42, 0, 2.84, 2.84, 0.47, base)
          k.box('daylight', c, 0, -0.92, s * 0.25, 1.84, 1.84, 0.08, base)
        },
        0,
        PI / 4,
      )
    }
  })
}
// A fractured volcanic cross-section around the cave. The interior edge
// never crosses the column line, leaving the centre of the path unobstructed.
const ledgeDepth = (i, j, s) => 1.08 + 0.54 * sin(i * 6.77 + j * 1.2 + s)
function basalt(k, h, d, s) {
  const rim = [0x332f41, 0x24253a, 0x403744, 0x4b3b44, 0x292434]
  for (let i = 0; i < 12; i++) {
    const z = ((i - 5.5) * d) / 12
    const span = d / 12 + 0.04
    for (let j = 0; j < 5; j++) {
      const y = (h * j) / 5
      const rise = h / 5
      const depth = ledgeDepth(i, j, s)
      // Only the front and the chipped lip are exposed. The original
      // masonry wall already closes the back of each pocket.
      const a = z - span * 0.5,
        b = z + span * 0.5
      const p = s * (depth + 0.63),
        q = s * (0.63 + depth * 0.53)
      const lo = [p, y, a],
        hi = [q, y + rise, b]
      const face = (c, points) => k.face('slate', c, s === 1 ? points.reverse() : points)
      face(rim[(i * 2 + j) % 5], [lo, [p, y, b], hi, [q, y + rise, a]])
      face(rim[(i * 3 + j) % 5], [[s * 0.68, y, a], [s * 0.68, y, b], [p, y, b], lo])
      face(rim[(j + 3) % 5], [lo, [q, y + rise, a], [s * 0.68, y + rise, a], [s * 0.68, y, a]])
      if ((i + j) % 3 === 0) {
        const line = p + s * 0.01
        const stripe = [
          [line, y + 0.11, a],
          [line, y + 0.26, b],
          [line, y + 0.32, b],
          [line, y + 0.14, a],
        ]
        k.face('daylight', 0xca4029, s === 1 ? stripe.reverse() : stripe)
      }
    }
  }
}
function hall(x, z, w, d, h, c, closed = false) {
  solid(x, z, w + 1, d + 1, h + 1.1, h)
  const nest = x === 0
  const cut = !nest && !closed
  const unbroken = (side) => nest || side < 0
  if (closed && !nest) chartRoom(x + w / 2, z, h, d)
  if (cut) mineDoor(x + w * 0.5, z, h, d)
  if (nest) vault(z, w, h, d, closed ? 0x982127 : 0x963426)
  else for (let n = -2; n <= 2; n++) solid(x, z + (n * d) / 5, w, 1.2, h, h - 0.653)
  for (const s of [-1, 1]) solid(x, z + (s * d) / 2, 12, 1.3, h, h * 0.72)
  put(x, z, (k) => {
    k.box(nest ? 'slate' : 'paving', nest ? 0x392730 : 0x403a54, 0, -0.26, 0, w, 0.282, d)
    k.box('rubble', ink, 0, h, 0, w + 1, 1.1, d + 1, base)
    for (const s of [-1, 1]) {
      if (unbroken(s)) k.box('ashlar', rock, w * 0.5 * s, 0, 0, 1.38, h, d)
      if (nest) {
        k.at((s * w) / 2, 0, 0, 0, () => basalt(k, h, d, -s))
        resin(k, d, s)
      } else {
        for (let n = -2; n <= 2; n++) {
          const u = s * w * 0.29,
            v = (n * d) / 5
          k.box('ashlar', 0x2a273f, u, 0.024, v, 4.36, 0.28, 4.36)
          k.box('metal', 0x786748, u, 0.304, v, 4.16, 0.096, 4.16)
          k.box('metal', ink, s * 3.85, 0.024, v, 0.24, 0.017, 4.82)
          for (const q of [-1, 1])
            k.box('metal', 0xbba772, s * 4.22, 0.025, v + q * 2.29, 0.76, 0.018, 0.165)
        }
        // Narrow bronze inlays bracket a dark processional strip.
        k.box('metal', 0x9d8758, s * 2.64, 0.024, 0, 0.077, 0.012, d)
        for (let j = -4; j <= 4; j++) {
          const v = (j * d) / 9
          k.box('metal', ink, s * 2.31, 0.025, v, 0.38, 0.015, 0.38, { yaw: PI / 4 })
          k.box('daylight', c, s * 2.31, 0.041, v, 0.15, 0.012, 0.15, { yaw: PI / 4 })
        }
        if (unbroken(s)) k.box('daylight', c, s * w * 0.5 - s * 0.75, 0.7, 0, 0.16, 0.15, d)
        k.box('metal', ink, s * 3.1, 0.023, 0, 0.47, 0.014, d)
        k.box('daylight', c, s * 3.1, 0.038, 0, 0.084, 0.015, d)
      }
      for (const turn of [-1, 1])
        k.box('ashlar', rock, s * (w + 12) * 0.25, 0, turn * d * 0.5, (w - 12) / 2, h, 1.3)
      k.box('ashlar', rock, 0, h * 0.72, s * d * 0.5, 12, h * 0.28, 1.3, base)
    }
    if (!nest)
      for (let n = -2; n <= 2; n++) {
        k.box('metal', ink, 0, h - 0.61, (n * d) / 5, w, 0.67, 1.2, base)
        k.box('daylight', c, 0, h - 0.653, (n * d) / 5, w * 0.37, 0.08, 0.29, base)
      }
    if (closed) k.box('ashlar', rock, 0, 0, -d / 2, 12, h, 1.3)
  })
  if (closed) solid(x, z - d / 2, 12, 1.3, h)
  for (const s of [-1, 1]) {
    if (unbroken(s)) solid(x + w * 0.5 * s, z, 1.38, d, h)
    if (x === 0)
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 5; j++) {
          const depth = ledgeDepth(i, j, -s)
          solid(
            x + s * (w / 2 - 0.63 - depth * 0.5),
            z + ((i - 5.5) * d) / 12,
            depth,
            d / 12,
            ((j + 1) * h) / 5,
            j ? (j * h) / 5 : -Infinity,
          )
        }
    for (const turn of [-1, 1]) solid(x + s * (w + 12) * 0.25, z + turn * d * 0.5, (w - 12) / 2, 1.3, h)
    for (let n = -2; n <= 2; n++) {
      if (!nest) pillar(x + w * 0.29 * s, z + (n * d) / 5, h, 1.47, c)
      crystal(x + s * (w / 2 - 3.2), z + (n * d) / 5, 2.6 + rng() * 4, c)
    }
  }
}
function dais(x, z, c) {
  // Keep the steps traversable. The throne and each finial have their own footprint.
  for (let i = 0; i < 5; i++) solid(x, z - 0.24 * i, 14 - i, 6 - i * 0.48, 0.41 * (i + 1))
  solid(x, z - 1, 5.4, 1.5, 11.53)
  solid(x, z + 0.54, 5.3, 1.79, 3.15)
  for (const s of [-1, 1]) solid(x + s * 2.63, z + 0.61, 0.83, 2.54, 4.42)
  for (let i = -4; i <= 4; i++) solid(x + i * 1.32, z - 1.34, 1.02, 1.02, 12.35 - Math.abs(i) * 1.45)
  put(x, z, (k) => {
    for (let i = 0; i < 5; i++)
      k.box('ashlar', rock, 0, i * 0.41, -0.24 * i, 14 - i, 0.41, 6 - i * 0.48)
    const glacial = x === 600
    const trim = glacial ? 0xbde8ff : 0xae7545
    const back = glacial ? 0x274370 : 0x571928
    k.box('metal', ink, 0, 2.05, -1, 5.4, 9.48, 1.5)
    k.box('cloth', back, 0, 2.78, -0.22, 4.72, 8.43, 0.19)
    k.box('metal', rock, 0, 2.05, 0.54, 5.3, 1.1, 1.79)
    k.box('cloth', back, 0, 3.14, 0.54, 4.41, 0.062, 1.8)
    for (const s of [-1, 1]) {
      k.box('metal', ink, s * 2.63, 2.05, 0.61, 0.83, 2.37, 2.54)
      k.box('daylight', c, s * 2.63, 4.38, 0.61, 0.26, 0.08, 2.31)
      for (const y of [2.23, 3.96]) k.box('metal', trim, s * 2.63, y, 0.61, 0.88, 0.16, 2.59)
      k.box('metal', trim, s * 2.63, 2.31, 1.89, 0.22, 1.68, 0.1)
      k.box('metal', trim, s * 2.17, 3.22, -0.087, 0.21, 8.27, 0.21)
      if (z === -89) continue
      for (let i = 0; i < 3; i++) {
        const a = 4.18 + i * 0.61
        rod(k, 'metal', trim, [0, a, 0.086], [s * 1.79, a + 2.3, 0.086], 0.16)
        rod(k, 'metal', trim, [s * 1.79, a + 2.3, 0.086], [0, a + 5.3, 0.086], 0.16)
      }
    }
    if (z !== -89) {
      shard(k, 0, 6, 0.21, 0.64, 3.18, 0, trim, c)
      for (let j = 0; j < 5; j++) {
        k.box('metal', trim, 0, 0.33 + 0.41 * j, 3.012 - 0.48 * j, 13.88 - j, 0.061, 0.05)
        for (let i = -4; i <= 4; i++)
          k.box('metal', trim, i, 0.21 + 0.41 * j, 3.014 - 0.48 * j, 0.118, 0.118, 0.04, { rz: PI / 4 })
      }
    }
    for (let i = -4; i <= 4; i++) {
      const h = 10.5 - Math.abs(i) * 1.45
      k.lathe(
        'metal',
        0x887456,
        i * 1.32,
        1.85,
        -1.34,
        [
          [0.46, 0],
          [0.51, h - 1.52],
          [0, h],
        ],
        6,
      )
      k.box('daylight', c, i * 1.32, 3.38, -0.77, 0.063, h - 3.31, 0.62)
    }
  })
}
mine()
courts()
hall(-600, 55, 30, 54, 11, cyan)
hall(-600, -8, 59, 60, 22, violet)
hall(-600, -75, 41, 48, 16, amber, true)
for (const [z, c] of [
  [83, cyan],
  [23, violet],
  [-50, amber],
])
  arch(-600, z, 12, 9, c)
dais(-600, -89, amber)
// Inlaid rings and a vertical wheel of cyan stone in the second court.
put(-600, -17, (k) => {
  k.lathe(
    'metal',
    0x2a2846,
    0,
    0.056,
    0,
    [
      [8.42, 0],
      [0, 0],
    ],
    64,
  )
  for (let j = 0; j < 36; j++) {
    const theta = (j * PI) / 18
    k.lathe(
      'paving',
      j % 3 ? 0x4c516f : 0x454561,
      0,
      0.063,
      0,
      [
        [7.93, 0],
        [4.21, 0],
      ],
      3,
      { from: theta, to: theta + PI / 18 - 0.008 },
    )
    k.at(0, 0, 0, theta, () => {
      k.box('metal', 0xad8660, 0, 0.06, 3.08, 0.094, 0.011, j % 3 ? 0.74 : 1.43)
      if (j % 3 === 0) k.box('daylight', cyan, 0, 0.066, 2.02, 0.3, 0.01, 0.3, { yaw: PI / 4 })
    })
  }
  for (let j = 0; j < 3; j++) {
    const r = 4 + j * 2
    k.lathe(
      'daylight',
      violet,
      0,
      0.07,
      0,
      [
        [r, 0],
        [r - 0.11, 0],
      ],
      48,
    )
  }
  for (let j = 0; j < 24; j++)
    k.at(0, 0, 0, (j * PI) / 12, () => {
      k.box('daylight', violet, 0, 0.068, 7, 0.12, 0.018, j % 3 ? 0.36 : 1.17)
    })
})
for (const s of [-1, 1])
  for (let i = -1; i <= 2; i++) {
    const x = -600 + s * 12,
      z = -8 + i * 11
    solid(x, z, 3.8, 4, 10)
    put(x, z, (k) => {
      k.box('ashlar', ink, 0, 0, 0, 3.8, 1.57, 4)
      k.lathe(
        'ashlar',
        0x635c79,
        0,
        1.57,
        0,
        [
          [1.8, 0],
          [1.22, 4],
          [1.94, 5.4],
          [1.41, 5.91],
          [0.64, 6.32],
          [0.65, 6.9],
          [0.97, 7.8],
          [0, 9.1],
        ],
        7,
      )
      for (const a of [-1, 1]) {
        k.box('daylight', cyan, -s * 0.843, 8.93, 0.33 * a, 0.28, 0.097, 0.38)
        k.box('metal', ink, -s * 1.13, 2.6, a * 1.31, 0.33, 5.56, 0.47)
        k.box('daylight', violet, -s * 1.31, 2.6, a * 1.31, 0.06, 5.1, 0.06)
      }
    })
  }
highPass()
// Snow forest, ruined causeway, ice citadel.
for (let i = 0; i < 217; i++) {
  const x = 600 + (rng() < 0.5 ? -1 : 1) * (11 + rng() * 119),
    z = rng() * 240 - 120
  if (Math.abs(x - 600) < 45 && z < -21) continue
  const h = 6 + rng() * 11,
    y = floor(x, z)
  if (Math.abs(x - 576) < 10 && Math.abs(z - 52) < 16) continue
  spruceAt(x, y, z, h)
}
for (const s of [-1, 1]) {
  for (let j = 0; j < 9; j++) crystal(600 + s * (7 + rng() * 2), 84 - 16 * j, 2.5 + rng() * 2, cyan)
  for (let i = 0; i < 7; i++) crystal(600 + s * (11 + i * 4), -57, 10 + rng() * 17, cyan)
}
arch(600, 37, 16, 10, 0xff3563)
arch(600, -57, 16, 13, cyan)
dais(600, -90, cyan)
for (const s of [-1, 1]) for (let i = 0; i < 4; i++) pillar(600 + s * 14, -68 - 9 * i, 14, 2, cyan)
// Ember avenues with paired spiked bastions.
for (const s of [-1, 1])
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < 3; j++) {
      const x = s * (26 + 33 * j + rng() * 7),
        z = -501 - i * 24,
        h = 12 + rng() * 53
      if (j === 0 && i % 3 !== 0) {
        ruin(x, z, h, s, i)
        continue
      }
      solid(x, z, 16, 16, h)
      put(x, z, (k) => {
        k.lathe(
          'ashlar',
          ink,
          0,
          0,
          0,
          [
            [8, 0],
            [7, h * 0.6],
            [8, h * 0.62],
            [6, h * 0.67],
            [6, h * 0.8],
            [8, h * 0.81],
            [0, h],
          ],
          8,
        )
        for (let q = 0; q < 8; q++)
          k.at(0, 0, 0, (q * PI) / 4, () => {
            k.box('metal', rock, 0, 0, 7, 0.69, h * 0.77, 0.9)
            k.box('daylight', ember, 0, h * 0.22, 7.48, 0.19, h * 0.54, 0.16)
            k.lathe(
              'metal',
              ink,
              0,
              h * 0.8,
              6,
              [
                [1.13, 0],
                [0, h * 0.18],
              ],
              5,
            )
          })
        for (const y of [0.36, 0.59, 0.79])
          k.lathe(
            'daylight',
            ember,
            0,
            h * y,
            0,
            [
              [7.4, 0],
              [7.4, 0.26],
            ],
            8,
          )
      })
    }
burningWard()
for (const i of [0, 2, 4]) arch(0, -521 - 36 * i, 18, 13 + i * 1.47, ember)
for (const s of [-1, 1]) {
  for (let i = 0; i < 16; i++) crystal(s * 7, i === 1 ? -529 : -514 - i * 11, 3 + rng() * 3, ember)
  for (let i = 0; i < 4; i++) pillar(s * (8 + 6 * i), -688, 30 - i * 4, 2.3, ember)
}
dais(0, -681, ember)
// Jeju volcanic coast, landing pad and nested basalt chambers.
put(0, 674, (k) => {
  k.lathe(
    'plain',
    0x545666,
    0,
    0.06,
    0,
    [
      [14, 0],
      [0, 0],
    ],
    48,
  )
  k.lathe(
    'plain',
    amber,
    0,
    0.073,
    0,
    [
      [11, 0],
      [10.65, 0],
    ],
    48,
  )
  for (const s of [-1, 1]) k.box('plain', 0xe8e2bf, s * 2.4, 0.081, 0, 1.17, 0.01, 8.4)
  k.box('plain', 0xe8e2bf, 0, 0.081, 0, 4.5, 0.01, 1.18)
  for (let i = 0; i < 32; i++)
    k.at(0, 0, 0, (i * PI) / 16, () => {
      k.box('plain', 0xd1d5c7, 0, 0.066, 12.4, 0.19, 0.009, 0.74)
      if (i % 2) return
      k.box('metal', ink, 0, 0.06, 13.7, 0.44, 0.077, 0.32)
      k.box('daylight', i % 4 ? cyan : amber, 0, 0.137, 13.7, 0.29, 0.051, 0.19)
    })
})
for (const s of [-1, 1])
  for (let i = 0; i < 6; i++) {
    const x = s * (19 + rng() * 5),
      z = 687 - i * 11
    solid(x, z, 7, 6, 4)
    put(x, z, (k) => {
      k.gable('cloth', 0x485949, 0, 2.3, 0, 6.6, 5.61, 1.91)
      k.box('cloth', 0x445846, 0, 0, 0, 6.6, 2.3, 5.61)
      k.box('metal', ink, 0, 0, 2.82, 1.64, 2.25, 0.11)
      k.box('daylight', amber, 0, 2.25, 2.93, 1.63, 0.08, 0.14)
      k.sign(
        0,
        2.73,
        2.84,
        2.12,
        0.56,
        (s > 0 ? 'E' : 'W') + '  /  0' + (i + 1),
        i % 3 === 0 ? 'FIELD MEDICAL' : 'OPERATIONS',
        i % 3 === 0 ? cyan : amber,
      )
      for (const side of [-1, 1]) {
        k.box('metal', 0x2b3636, 0, 0.04, 2.81 * side, 6.64, 0.17, 0.082)
        // Use a flush seam on the tent canvas. This frees the geometry
        // from the hidden sides of the straps for the foreground pines.
        const pane = (skin, color, depth, h, center, width, rise) => {
          const a = side * depth,
            b = center - width / 2,
            e = b + width
          const face = [
            [a, h, b],
            [a, h, e],
            [a, h + rise, e],
            [a, h + rise, b],
          ]
          k.face(skin, color, side > 0 ? face.reverse() : face)
        }
        for (const v of [-2.78, -1.36, 0, 1.36, 2.78]) pane('metal', 0x879a7e, 3.319, 0, v, 0.079, 2.36)
        for (const v of [-1.96, 0, 1.96]) {
          pane('cloth', ink, 3.31, 0.86, v, 1.08, 0.78)
          pane('daylight', i % 3 === 0 ? 0x70beb6 : 0xa67442, 3.34, 0.91, v, 0.97, 0.66)
          pane('cloth', 0x243937, 3.37, 0.91, v, 0.053, 0.66)
          pane('cloth', 0x243937, 3.39, 1.19, v, 1, 0.05)
        }
        k.box('metal', 0x2c383e, side * 3.31, 2.24, 0, 0.13, 0.11, 5.88)
        pane('cloth', 0xbbae7a, 3.33, 0.32, 0, 5.62, 0.077)
      }
    })
  }
// Landing beacons, mast-mounted floodlights and reinforced supply cases.
for (const s of [-1, 1]) {
  for (const z of [685, 661, 638]) {
    const x = s * 14
    solid(x, z, 0.72, 0.72, 6.84)
    solid(x + s * 1.73, z, 1.83, 1.11, 1.16)
    put(x, z, (k) => {
      k.box('metal', ink, 0, 0, 0, 0.68, 0.5, 0.68)
      k.box('metal', 0x414955, 0, 0.5, 0, 0.18, 5.86, 0.18)
      k.box('metal', ink, 0, 5.99, 0, 2.27, 0.13, 0.19, base)
      for (const a of [-1, 1]) {
        k.box('metal', ink, a * 0.68, 6.12, 0, 1.02, 0.62, 0.26, base)
        for (const v of [-1, 1])
          k.box('daylight', 0xffde9f, a * 0.68, 6.17, 0.14 * v, 0.87, 0.48, 0.049)
      }
      const c = s * 1.73
      k.box('metal', 0x53625c, c, 0.02, 0, 1.8, 1.08, 1.08)
      for (const a of [-1, 1]) k.box('metal', ink, c + a * 0.58, 0, 0, 0.13, 1.15, 1.13)
      k.box('plain', amber, c, 0.63, 0.554, 0.62, 0.19, 0.048)
      k.box('metal', ink, c, 0.45, 0.55, 0.28, 0.12, 0.059)
    })
  }
}
coast()
hall(0, 588, 28, 56, 12, amber)
hall(0, 525, 56, 52, 18, 0xfe5462, true)
for (const s of [-1, 1])
  for (let j = 0; j < 34; j++) {
    const x = s * (9 + rng() * 39),
      z = 610 + rng() * 6,
      h = 4 + rng() * 13
    const toe = 619 + sin(x * 4.7) * 1.91
    solid(x, toe, 4, 4, h)
    put(x, z, (k) =>
      k.lathe(
        'rubble',
        ink,
        0,
        -0.3,
        0,
        [
          [2.34, 0],
          [2.13, h * 0.77],
          [1.33, h],
          [0, h * 1.04],
        ],
        6,
      ),
    )
  }
solid(0, 617, 12, 1.6, 12, 7)
for (let j = 0; j < 13; j++) {
  const x = (j - 6) * 0.91,
    h = 12 + rng() * 4
  put(x, 617, (k) =>
    k.lathe(
      'rubble',
      rock,
      0,
      7,
      0,
      [
        [0.12, 0],
        [0.81, 3.6],
        [0.77, h - 6],
        [0, h - 4],
      ],
      6,
    ),
  )
}
for (const s of [-1, 1])
  for (let j = 0; j < 6; j++) {
    const x = s * (6 + rng() * 4),
      z = 505 + 7 * j
    brood(x, z, s, j)
  }
for (const [x, z, r] of places.slice(1))
  for (let j = 0; j < 82; j++) {
    const u = x + (r - 29 + rng() * 36) * cos(j * 2.4),
      v = z + (r - 29 + rng() * 36) * sin(j * 2.4)
    const h = 2 + rng() * 6,
      y = floor(u, v)
    if (y < 0.5) continue
    solid(u, v, 2.4, 2.4, y + h)
    put(
      u,
      v,
      (k) =>
        k.lathe(
          'rubble',
          rock,
          0,
          -2,
          0,
          [
            [2, 0],
            [1.52, h * 0.75],
            [0, h],
          ],
          6,
        ),
      y,
    )
  }
for (const [x, z, c, dir, label] of portals) {
  for (const s of [-1, 1]) {
    solid(x + 6.5 * s, z, 1.1, 1.1, 3)
    put(x + 6.5 * s, z, (k) => {
      k.box('metal', ink, 0, 0, 0, 1.1, 3, 1.1)
      k.box('daylight', c, 0, 2.68, 0, 1.15, 0.14, 1.15)
      k.sign(
        0,
        1.63,
        0.59 * dir,
        2.46,
        0.72,
        label,
        dir > 0 ? 'GATE   /   07' : 'RETURN',
        c,
        dir > 0 ? 0 : PI,
      )
    })
  }
}
