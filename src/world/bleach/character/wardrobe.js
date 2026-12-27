import { Body, face } from '../../black-clover/character/figure.js'
import * as cloth from '../../black-clover/character/garments.js'

const ink = 0x202132,
  ivory = 0xf3ecdb,
  brass = 0xd9aa5d,
  brown = 0x623d30
// Cut, hairstyle, coat, pleats, sash, equipment and hair pigment.
const uniforms = {
  guard: ['m', 'knot', 0x242638, 0x161927, ivory, 'blade', 0x25202a],
  patrol: ['f', 'plait', 0x323348, ink, 0xabbdd6, 'blade', 0x522b2b],
  officer: ['m', 'slick', ink, 0x171724, ivory, 'blade', 0x393446],
  medic: ['f', 'bun', 0xe7e6d8, 0x344456, 0x3d988b, 'kit', 0x3b2731],
  researcher: ['m', 'short', 0xe5dfd5, 0x312740, 0x6b4676, 'vials', 0x433a4e],
  courier: ['f', 'short', 0x30354d, ink, 0xbe5850, 'rolls', 0x64362f],
  archivist: ['m', 'knot', 0x492f49, 0x33263e, 0xc2a567, 'rolls', 0xaaa3a0],
  attendant: ['f', 'long', 0x895370, 0x633d5f, 0xe7bc82, 'pin', 0x231e2b],
  instructor: ['f', 'knot', ink, 0x161927, 0xc29057, 'blade', 0x47404a],
  student: ['m', 'short', ivory, 0x324d80, 0x3a5890, 'wood', 0x3c2620],
  warden: ['m', 'short', 0x383c4b, ink, 0xa3614d, 'blade', 0x473431],
  guide: ['f', 'bun', 0x303048, ink, 0xb0c6c4, 'rolls', 0x33292d],
  merchant: ['m', 'slick', 0x965139, 0x4c3541, 0xe7b269, 'pack', 0x34252b],
  porter: ['m', 'short', 0x435e79, 0x373341, 0xb39b70, 'pack', 0x241f21],
  weaver: ['f', 'plait', 0x376e76, 0x293954, 0xebc27d, 'pin', 0x4c3029],
  elder: ['m', 'knot', 0x61566b, 0x3d3442, 0xbe9872, 'rolls', 0xd6ccbd],
  gardener: ['f', 'bun', 0x73805b, 0x434836, 0xd79868, 'pack', 0x493331],
  vendor: ['f', 'short', 0xa75255, 0x553741, 0xecc986, 'apron', 0x38202a],
}
function sword(b, wood) {
  const at = (z) => [0.18, 0.01 + 0.36 * z, z]
  b.seam('hips', wood ? 0xad7140 : 0x26212d, [at(-0.68), at(-0.3), at(0.205)], 0.023)
  b.seam('hips', wood ? brown : brass, [at(0.184), at(0.2)], 0.062)
  b.seam('hips', brown, [at(0.2), at(0.46)], 0.017)
  if (b.fine)
    for (let i = 0; i < 9; i++) {
      const z = 0.21 + i * 0.029
      b.seam('hips', i === 8 ? brass : ivory, [at(z), at(z + 0.012)], 0.019)
    }
  b.seam('hips', brass, [at(-0.69), at(-0.65)], 0.024)
}
function equipment(b, role, gear, sex, accent) {
  if (gear === 'blade' || gear === 'wood') sword(b, gear === 'wood')
  if (gear === 'pack') {
    for (const s of [-1, 1])
      b.seam(
        'chest',
        brown,
        [
          [0.11 * s, 0.12, -0.17],
          [0.14 * s, 0.45, -0.1],
          [0.13 * s, 0.47, 0.045],
          [0.14 * s, 0.22, 0.1],
          [0.17 * s, 0.1, -0.14],
        ],
        0.014,
      )
    b.rings('chest', 0xae7545, [
      [0.02, 0.12, 0.08, -0.21],
      [0.37, 0.19, 0.13, -0.23],
      [0.38, 0.19, 0.13, -0.23],
      [0.38, 0.17, 0.11, -0.23],
      [0.16, 0.12, 0.07, -0.23],
    ])
    for (let i = 0; i < 6; i++)
      b.rings('chest', i % 2 ? brown : brass, [
        [0.05 + i * 0.062, 0.13 + i * 0.012, 0.09 + i * 0.009, -0.23],
        [0.062 + i * 0.062, 0.133 + i * 0.012, 0.093 + i * 0.009, -0.23],
      ])
    for (const s of [-1, 1])
      b.ball('chest', s < 0 ? accent : 0x668675, 0.074 * s, 0.35, -0.23, 0.082, 0.094, 0.09)
  }
  if (gear === 'kit' || gear === 'vials' || gear === 'rolls') {
    cloth.bag(b, -1, gear === 'kit' ? 0x357164 : brown)
    for (let i = -1; i <= 1; i++) {
      const x = 0.056 * i
      b.seam(
        'chest',
        gear === 'vials' ? 0x52c9bf : ivory,
        [
          [x, 0.13, -0.16],
          [x, 0.39 + i * 0.035, -0.16],
        ],
        0.026,
      )
      b.seam(
        'chest',
        brass,
        [
          [x, 0.39 + i * 0.035, -0.16],
          [x, 0.4 + i * 0.035, -0.16],
        ],
        0.027,
      )
    }
    b.box('chest', brown, 0, 0.18, -0.145, 0.21, 0.16, 0.096)
    b.box('chest', accent, 0, 0.235, -0.197, 0.215, 0.025, 0.01)
  }
  if (gear === 'apron') cloth.apron(b, sex, ivory, { bib: false })
  if (gear === 'pin') {
    b.seam(
      'head',
      brass,
      [
        [-0.06, 0.18, -0.085],
        [0.165, 0.21, -0.08],
      ],
      0.005,
    )
    for (let i = 0; i < 5; i++)
      b.ball(
        'head',
        0xf1a1ad,
        0.132 + 0.021 * Math.cos(i * 1.257),
        0.2 + 0.021 * Math.sin(i * 1.257),
        -0.076,
        0.014,
      )
  }
  if (role === 'researcher' || role === 'archivist') {
    for (const s of [-1, 1])
      b.seam(
        'head',
        brass,
        Array.from({ length: 14 }, (_, i) => [
          s * 0.046 + 0.042 * Math.sin((i * Math.PI) / 7),
          0.112 + 0.032 * Math.cos((i * Math.PI) / 7),
          0.135,
        ]),
        0.003,
        true,
      )
    b.seam(
      'head',
      brass,
      [
        [-0.01, 0.116, 0.135],
        [0.01, 0.116, 0.135],
      ],
      0.003,
    )
  }
  if (role === 'officer' || role === 'medic' || role === 'warden') {
    b.sleeve(1, accent, [
      [0.105, 0.09],
      [0.218, 0.09],
    ])
    b.box('armL', ink, 0, -0.16, 0.092, 0.043, 0.043, 0.004, [0, 0, 0.785])
    b.box('armL', brass, 0, -0.16, 0.096, 0.022, 0.022, 0.004, [0, 0, 0.785])
  }
}
const variations = {
  student: [
    ['f', 'plait', 0x42253a],
    ['m', 'knot', 0x221e2b],
    ['f', 'bun', 0x733833],
  ],
  guard: [['f', 'short', 0x422e3c]],
  medic: [['m', 'slick', 0x3a3130]],
  researcher: [['f', 'knot', 0x43283d]],
  archivist: [['f', 'bun', 0x332827]],
  guide: [['m', 'short', 0x383646]],
  patrol: [['m', 'knot', 0x252527]],
  officer: [['f', 'bun', 0x3d2734]],
}
export function variantCount(role) {
  return 1 + (variations[role]?.length ?? 0)
}
export function uniform(role, fine, variant = 0) {
  const [cut, baseStyle, coat, pleats, accent, gear, pigment] = uniforms[role]
  const [sex, style, hair] = variant ? variations[role][variant - 1] : [cut, baseStyle, pigment]
  const b = new Body({ fine })
  const tone =
    role === 'porter' || role === 'warden' || variant === 2
      ? 0xbd815e
      : sex === 'f'
        ? 0xf7caa9
        : 0xe2ae87
  cloth.flesh(b, sex, tone)
  face(b, {
    tone,
    iris: sex === 'f' ? 0x6d4742 : 0x414456,
    brow: hair,
    soft: sex === 'f',
    stern: gear === 'blade',
    age: role === 'elder' ? 1 : 0,
  })
  cloth.hair[style](b, hair)
  cloth.shirt(b, sex, coat, { grow: 0.019, from: -0.05, to: 0.5 })
  cloth.sleeves(b, coat, { to: 0.48, loose: 0.024, flare: 0.042, cuff: accent })
  for (const s of [-1, 1]) {
    // The second lapel crosses the first. Sample the torso at each stitch.
    for (const [width, color, grow] of [
      [0.025, ivory, 0.024],
      [0.018, pleats, 0.038],
    ]) {
      const points = Array.from({ length: 12 }, (_, i) => {
        const u = i / 11,
          x = s * (0.065 - 0.19 * u),
          y = 0.5 - 0.36 * u
        return [x, y, cloth.front(sex, x, y, grow) + (s > 0 ? 0.006 : 0)]
      })
      b.seam('chest', color, points, width)
    }
    b.leg(s, ivory, [
      [0.62, 0.059],
      [0.78, 0.045],
      [0.88, 0.037, 0.047],
    ])
    b.leg(
      s,
      pleats,
      [
        [-0.045, 0.097, 0.13],
        [0.075, 0.115, 0.16],
        [0.39, 0.121, 0.156, 0.01, 0.015],
        [0.62, 0.134, 0.152, 0, 0.02],
        [0.72, 0.119, 0.135, 0, 0.02],
        [0.75, 0.053, 0.057],
      ],
      { fold: 0.1, cols: fine ? 36 : 10 },
    )
    if (fine)
      for (const d of [0.765, 0.805, 0.845])
        b.leg(s, accent, [
          [d, 0.05 - (d - 0.765) * 0.09],
          [d + 0.009, 0.05 - (d - 0.765) * 0.09],
        ])
  }
  cloth.sandals(b, ivory, brown)
  cloth.belt(b, sex, accent, { y: -0.005, tall: 0.144, grow: 0.041, buckle: false })
  cloth.belt(b, sex, pleats, { y: 0.05, tall: 0.022, grow: 0.046, buckle: false })
  for (const s of [-1, 1])
    b.ball('chest', accent, 0.035 * s, 0.06, 0.166, 0.05, 0.023, 0.024, [0, 0, 0.4 * s])
  b.ball('chest', brass, 0, 0.06, 0.179, 0.021)
  if (fine)
    for (const s of [-1, 1])
      for (let i = 0; i < 5; i++)
        b.box(
          s < 0 ? 'foreR' : 'foreL',
          brass,
          (i - 2) * 0.024,
          -0.163,
          0.106 - Math.abs(i - 2) * 0.006,
          0.014,
          0.014,
          0.005,
          [0, 0, 0.785],
        )
  equipment(b, role, gear, sex, accent)
  return b.build()
}
