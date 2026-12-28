import * as T from 'three/webgpu'
import { random } from '../../../shared/terrain-math.js'
import { beam, disc } from '../../province-craft.js'
import { base, sides, white, ink } from './street-detail.js'
import { pineTree } from './greenery.js'

const vermilion = 0xb12e25,
  blue = 0x21475a,
  oak = 0x8e5832,
  brass = 0xe3aa51
const origin = -133,
  center = 176
const stalls = [
  ['金魚すくい', 'GOLDFISH', 0xe45133],
  ['たこ焼き', 'TAKOYAKI', 0x9e2825],
  ['かき氷', 'SHAVED ICE', 0x337f91],
  ['風 鈴', 'WIND BELLS', 0xb5573e],
  ['焼きとうもろこし', 'SWEET CORN', 0xb15127],
  ['ラムネ', 'LEMON SODA', 0x2e5f8c],
  ['射 的', 'TARGETS', 0x553c71],
  ['りんご飴', 'CANDY APPLES', 0x9f2833],
]
const tones = [0xff6d30, 0xffc369, 0xffd095, 0xf04f2b]

function shade(k, x, y, z, c, size = 1) {
  const r = 0.272 * size,
    h = 0.664 * size
  k.lathe(
    'daylight',
    c,
    x,
    y,
    z,
    [
      [r * 0.41, 0],
      [r, h * 0.22],
      [r, h * 0.73],
      [r * 0.5, h],
    ],
    8,
  )
  for (const v of [0, h])
    k.lathe(
      'plain',
      ink,
      x,
      y + v - 0.03,
      z,
      [
        [r * 0.52, 0],
        [r * 0.52, 0.061],
        [0, 0.061],
      ],
      8,
    )
  k.box('metal', ink, x, y + h, z, 0.026, 0.14, 0.031)
}

function swag(k, a, b, count) {
  const point = (t) => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t - 3.2 * t * (1 - t),
    a[2] + (b[2] - a[2]) * t,
  ]
  for (let i = 1; i <= count; i++) {
    const p = point(i / count)
    beam(k, 'plain', ink, point((i - 1) / count), p, 0.037)
    if (i !== count) shade(k, p[0], p[1] - 0.793, p[2], tones[i % 4])
  }
}

