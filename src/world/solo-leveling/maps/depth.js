// Ground, ceiling and drawing share these dimensions. All pieces feed the
// existing spatial batches, including the sloping faces and metalwork.
import { put, solid } from './plan.js'
export const { PI, sin, cos, hypot } = Math
export const sides = [-1, 1]
export const dark = 0x1d1b30,
  iron = 0x373244,
  gold = 0xbd9259,
  frost = 0x81deff
export const base = { base: true }

export function slab(skin, c, x, z, w, d, h, y = 0) {
  solid(x, z, w, d, y + h, y <= 0 ? -Infinity : y)
  put(x, z, (k) => k.box(skin, c, 0, y, 0, w, h, d, base))
}

// A splintered prism. One broad face carries the pale seam, while the
// remaining faces are ordinary rough mineral in the color of the local rock.
export function shard(k, x, y, z, r, h, lean, tone, lit, angle = 0) {
  const p = (i, tip) => {
    const a = angle + i * PI * 0.5
    const f = tip ? 0.76 : 1
    return [
      x + cos(a) * r * f + (tip ? lean * 0.71 : 0),
      y + (tip ? h * (0.62 + 0.135 * sin(a)) : 0),
      z + sin(a) * r * f,
    ]
  }
  const apex = [x + lean, y + h, z + r * 0.21]
  for (let i = 0; i < 4; i++) {
    const a = p(i, true),
      b = p(i + 1, true)
    k.face(i === 0 ? 'daylight' : 'metal', i === 0 ? lit : tone, [p(i + 1, false), p(i, false), a, b])
    k.face(i % 2 ? 'metal' : 'daylight', i % 2 ? tone : lit, [b, a, apex])
  }
}

// Lay a section along a line in its own coordinate frame so the face UVs
// keep metre scale and the underside is visible above the camera.
export function rod(k, skin, c, [x, y, z], [a, b, v], w) {
  const dx = a - x,
    dy = b - y,
    dz = v - z
  const yaw = Math.atan2(dx, dz)
  const rx = -Math.atan2(dy, hypot(dx, dz))
  k.at(
    (x + a) / 2,
    (y + b) / 2,
    (z + v) / 2,
    yaw,
    () => k.box(skin, c, 0, -w * 0.5, 0, w, w, hypot(dx, dy, dz), base),
    rx,
  )
}

// Annular profile, usable on a floor or as a wheel on a turned frame.
export function band(k, skin, c, r, w, y = 0, parts = 40) {
  k.lathe(
    skin,
    c,
    0,
    y,
    0,
    [
      [r, 0],
      [r - w, 0],
    ],
    parts,
  )
}

export function flame(k, x, y, z, r, h, c) {
  k.lathe(
    'daylight',
    c,
    x,
    y,
    z,
    [
      [r * 0.52, 0],
      [r, h * 0.26],
      [r * 0.41, h * 0.67],
      [0, h],
    ],
    6,
  )
  for (const d of sides)
    shard(
      k,
      x + d * r * 0.7,
      y,
      z + r * 0.24,
      r * 0.39,
      h * (0.73 + d * 0.13),
      d * r * 0.61,
      0x815070,
      c,
    )
}
