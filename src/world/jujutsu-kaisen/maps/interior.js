import { observatory } from './skyline.js'
import { aquarium } from './aquarium.js'
import * as T from 'three/webgpu'
import {
  contacts,
  Builder,
  base,
  tube,
  ink,
  steel,
  oak,
  dark,
  enamel,
  red,
  blue,
  gold,
  lamp,
  furniture,
} from './fitout.js'
import { concourse } from './gates.js'
import { lantern } from './farmhouse.js'
import { random } from '../../../shared/terrain-math.js'

function table(k, w, d, y, c = oak) {
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      k.box('timber', dark, a * (w / 2 - 0.09), 0, b * (d / 2 - 0.09), 0.08, y, 0.08)
  k.box('timber', c, 0, y, 0, w, 0.085, d, base)
}
function seat(k, x, z, dir = 1) {
  k.at(x, 0, z, dir === 1 ? 0 : Math.PI, () => {
    table(k, 0.48, 0.5, 0.44)
    k.box('timber', dark, 0, 0.47, 0.21, 0.48, 0.52, 0.05)
    k.box('cloth', 0x324351, 0, 0.53, 0.01, 0.46, 0.06, 0.42)
  })
}
function fixture(k, f, rng) {
  if (furniture(k, f)) return
  const kind = f.kind
  const w = f.w
  if (['study', 'desk', 'computer', 'dining', 'counter', 'benchCourt'].includes(kind)) {
    const high = kind === 'counter' || kind === 'benchCourt',
      y = high ? 1.1 : 0.79
    table(k, w, kind === 'study' ? 0.74 : 1.25, y)
    if (high) k.box('timber', dark, 0, 0, 0, w - 0.09, y, 1.16)
    if (kind === 'study' || kind === 'computer') seat(k, 0, 0.63)
    if (kind === 'dining') for (const s of [-1, 1]) for (const t of [-1, 1]) seat(k, s, 1.1 * t, t)
    for (let i = -Math.floor(w / 4); i <= Math.floor(w / 4); i++)
      k.at(i * 1.61, y + 0.085, 0, rng() * 0.19, () => {
        k.box('plain', enamel, -0.16, 0, 0.006, 0.38, 0.042, 0.26)
        k.box('plain', blue, -0.16, 0.041, 0, 0.38, 0.006, 0.026)
        tube(k, 0xc3a47d, 0.26, 0, 0, 0.076, 0.16)
        if (kind === 'computer' || kind === 'benchCourt') {
          k.box('metal', steel, 0, 0, -0.38, 0.09, 0.41, 0.11)
          k.box('metal', ink, 0, 0.21, -0.38, 0.95, 0.61, 0.08)
          k.box('daylight', blue, 0, 0.25, -0.334, 0.86, 0.52, 0.014)
          for (let i = 0; i < 4; i++)
            k.box('plain', enamel, -0.1, 0.33 + i * 0.09, -0.321, 0.52 - rng() * 0.34, 0.025, 0.008)
        }
      })
  } else if (kind === 'books') {
    for (let j = 0; j <= 6; j++) k.box('timber', dark, 0, j * 0.5, 0, w, 0.079, 0.85, base)
    for (const s of [-1, 0, 1]) k.box('timber', dark, s * (w / 2 - 0.05), 0, 0, 0.088, 3, 0.84)
    for (let j = 0; j < 6; j++)
      for (let i = -13; i <= 13; i++) {
        if (!i) continue
        const tint = [0xa66148, 0x497171, 0xbe9b58, 0x453b40, 0x344056][Math.floor(5 * rng())]
        const h = 0.29 + rng() * 0.116
        k.box('cloth', tint, i * 0.174, 0.08 + j * 0.5, 0, 0.161, h, 0.68)
        for (const s of [-1, 1])
          k.box('plain', 0xe7d5a5, i * 0.174, 0.12 + j * 0.5, s * 0.344, 0.133, 0.031, 0.02)
      }
  } else if (kind === 'bed' || kind === 'cot') {
    const clinic = kind === 'cot'
    table(k, 1.59, 3.6, 0.42, clinic ? steel : dark)
    k.box('cloth', enamel, 0, 0.46, 0, 1.55, 0.24, 3.53)
    k.box('cloth', clinic ? 0x9fc4ce : 0x60628a, 0, 0.69, 0.51, 1.59, 0.118, 2.45)
    k.box('cloth', 0xfffcdc, 0, 0.705, -1.19, 1.09, 0.18, 0.52)
    for (const s of [-1, 1]) k.box('metal', steel, 0, 0.48, s * 1.78, 1.58, 0.47, 0.064)
    if (clinic) {
      for (const post of [-1, 1]) {
        tube(k, steel, 1.065, 2.91, 1.68 * post, 0.026, 1.69)
        for (let j = 0; j < 3; j++)
          k.box('metal', steel, post * 0.775, 0.74 + j * 0.12, 0.61, 0.042, 0.032, 1.99)
        for (const z of [-0.38, 1.61]) tube(k, steel, post * 0.775, 0.45, z, 0.023, 0.57)
      }
      k.box('metal', steel, 1.065, 2.91, 0, 0.053, 0.07, 3.56)
      for (let i = 0; i < 17; i++) {
        const z = -1.7 + i * 0.123,
          x = 1.061 + (i % 2) * 0.04
        tube(k, steel, x, 2.71, z, 0.014, 0.21)
        k.box('cloth', i % 2 ? 0x84b7b9 : 0xb2dcdb, x, 0.25, z, 0.058, 2.5, 0.149, {
          yaw: i % 2 ? -0.41 : 0.41,
          base: true,
        })
        k.box('cloth', 0x49878a, x, 0.47, z, 0.13, 0.066, 0.139)
      }
      for (const h of [0.807, 0.875]) k.box('cloth', enamel, 0, h, 1.13, 0.73, 0.067, 0.53)
    } else {
      // Bedside book, folded blanket, pillow seam and stitched runner.
      k.box('cloth', dark, 0, 0.81, 1.44, 1.57, 0.057, 0.39)
      for (let i = 0; i < 8; i++)
        k.box('cloth', 0xb28754, i * 0.204 - 0.72, 0.867, 1.44, 0.042, 0.009, 0.38)
      k.box('plain', enamel, 0.32, 0.811, 0.21, 0.34, 0.049, 0.46)
      k.box('plain', 0x582f29, 0.32, 0.861, 0.21, 0.348, 0.019, 0.468)
    }
    if (clinic) {
      tube(k, steel, 0.95, 0, -0.78, 0.033, 2.23)
      k.box('metal', steel, 0.95, 2.18, -0.78, 0.5, 0.045, 0.055)
      k.box('daylight', 0xbce1ed, 0.76, 1.74, -0.78, 0.21, 0.46, 0.12)
    }
  } else if (kind === 'medical') {
    k.box('metal', enamel, 0, 0, 0, 1.15, 1.96, 1)
    for (let i = 0; i < 2; i++)
      k.box('plain', red, 0, 1.35 - i * 0.14, 0.51, i ? 0.51 : 0.22, i ? 0.22 : 0.51, 0.04)
    for (let i = 0; i < 3; i++) k.box('metal', steel, 0, 0.23 + i * 0.25, 0.53, 0.41, 0.038, 0.08)
  } else if (kind === 'dummy') {
    tube(k, dark, 0, 0, 0, 0.133, 2.17)
    for (let i = 0; i < 12; i++)
      tube(k, i % 3 ? 0xceac65 : 0x8f6845, 0, 0.6 + i * 0.112, 0, 0.24, 0.108)
    k.box('timber', oak, 0, 0.96, 0, 2, 0.13, 0.14)
    k.box('timber', dark, 0, 0, 0, 1.61, 0.18, 0.67)
  } else if (kind === 'blades') {
    k.box('timber', dark, 0, 0, 0, 2.87, 0.14, 0.86)
    for (const s of [-1, 1]) k.box('timber', oak, s * 0.76, 0, 0, 0.118, 2.2, 0.18)
    for (let i = 0; i < 5; i++) {
      const y = 0.37 + i * 0.389
      k.box('metal', 0xcbdeeb, 0.24, y, 0.145, 1.91, 0.069, 0.048)
      k.box('metal', gold, -0.73, y - 0.126, 0.145, 0.05, 0.32, 0.14)
      k.box('cloth', ink, -1.04, y - 0.02, 0.145, 0.59, 0.097, 0.075)
      for (let j = 0; j < 7; j++)
        k.box('metal', gold, -1.29 + j * 0.074, y - 0.021, 0.19, 0.021, 0.103, 0.01, { rz: 0.36 })
    }
  } else if (kind === 'scroll') {
    k.box('cloth', 0xbf812d, 0, 0.57, 0, 1.19, 2.76, 0.086)
    k.box('cloth', enamel, 0, 0.87, 0.052, 0.97, 2.11, 0.036)
    for (const h of [0.46, 3.29]) k.box('timber', dark, 0, h, 0.02, 1.43, 0.11, 0.13)
    for (let i = 0; i < 7; i++)
      k.box('plain', ink, (rng() - 0.5) * 0.36, 1 + i * 0.23, 0.08, 0.047, 0.35, 0.02, {
        rz: rng() * 1.7 - 0.9,
      })
  } else if (kind === 'tea') {
    table(k, 3, 1.2, 0.31, dark)
    for (const x of [-1, 0, 1])
      for (const s of [-1, 1]) {
        k.box('cloth', 0x863943, x, 0, s, 0.72, 0.14, 0.6)
        tube(k, enamel, x, 0.4, s * 0.37, 0.068, 0.118)
      }
  } else if (kind === 'cell') {
    k.box('plaster', 0x767578, 0, 0, -2.8, 4.8, 3.67, 0.24)
    for (const s of [-1, 1]) k.box('plaster', steel, s * 2.34, 0, 0, 0.12, 3.75, 5.9)
    for (let j = -11; j <= 11; j++) tube(k, ink, 0.2 * j, 0, 2.86, 0.032, 3.74)
    for (const y of [0.06, 1.23, 2.85, 3.66]) k.box('metal', ink, 0, y, 2.86, 4.8, 0.07, 0.12)
    k.box('metal', steel, -1.38, 0.16, -0.64, 1.56, 0.35, 3.46)
    k.box('cloth', 0x707e94, -1.38, 0.51, -0.64, 1.54, 0.15, 3.42)
    lamp(k, 0, 3.61, -1.4, 1.64, 0.14)
  } else if (kind === 'shrine') {
    k.box('ashlar', steel, 0, 0, 0, 3.74, 0.42, 5.3)
    k.box('timber', dark, 0, 0.41, 0, 3.58, 3.07, 4.5)
    k.hip('slate', ink, 0, 3.32, 0, 3.61, 4.62, 2, { eave: 0.45 })
    for (const s of [-1, 1]) lantern(k, s * 1.14, 1.84, 2.32)
    for (let i = -4; i <= 4; i++) k.box('timber', oak, i * 0.32, 0.42, 2.28, 0.089, 2.84, 0.13)
  } else if (kind === 'votive') {
    tube(k, steel, 0, 0, 0, 0.069, 1.33)
    lantern(k, 0, 1.25, 0)
  } else if (kind === 'tree') {
    const path = (c, points, rad) => {
      const g = new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))),
        12,
        rad,
        8,
        false,
      )
      k.shape('timber', c, g, 0, 0, 0)
      g.dispose()
    }
    k.lathe(
      'timber',
      dark,
      0,
      0,
      0,
      [
        [3, 0],
        [2.41, 2],
        [2.6, 7],
        [2, 12],
        [2.7, 18],
      ],
      32,
    )
    for (let i = 0; i < 24; i++) {
      const a = i * 2.4
      k.at(0, 0, 0, a, () => {
        path(
          i % 2 ? dark : oak,
          [
            [0, 0, 2.68],
            [0.21, 3, 2.37],
            [-0.21, 7, 2.47],
            [0, 10, 1.87],
            [1, 14, 7 + rng() * 3],
          ],
          0.24,
        )
      })
    }
    for (let i = 0; i < 3; i++) {
      const g = new T.TorusGeometry(2.96, 0.11, 8, 64)
      k.shape('cloth', gold, g, 0, 3.3 + i * 0.19, 0, [1, 1, 1], [Math.PI / 2, 0, 0])
      g.dispose()
    }
    for (let i = 0; i < 21; i++)
      k.at(0, 0, 0, i * 0.3, () => {
        for (let j = 0; j < 3; j++)
          k.box('daylight', enamel, j % 2 ? 0.12 : 0, 3 - j * 0.23, 3.05, 0.23, 0.28, 0.04, {
            rz: j % 2 ? 0.54 : -0.54,
          })
      })
  } else throw Error('Unhandled furnishing ' + kind)
}
export function interior(r, material, clock) {
  if (r.type === 'observatory') return observatory(r, material)
  if (r.type === 'aquarium') return aquarium(r, material, clock)
  if (r.type === 'concourse') return concourse(r, material)
  const k = new Builder(),
    w = r.width,
    d = r.depth,
    h = r.type === 'roots' ? 18 : r.height
  const wood = ['class', 'tatami', 'weapons', 'dorm', 'dojo', 'archive', 'court'].includes(r.type)
  const sacred = r.type === 'roots'
  const seed = random([...r.id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 61))
  k.box(
    wood ? 'timber' : 'paving',
    sacred ? 0x303543 : wood ? 0xab724d : 0x978f88,
    0,
    -0.14,
    -d / 2,
    w,
    0.14,
    d,
  )
  k.box('plain', sacred ? 0x17182e : wood ? dark : steel, 0, h, -d / 2, w, 0.28, d, base)
  if (sacred) {
    for (let i = 0; i < 13; i++)
      for (const s of [-1, 1]) {
        const z = -1 - i * 2.65
        k.box('ashlar', 0x384769, s * 5.55, 0, z, 0.44, 8, 0.42)
        k.box('daylight', 0x6699ff, s * 5.28, 0.06, z, 0.12, 8, 0.13)
        k.box('metal', 0x1a2541, s * 2.74, 7.9, z, 5.64, 0.34, 0.42, base)
        for (let j = 0; j < 3; j++) {
          const y = 8.02 + j * 0.71
          k.box('daylight', 0x4e9bff, s * (4 - j), y, z, 0.11, 2.43, 0.15, {
            rz: s * 0.92,
            base: true,
          })
        }
      }
  }
  for (const z of [0, -d]) k.box('plaster', sacred ? 0x262d4b : enamel, 0, 0, z, w, h, 0.17)
  for (const s of [-1, 1]) {
    k.box('plaster', sacred ? 0x1b2849 : enamel, (s * w) / 2, 0, -d / 2, 0.19, h, d)
    for (let j = 0; j < d / 3; j++) {
      const z = -1.5 - 3 * j
      k.box(wood ? 'timber' : 'metal', wood ? dark : ink, s * (w / 2 - 0.11), 0, z, 0.31, h, 0.19)
      if (z > -d + 1.5) {
        k.box(
          'daylight',
          sacred ? 0x486fd7 : wood ? 0xffcd89 : 0xa9ceeb,
          s * (w / 2 - 0.14),
          1,
          z - 1.5,
          0.09,
          2.5,
          2.67,
        )
        for (let a = -2; a <= 2; a++)
          k.box(
            wood ? 'timber' : 'metal',
            wood ? dark : steel,
            s * (w / 2 - 0.2),
            1,
            z - 1.5 + a * 0.48,
            0.055,
            2.5,
            0.047,
          )
        for (let a = 0; a <= 4; a++)
          k.box(
            wood ? 'timber' : 'metal',
            wood ? dark : steel,
            s * (w / 2 - 0.22),
            0.98 + a * 0.62,
            z - 1.5,
            0.07,
            0.055,
            2.78,
          )
      }
    }
    for (const y of [0.04, 0.82, h - 0.57])
      k.box(
        wood ? 'timber' : 'metal',
        wood ? dark : ink,
        s * (w / 2 - 0.18),
        y,
        -d / 2,
        0.18,
        0.16,
        d,
      )
  }
  for (let i = 0; i < d / 3; i++) {
    const z = -1.5 - 3 * i
    k.box(wood ? 'timber' : 'metal', wood ? dark : ink, 0, h - 0.22, z, w, 0.24, 0.24, base)
    for (const s of [-1, 1]) {
      if (!sacred) lamp(k, s * w * 0.22, h - 0.39, z, 3.34, 0.24, wood ? 0xffda8b : 0xf0fcff)
    }
  }
  if (wood) for (let i = 0; i < d * 2; i++) k.box('timber', dark, 0, 0.001, -i / 2, w, 0.006, 0.014)
  if (['dojo', 'tatami'].includes(r.type))
    for (let i = -3; i <= 3; i++)
      for (let j = 0; j < 9; j++) {
        k.box('cloth', 0x394c38, i * 1.74, 0.008, -2 - j * 2.21, 1.74, 0.027, 2.21)
        k.box('cloth', 0xbdb17b, i * 1.74, 0.036, -2 - j * 2.21, 1.68, 0.018, 2.16)
      }
  if (r.type === 'class') {
    k.box('timber', dark, 0, 0.74, -d + 0.22, 10.4, 2.7, 0.27)
    k.box('plain', 0x164637, 0, 0.85, -d + 0.38, 10.14, 2.45, 0.09)
    // A low timber dado, pinned notices and a relief clock flank the board.
    for (const side of [-1, 1]) {
      for (let i = 0; i < 6; i++)
        k.box('timber', i % 2 ? oak : 0x864c31, side * 8.76, 0.15 * i, -11, 0.08, 0.144, 21.8)
      k.box('timber', dark, side * 6.8, 1.09, -d + 0.16, 2.76, 2.1, 0.09)
      k.box('plain', 0xb89a68, side * 6.8, 1.16, -d + 0.23, 2.6, 1.96, 0.056)
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 2; j++) {
          const px = side * 6.8 + (i - 1) * 0.76,
            py = 1.33 + j * 0.9
          k.box('plain', [0xfff0da, 0xe3eac9, 0xb6d8eb][i], px, py, -d + 0.277, 0.64, 0.76, 0.014, {
            rz: (seed() - 0.5) * 0.15,
          })
          k.box('plain', red, px, py + 0.72, -d + 0.298, 0.046, 0.045, 0.026)
          for (let line = 0; line < 5; line++)
            k.box(
              'plain',
              steel,
              px,
              py + 0.18 + line * 0.1,
              -d + 0.31,
              0.42 - seed() * 0.15,
              0.016,
              0.009,
            )
        }
    }
    k.at(4.65, 3.92, -d + 0.25, 0, () => {
      k.at(
        0,
        0,
        0,
        0,
        () => {
          tube(k, dark, 0, 0, 0, 0.435, 0.12)
          k.lathe(
            'plain',
            enamel,
            0,
            0,
            0,
            [
              [0.393, 0.12],
              [0.393, 0.146],
              [0, 0.146],
            ],
            32,
          )
        },
        Math.PI / 2,
      )
      for (let i = 0; i < 12; i++) {
        const angle = (i * Math.PI) / 6
        k.box(
          'metal',
          ink,
          0.321 * Math.sin(angle),
          0.321 * Math.cos(angle) - 0.03,
          0.15,
          0.026,
          0.057,
          0.014,
          { rz: -angle },
        )
      }
      k.box('plain', ink, 0, 0, 0.17, 0.032, 0.256, 0.035)
      k.box('plain', ink, 0.085, -0.054, 0.17, 0.035, 0.185, 0.039, { rz: -1.94 })
    })
    // Two chalk diagrams and parallel equations, modelled on the board plane.
    for (const side of [-1, 1])
      k.at(side * 2.87, 2.04, -d + 0.443, 0, () => {
        const n = r.id === 'school' ? 5 : 6
        for (let j = 0; j < n; j++) {
          const a = (j * Math.PI * 2) / n
          k.box(
            'plain',
            0xf7d995,
            0.63 * Math.sin(a),
            0.63 * Math.cos(a) - 0.013,
            0,
            1.27 * Math.tan(Math.PI / n),
            0.026,
            0.014,
            { rz: -a },
          )
          k.box(
            'plain',
            0xcfe6de,
            0.31 * Math.sin(a),
            0.31 * Math.cos(a) - 0.31,
            0.012,
            0.018,
            0.63,
            0.012,
            { rz: -a },
          )
        }
        k.box('plain', enamel, 0, -1.15, 0.08, 0.28, 0.038, 0.046)
        k.box('timber', oak, side * 1.18, -1.15, 0.13, 0.46, 0.13, 0.21)
      })
    k.box('timber', oak, 0, 0.79, -d + 0.49, 10.18, 0.08, 0.35)
  }
  // A different end wall anchors each use of the rooms.
  if (r.type === 'court') {
    for (let j = -39; j <= 39; j++)
      k.box('timber', j % 2 ? 0x754333 : 0x985f36, j * 0.38, 0, -d + 0.23, 0.35, 5.54, 0.26)
    for (let j = -1; j <= 1; j++) {
      const x = j * 4.85
      k.box('cloth', 0x353952, x, 0.62, -30.98, 1.61, 1.67, 0.29)
      k.box('timber', dark, x, 0, -30.99, 1.82, 0.68, 0.43)
      k.box('plain', gold, x, 1.95, -30.81, 0.21, 0.21, 0.045, { rz: Math.PI / 4 })
    }
    for (const side of [-1, 1]) {
      k.box('timber', dark, side * 6, 0, -20.48, 7.65, 0.88, 0.25)
      for (let i = 0; i < 12; i++)
        k.box('timber', oak, side * 6 + (i - 5.5) * 0.62, 0.06, -20.33, 0.53, 0.73, 0.12)
      k.sign(side * 6, 1.04, -20.13, 1.56, 0.35, side > 0 ? '弁護人' : '検察官', '', gold)
      for (const sign of [-1, 1]) tube(k, dark, side * 6 + sign * 0.61, 0.85, -20.17, 0.033, 0.38)
    }
  }
  if (['dojo', 'weapons', 'tatami'].includes(r.type)) {
    for (const s of [-1, 1]) {
      k.box('timber', dark, s * 3.65, 0, -d + 0.36, 0.36, h, 0.36)
      for (let i = 0; i < 10; i++)
        k.box('timber', oak, s * (4 + i * 0.48), 0, -d + 0.12, 0.12, h, 0.13)
      k.box('timber', oak, s * 2.39, 1.1, -d + 0.3, 0.065, 3.46, 0.06)
      lantern(k, s * 2.39, 0.64, -d + 0.39)
    }
    k.box('cloth', 0x712136, 0, 0.35, -d + 0.31, 2.12, 3.15, 0.1)
    for (let j = 0; j < 3; j++)
      k.box('metal', gold, 0, 1.05 + j * 0.64, -d + 0.41, 0.48, 0.48, 0.07, { rz: Math.PI / 4 })
  } else if (['prison', 'cells', 'clinic', 'dorm', 'hotel', 'rail'].includes(r.type)) {
    const medical = r.type === 'clinic'
    for (let j = -2; j <= 2; j++) {
      const u = j * 3.1
      k.box('metal', ink, u, 0.08, -d + 0.16, 2.83, 3.22, 0.14)
      for (const s of [-1, 1]) {
        k.box('metal', medical ? 0x619695 : steel, u + s * 0.68, 0.14, -d + 0.25, 1.32, 3.04, 0.1)
        k.box('metal', ink, u + s * 0.68, 1.5, -d + 0.31, 1.09, 1.07, 0.08)
        for (let i = 0; i < 4; i++)
          k.box('metal', steel, u + s * 0.68, 1.59 + i * 0.24, -d + 0.38, 1.08, 0.046, 0.08)
      }
      k.sign(
        u,
        2.88,
        -d + 0.32,
        1.35,
        0.38,
        medical ? '救急   ' + (j + 3) : '0' + (j + 3),
        '',
        medical ? red : gold,
      )
    }
  }
  k.sign(0, Math.min(h - 0.75, 4.55), -d + 0.115, 6, 0.72, r.name, '', gold)
  for (const f of r.items) k.at(f.x, 0, f.z, f.turn, () => fixture(k, f, seed))
  const group = k.finish(material)
  contacts(group, r)
  return group
}
