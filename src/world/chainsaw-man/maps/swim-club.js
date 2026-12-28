import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { beam } from '../../province-craft.js'
import { clockFace, base, sides } from './street-detail.js'

const deck = 16.45,
  basin = 14.75,
  surface = 16.29,
  roof = 14.7
const white = 0xe6dfd1,
  navy = 0x153c58,
  steel = 0xb3c0c4,
  blue = 0x52b3c4,
  red = 0xce4232,
  gold = 0xffc645
const count = 80,
  tread = 0.3,
  top = 9.5,
  start = top - count * tread
const center = -1,
  halfLength = 10,
  halfWidth = 4.8
const stepWidth = 0.32,
  steps = 6

// The stairwell is outside the school's stacked floors. Its solid concrete
// base is walkable even at the ground-level approach on the west side.
export function clubFloor(x, z, y) {
  const u = x + 44,
    v = z + 88
  if (v >= -14 && v < -10 && u >= start && u <= 15)
    return (Math.min(count, 1 + Math.floor((u - start) / tread)) * deck) / count
  if (!Number.isFinite(y) || y < 4.5 || Math.abs(u) > 15 || Math.abs(v) > 10) return -Infinity
  const rim = Math.min(halfLength - Math.abs(u), halfWidth - Math.abs(v - center))
  if (rim <= 0) return deck
  const index = Math.min(steps, 1 + Math.floor((halfLength - Math.abs(u)) / stepWidth))
  return deck - ((deck - basin) * index) / steps
}
export function clubWater(x, z, y) {
  return y >= 4.5 &&
    Number.isFinite(y) &&
    Math.abs(x + 44) < halfLength &&
    Math.abs(z + 89) < halfWidth
    ? surface
    : -Infinity
}

function stairs(k, block) {
  const rise = deck / count
  for (let i = 0; i < count; i++) {
    const x = start + i * tread,
      h = (i + 1) * rise
    k?.box('plaster', 0xa4aaa8, x + tread / 2, 0, -12, tread, h, 4)
    k?.box('metal', steel, x + 0.041, h, -12, 0.081, 0.009, 3.78)
    if (i % 4 === 0)
      for (const z of [-13.92, -10.08]) {
        k?.box('metal', navy, x + 0.02, h - 0.071, z, 0.079, 1.183, 0.082)
        if (i % 16 === 0) k?.box('daylight', 0xffc864, x + 0.02, h + 0.836, z, 0.114, 0.176, 0.124)
      }
    // The parapet follows the stair rise, including between posts.
    for (const z of [-13.92, -10.08]) block(x + tread / 2, z, tread, 0.079, h + 1.081)
  }
  if (!k) return
  k.box('plaster', 0xbcc0b1, (top + 15) / 2, 0, -12, 15 - top, deck, 4)
  for (const z of [-13.92, -10.08])
    for (const h of [0.34, 0.68, 1.08])
      beam(k, 'metal', navy, [start, h + rise, z], [top, deck + h, z], 0.061)
  for (let i = 0; i < 6; i++) {
    const x = -9.5 + i * 4,
      h = Math.min(deck, ((x - start) / tread) * rise)
    k.box('plaster', 0x546778, x, 0, -14.071, 0.46, h - 0.319, 0.142)
    if (!i) continue
    k.box('metal', navy, x - 1.948, 0.77, -14.017, 3.321, 1.4, 0.033)
    for (let j = -3; j <= 3; j++)
      k.box('metal', steel, x - 1.948 + j * 0.461, 0.79, -14.066, 0.044, 1.36, 0.068)
  }
  k.box('metal', navy, -7.08, 2.227, -14.064, 4.925, 0.949, 0.171)
  k.sign(
    -7.08,
    2.704,
    -14.159,
    4.83,
    0.887,
    '←  水 泳 部',
    'SWIM CLUB   /   ROOFTOP',
    blue,
    Math.PI,
  )
}

