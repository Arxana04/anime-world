import * as N from 'three/tsl'
import * as T from 'three/webgpu'
import { mesh, PI } from '../core/math.js'
import { time } from '../materials/surfaces.js'

// Two intersecting, animated sheets with independent turbulent fronts.
// Height drives both the taper and the emissive temperature.
const flame = new T.MeshBasicNodeMaterial({
  transparent: true,
  depthWrite: false,
  side: T.DoubleSide,
  blending: T.AdditiveBlending,
  forceSinglePass: true,
})
const { x, y } = N.uv()
const phase = N.modelPosition.x.mul(2.7).add(N.modelWorldMatrix.element(0).x.mul(5.4))
const t = time.mul(2.45).add(phase)
const u = x.sub(0.5)
const pos = N.vec2(u.mul(5).add(y.mul(7).sub(t).sin().mul(y).mul(0.51)), y.mul(3).sub(t))
const turbulence = N.mx_fractal_noise_float(N.vec3(pos, 0), 3, 2.3, 0.55).mul(0.5).add(0.5)
const fuel = y
  .mul(y)
  .oneMinus()
  .mul(N.float(0.93).sub(u.abs().mul(1.74)))
  .add(turbulence.mul(0.81))
  .sub(y.mul(0.58))
flame.opacityNode = N.smoothstep(0.48, 0.79, fuel).mul(N.smoothstep(0, 0.095, y))
flame.colorNode = N.mix(
  N.vec3(1, 0.074, 0.002),
  N.vec3(2.7, 1.07, 0.106),
  N.smoothstep(0.65, 1.28, fuel),
)
const sheet = new T.PlaneGeometry()
export function fire(parent, x, y, z, width, height, angle = 0) {
  for (const f of [-1, 1]) {
    const m = mesh(parent, sheet, flame, x, y + height * 0.46, z)
    m.scale.set(width, height, 1)
    m.rotation.y = angle + f * PI * 0.12
  }
}
