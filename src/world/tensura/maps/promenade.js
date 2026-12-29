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
  landing.block('ashlar', ivory, 1.19, base, 0, 3.49, top - landing.y - base, width).deck = true
  const depth = run + 0.009
  const border = 0.24
  for (let i = 0; i < count; i++) {
    const x = -first - (i + 0.5) * run
    const y = top - rise * (i + 1) - landing.y
    // Inlaid edges meet the central stone flush, with one continuous deck.
    // A small overlap between courses closes the seam at the step boundary.
    landing.hit(x, 0, depth, width, y, base).deck = true
    landing.draw((k) => {
      const color = i % 4 === 3 ? 0xcdbd9e : 0xdbd0b6
      k.box('ashlar', color, x, base, 0, depth, y - base, width - 2 * border)
      for (const side of sides) {
        const z = (side * (width - border)) / 2
        k.box('ashlar', 0xc9af7a, x, base, z, depth, y - base, border)
      }
      // Keep the dark stripe on the riser clear of the tread below it.
      const u = x - depth / 2 - 0.004
      const v = width / 2 - 0.022
      k.face('plain', 0x8f826e, [
        [u, y - 0.066, -v],
        [u, y - 0.066, v],
        [u, y - 0.02, v],
        [u, y - 0.02, -v],
      ])
    })
  }
  return landing
}
