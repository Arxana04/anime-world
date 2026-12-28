import { Color } from 'three/webgpu'
import { province } from '../../province-plan.js'
import { region } from '../../province.js'
import { ring, circle } from '../../province-craft.js'
import { smooth } from '../../../shared/terrain-math.js'
import { arena } from './outer/arena.js'
import { garden } from './outer/garden.js'
import { chamber } from './outer/chamber.js'
import { climateBands } from './outer/sky.js'

const { PI } = Math
const dusk = new Color(0xb081ad),
  snow = new Color(0xfbfbff)
const p = province({
  seed: 9277,
  pads: [],
  fieldColor: 0x291945,
  coastline: () => 4,
  tint(c, x, z) {
    c.lerp(dusk, smooth(x, -56, 92)).lerp(snow, smooth(-z, 0, 121))
    return 0
  },
})
arena(p, p.site(-240, 180, 106))
garden(p, p.site(226, 156, 102))
chamber(p.site(0, -226))

export const stops = [
  ['arena', 'Tournament of Power Arena', -240, 231, 0, -0.079, 106],
  ['timer', 'Counting Pillar', -227, 197, 0.59, -0.104, 106],
  ['gallery', 'Repair Gallery', -240, 129, PI, 0.035, 106],
  ['stands', 'Spectator Ring', -240, 94.33, PI, -0.028, 110],
  ['beerus', 'Beerus’ Planet', 226, 207, 0, -0.078, 102],
  ['basin', 'Moon Pools', 214, 193, -0.4, 0.054, 102],
  ['orchard', 'Sapphire Orchard', 271, 179, 0.85, 0.061, 102],
  ['roots', 'Root Sanctuary', 226, 150, 0, -0.12, 102],
  ['chamber', 'Hyperbolic Time Chamber', 0, -182, 0, 0.006, 4],
  ['sand', 'Emerald Hourglass', 22, -209, 0.18, -0.093, 4],
  ['clock', 'Clock Pavilion', 0, -221, 0, 0.037, 4.19],
  ['archive', 'Training Archive', 12.4, -223, 0, 0.067, 4.19],
  ['rest', 'Rest Quarters', -12.4, -223, 0, 0.109, 4.19],
  ['white', 'White Expanse', 0, -156, 0, -0.025, 4],
]
const links = [
  [-248, 224, 'Visit the moon pools', 'beerus', 106],
  [-232, 224, 'Enter the time chamber', 'chamber', 106],
  [217, 199, 'Return to the arena', 'arena', 102],
  [235, 199, 'Enter the time chamber', 'chamber', 102],
  [-5, -202, 'Visit the moon pools', 'beerus', 4.19],
  [5, -202, 'Return to the arena', 'arena', 4.19],
  [-240, 132, 'Rise to the spectator ring', 'stands', 106],
  [-240, 93.8, 'Descend to the gallery', 'gallery', 110],
]
// Four return points beneath each court support a missed landing even
// without double-tapping jump. A continuous line joins the beacon bases.
for (const [x, z, to, tint] of [
  [-240, 180, 'arena', 0x8fdafa],
  [226, 156, 'beerus', 0xffcb7e],
]) {
  const low = p.site(x, z, 4)
  low.draw((k) => {
    for (const r of [66, 70, 70.4]) ring(k, 'daylight', tint, 0, 0.035, 0, r, 0.11, 144)
    circle(80, (a) => k.at(0, 0, 0, a, () => k.box('metal', tint, 0, 0.025, 67, 0.16, 0.02, 1.98)))
  })
  for (const [u, v] of [
    [0, 68],
    [0, -68],
    [68, 0],
    [-68, 0],
  ]) {
    const b = low.at(u, v)
    links.push([
      b.x,
      b.z,
      to === 'arena' ? 'Return to the arena' : 'Ascend to the moon pools',
      to,
      4,
    ])
    b.draw((k) => {
      for (const h of [4.6, 5.2, 6.5, 8.6]) {
        const r = 1.9 - (h - 4.6) * 0.32
        k.lathe(
          'daylight',
          tint,
          0,
          h,
          0,
          [
            [r, 0],
            [r, 0.105],
            [r - 0.09, 0.105],
            [r - 0.09, 0],
            [r, 0],
          ],
          24,
        )
      }
    })
  }
}
for (const [x, z, , , y] of links) {
  const pad = p.site(x, z, y)
  pad.draw((k) => {
    for (const r of [1.44, 1.89]) ring(k, 'daylight', 0x63f2f2, 0, 0.082, 0, r, 0.13)
    ring(k, 'metal', 0x482b5e, 0, 0.079, 0, 2, 0.78)
  })
  pad.lamp(0, 0.05, 0, 0x80ffff)
}
const people = [
  [
    'Ruva',
    -244,
    217,
    'Look at the brass marks. That band is still counting even after the bell.',
    106,
  ],
  [
    'Milt',
    -237,
    137,
    'The outer seats are clear. The broken stone stays here until the next inspection.',
    106,
  ],
  ['Tasa', 229, 188, 'The blue fruit ripens when both moons rise above the pool.', 102],
  ['Vani', 224, 145, 'Watch how the stone turns. It always points toward the missing hour.', 102],
  [
    'Nemi',
    3,
    -213,
    'A clock went wrong in the pavilion. The sand falls just as slowly as before.',
    4.19,
  ],
  ['Orin', 14, -227, 'I have kept a record of every turn of the red hand.', 4.19],
]
function drawMap(ctx) {
  ctx.fillStyle = '#342243'
  ctx.fillRect(-1600, -1600, 3200, 3200)
  ctx.fillStyle = '#dde1f1'
  ctx.fillRect(-480, -480, 960, 410)
  ctx.fillStyle = '#59778b'
  ctx.fillRect(162, 92, 128, 128)
  ctx.fillStyle = '#4baaca'
  for (const x of [195.5, 231.5]) ctx.fillRect(x, 161, 25, 30)
  ctx.fillStyle = '#653a69'
  ctx.fillRect(219, 124, 14, 30)
  ctx.fillStyle = '#a87eab'
  ctx.fillRect(-29, -236, 58, 20)
  ctx.fillRect(-8, -216, 16, 18)
  for (const [x, z, r, c] of [
    [-240, 180, 62, '#e6b97a'],
    [-240, 180, 8, '#54789c'],
    [0, -226, 8, '#c9983e'],
    ...Array.from({ length: 12 }, (_, i) => [
      -240 + 92 * Math.sin((i * PI) / 6),
      180 + 92 * Math.cos((i * PI) / 6),
      9,
      '#987193',
    ]),
  ]) {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(x, z, r, 0, PI * 2)
    ctx.fill()
  }
}
export const world = region(p, {
  id: 'dragon',
  realm: 'dragon-ball',
  number: '09',
  title: 'Dragon Ball • Sky Courts',
  portal: { x: -240, z: 237, y: 106, yaw: PI },
  sky: 0x754281,
  fog: 0xb081ad,
  density: 0.006,
  stops,
  links,
  people,
  climateBands,
  drawMap,
})
