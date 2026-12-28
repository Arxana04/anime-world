import { put, solid } from './plan.js'
const { PI, cos, sin } = Math
const tyre = 0x12141c,
  trim = 0x222b36,
  rim = 0xb1bbc6,
  white = 0xe7eff8,
  amber = 0xffab1c,
  red = 0xff192b
const base = { base: true }

// Horizontal body sections from the front fascia around the passenger side.
// Each adjacent pair shares its outline, from the sills up to the roof crown.
function section(y, w, front, rear, ch) {
  return [
    [-w + ch, y, front],
    [w - ch, y, front],
    [w, y, front - ch],
    [w, y, rear + ch],
    [w - ch, y, rear],
    [-w + ch, y, rear],
    [-w, y, rear + ch],
    [-w, y, front - ch],
  ]
}
function band(k, a, b, color, glass = false) {
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    const tint = glass && i % 2 === 0 ? (i % 4 === 0 ? 0x344d69 : 0x21374e) : color
    k.face('metal', tint, [a[i], a[j], b[j], b[i]])
  }
}
function wheel(k, s, z, r) {
  k.at(
    s * 0.78,
    r,
    z,
    0,
    () => {
      // Tread, chamfered sidewall and inset alloy lip share an axle.
      const circle = (radius, y) =>
        Array.from({ length: 12 }, (_, i) => [
          radius * sin((i * PI) / 6),
          y,
          radius * cos((i * PI) / 6),
        ])
      const bead = circle(r, 0)
      const tread = circle(r, 0.162)
      const shoulder = circle(r * 0.91, 0.197)
      const lip = circle(r * 0.68, 0.197)
      const alloy = circle(r * 0.6, 0.204)
      for (const [a, b, tint] of [
        [bead, tread, tyre],
        [tread, shoulder, tyre],
        [shoulder, lip, tyre],
        [lip, alloy, rim],
      ]) {
        for (let i = 0; i < 12; i++) {
          const j = (i + 1) % 12
          k.face('metal', tint, [a[i], a[j], b[j], b[i]])
        }
      }
      k.face('metal', trim, alloy)
      for (let i = 0; i < 6; i++) {
        const a = (i * PI) / 3
        const point = (t, f) => [r * f * sin(t), 0.208, r * f * cos(t)]
        k.face('metal', rim, [
          point(a - 0.47, 0.16),
          point(a - 0.08, 0.63),
          point(a + 0.18, 0.63),
          point(a + 0.47, 0.16),
        ])
      }
      k.face('metal', rim, circle(0.058, 0.211))
    },
    0,
    (-s * PI) / 2,
  )
}

function lamps(k, half, van) {
  for (const end of [-1, 1])
    k.at(0, 0, 0, end > 0 ? 0 : PI, () => {
      const front = end > 0,
        z = half - 0.09
      // Plate pocket, two-stage grille, chrome blade and paired reverse lights.
      k.box('metal', trim, 0, 0.42, z, front ? 1.19 : 0.62, 0.305, 0.04)
      k.box('metal', van ? white : amber, 0, 0.49, z + 0.026, 0.49, 0.141, 0.025)
      const stripe = (color, x, y, w, h, offset) =>
        k.face('metal', color, [
          [x - w / 2, y, z + offset],
          [x + w / 2, y, z + offset],
          [x + w / 2, y + h, z + offset],
          [x - w / 2, y + h, z + offset],
        ])
      for (let j = -2; j <= 2; j++) stripe(trim, j * 0.068, 0.518, 0.033, 0.077, 0.041)
      k.box('metal', rim, 0, 0.728, z, 1.42, 0.025, 0.061)
      k.box('metal', trim, 0, 0.313, z - 0.04, 1.47, 0.073, 0.14, base)
      if (front) {
        for (let j = 0; j < 3; j++) stripe(0x637082, 0, 0.443 + j * 0.118, 1.07, 0.018, 0.024)
      }
      for (const s of [-1, 1]) {
        const a = s * 0.61
        k.box('metal', trim, a, 0.58, z, 0.33, 0.156, 0.067)
        k.box('daylight', front ? white : red, a, 0.614, z + 0.033, 0.312, 0.089, 0.025)
        k.box('daylight', front ? amber : white, a, 0.591, z + 0.038, 0.18, 0.016, 0.018)
        k.box('daylight', front ? white : red, s * 0.65, 0.396, z - 0.006, 0.138, 0.042, 0.061)
        const corners = [
          [0.761, 0.603, z + 0.006],
          [0.935, 0.647, z - 0.168],
          [0.935, 0.747, z - 0.168],
          [0.761, 0.718, z + 0.006],
        ]
        k.face(
          'daylight',
          front ? amber : red,
          s > 0 ? corners : corners.reverse().map(([x, y, p]) => [-x, y, p]),
        )
      }
    })
}

