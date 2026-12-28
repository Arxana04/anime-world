import { climateBands } from './outer/sky.js'
import { region } from '../../province.js'
import { province, segment } from '../../province-plan.js'
import { ridges, snowfall } from '../../orography.js'
import { noise, smooth, lerp } from '../../../shared/terrain-math.js'
import { Color } from 'three/webgpu'
import { town } from './outer/town.js'
import { desert } from './outer/desert.js'
import { palace } from './outer/palace.js'
import { winter } from './outer/winter.js'
import { people } from '../character/outer.js'

export const stops = [
  ['karakura', 'Karakura Town', 0, 301, 0, -0.085],
  ['books', 'Karakura • Lantern Books', -3, 256, Math.PI / 2, -0.09],
  ['bindery', 'Bookbinder’s counter', -13, 256, Math.PI / 2, 0.06, 4],
  ['river', 'Karakura • River crossing', 0, 192, 0, -0.14],
  ['boundary', 'Boundary gate', 0, 122, 0, -0.27],
  ['hueco-mundo', 'Hueco Mundo', -240, 74, 0, -0.08],
  ['quartz', 'Hueco Mundo • Quartz pass', -240, -16, 0, -0.12],
  ['las-noches', 'Las Noches', -240, -93, 0, -0.22],
  ['courtyard', 'Las Noches • Inner court', -240, -161, 0, -0.22, 4],
  ['eclipse', 'Las Noches • Eclipse hall', -244, -192, -0.115, -0.21, 4],
  ['ascent', 'Soul King Palace • Sky stair', 0, 54.4, 0, -0.37],
  ['soul-king-palace', 'Soul King Palace', 0, -84, 0, -0.3, 64.8],
  ['bell', 'Soul King Palace • Bell pavilion', -2.9, -107, -0.19, -0.28, 64.8],
  ['terrace', 'Soul King Palace • East garden', 75, -114, Math.PI / 2, -0.19, 64.8],
  ['snow-road', 'Wandenreich • Snow road', 240, 49, 0, -0.14],
  ['wandenreich', 'Wandenreich', 240, -78, 0, -0.25],
  ['silbern', 'Silbern • Frost gate', 240, -145, 0, -0.2, 4],
  ['nave', 'Silbern • Sapphire nave', 240, -185, 0, -0.11, 4],
]
const { abs, sin } = Math
const trails = [
  [0, 333, 0, -114, 5],
  [-240, 74, 240, 74, 4],
  [-240, 74, -240, -208, 4],
  [240, 74, 240, -211, 4],
]
const dunes = new Color(0xe4e6f2),
  snow = new Color(0xd2e6f7),
  cliffs = new Color(0x647490)
const peaks = ridges([
  [277, -333, 133, 107, 116],
  [374, -225, 69, 139, 83],
  [113, -282, 83, 147, 89],
  [-119, -291, 102, 126, 52],
  [-345, -300, 85, 130, 59],
  [328, 24, 69, 152, 71],
  [351, 292, 126, 102, 70],
  [-324, 278, 135, 106, 56],
])
const west = (x, z) => smooth(-x, 65, 158) * (1 - smooth(z, 90, 145))
const east = (x, z) => smooth(x, 42, 194) * (1 - smooth(z, 60, 146))
const p = province({
  seed: 5063,
  fieldColor: 0x799360,
  rough: 14,
  pads: [
    [0, 256, 4, 150, 0x92ab78],
    [0, 83, 4, 53, 0x90aa72],
    [-240, -196, 4, 103, 0xe0e1ef],
    [240, -196, 4, 107, 0xe7edf3],
  ],
  trails,
  climate: (x, z) => (west(x, z) > 0.03 ? null : east(x, z) > 0.34 ? 'fir' : 'oak'),
  relief: (x, z, h) => {
    const wave = sin(x * 0.054 + z * 0.084 + 2.3 * noise(z * 0.012, x * 0.012))
    return peaks(
      x,
      z,
      lerp(h, 4 + 13 * (wave * 0.5 + 0.5) ** 1.7 + 3 * noise(x * 0.04, z * 0.02), west(x, z)),
    )
  },
  excavate: (x, z, h) => {
    const road = Math.min(
      segment(x, z, -240, 74, 240, 74),
      segment(x, z, -240, 74, -240, -120),
      segment(x, z, 240, 74, 240, -120),
    )
    const bank = abs(z - 164)
    const land = lerp(4, h, smooth(road, 9, 31))
    return lerp(-7, land, smooth(bank, 12, 28))
  },
  tint: (c, x, z, y, rise) => {
    c.lerp(dunes, west(x, z))
      .lerp(snow, east(x, z))
      .lerp(cliffs, smooth(rise, 0.66, 1.4) * 0.8)
    return z > 100 || (abs(x) < 10 && z < 72) ? 0 : 1 - west(x, z) * 0.94 - east(x, z) * 0.83
  },
})
town(p)
desert(p)
palace(p)
winter(p)
// Fade the flurries before crossing the roofed nave threshold.
snowfall(p.site(240, -13), 139, 569)
p.forest(1250)
for (const s of [-1, 1])
  for (let i = 0; i < 9; i++) {
    const x = s * (18 + i * 24)
    p.plant(x, 86, s > 0 ? 'fir' : 'blush', 1.17)
    p.meadow(x, 86, 14, 7, 95, [s > 0 ? 0xb3c3f6 : 0xffdfe9, 0xfff5d9])
  }
export const world = region(p, {
  id: 'bleach',
  realm: 'bleach',
  climateBands,
  number: '05',
  title: 'Bleach',
  stops,
  people,
  portal: { x: 0, z: 330, yaw: Math.PI },
  sky: 0x3868b4,
  fog: 0xc6d5eb,
  density: 0.0034,
  links: [
    [-4, 107, 'Cross to the white dunes', 'hueco-mundo'],
    [4, 107, 'Cross to the snow road', 'snow-road'],
    [-244, 74, 'Return to the boundary', 'boundary'],
    [244, 74, 'Return to the boundary', 'boundary'],
    [3, -117, 'Descend to Karakura', 'river', 64.8],
    [-3, 115, 'Ascend to the bell pavilion', 'soul-king-palace'],
  ],
})
