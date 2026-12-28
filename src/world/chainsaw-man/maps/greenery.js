import { beam } from '../../province-craft.js'
import { foliage } from '../../street-trees.js'
import { random } from '../../../shared/terrain-math.js'

// The large black pines carry low flat pads on long stepped branches. The
// seaside variety leans inland. Keep the trunk foot on its collision centre.
const pine = [0x142b28, 0x1f3d31, 0x355535, 0x42663c, 0x718849]
const cedar = [0x16343a, 0x27483f, 0x36604c, 0x557442, 0x83a450]
const maple = [0x502225, 0x853123, 0xaa4022, 0xd15c24, 0xee9a32]
const ginkgo = [0x3e4219, 0x616327, 0x839431, 0xb4b845, 0xdfcd56]
const { cos, sin } = Math

export function pineTree(k, x, y, z, height, seed, kind = 'garden') {
  if (!k) return
  const rand = random(seed),
    angle = rand() * 6.28
  const shore = kind === 'shore',
    garden = kind === 'garden'
  const colors = garden
    ? pine
    : shore
      ? cedar
      : [pine, cedar, ginkgo, cedar, maple][Math.abs(seed) % 5]
  const bark = 0x4e3529,
    h = height
  const dx = cos(angle) * 0.043,
    dz = shore ? -0.11 : sin(angle) * 0.051
  const trunk = (t) => [
    x + h * (dx * t + 0.019 * sin(7 * t)),
    y + t * h,
    z + h * (dz * t + 0.014 * sin(9 * t)),
  ]
  k.lathe(
    'timber',
    bark,
    x,
    y - 0.068,
    z,
    [
      [h * 0.052, 0],
      [h * 0.029, 0.074 * h],
      [h * 0.02, 0.245 * h],
    ],
    7,
  )
  for (let j = 0; j < 4; j++)
    beam(
      k,
      'timber',
      bark,
      trunk(0.151 + j * 0.172),
      trunk(0.341 + j * 0.172),
      h * (0.037 - 0.006 * j),
    )
  for (let j = 0; j < (garden ? 8 : 5); j++) {
    const a = angle + j * 2.403 + rand() * 0.4
    const t = 0.29 + j * (garden ? 0.062 : 0.102)
    const r = h * (0.306 - t * 0.19 + rand() * 0.072),
      reach = r * (garden ? 1.15 : 1)
    const [u, v, w] = trunk(t)
    const b = [u + reach * cos(a) * 0.416, v + h * 0.102, w + reach * sin(a) * 0.416]
    const c = [u + reach * cos(a), b[1] + h * (0.029 + rand() * 0.059), w + reach * sin(a)]
    beam(k, 'timber', bark, [u, v, w], b, h * 0.024)
    beam(k, 'timber', bark, b, c, h * 0.021)
    const size = h * (0.129 + rand() * 0.036)
    foliage(k, rand, ...c, size, size * (garden ? 0.64 : 1.08), colors, 7)
    for (let p = 0; p < (garden ? 5 : 2); p++) {
      const phi = p * 2.399 + a
      const tip = [
        c[0] + size * cos(phi) * 0.817,
        c[1] + size * (rand() * 0.339 - 0.13),
        c[2] + size * sin(phi) * 0.817,
      ]
      foliage(k, rand, ...tip, size * 0.73, size * (garden ? 0.38 : 0.734), colors, 5)
      if (garden && p % 2 === 0) beam(k, 'timber', bark, b, tip, h * 0.011)
    }
  }
  const top = trunk(0.865)
  foliage(k, rand, ...top, h * 0.188, h * 0.148, colors, 9)
  for (let j = 0; j < 4; j++) {
    const a = angle + j * 1.61
    foliage(
      k,
      rand,
      top[0] + h * 0.133 * cos(a),
      top[1] - 0.022 * h,
      top[2] + h * 0.118 * sin(a),
      h * 0.136,
      h * 0.09,
      colors,
      6,
    )
  }
}