function guard(k, block, x, z, length, vertical = false) {
  block(x, z, vertical ? 0.093 : length, vertical ? length : 0.093, deck + 1.918, roof)
  k?.at(x, deck, z, vertical ? Math.PI / 2 : 0, () => {
    k.box('plaster', white, 0, 0, 0, length, 0.189, 0.186)
    for (const y of [0.183, 0.97, 1.85]) k.box('metal', navy, 0, y, 0, length, 0.063, 0.069, base)
    const n = Math.ceil(length / 0.281)
    for (let i = 0; i <= n; i++) {
      const w = i % 6 ? 0.019 : 0.063
      k.box('metal', navy, length * (i / n - 0.5), 0.171, 0, w, 1.704, w)
    }
  })
}
function lanes(k) {
  k.box('paving', 0x99dfdf, 0, roof, center, 20, 0.05, 9.6)
  const strip = (x, z, w, d) => k.box('paving', white, x, roof, z, w, deck - roof, d)
  strip(0, -7.9, 30, 4.2)
  strip(0, 6.9, 30, 6.2)
  for (const s of sides) {
    strip(12.5 * s, center, 5, 9.6)
    for (let i = 0; i < steps - 1; i++) {
      const x = s * (10 - (i + 0.5) * stepWidth),
        height = ((steps - i - 1) * (deck - basin)) / steps
      k.box('paving', 0x7ecad3, x, basin, center, stepWidth, height, 9.6)
      k.box('plain', white, x - s * 0.136, basin + height, center, 0.045, 0.004, 9.6)
    }
    for (let j = -1; j <= 1; j++)
      for (const offset of [-0.148, 0.148])
        k.box('metal', steel, s * (10.44 + offset), deck, center + 3.14 * j, 0.067, 0.018, 3.134)
    for (let j = -24; j <= 24; j++)
      k.box('metal', 0x677579, j * 0.416, deck, center + s * 5.131, 0.346, 0.012, 0.146)
    for (let i = 0; i < 4; i++) {
      const z = center + (i - 1.5) * 2.4
      k.box('metal', navy, 10.981 * s, deck, z, 0.684, 0.013, 0.83)
      k.at(
        10.981 * s,
        deck + 0.029,
        z,
        (s * Math.PI) / 2,
        () => k.sign(0, 0, 0, 0.61, 0.447, String(i + 1), '', blue),
        -Math.PI / 2,
      )
    }
  }
  for (let i = 0; i < 4; i++) {
    const z = center + (i - 1.5) * 2.4
    k.box('plain', navy, 0, basin, z, 15.95, 0.018, 0.16)
    for (const s of sides) k.box('plain', navy, s * 7.85, basin + 0.001, z, 0.221, 0.023, 0.966)
  }
  for (const z of [center - 2.4, center, center + 2.4]) {
    k.box('plain', white, 0, surface, z, 20, 0.026, 0.032, base)
    for (let i = -23; i <= 23; i++)
      k.at(
        i * 0.422,
        surface,
        z,
        0,
        () => {
          k.lathe(
            'plain',
            Math.abs(i) > 18 ? red : i % 2 ? white : blue,
            0,
            -0.179,
            0,
            [
              [0.068, 0],
              [0.082, 0.073],
              [0.082, 0.279],
              [0.068, 0.354],
            ],
            6,
          )
        },
        0,
        -Math.PI / 2,
      )
  }
}

