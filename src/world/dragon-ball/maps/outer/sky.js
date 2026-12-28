import * as N from 'three/tsl'
import { weatherBands } from '../../../weather-bands.js'
import { grain } from '../../../black-clover/maps/surface-nodes.js'
import { smooth } from '../../../../shared/terrain-math.js'

// Sample the celestial sphere in three dimensions so the poles never smear.
function voidSky({ ray, time }) {
  const p = ray.mul(223)
  const cell = p.floor()
  const seed = N.fract(
    cell
      .dot(N.vec3(73.21, 19.43, 37.71))
      .sin()
      .mul(4375.3),
  )
  const point = N.smoothstep(0.025, 0.31, p.fract().sub(0.5).length()).oneMinus()
  const stars = point
    .mul(N.step(0.934, seed))
    .mul(time.add(seed.mul(284)).sin().mul(0.43).add(1.05))
  // Blend projections by the squared ray components. A single planar
  // projection stretches into horizontal bands at grazing angles.
  const haze = (scale) => {
    const q = ray.mul(scale).add(time.mul(0.00018))
    const density = N.vec3(
      N.texture(grain(), q.yz).r,
      N.texture(grain(), q.zx).r,
      N.texture(grain(), q.xy).r,
    )
    return density.dot(ray.mul(ray))
  }
  const cloud = haze(0.016).mul(0.72).add(haze(0.057).mul(0.28))
  const dust = haze(0.174)
  const nebula = ray.y.add(ray.x.mul(0.21)).add(cloud.sub(0.5).mul(0.29)).sub(0.24).abs()
  const energy = N.smoothstep(0, 0.39, nebula)
    .oneMinus()
    .mul(cloud.mul(0.82).add(dust.mul(0.18)))
  const gas = N.mix(N.color(0x46267a), N.color(0xbe317f), N.smoothstep(0.32, 0.84, cloud))
  return gas.mul(energy).add(N.color(0x110e26)).add(stars)
}

function planets({ paint, ray, cloud }) {
  let result = paint
  for (const [x, y, z, r, c] of [
    [-0.48, 0.29, -1, 0.146, 0xb65c7b],
    [0.58, 0.18, -1, 0.073, 0x6b70aa],
    [0.83, 0.46, 0.32, 0.18, 0xc26c4c],
    [-0.21, 0.23, 1, 0.11, 0x6b6986],
    [-1, 0.47, 0.17, 0.067, 0xb58c75],
  ]) {
    const axis = N.vec3(x, y, z).normalize()
    const offset = ray.sub(axis).div(r)
    const radius = offset.length()
    const depth = radius.pow(2).oneMinus().max(0).sqrt()
    const lit = depth.mul(0.56).sub(offset.x.mul(0.53)).add(offset.y.mul(0.43)).clamp()
    const band = offset.y.add(offset.x.mul(0.36)).mul(28).add(cloud.mul(5)).sin()
    const surface = N.mix(N.color(c), N.color(0xffedc4), lit.mul(0.86).add(band.mul(0.048)))
    result = N.mix(result, surface, N.smoothstep(0.981, 1, radius).oneMinus().mul(0.86))
    result = result.add(N.vec3(0.22, 0.17, 0.15).mul(radius.sub(1).abs().mul(-18).exp()))
  }
  return result
}

export const climateBands = weatherBands([
  {
    weight: (x, z) => smooth(-x, 0, 98) * smooth(z, -90, 45),
    sky: 0x180f35,
    haze: 0x371d50,
    density: 0.0069,
    sun: 0xffdfba,
    power: 1.06,
    ambient: 1.1,
    dimming: 0.18,
    paint: voidSky,
  },
  {
    weight: (x, z) => smooth(x, 0, 98) * smooth(z, -95, 32),
    sky: 0xb367a4,
    clouds: 0xffe6ba,
    haze: 0xffb0a7,
    density: 0.0068,
    sun: 0xffd1be,
    power: 1.05,
    ambient: 1.09,
    dimming: 0.52,
    paint: planets,
  },
  {
    weight: (x, z) => smooth(-z, 15, 102),
    sky: 0xf0f4ff,
    clouds: 0xffffff,
    haze: 0xfffeff,
    density: 0.0073,
    sun: 0xfff8ee,
    power: 0.91,
    ambient: 1.18,
    dimming: 0.12,
  },
])
