import { random } from '../../../shared/terrain-math.js'
import { paths, torii } from './streets.js'

const ink = 0x242434,
  granite = 0x75746c,
  base = 0x414345,
  brass = 0xc89947,
  wood = 0x865339

// Both promenades use the same cut-stone edges and low lantern profile.
// All the detail is baked into the corresponding block and its sign atlas.
export function gardens({ at, wall, box, sign, lamp, pillar, paper, solid, getKit }) {
  const rand = random(8011)
  let frame
  function path(site) {
    frame = site
    const { half, start, end, level } = site
    const z = (start + end) / 2,
      length = end - start
    box(0, 0, z, half * 2, level, length, 0x959082, 'paving')
    for (const side of [-1, 1]) {
      box(side * (half + 0.35), 0.004, z, 0.68, 0.014, length, 0x3e423f, 'rubble')
      box(side * (half + 0.09), 0.01, z, 0.18, 0.048, length, base, 'ashlar')
      box(side * (half - 0.09), level + 0.002, z, 0.16, 0.009, length, 0xc3b38b, 'ashlar')
      for (let j = 0; j < length; j += 3)
        box(side * (half - 0.34), level + 0.002, start + j + 0.2, 0.31, 0.008, 0.19, base, 'tile')
    }
    // A few asymmetric fallen leaves, coloured on both sides of the path.
    const shades = [0xc67829, 0xb44b24, 0x805329, 0xd6a345]
    for (let j = 0; j < 84; j++) {
      const x = (j % 2 ? 1 : -1) * (0.18 + (half - 0.53) * Math.sqrt(rand()))
      const oz = start + 0.2 + rand() * (length - 0.4)
      const width = 0.027 + rand() * 0.037
      const y = level + 0.007
      const yaw = rand() * Math.PI * 2
      getKit()?.at(x, y, oz, yaw, (k) =>
        k.face('plain', shades[j % 4], [
          [-width, 0, 0],
          [0, 0.004, width * 1.1],
          [width, 0, 0],
          [0, 0, width * -2.3],
        ]),
      )
    }
  }
  function lantern(x, z) {
    solid(frame.x + x, frame.z + z, 0.77, 0.77, 2.03)
    box(x, 0, z, 0.77, 0.18, 0.77, base, 'ashlar')
    getKit()?.lathe(
      'ashlar',
      granite,
      x,
      0.18,
      z,
      [
        [0.37, 0],
        [0.31, 0.13],
        [0.16, 0.2],
        [0.14, 0.74],
        [0.32, 0.82],
        [0.35, 0.89],
        [0, 0.89],
      ],
      6,
    )
    lamp(x, 1.065, z, 0.45, 0.42, 0.45, 0xffbe59)
    for (const a of [-1, 1])
      for (const b of [-1, 1])
        box(x + a * 0.22, 1.06, z + b * 0.22, 0.075, 0.44, 0.075, base, 'ashlar')
    box(x, 1.44, z, 0.64, 0.07, 0.64, ink)
    getKit()?.lathe(
      'ashlar',
      0x555b51,
      x,
      1.51,
      z,
      [
        [0, 0],
        [0.53, 0],
        [0.51, 0.08],
        [0.27, 0.14],
        [0.087, 0.26],
        [0.119, 0.37],
        [0, 0.52],
      ],
      6,
    )
  }
  function planting(x, z, r, stone = false) {
    const h = r * (stone ? 0.63 : 0.84)
    const skin = stone ? 'rubble' : 'plain'
    const color = stone ? 0x656457 : [0x344c32, 0x4c5a32, 0x285044][Math.floor(rand() * 3)]
    solid(frame.x + x, frame.z + z, r * 1.6, r * 1.6, h)
    getKit()?.lathe(
      skin,
      color,
      x,
      0,
      z,
      [
        [r * 0.8, 0],
        [r, h * 0.39],
        [r * 0.66, h * 0.86],
        [0, h],
      ],
      7,
    )
    if (stone) return
    for (let j = 0; j < 9; j++) {
      const a = j * 2.4,
        u = Math.cos(a),
        v = Math.sin(a)
      const l = r * (0.55 + rand() * 0.57)
      const y = h * (0.78 + rand() * 0.45)
      getKit()?.face('plain', j % 2 ? 0x768241 : 0x506f33, [
        [x + v * r * 0.14, h * 0.52, z - u * r * 0.14],
        [x - v * r * 0.14, h * 0.52, z + u * r * 0.14],
        [x + u * l, y, z + v * l],
      ])
    }
  }
  function pine(x, z, size) {
    const tall = size * 5
    solid(frame.x + x, frame.z + z, 0.54 * size, 0.54 * size, tall)
    pillar(x, 0, z, 0.26 * size, tall, 0x493428, 'timber')
    for (let j = 0; j < 5; j++) {
      const reach = j === 4 ? 0 : size * 0.88
      const u = x + Math.cos(j * 2.4) * reach,
        v = z + Math.sin(j * 2.4) * reach
      const r = (2.35 - j * 0.16) * size
      getKit()?.lathe(
        'plain',
        [0x243e38, 0x3a5335, 0x445734, 0x415b46, 0x657343][j],
        u,
        tall * (0.57 + j * 0.09),
        v,
        [
          [0, 0],
          [r * 0.98, 0.32 * size],
          [r * 0.74, size],
          [0, 1.48 * size],
        ],
        8,
      )
    }
  }
  function grave(x, z, i, j) {
    const h = 1.21 + ((i * 3 + j + 6) % 4) * 0.087
    const polished = [0x414346, 0x626166, 0x333643][(i + j + 3) % 3]
    wall(x, 0, z, 2.02, 0.21, 2.34, granite, 'ashlar')
    wall(x, 0.21, z, 1.05, 0.39, 1.03, ink, 'ashlar')
    solid(frame.x + x, frame.z + z, 0.585, 0.595, 0.65 + h)
    box(x, 0.6, z, 0.56, h, 0.57, polished, 'ashlar')
    box(x, 0.59, z, 0.78, 0.087, 0.73, granite, 'ashlar')
    box(x, 0.59 + h, z, 0.585, 0.06, 0.595, base)
    for (const [n, glyph] of [...'先祖代々之墓'].entries())
      sign(x, 0.69 + h - (n + 1) * 0.171, z + 0.29, 0.17, 0.17, glyph, '', ink)
    for (const a of [-1, 1]) {
      const u = x + a * 0.63
      wall(u, 0.21, z + 0.53, 0.23, 0.32, 0.23, base, 'ashlar')
      if ((i + j + a + 4) % 3) {
        const pink = (i + j) % 2 === 0
        box(u, 0.53, z + 0.53, 0.045, 0.23, 0.045, 0x375136)
        getKit()?.lathe(
          'plain',
          pink ? 0xe29eac : 0xe9dfb5,
          u,
          0.71,
          z + 0.53,
          [
            [0.04, 0],
            [0.14, 0.08],
            [0, 0.17],
          ],
          5,
        )
      }
    }
    if ((i + j + 3) % 3 === 0) {
      for (let n = 0; n < 3; n++) {
        const u = x + (n - 1) * 0.2,
          height = 1.94 + n * 0.14
        wall(u, 0.21, z - 0.85, 0.162, height, 0.06, 0xc2a075, 'timber')
        box(u, height - 0.14, z - 0.81, 0.036, 0.25, 0.023, wood)
      }
      box(x, 0.47, z - 0.85, 0.82, 0.12, 0.15, ink)
    }
  }
  at(paths.cemetery.x, paths.cemetery.z, () => {
    path(paths.cemetery)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++)
        for (let j = -3; j <= 3; j++) grave(s * (3.3 + i * 2.68), j * 3.73, i, j)
      for (const z of [-13.87, 13.87]) lantern(s * 2.16, z)
      for (const x of [5, 9.4, 14.6]) {
        pine(s * x, -15.03, 0.83 + rand() * 0.54)
        planting(s * x, 14.2, 0.88)
        planting(s * (x + 1), 14.6, 0.61, true)
      }
      for (let j = -2; j <= 2; j++) planting(s * 16.2, j * 5, 0.85 + rand() * 0.33)
    }
  })
  at(paths.shrine.x, paths.shrine.z, () => {
    path(paths.shrine)
    const vermilion = 0xc6311b
    for (const s of [-1, 1]) {
      for (const z of [5.9, 13.84, 20.96]) lantern(s * 3.71, z)
      for (let i = 0; i < 7; i++) {
        const z = 4.3 + i * 3.1
        planting(s * (4.92 + rand()), z, 0.72 + rand() * 0.44)
        planting(s * (4.19 + rand()), z + 1.3, 0.58 + rand() * 0.33, true)
        if (i % 2 === 0) pine(s * (7.72 + rand()), z + 0.43, 0.95 + rand() * 0.51)
      }
    }
    for (const z of torii) {
      for (const s of [-1, 1]) {
        const x = s * 2.62
        wall(x, 0, z, 0.49, 4.62, 0.49, vermilion, 'timber')
        solid(frame.x + x, frame.z + z, 0.82, 0.82, 0.64)
        pillar(x, 0, z, 0.41, 0.64, ink)
        pillar(x, 0.64, z, 0.37, 0.065, brass)
        paper(s * 1.98, 2.85, z)
        box(x, 1.11, z + 0.255, 0.322, 0.81, 0.061, brass)
        sign(x, 1.69, z + 0.29, 0.27, 0.35, '奉', '', ink)
        sign(x, 1.34, z + 0.29, 0.27, 0.35, '納', '', ink)
      }
      box(0, 3.73, z, 6.4, 0.23, 0.32, vermilion)
      box(0, 4.44, z, 7.45, 0.32, 0.49, vermilion)
      box(0, 4.72, z, 7.89, 0.24, 0.71, ink)
      box(0, 3.7, z, 0.41, 0.81, 0.37, vermilion, 'timber')
    }
    wall(0, 0, -4, 18, 4.2, 10, wood, 'timber')
    getKit()?.hip('slate', ink, 0, 4.12, -4, 18, 10, 4, { eave: 2.1 })
    for (let i = -4; i <= 4; i++) {
      wall(i * 2, 0, 2, 0.33, 4.44, 0.33, vermilion, 'timber')
      if (i) paper(i * 2 - 0.67, 2.78, 1.86)
    }
    box(0, 3.77, 2, 17.25, 0.34, 0.51, vermilion, 'timber')
    wall(0, 0, 3, 4, 1.03, 1.51, wood, 'timber')
    for (let i = -6; i <= 6; i++) box(i * 0.288, 1.03, 3, 0.117, 0.068, 1.36, brass)
    // The offering rope is tensioned between the two outer columns.
    const sag = (x) => 3.38 + x * x * 0.025
    for (let j = -8; j < 8; j++) {
      const x = j * 0.5
      const rise = sag(x + 0.5) - sag(x)
      box(x + 0.25, sag(x), 2.19, Math.hypot(0.5, rise) + 0.019, 0.118, 0.15, 0xce9a52, 'timber', {
        base: true,
        rz: Math.atan2(rise, 0.5),
      })
    }
    for (const side of [-1, 1]) {
      for (const pos of [2.34, 3.35]) {
        for (let j = 0; j < 4; j++)
          box(
            pos * side + (j % 2) * 0.052,
            sag(pos) - 0.131 * (j + 1),
            2.23,
            0.156,
            0.162,
            0.032,
            0xf6e8c8,
            'cloth',
            { base: true, rz: j % 2 ? 0.4 : -0.4 },
          )
      }
      for (let j = 0; j < 3; j++) {
        const x = side * (3 + j * 2)
        box(x, 0.52, 1.04, 1.66, 2.57, 0.09, ink)
        lamp(x, 0.63, 1.105, 1.48, 2.34, 0.065, 0xe78f41)
        for (let i = -2; i <= 2; i++)
          box(x + i * 0.26, 0.56, 1.146, 0.041, 2.48, 0.048, wood, 'timber')
        for (let i = 0; i < 4; i++)
          box(x, 0.96 + 0.49 * i, 1.15, 1.55, 0.036, 0.042, wood, 'timber')
      }
    }
    box(0, 2.34, 2, 4.11, 0.92, 0.43, brass)
    sign(0, 2.79, 2.23, 3.83, 0.79, '契 約 神 社', 'SHRINE EXPRESS    /    NORTH', brass)
  })
}