// Shopfronts face local +Z. Stagger the palettes and vary the displays at
// table height so each stall reads differently from across the aisle.
function counter(k, id) {
  const [label, subtitle, color] = stalls[id]
  k.box('cloth', color, 0, 0.048, -1.12, 4.827, 2.637, 0.121)
  k.box('timber', oak, 0, 0, 0.77, 4.735, 0.911, 1.062)
  k.box('timber', 0xd78d4e, 0, 0.911, 0.77, 4.891, 0.106, 1.181)
  k.box('cloth', color, 0, 0.092, 1.319, 4.714, 0.717, 0.046)
  for (const s of sides) {
    for (const z of [-1.036, 1.14]) k.box('timber', oak, 2.291 * s, 0, z, 0.137, 2.842, 0.137)
    k.box('metal', brass, 2.279 * s, 2.723, 0, 0.102, 0.1, 3.737)
    shade(k, 1.953 * s, 1.793, 1.584, 0xffbe66)
  }
  for (let i = -6; i <= 6; i++) {
    k.box('cloth', i % 2 ? color : white, 0.411 * i, 2.739, 0, 0.411, 0.12, 3.803, base)
    k.box('cloth', i % 2 ? color : white, 0.411 * i, 2.342, 1.86, 0.409, 0.422, 0.072, base)
  }
  k.box('timber', oak, 0, 2.342, 1.926, 3.207, 0.701, 0.139)
  k.sign(0, 2.678, 2.016, 3.064, 0.598, label, subtitle, color)
  k.sign(0, 0.462, 1.354, 2.168, 0.484, label, '¥ 300', color)
  k.box('timber', oak, 0, 1.341, -0.829, 4.51, 0.097, 0.508)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.57
    k.box('plain', i % 2 ? color : white, x, 1.438, -0.782, 0.424, 0.389, 0.377)
    k.box('metal', brass, x, 1.827, -0.782, 0.455, 0.063, 0.394)
    k.box('plain', ink, x, 1.549, -0.584, 0.284, 0.108, 0.023)
  }
  switch (id) {
    case 0:
      k.box('plain', blue, 0, 1.017, 0.78, 4.295, 0.263, 0.954)
      k.box('daylight', 0x46a2ac, 0, 1.28, 0.78, 4.109, 0.011, 0.853)
      for (let i = 0; i < 13; i++) {
        const x = i * 0.302 - 1.81,
          z = 0.786 + 0.293 * Math.sin(i * 4.1)
        k.lathe(
          'plain',
          i % 3 ? vermilion : white,
          x,
          1.288,
          z,
          [
            [0.083, 0],
            [0.078, 0.037],
            [0, 0.067],
          ],
          6,
        )
        k.box('plain', vermilion, x + 0.086, 1.293, z, 0.095, 0.011, 0.061)
      }
      break
    case 1:
    case 4:
      k.box('metal', ink, 0, 1.017, 0.793, 3.448, 0.121, 0.775)
      for (let j = -6; j <= 6; j++) {
        const x = j * 0.258
        if (id === 1)
          for (const z of [0.55, 0.797, 1.036])
            k.lathe(
              'plain',
              0xd8823d,
              x,
              1.137,
              z,
              [
                [0.114, 0],
                [0.109, 0.065],
                [0.069, 0.116],
                [0, 0.127],
              ],
              7,
            )
        else {
          k.box('timber', oak, x, 1.218, 0.788, 0.038, 0.038, 1.014)
          for (let i = -3; i <= 3; i++)
            k.box(
              'plain',
              i % 2 ? 0xffcf49 : 0xda8e2e,
              x,
              1.14,
              0.746 + i * 0.078,
              0.169,
              0.189,
              0.072,
            )
        }
      }
      break
    case 3:
      for (let i = -4; i <= 4; i++) {
        const x = i * 0.427
        k.box('plain', ink, x, 1.611, 0.891, 0.014, 1.164, 0.015)
        k.lathe(
          'daylight',
          tones[(i + 4) % 4],
          x,
          1.878,
          0.891,
          [
            [0.143, 0],
            [0.127, 0.171],
            [0, 0.215],
          ],
          8,
        )
        k.box('cloth', i % 2 ? white : blue, x, 1.353, 0.891, 0.125, 0.288, 0.017)
      }
      break
    case 6:
      for (const j of [-1, 1])
        for (let i = -3; i <= 3; i++) {
          const x = i * 0.511,
            y = j === 1 ? 1.452 : 1.079
          for (let r = 0; r < 3; r++)
            disc(
              k,
              'plain',
              [vermilion, white, ink][r],
              x,
              y,
              0.741 + r * 0.043,
              0.21 - 0.061 * r,
              0.046,
              12,
            )
          if (j === 1) k.box('timber', oak, x, 1.017, 0.721, 0.067, 0.437, 0.041)
        }
      break
    default:
      for (let i = -5; i <= 5; i++) {
        const x = i * 0.36
        if (id === 2) {
          k.lathe(
            'plain',
            white,
            x,
            1.017,
            0.819,
            [
              [0.069, 0],
              [0.139, 0.216],
              [0, 0.217],
            ],
            8,
          )
          k.lathe(
            'plain',
            i % 3 ? 0xf4afaa : 0x93d6d8,
            x,
            1.233,
            0.819,
            [
              [0.144, 0],
              [0.109, 0.102],
              [0, 0.183],
            ],
            7,
          )
        } else if (id === 5) {
          k.lathe(
            'metal',
            0x348b95,
            x,
            1.017,
            0.761,
            [
              [0.097, 0],
              [0.092, 0.297],
              [0.047, 0.332],
              [0.048, 0.421],
              [0, 0.427],
            ],
            8,
          )
          k.lathe(
            'plain',
            white,
            x,
            1.074,
            0.761,
            [
              [0.1, 0],
              [0.1, 0.109],
            ],
            8,
          )
        } else {
          k.box('timber', brass, x, 1.017, 0.819, 0.024, 0.283, 0.025)
          k.lathe(
            'metal',
            vermilion,
            x,
            1.252,
            0.819,
            [
              [0.055, 0],
              [0.141, 0.094],
              [0.143, 0.163],
              [0.092, 0.26],
              [0, 0.273],
            ],
            9,
          )
        }
      }
  }
}

