import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { Builder } from '../../../jujutsu-kaisen/maps/fitout.js'
import { brass, disc, circle, iron, sin, cos } from '../../../province-craft.js'

// A matched compass stamp connects the three halls and the bookbinder.
export function seal(k, x, y, z, r) {
  k.at(x, y, z, 0, () => {
    disc(k, 'metal', iron, 0, 0, 0, r, 0.12, 40)
    disc(k, 'metal', brass, 0, 0, 0.045, r * 0.91, 0.14, 40)
    disc(k, 'plain', 0x21304a, 0, 0, 0.1, r * 0.79, 0.13, 40)
    circle(12, (a, i) => {
      const t = i % 3 ? 0.15 : 0.37
      k.at(
        sin(a) * r * 0.73,
        cos(a) * r * 0.73,
        0.245,
        0,
        () => k.box('metal', brass, 0, -r * t, 0, r * 0.065, r * t, 0.066),
        0,
        -a,
      )
    })
    disc(k, 'glass', 0xffde76, 0, 0, 0.17, r * 0.27, 0.18, 24)
  })
}

// Only the fittings use this material. Window panes use the region's own
// occupied-room shader. No per-lamp shadow map or additional render pass.
export function luminous(s, draw) {
  s.move((group, materials, { night }) => {
    const k = new Builder()
    draw(k)
    const m = new T.MeshBasicNodeMaterial()
    m.colorNode = N.attribute('color', 'vec3').mul(
      N.reference('value', 'float', night).mul(1.32).add(0.82),
    )
    const mesh = new T.Mesh(k.build(), m)
    group.add(mesh)
    return () => {}
  })
}
