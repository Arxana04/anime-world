import { Color } from 'three/webgpu'
import { smooth, lerp } from '../../../shared/terrain-math.js'
import { region } from '../../province.js'
import { province } from '../../province-plan.js'
import { ridges } from '../../orography.js'
import { people } from '../character/outer.js'
import { climateBands, shade, flock } from './outer/sky.js'
import { gate, palace } from './outer/palace.js'
import { gorge } from './outer/gorge.js'

export const stops = [
  ['eternal-rest', 'Eternal Rest • The split gate', 0, 171, 0, -0.19],
  ['procession', 'Procession of empty armor', 0, 115, 0, -0.17],
  ['span', 'Vigil bridge', 0, 58, 0, -0.24],
  ['falls', 'Falls of silence', -58, 27, 1.44, -0.23],
  ['citadel', 'Citadel • Silver ward', 0, -34, 0, -0.31],
  ['terrace', 'Silver ward • West colonnade', -41, -86, Math.PI / 2, -0.13],
  ['violet', 'Archive of violet fire', -84, -112, 0, -0.1, 3],
  ['frost', 'Archive of cold fire', 84, -112, 0, -0.1, 3],
  ['nave', 'Hall of the missing light', 0, -107, 0, -0.18, 3],
  ['lens', 'The buried lens', 2, -129, 0.22, -0.31, 3],
  ['ascent', 'East stair', 22, -44, 0, -0.38],
  ['roof', 'Eclipse observatory', 0, -130, Math.PI, -0.12, 21],
]
const peaks = ridges([
  [-257, -191, 131, 169, 159],
  [302, -172, 152, 173, 141],
  [91, -295, 116, 141, 133],
  [-116, -311, 117, 105, 155],
  [325, 111, 137, 93, 94],
  [-296, 142, 129, 108, 135],
  [-103, 341, 184, 142, 115],
  [206, 329, 163, 109, 81],
])
const rock = new Color(0x46405e),
  snow = new Color(0xcabfff)
const p = province({
  seed: 7065,
  fieldColor: 0x4c5266,
  rough: 16,
  climate: () => null,
  pads: [
    [0, 139, 3, 91, 0x624f81],
    [0, -111, 3, 122, 0x514975],
  ],
  trails: [
    [0, 190, 0, -137, 6],
    [-84, -86, 84, -86, 5],
    [-84, -86, -84, -120, 4],
    [84, -86, 84, -120, 4],
  ],
  relief: peaks,
  excavate: (x, z, h) => {
    const shore = Math.abs(z - 32) + Math.max(0, Math.abs(x) - 90) * 0.68
    return lerp(-8, h, smooth(shore, 34, 57))
  },
  tint: (color, x, z, y, rise) => {
    color.lerp(rock, smooth(rise, 0.3, 0.92)).lerp(snow, smooth(y, 64, 110))
    return 0
  },
})
gate(p.site(0, 130, 3))
gorge(p)
palace(p)
flock(p.site(-48, -6, 56), 49, 705)
flock(p.site(88, 82, 49), 66, 751)
for (let i = 0; i < 620; i++) {
  const x = (p.rand() - 0.5) * 726,
    z = (p.rand() - 0.5) * 670
  if (Math.abs(x) < 125 && z < 214 && z > -226) continue
  if (Math.abs(z - 32) < 64 || p.ground(x, z) > 43) continue
  p.plant(x, z, p.rand() < 0.17 ? 'blush' : 'fir', 1 + p.rand() * 1.7)
}
shade(p)

export const world = region(p, {
  id: 'solo',
  realm: 'solo-leveling',
  number: '07',
  title: 'Solo Leveling • Eternal Rest',
  portal: { x: 0, z: 186, yaw: Math.PI },
  stops,
  people,
  climateBands,
  sky: 0x211548,
  fog: 0xc393d8,
  density: 0.0035,
  links: [
    [-4, 155, 'Cross to the silver ward', 'citadel'],
    [-4, -42, 'Return to the split gate', 'eternal-rest'],
    [4, -90, 'Rise to the observatory', 'roof'],
    [4, -127, 'Descend to the hall', 'nave', 21],
  ],
})
