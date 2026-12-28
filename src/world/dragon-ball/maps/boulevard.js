import * as T from 'three/webgpu'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { campus, bridge, streetY, lights, signals, benches } from './district.js'

const ivory = 0xfff3da,
  teal = 0x168f92,
  gold = 0xffad16,
  vermilion = 0xdf5335,
  ink = 0x172f45,
  blue = 0x367dc6,
  aqua = 0x60e7fc,
  rubber = 0x25314a
const { PI } = Math
const shell = new T.SphereGeometry(1, 48, 10, 0, PI * 2, 0, PI / 2)

function disc(k, c, r, y, h, skin = 'metal') {
  k.lathe(
    skin,
    c,
    0,
    y,
    0,
    [
      [r, 0],
      [r, h],
      [0, h],
    ],
    48,
  )
}

export function cityTower(k, { w, h, kind, x, z }) {
  const lab = kind === 'lab',
    r = w / 2
  const tint = [teal, vermilion, blue, gold][(Math.abs(x + z) + h / 4) % 4]
  const accent = lab ? gold : tint
  const roof = h - r * campus.rise
  const panels = lab ? 80 : 48
  const front = { from: PI / 20, to: PI * 2 - PI / 20 }
  const wall = (skin, c, profile, open = false) =>
    k.lathe(skin, c, 0, 0, 0, profile, panels - (open ? 4 : 0), open ? front : {})
  if (lab) {
    wall(
      'plaster',
      ivory,
      [
        [r, -0.14],
        [r, campus.lintel],
      ],
      true,
    )
    k.lathe(
      'plaster',
      0x9bb9c8,
      0,
      0,
      0,
      [
        [r - 0.36, 0],
        [r - 0.36, campus.lintel],
      ],
      76,
      { ...front, inside: true },
    )
    k.lathe(
      'metal',
      ink,
      0,
      0,
      0,
      [
        [r - 0.36, campus.lintel],
        [r - 0.36, campus.ceiling],
        [0, campus.ceiling],
      ],
      80,
      { inside: true },
    )
    researchHall(k, r)
  }
  // A continuous profile instead of three overlapping rings and a hidden
  // cylinder at every floor. The lower sill and overhang catch real shadows.
  let y = lab ? campus.lintel : -0.3
  for (let base = lab ? 5.55 : 1.9; base + 1.77 < roof - 0.34; base += 4) {
    wall('plaster', ivory, [
      [r, y],
      [r, base],
    ])
    wall('metal', ink, [
      [r, base],
      [r + 0.09, base],
      [r + 0.09, base + 0.13],
    ])
    wall('metal', aqua, [
      [r + 0.09, base + 0.13],
      [r + 0.09, base + 0.27],
    ])
    wall('metal', lab ? 0x18537a : 0x1c4161, [
      [r + 0.09, base + 0.27],
      [r + 0.09, base + 1.54],
    ])
    wall('metal', accent, [
      [r + 0.09, base + 1.54],
      [r + 0.18, base + 1.54],
      [r + 0.18, base + 1.75],
      [r, base + 1.75],
    ])
    y = base + 1.75
  }
  wall('plaster', ivory, [
    [r, y],
    [r, roof - 0.31],
  ])
  wall('metal', ink, [
    [r, roof - 0.31],
    [r + 0.2, roof - 0.31],
    [r + 0.2, roof + 0.03],
    [r, roof + 0.03],
  ])
  wall(
    'metal',
    rubber,
    [
      [r + 0.1, -0.14],
      [r + 0.1, 0.31],
      [r, 0.31],
    ],
    lab,
  )
  const columns = lab ? 20 : 12
  for (let i = 0; i < columns; i++) {
    if (lab && !i) continue
    k.at(0, 0, 0, ((i + (lab ? 0 : 0.5)) * 2 * PI) / columns, () => {
      k.box('metal', ivory, 0, 0, r + 0.04, 0.2, roof - 0.3, 0.32)
      k.box('metal', accent, 0, 0.22, r + 0.21, 0.105, 0.92, 0.041)
    })
  }
  k.shape('plain', ivory, shell, 0, roof, 0, [r, r * campus.rise, r])
  const band = r * 0.59
  wall('metal', accent, [
    [band, roof + r * 0.443],
    [band, roof + r * 0.46],
    [band * 0.88, roof + r * 0.46],
  ])
  disc(k, accent, r * 0.22, h - 0.26, 0.69)
  if (lab) return
  k.box('metal', ink, 0, h, 0, 0.105, 4, 0.105)
  k.shape('daylight', vermilion, new T.SphereGeometry(0.18, 12, 8), 0, h + 4, 0)
  k.box('metal', ink, 0, 0, r + 0.13, 2.6, 2.92, 0.35)
  for (const s of [-1, 1]) {
    k.box('metal', 0x275f7d, s * 0.58, 0.1, r + 0.31, 1.12, 2.66, 0.08)
    k.box('metal', gold, s * 0.13, 0.93, r + 0.36, 0.05, 0.5, 0.07)
  }
  const [name, sub] = [
    ['青 空', 'AERONAUTICS'],
    ['旅 館', 'SKY HOTEL'],
    ['西 都', 'CITY OFFICES'],
    ['電 器', 'ROBOTICS'],
  ][(Math.abs(x + z) + h / 4) % 4]
  k.box('metal', ivory, 0, 2.84, r + 0.3, 4.66, 0.21, 1.24, { base: true })
  k.box('metal', ink, 0, 3.05, r + 0.3, 4.44, 1.08, 0.46, { base: true })
  k.sign(0, 3.59, r + 0.54, 4.27, 1.02, name, sub, accent)
}

