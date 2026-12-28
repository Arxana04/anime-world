import { smooth } from '../../../shared/terrain-math.js'
import { ivory, sides } from '../../province-craft.js'

const top = 4.03,
  run = 0.54,
  rise = 0.218,
  first = 0.55,
  width = 7.12
const count = 35,
  origin = -55,
  centre = -53

// Lower the actual heightfield after applying the basin. A cut wider than
// the masonry allows for interpolation on the four-metre terrain grid.
export function lakeBank(x, z, y) {
  const distance = origin - x
  if (distance <= 0 || distance > first + run * count + 4) return y
  const weight = 1 - smooth(Math.abs(z - centre), 7, 11)
  const cap = top - ((distance - first) * rise) / run - 0.47
  return y + weight * (Math.min(y, cap) - y)
}

export function lakeStairs(city) {
  const landing = city.at(origin, centre)
  const base = -11
  const slab = (x, w, y, c) => {
    landing.block('ashlar', c, x, base, 0, w, y - landing.y - base, width).deck = true
  }
  slab(1.19, 3.49, top, ivory)
  for (let i = 0; i < count; i++) {
    const x = -first - (i + 0.5) * run
    const y = top - rise * (i + 1)
    // The bevel is inset. The contact surface spans the whole tread and a
    // small overlap closes a gap at the exact boundary between two blocks.
    slab(x, run + 0.009, y, i % 4 === 3 ? 0xcdbd9e : 0xdbd0b6)
    landing.draw((k) => {
      k.box(
        'plain',
        0x8f826e,
        x - run * 0.5 - 0.011,
        y - landing.y - 0.066,
        0,
        0.021,
        0.046,
        width - 0.044,
      )
      for (const s of sides)
        k.box(
          'ashlar',
          0xc9af7a,
          x,
          y - landing.y - 0.031,
          s * (width / 2 - 0.13),
          run - 0.005,
          0.048,
          0.238,
        )
    })
  }
  return landing
}