function coach(k, van, color, half) {
  const f = half - 0.09
  const belt = van ? 1.05 : 0.91,
    top = van ? 2.08 : 1.31
  const nose = van ? 2.28 : 1.22,
    tail = van ? -2.65 : -1.77
  const brow = van ? 1.56 : 0.44,
    back = van ? -2.59 : -0.99
  const crown = van ? 0.837 : 0.708
  const skirt = section(0.208, 0.83, f - 0.14, -f + 0.14, 0.195)
  const bumper = section(0.39, 0.922, f, -f, 0.178)
  const waist = section(0.761, 0.922, f, -f, 0.178)
  const hood = section(belt, 0.878, nose, tail, 0.13)
  const roof = section(top, crown, brow, back, 0.105)
  const cap = section(top + 0.074, crown - 0.074, brow - 0.098, back + 0.098, 0.118)
  k.face('metal', tyre, skirt.slice().reverse())
  band(k, skirt, bumper, trim)
  band(k, bumper, waist, color)
  band(k, waist, hood, color)
  band(k, hood, roof, color, true)
  band(k, roof, cap, color)
  k.face('metal', color, cap)

  for (const s of [-1, 1]) {
    const side = (tint, points) => k.face('metal', tint, s > 0 ? points : points.slice().reverse())
    const panel = (tint, x, y, z, w, h) => {
      const X = (e) => s * (x - (Math.max(0, e - belt) * (0.878 - crown)) / (top - belt))
      side(tint, [
        [X(y), y, z + w / 2],
        [X(y), y, z - w / 2],
        [X(y + h), y + h, z - w / 2],
        [X(y + h), y + h, z + w / 2],
      ])
    }
    const glazing = (tint, z1, z2, d = 0.006) =>
      side(tint, [
        [s * (0.878 + d), belt, z1],
        [s * (0.878 + d), belt, z2],
        [s * (crown + d), top, z2],
        [s * (crown + d), top, z1],
      ])
    glazing(trim, 0.024, -0.101)
    if (van) {
      glazing(color, -0.105, -2.468)
      glazing(0x33465d, -0.28, -2.34, 0.012)
      glazing(color, 0.84, 0.052)
      glazing(trim, 0.93, 0.84)
      panel(amber, 0.929, 0.627, 0, 5.07, 0.128)
      panel(0xee4829, 0.93, 0.552, 0, 5.07, 0.053)
      panel(white, 0.892, 1.23, -1.34, 1.26, 0.614)
      panel(0xfe3321, 0.898, 1.305, -1.34, 0.148, 0.46)
      panel(0xfe3321, 0.899, 1.46, -1.34, 0.46, 0.148)
    } else {
      panel(0x764529, 0.927, 0.426, 0, 1.89, 0.067)
      for (let i = -3; i <= 3; i++)
        panel(i % 2 ? white : tyre, 0.928, 0.576, 0.55 + i * 0.074, 0.073, 0.074)
    }
    for (const z of [van ? 0.88 : 0, -0.96]) {
      panel(trim, 0.929, 0.397, z, 0.012, 0.355)
      k.box('metal', rim, s * 0.934, 0.691, z + 0.184, 0.039, 0.043, 0.208)
    }
    const at = van ? 1.79 : 0.89
    k.box('metal', trim, s * 0.917, belt + 0.014, at, 0.154, 0.057, 0.089, base)
    k.box('metal', color, s * 0.992, belt + 0.052, at, 0.134, 0.105, 0.152, base)
    k.box('metal', 0x7e9ab2, s * 0.99, belt + 0.068, at - 0.077, 0.112, 0.071, 0.016)
    for (const end of [-1, 1]) wheel(k, s, end * (half - 0.84), van ? 0.365 : 0.338)
  }
  const y = top + 0.074
  if (van) {
    k.box('metal', trim, 0, y, 1, 1.47, 0.089, 0.324)
    for (let n = -3; n <= 3; n++)
      k.box(
        'daylight',
        n < 0 ? red : n ? 0x2895ff : white,
        n * 0.2,
        y + 0.089,
        1,
        0.187,
        0.17,
        0.28,
      )
    k.box('metal', rim, 0, y + 0.259, 1, 1.43, 0.024, 0.304)
  } else {
    k.box('metal', trim, 0, y, -0.27, 0.62, 0.043, 0.242)
    k.box('daylight', amber, 0, y + 0.043, -0.27, 0.575, 0.14, 0.186)
    for (const s of [-1, 1])
      k.sign(0, y + 0.109, -0.27 + s * 0.096, 0.416, 0.122, 'TAXI', '', amber, s === 1 ? 0 : PI)
  }
  lamps(k, half, van)
}
export function vehicle(x, z, turn, van, tint) {
  const len = van ? 5.64 : 4.47
  solid(x, z, 2.12, len, van ? 2.46 : 1.57)
  put(x, z, (k) => k.at(0, 0, 0, turn, () => coach(k, van, tint, len / 2)))
}
