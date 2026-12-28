import {
  Builder,
  ink,
  steel,
  enamel,
  gold,
  base,
  furniture,
  contacts,
  tube,
  lamp,
} from './fitout.js'

export function elevator(k, z, route, lower) {
  const sign = lower ? route.jp : '連絡通路'
  const en = lower ? route.name : 'B' + route.link.n + '    ' + route.link.name
  k.box('metal', ink, 0, 0, z, 3.47, 3.34, 0.14)
  for (const s of [-1, 1]) {
    k.box('metal', steel, s * 0.71, 0, z + 0.09, 1.39, 2.47, 0.09)
    k.box('metal', 0x3e4a54, s * 0.71, 1.24, z + 0.15, 0.29, 0.88, 0.04)
    k.box('metal', 0x78a7ad, s * 0.71, 1.26, z + 0.18, 0.23, 0.84, 0.018)
    k.box('daylight', gold, s * 1.47, 0.08, z + 0.082, 0.044, 2.45, 0.038)
  }
  k.box('metal', steel, 1.61, 0.94, z + 0.089, 0.16, 0.31, 0.036)
  k.box('daylight', 0xffb641, 1.61, 1.06, z + 0.12, 0.075, 0.075, 0.026, { rz: Math.PI / 4 })
  k.sign(0, 2.91, z + 0.078, 3.35, 0.66, sign, en, route.accent)
}

function booth(k, c) {
  k.box('metal', steel, 0, 0, 0, 3.2, 0.94, 2.7)
  k.box('metal', ink, 0, 0.95, 0, 3.36, 0.105, 2.99)
  k.box('plain', 0x304256, 0, 1.08, -1.27, 3.14, 2.12, 0.13)
  for (const s of [-1, 1]) {
    k.box('metal', enamel, s * 1.55, 1.05, 0, 0.14, 2.13, 2.7)
    k.box('metal', steel, s * 0.64, 1.05, 0.9, 0.046, 2.14, 0.054)
  }
  k.box('metal', enamel, 0, 3.12, 0, 3.35, 0.65, 2.87, base)
  k.sign(0, 3.46, 1.447, 3.18, 0.58, 'きっぷうりば', 'Tickets', c)
  k.box('metal', ink, -0.69, 1.07, 0.45, 0.77, 0.56, 0.12)
  k.box('daylight', 0x267a8d, -0.69, 1.14, 0.527, 0.69, 0.41, 0.057)
  k.box('metal', c, 0, 0.65, 1.36, 3.19, 0.16, 0.034)
  lamp(k, 0, 3.02, 0.52, 2.9, 0.14)
}

export function concourse(r, material) {
  const k = new Builder(),
    w = r.width,
    d = r.depth,
    c = r.accent
  const south = r.id === 'south-gate'
  k.box('paving', south ? 0x969698 : 0xd1c9bb, 0, -0.2, -d / 2, w, 0.2, d)
  k.box('plain', south ? 0x717786 : 0xe1dfda, 0, 5, -d / 2, w, 0.25, d, base)
  for (let i = 0; i < d; i += south ? 2 : 0.52) {
    k.box('metal', south ? 0xc9cccd : 0xb8ab94, 0, 4.76, -i, w, 0.22, south ? 0.22 : 0.08, base)
  }
  for (const s of [-1, 1]) {
    const x = (s * w) / 2
    k.box('plaster', enamel, x, 0, -d / 2, 0.21, 5, d)
    k.box('metal', steel, x - 0.15 * s, 0, -d / 2, 0.12, 0.31, d)
    for (let i = 2; i < d; i += 4) {
      k.box('metal', ink, x - s * 0.12, 0.91, -i, 0.12, 2.72, 3.75)
      for (const j of [-1, 1])
        k.box(
          'metal',
          south ? 0x62838d : 0x7d9da7,
          x - s * 0.21,
          1.04,
          -i + j * 0.9,
          0.078,
          2.46,
          1.74,
        )
      k.box('plain', c, x - s * 0.27, 1.33, -i, 0.066, 0.148, 3.74)
    }
    for (const offset of [1.5, w * 0.31]) lamp(k, s * offset, 4.47, -d / 2, 0.21, d - 0.2)
    if (south) {
      k.box('metal', steel, s * 3.18, 4.31, -d / 2, 1.24, 0.43, d, base)
      for (let i = 0; i < d; i += 1.6)
        k.box('metal', ink, s * 3.18, 4.3, -i, 1.29, 0.48, 0.07, base)
    }
  }
  for (const z of [0, -d]) k.box('plaster', enamel, 0, 0, z, w, 5, 0.21)
  k.at(0, 0, -0.29, Math.PI, () => {
    elevator(k, 0, { ...r, jp: '地上出口', name: 'Street level' }, true)
  })
  elevator(k, -d + 0.29, r, false)
  k.box('plain', gold, 0, 0.005, -d / 2, 0.42, 0.022, d - 0.73)
  for (const x of [-0.12, 0, 0.12])
    k.box('plain', 0xffdb4e, x, 0.028, -d / 2, 0.048, 0.013, d - 0.73)
  k.box('plain', gold, -w * 0.17, 0.004, -d / 2 + 3, w * 0.34, 0.021, 0.37)
  const span = south ? 10.9 : 7.6
  for (const s of [-1, 1]) tube(k, steel, s * (span / 2 - 0.47), 3.74, -d / 2, 0.05, 1.26)
  k.box('metal', ink, 0, 2.98, -d / 2, span, 0.91, 0.38, base)
  k.sign(0, 3.44, -d / 2 + 0.202, span - 0.09, 0.84, r.jp, r.name, c)
  k.sign(0, 3.44, -d / 2 - 0.202, span - 0.09, 0.84, '↑  出口', 'Street level', gold, Math.PI)
  for (const f of r.items)
    k.at(f.x, 0, f.z, f.turn, () => {
      if (f.kind === 'booth') booth(k, c)
      else furniture(k, f)
      if (f.kind === 'fare') {
        k.box('metal', c, 0, 0.54, 1.126, 0.401, 0.45, 0.032)
        k.sign(0, 0.77, 1.15, 0.32, 0.31, '↑', '', c)
        for (const s of [-1, 1]) k.box('metal', c, s * 0.203, 0.73, 0, 0.021, 0.19, 2.23)
      }
    })
  const model = k.finish(material)
  contacts(model, r)
  return model
}