function drumTower({ at, box, solid, wall, getKit }) {
  at(origin, center, () => {
    wall(0, 0, 0, 8.42, 1.26, 8.42, oak, 'timber')
    for (let i = 0; i < 5; i++)
      wall(0, 0, 4.418 + i * 0.42, 3.16, 1.05 - i * 0.21, 0.421, oak, 'timber')
    for (const s of sides) {
      for (const a of sides) {
        wall(s * 3.21, 1.26, a * 3.21, 0.259, 4.64, 0.259, vermilion, 'timber')
        box(s * 3.21, 1.26, a * 3.21, 0.374, 0.516, 0.374, ink)
        box(s * 3.21, 5.19, a * 3.21, 0.492, 0.123, 0.493, brass)
      }
    }
    for (const s of sides) {
      solid(origin + s * 2.467, center + 3.216, 1.771, 0.138, 2.417)
      solid(origin + s * 3.216, center, 0.138, 6.704, 2.434)
    }
    solid(origin, center - 3.216, 6.704, 0.138, 2.434)
    solid(origin, center, 9.22, 9.22, 6.212, 5.686)
    for (let i = 0; i < 6; i++) {
      const span = 8.48 - i * 1.43
      solid(origin, center, span, span, 6.48 + i * 0.319, 5.686)
    }
    wall(0, 1.26, 0, 2.52, 0.441, 1.917, oak, 'timber')
    solid(origin, center, 2.225, 2.263, 3.832)
    for (const x of [-0.62, 0.62]) box(x, 1.701, 0, 0.151, 0.338, 1.972, oak, 'timber')
    const k = getKit()
    if (!k) return
    k.hip('slate', 0x24404a, 0, 6.04, 0, 8.11, 8.11, 2.064, { eave: 0.59, ridge: 0.411 })
    k.box('timber', vermilion, 0, 5.686, 0, 9.158, 0.362, 9.158, base)
    k.box('metal', brass, 0, 5.849, 0, 9.212, 0.074, 9.212, base)
    for (let j = 0; j < 4; j++)
      k.at(0, 0, 0, (j * Math.PI) / 2, () => {
        for (let i = -7; i <= 7; i++) {
          if (j === 0 && Math.abs(i) < 3) continue
          k.box(
            'cloth',
            i % 2 ? white : vermilion,
            i * 0.555,
            0.093,
            4.233,
            0.554,
            1.12,
            0.044,
            base,
          )
        }
        for (let i = -4; i <= 4; i++) shade(k, i * 0.908, 4.894, 4.21, i % 2 ? 0xff5131 : 0xffce8c)
        k.box('cloth', 0x253856, 0, 4.213, 3.252, 6.35, 0.743, 0.094, base)
        k.sign(0, 4.578, 3.324, 4.032, 0.592, '星 河 盆 踊 り', '', brass)
        // Split the rail at the stairhead. Each post rests on the stage.
        if (j === 0) {
          for (const s of sides) {
            k.box('metal', brass, s * 2.467, 2.317, 3.216, 1.771, 0.117, 0.138, base)
            k.box('timber', vermilion, s * 1.64, 1.26, 3.216, 0.154, 1.157, 0.154)
          }
        } else k.box('metal', brass, 0, 2.317, 3.216, 6.704, 0.117, 0.138, base)
      })
    disc(k, 'timber', 0x79261c, 0, 2.733, -0.928, 1.083, 1.856, 24)
    for (let i = 0; i < 20; i++) {
      const t = (i * Math.PI) / 10
      const u = 1.09 * Math.sin(t),
        v = 1.09 * Math.cos(t)
      beam(k, 'timber', brass, [u, 2.733 + v, -0.913], [u, 2.733 + v, 0.913], 0.036)
    }
    for (const a of sides) {
      disc(k, 'timber', 0x541d12, 0, 2.733, a * 0.965 - 0.051, 1.098, 0.102, 24)
      disc(k, 'plain', 0xecc788, 0, 2.733, a * 1.058 - 0.044, 0.982, 0.089, 24)
      for (let j = 0; j < 22; j++) {
        const t = (j * Math.PI) / 11
        disc(
          k,
          'metal',
          ink,
          0.896 * Math.cos(t),
          2.733 + 0.896 * Math.sin(t),
          a * 1.112 - 0.018,
          0.039,
          0.036,
          6,
        )
      }
    }
    for (const s of sides)
      beam(k, 'timber', 0xdd9e52, [s * 0.34, 1.265, 1.283], [s * 1.16, 2.967, 1.188], 0.067)
  })
}
export function festival(site) {
  const { at, box, wall, solid, getKit } = site
  drumTower(site)
  at(origin, center, () => {
    // A dusty festival square gives way to the wooden shrine approach.
    box(0, 0.001, 3, 35, 0.013, 44, 0x977458, 'plaster')
    box(0, 0.014, 17, 7.83, 0.018, 22.51, 0xb39571, 'paving')
    box(20.381, 0.008, 28, 44.82, 0.02, 3.301, 0xaa8e6a, 'paving')
    for (const s of sides) {
      for (let i = 0; i < 4; i++) {
        const z = [23, 16.65, 10.3, -10.47][i],
          x = s * 7.09
        wall(x + s * 1.11, 0, z, 0.173, 2.814, 4.806, oak, 'timber')
        solid(origin + x - s * 0.77, center + z, 1.137, 4.804, 1.017)
        solid(origin + x, center + z, 3.8, 5.347, 2.857, 2.339)
        for (const a of sides)
          solid(origin + x - 1.14 * s, center + z + 2.291 * a, 0.141, 0.141, 2.84)
        getKit()?.at(x, 0, z, (-s * Math.PI) / 2, () => counter(getKit(), i + (s === 1 ? 4 : 0)))
      }
      for (const a of sides) {
        const x = s * 13,
          z = a * 10
        wall(x, 0, z, 0.177, 5.039, 0.177, oak, 'timber')
        const k = getKit()
        if (k) swag(k, [s * 4.36, 5.987, a * 4.36], [x, 5.031, z], 10)
      }
      for (const z of [8, 14, 20, 26]) wall(s * 3.832, 0, z, 0.176, 5.03, 0.176, oak, 'timber')
      for (let j = 0; j < 3; j++) {
        const k = getKit()
        if (k) swag(k, [s * 3.832, 5, 8 + j * 6], [s * 3.832, 5, 14 + j * 6], 6)
      }
      for (let j = 0; j < 5; j++) {
        const x = 8 + j * 7.56,
          z = 28 + s * 1.846
        wall(x, 0, z, 0.149, 2.181, 0.149, oak, 'timber')
        const k = getKit()
        if (k) {
          beam(k, 'timber', ink, [x - 0.491, 2.17, z], [x + 0.491, 2.17, z], 0.098)
          shade(k, x - 0.357, 1.393, z, tones[j % 4], 1)
          k.box('metal', brass, x, 1.001, z, 0.192, 0.088, 0.194)
        }
      }
      // Two sets of low benches with an uninterrupted view over the river.
      for (const x of [5.34, 10.92]) {
        solid(origin + s * x, 158.18, 3.942, 0.698, 0.498)
        for (const a of sides) box(s * x + a * 1.531, 0, -17.82, 0.123, 0.404, 0.579, ink)
        for (let n = -1; n <= 1; n++)
          box(s * x, 0.404, -17.82 + n * 0.224, 3.93, 0.095, 0.21, oak, 'timber')
      }
    }
    for (const z of [8, 14, 20, 26]) {
      box(0, 4.905, z, 8.726, 0.188, 0.222, ink)
      solid(origin, center + z, 8.726, 0.222, 5.093, 4.905)
      if (z === 26) {
        box(0, 3.863, z, 5.396, 1.064, 0.215, vermilion)
        solid(origin, center + z, 5.396, 0.215, 4.928, 3.863)
        getKit()?.sign(
          0,
          4.382,
          z + 0.13,
          5.221,
          0.951,
          '星 河 夏 祭 り',
          'HOSHIKAWA    /    SUMMER FESTIVAL',
          brass,
        )
      } else {
        const k = getKit()
        if (k) swag(k, [-3.832, 4.91, z], [3.832, 4.91, z], 8)
      }
    }
    for (const x of [4, 34]) {
      wall(x, 0, 26.187, 0.159, 2.59, 0.159, oak, 'timber')
      box(x, 1.647, 26.187, 3.502, 0.727, 0.132, oak, 'timber')
      getKit()?.sign(x, 2.009, 26.273, 3.471, 0.682, '←  夏 祭 り', 'RIVER LIGHTS', vermilion)
    }
  })
  // The green curtain screens the square from the shrine road. Leave the
  // eastern lantern trail open, even at the widest decorative plantings.
  const rng = random(18008)
  for (const s of sides)
    for (let j = 0; j < 12; j++) {
      const x = origin + s * (16.37 + rng() * 2.815),
        z = 157 + j * 3.895
      if (z > 201) continue
      const h = 6.64 + rng() * 4.39
      solid(x, z, 0.512, 0.512, h)
      at(x, z, () => pineTree(getKit(), 0, 0, 0, h, 2137 + j + s * 29, j % 3 ? 'street' : 'garden'))
    }
}