function researchHall(k, r) {
  disc(k, 0xb5d2d7, r - 0.19, -0.1, 0.18, 'paving')
  for (const radius of [3.7, 4.1, 12.2]) {
    k.lathe(
      'metal',
      radius === 4.1 ? gold : teal,
      0,
      0,
      0,
      [
        [radius, 0.091],
        [radius - 0.11, 0.091],
      ],
      80,
    )
    k.lathe(
      'daylight',
      aqua,
      0,
      0,
      0,
      [
        [radius - 0.26, 8.74],
        [radius, 8.74],
      ],
      80,
    )
  }
  for (let i = 0; i < 16; i++)
    k.at(0, 0, 0, (PI * i) / 8, () => {
      if (i) {
        k.box('metal', ivory, 0, 0.08, 14.96, 0.37, 8.7, 0.45)
        k.box('daylight', aqua, 0, 1.07, 14.71, 0.094, 3.5, 0.09)
      }
      k.box('metal', 0x395667, 0, 8.6, 8.27, 0.18, 0.17, 13.6, { base: true })
      k.box('metal', gold, 0, 0.082, 4.66, 0.082, 0.016, 0.65)
    })
  for (let i = -2; i <= 2; i++)
    k.at(0, 0, 0, (i * PI) / 8, () => {
      const titles = ['PROPULSION', 'MATERIALS', 'ORBITAL LAB', 'NAVIGATION', 'BIOLOGY']
      k.box('metal', ivory, 0, 1.44, -14.48, 5.2, 3.38, 0.57)
      k.box('metal', teal, 0, 1.6, -14.18, 4.92, 3.04, 0.16)
      k.sign(
        0,
        3.12,
        -14.09,
        4.86,
        1.22,
        titles[i + 2],
        'RESEARCH   /   0' + (i + 3),
        i === 0 ? gold : aqua,
      )
    })
  for (const [x, z] of benches)
    k.at(x, 0, z, x > 0 ? -PI / 2 : PI / 2, () => {
      k.box('metal', ink, 0, 0.08, 0, 1.36, 1.02, 3.26)
      k.box('metal', ivory, 0, 1.1, 0, 1.44, 0.1, 3.36)
      for (const u of [-0.91, 0.91]) {
        k.box('metal', ink, 0, 1.2, u, 1.21, 0.64, 0.11)
        k.box('daylight', teal, 0, 1.25, u + 0.063, 1.06, 0.53, 0.02)
        for (let j = 0; j < 7; j++) {
          k.box(
            'daylight',
            j === 1 ? gold : aqua,
            j * 0.129 - 0.389,
            1.3,
            u + 0.078,
            0.072,
            0.09 + 0.28 * Math.abs(Math.sin(j + u)),
            0.016,
          )
          k.box(
            'metal',
            j === 1 ? gold : rubber,
            j * 0.13 - 0.39,
            1.2,
            u + 0.34,
            0.094,
            0.045,
            0.16,
          )
        }
      }
    })
  const radius = campus.display
  disc(k, ink, radius, 0.08, 0.32)
  disc(k, gold, radius - 0.14, 0.4, 0.11)
  disc(k, ivory, radius - 0.21, 0.51, 0.54)
  disc(k, 0x36bbca, radius - 0.29, 1.05, 0.09, 'daylight')
  disc(k, ink, 0.38, 1.14, 1.66)
  for (const side of [-1, 1]) {
    const x = side * (campus.door + 0.18)
    k.box('metal', ink, x, 0, r, 0.36, 3.74, 1.76)
    k.box('daylight', aqua, x, 0.24, r + 0.89, 0.12, 3.28, 0.09)
    k.box('metal', ivory, side * 3.74, 0, r - 0.29, 2.64, 3.72, 1.54)
    k.box('metal', gold, side * 3.82, 0.47, r + 0.5, 2.26, 0.15, 0.05)
    k.sign(side * 3.77, 2.01, r + 0.49, 2.05, 0.58, side < 0 ? 'VISITORS' : 'LAB 01', '', aqua)
  }
  k.box('metal', ink, 0, campus.lintel, r, 10.6, 1.76, 1.84, { base: true })
  k.box('metal', gold, 0, 5.48, r, 10.78, 0.12, 2.06, { base: true })
  k.sign(0, 4.6, r + 0.94, 10.42, 1.7, 'CAPSULE', 'RESEARCH CAMPUS', gold)
  k.sign(0, 4.6, r - 0.94, 8.7, 1.7, 'WEST CITY', 'BOULEVARD   /   EXIT', aqua, PI)
}