export function swimClub(k, block) {
  stairs(k, block)
  guard(k, block, -2.686, -9.91, 24.628)
  guard(k, block, 14.14, -9.91, 1.72)
  guard(k, block, 12.241, -13.92, 5.484)
  guard(k, block, 14.93, -2, 23.96, true)
  guard(k, block, -14.93, 0, 19.92, true)
  for (const s of sides) {
    guard(k, block, 8.725 * s, 9.91, 12.432)
    block(s * 8.77, 7.96, 4.57, 0.79, deck + 0.826, roof)
    for (const z of [-8.51, 7.77]) block(13.64 * s, z, 0.254, 0.254, deck + 6.112, roof)
  }
  block(-13.737, 13.023, 0.178, 0.216, 2.5)
  if (!k) return
  // The ordinary pupil entrance remains open. A hand-painted arrow points
  // around the west end of the building to the separate evening entrance.
  k.box('metal', navy, -13.737, 0, 13.023, 0.168, 2.5, 0.203)
  k.box('metal', navy, -13.737, 1.822, 13.023, 2.837, 0.716, 0.151)
  k.sign(-13.737, 2.185, 13.111, 2.727, 0.626, '← 水泳部', 'WEST STAIRS', gold)
  k.box('metal', navy, -15.112, 1.677, -7, 0.138, 0.781, 3.293)
  k.sign(-15.207, 2.071, -7, 3.202, 0.703, '水泳部 →', 'POOL    /   NORTH', blue, -Math.PI / 2)
  lanes(k)
  for (const s of sides) {
    for (const z of [-8.51, 7.77]) {
      const x = 13.64 * s
      k.lathe(
        'metal',
        navy,
        x,
        deck,
        z,
        [
          [0.201, 0],
          [0.201, 0.4],
          [0.111, 0.56],
          [0.082, 5.331],
          [0, 5.348],
        ],
        8,
      )
      k.box('metal', navy, x, deck + 5.02, z, 2.4, 1.092, 0.24, base)
      for (let j = -2; j <= 2; j++)
        for (const y of [5.148, 5.596])
          k.box(
            'daylight',
            0xfff0b4,
            x + j * 0.448,
            deck + y,
            z - Math.sign(z) * 0.156,
            0.328,
            0.352,
            0.108,
            base,
          )
    }
    const x = s * 8.77
    for (const a of sides) k.box('metal', navy, x + 1.83 * a, deck, 7.96, 0.099, 0.834, 0.616)
    for (let i = -1; i <= 1; i++)
      k.box('timber', 0xab6844, x, deck + 0.375, 7.934 + i * 0.179, 4.57, 0.055, 0.153, base)
    k.box('timber', 0xa9663b, x, deck + 0.588, 8.167, 4.57, 0.229, 0.059)
    k.box('cloth', s === 1 ? red : navy, x + 0.49, deck + 0.43, 7.95, 0.612, 0.181, 0.416)
    k.box('cloth', white, x + 0.49, deck + 0.611, 7.95, 0.521, 0.052, 0.379)
    for (const z of [-5.17, 3.18]) {
      for (const side of sides) {
        const a = z + side * 0.3
        beam(k, 'metal', steel, [s * 10.237, deck, a], [s * 10.237, deck + 0.858, a], 0.059)
        beam(k, 'metal', steel, [s * 10.237, deck + 0.858, a], [s * 8.644, deck + 0.239, a], 0.059)
        beam(k, 'metal', steel, [s * 8.644, deck + 0.239, a], [s * 8.644, deck - 1.17, a], 0.059)
      }
    }
  }
  k.box('metal', navy, 0, deck, 7.753, 4.684, 0.895, 0.063)
  k.sign(
    0,
    deck + 0.491,
    7.71,
    3.75,
    0.654,
    '第 四 水 泳 部',
    '4 LANES    /    20 m',
    gold,
    Math.PI,
  )
  for (const x of [-5, -1]) k.box('metal', navy, x, deck, -9.44, 0.131, 3.71, 0.143)
  k.box('metal', navy, -3, deck + 1.996, -9.44, 5.231, 1.816, 0.26, base)
  k.sign(-2.34, deck + 3.257, -9.29, 3.602, 0.771, '大会記録', '04   /   FREESTYLE', red)
  k.sign(-2.34, deck + 2.476, -9.29, 3.611, 0.586, '01 : 23 . 46', '', gold)
  clockFace(k, -4.779, deck + 2.91, -9.293, 0.645)
}

export function poolSurface(scene, line, night) {
  const mat = new T.MeshStandardNodeMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    roughness: 0.22,
  })
  const p = N.positionWorld.xz
  const caustic = N.sin(p.x.mul(3.28).add(line.mul(15)))
    .mul(N.sin(p.y.mul(5.71).sub(line.mul(19))))
    .abs()
    .pow(5)
  const sheen = N.normalView.dot(N.positionViewDirection).abs().oneMinus().pow(3)
  mat.colorNode = N.mix(N.color(0x0b798b), N.color(0x66ebea), line)
  mat.emissiveNode = N.vec3(0.12, 0.72, 0.96)
    .mul(caustic.mul(0.51).add(0.09))
    .add(N.vec3(0.29, 0.64, 0.79).mul(sheen).mul(0.31))
  mat.opacityNode = caustic
    .mul(0.26)
    .add(sheen.mul(0.23))
    .add(0.42)
    .add(N.reference('value', 'float', night).mul(0.091))
  mat.normalNode = N.normalize(N.normalView.add(N.vec3(line.dFdx(), line.dFdy(), 0).mul(0.58)))
  const sheet = new T.Mesh(new T.PlaneGeometry(20, 9.6).rotateX(-Math.PI / 2), mat)
  sheet.position.set(-44, surface, -89)
  sheet.receiveShadow = true
  scene.add(sheet)
}