// A single dynamic vertex buffer contains the climbing shell and its
// ballistic spark trails. Advance by absolute time on entry to the square.
export function fireworks(scene) {
  const rng = random(8061),
    count = 106
  const position = new T.BufferAttribute(new Float32Array(count * 6), 3).setUsage(
    T.DynamicDrawUsage,
  )
  const color = new T.BufferAttribute(new Float32Array(count * 6), 3).setUsage(T.DynamicDrawUsage)
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', position)
  geom.setAttribute('color', color)
  const sparks = Array.from({ length: count }, (_, i) => {
    const a = i * 2.4,
      y = 2 * rng() - 1,
      r = Math.sqrt(1 - y * y),
      speed = 6 + rng() * 9
    return [speed * r * Math.cos(a), speed * y, speed * r * Math.sin(a), 0.87 + rng() * 0.74]
  })
  const material = new T.LineBasicMaterial({
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    fog: false,
  })
  const shell = new T.LineSegments(geom, material)
  shell.frustumCulled = false
  scene.add(shell)
  const palette = [new T.Color(0xffca56), new T.Color(0x42c9ff), new T.Color(0xff496a)]
  return (time, body) => {
    const round = Math.floor(time / 3.7),
      age = time % 3.7
    shell.visible = age < 2.69 && Math.hypot(body.x - origin, body.z - center) < 68
    if (!shell.visible) return
    const centerX = origin + 23 * Math.sin(round * 1.63),
      peak = 30 + 5 * Math.cos(round * 1.8)
    if (age < 1) {
      geom.setDrawRange(0, 2)
      const y = peak * (age * 1.4 - 0.4 * age * age)
      position.setXYZ(0, centerX, y, 154)
      position.setXYZ(1, centerX, Math.max(y - 1.81, 0), 154)
      color.setXYZ(0, 4, 3.14, 0.89)
      color.setXYZ(1, 1, 0.36, 0.075)
      material.opacity = 1
    } else {
      const t = age - 1,
        hue = palette[round % 3]
      material.opacity = Math.min(1, (1.69 - t) * 2.3)
      let n = 0
      for (const [dx, dy, dz, lifetime] of sparks) {
        if (t > lifetime) continue
        for (let i = 0; i < 2; i++) {
          const a = Math.max(0, t - i * 0.156),
            r = a * (1 - 0.24 * a)
          position.setXYZ(n, centerX + r * dx, peak + r * dy - 4.3 * a * a, 154 + r * dz)
          const light = (1 - t / lifetime) * (i ? 0.82 : 5.38)
          color.setXYZ(n++, hue.r * light, hue.g * light, hue.b * light)
        }
      }
      geom.setDrawRange(0, n)
    }
    position.needsUpdate = true
    color.needsUpdate = true
  }
}