export function boulevard(k) {
  // Keep a shared intersection instead of drawing two layers of crosswalk,
  // kerb and asphalt across one another. Stop the road at the lab entrance.
  k.box('plain', rubber, 0, -0.15, 0, 12, 0.19, 12)
  for (const a of [0, PI / 2])
    k.at(0, 0, 0, a, () => {
      for (const side of [-1, 1]) {
        const end = a ? 71 : side > 0 ? 56 : 20.5
        const span = end - 6,
          z = (side * (end + 6)) / 2
        k.box('plain', rubber, 0, -0.15, z, 12, 0.19, span)
        for (const s of [-1, 1]) {
          k.box('paving', ivory, 7.72 * s, 0, (side * (end + 9.44)) / 2, 3.44, 0.138, end - 9.44)
          k.box(
            'metal',
            0xc7ccc9,
            6.09 * s,
            0.132,
            (side * (end + 9.44)) / 2,
            0.19,
            0.037,
            end - 9.44,
          )
          k.box('metal', gold, 5.64 * s, 0.046, z, 0.094, 0.016, span)
          if (!a) k.box('paving', ivory, s * 7.72, 0, side * 7.72, 3.44, 0.138, 3.44)
        }
        for (let j = 0; j < 9; j++)
          k.box('plain', ivory, (j - 4) * 1.22, 0.049, side * 7.85, 0.53, 0.018, 2.88)
        for (let i = 12; i < end - 1; i += 6)
          k.box('plain', ivory, 0, 0.05, side * i, 0.12, 0.02, 2.6)
      }
    })
  for (const [x, z] of signals)
    k.at(x, 0, z, z < 0 ? PI : 0, () => {
      k.lathe(
        'metal',
        ink,
        0,
        0,
        0,
        [
          [0.23, 0],
          [0.23, 0.55],
          [0.096, 0.79],
          [0.096, 4.84],
          [0, 4.84],
        ],
        10,
      )
      k.box('metal', gold, 0, 2.44, 0, 0.29, 0.52, 0.3)
      k.box('metal', ink, 0, 3.38, 0.13, 0.61, 1.46, 0.41, { base: true })
      for (let i = 0; i < 3; i++) {
        const y = 3.68 + 0.43 * i
        k.box('metal', ink, 0, y + 0.17, 0.46, 0.47, 0.046, 0.31, { base: true })
        k.shape(
          i === 0 ? 'daylight' : 'metal',
          [0x29ffaf, 0x76501c, 0x9f3426][i],
          new T.SphereGeometry(1, 12, 8),
          0,
          y,
          0.344,
          [0.176, 0.176, 0.083],
        )
      }
    })
  for (const [x, z] of lights)
    k.at(x, 0, z, 0, () => {
      k.lathe(
        'metal',
        teal,
        0,
        0,
        0,
        [
          [0.23, 0],
          [0.23, 0.66],
          [0.094, 0.91],
          [0.075, 5.2],
          [0.41, 5.28],
        ],
        10,
      )
      k.lathe(
        'daylight',
        0xfff8d2,
        0,
        0,
        0,
        [
          [0.41, 5.28],
          [0.47, 5.54],
        ],
        12,
      )
      k.lathe(
        'metal',
        ink,
        0,
        0,
        0,
        [
          [0.48, 5.54],
          [0, 5.69],
        ],
        12,
      )
    })
  const deck = bridge.deck - streetY,
    d = bridge.depth,
    w = bridge.width
  k.at(0, 0, bridge.z + 20, 0, () => {
    k.box('metal', ink, 0, bridge.base - streetY, 0, w, 0.48, d - 0.18, { base: true })
    k.box('paving', ivory, 0, deck - 0.27, 0, w, 0.27, d, { base: true })
    for (const side of [-1, 1]) {
      k.box('metal', teal, side * 13.5, 0, 0, 1.96, deck - 0.75, 2.74)
      k.box('metal', ivory, side * 13.5, deck - 1.3, 0, 3.14, 0.55, 3.46, { base: true })
      k.box('metal', ink, 0, deck, side * 2.12, w, 0.22, 0.26)
      k.box('daylight', aqua, 0, deck - 0.17, side * 2.263, w, 0.089, 0.032)
      k.box('metal', ink, 0, deck - 0.98, side * 2.21, 11.32, 1.16, 0.32, { base: true })
      for (const s of [-1, 1])
        k.box('metal', gold, s * 5.41, deck - 0.94, side * 2.392, 0.24, 1.08, 0.054)
      k.sign(
        0,
        deck - 0.41,
        side * 2.39,
        9.64,
        1.11,
        side > 0 ? '西 の 都   /   WEST CITY' : 'SOUTH SHUTTLE',
        '',
        aqua,
        side > 0 ? 0 : PI,
      )
    }
    for (let x = -16; x <= 16; x += 2)
      k.box('metal', ivory, x, deck - 0.79, 0, 0.12, 0.09, 4.21, { base: true })
  })
}

// The door follows the distance to the threshold, including during a dash
// or a fast-travel cut. The moving leaves recess fully behind the jambs.
export function campusMotion(scene, paint) {
  const { x, z, radius: r, door } = campus
  const panels = [-1, 1].map((side) => {
    const b = new Builder()
    b.box('metal', teal, 0, 0, 0, door, 3.7, 0.16)
    for (const s of [-1, 1]) {
      b.box('metal', ink, 0, 0.94, s * 0.083, door - 0.24, 2.36, 0.07)
      b.box('daylight', 0x4595ad, 0, 1.06, s * 0.126, door - 0.42, 2.08, 0.02)
      b.box('metal', gold, 0, 0.48, s * 0.091, door, 0.17, 0.045)
      b.box('metal', ivory, -side * (door / 2 - 0.19), 1.22, s * 0.164, 0.09, 0.96, 0.1)
    }
    const panel = new T.Mesh(b.build(), paint)
    scene.add(panel)
    return panel
  })
  const b = new Builder()
  b.shape('daylight', 0x349bbe, new T.SphereGeometry(1.28, 40, 24), 0, 0, 0)
  for (let i = 0; i < 3; i++)
    b.at(
      0,
      0,
      0,
      (i * PI) / 3,
      () => {
        const rad = 1.66 + i * 0.32
        b.shape('metal', i === 1 ? gold : ivory, new T.TorusGeometry(rad, 0.043, 6, 56), 0, 0, 0)
        b.shape(
          'daylight',
          i === 1 ? aqua : gold,
          new T.SphereGeometry(0.165, 14, 10),
          i === 2 ? -rad : rad,
          0,
          0,
        )
      },
      0.4 + i * 0.44,
    )
  const model = new T.Mesh(b.build(), paint)
  model.position.set(x, streetY + 3.46, z)
  scene.add(model)
  return (t, body) => {
    const distance = Math.hypot(body.x - x, body.z - z - r)
    const aperture = body.y > streetY + 3.8 ? 0 : T.MathUtils.smoothstep(8 - distance, 0, 4.8)
    panels.forEach((m, i) =>
      m.position.set(
        x + (2 * i - 1) * (door / 2 + aperture * (door + 0.14)),
        streetY + 0.02,
        z + r,
      ),
    )
    model.rotation.y = t * 0.51
  }
}
