import * as T from 'three/webgpu'
import { base, ink, steel, tube } from './fitout.js'

// The concrete and glazing use the same ellipse as the navigation guard.
export function overlook(k, r, opening, tile) {
  const { x, z, w, d } = opening
  const a = w / 2,
    b = d / 2
  const slab = new T.Shape()
  slab.moveTo(-r.width / 2, 0)
  slab.lineTo(-r.width / 2, r.depth)
  slab.lineTo(r.width / 2, r.depth)
  slab.lineTo(r.width / 2, 0)
  slab.closePath()
  const cut = new T.Path()
  cut.absellipse(x, -z, a, b, 0, 2 * Math.PI, false, 0)
  slab.holes.push(cut)
  const floor = new T.ExtrudeGeometry(slab, { bevelEnabled: false, curveSegments: 32, depth: 0.28 })
  floor.rotateX(-Math.PI / 2)
  k.shape('paving', tile, floor, 0, -0.28, 0)

  k.at(x, 0, z, 0, () => {
    for (let i = 0; i < 64; i++) {
      const t = (2 * Math.PI * i) / 64,
        v = t + Math.PI / 32
      const u = a * Math.cos(t),
        p = b * Math.sin(t),
        du = a * Math.cos(v) - u,
        dp = b * Math.sin(v) - p
      const len = Math.hypot(du, dp)
      const yaw = -Math.atan2(dp, du)
      if (i % 2 === 0) {
        tube(k, steel, u, 0, p, 0.043, 1.3)
        for (const y of [0.18, 1.06]) k.box('metal', ink, u, y, p, 0.146, 0.068, 0.106, { yaw })
      }
      for (const y of [0.02, 1.24])
        k.box(
          'metal',
          y < 1 ? ink : steel,
          u + du / 2,
          y,
          p,
          len + 0.012,
          y < 1 ? 0.121 : 0.061,
          0.123,
          { yaw, base: true },
        )
    }
    // A lit cut through the slab, with a separate lower rail bed.
    k.box('metal', 0x232634, 0, -5.19, 0, 10, 0.21, 32)
    for (const s of [-1, 1]) {
      k.box('metal', 0x4c5460, 4.9 * s, -5, 0, 0.22, 4.74, 32)
      k.box('plain', ink, 0, -5, s * 15, 10, 4.74, 0.28)
      k.box('metal', 0x5f6873, s * 3.59, -5, 0, 2.4, 0.95, 30)
      for (let j = -4; j <= 4; j++) {
        k.box('metal', steel, s * 4.47, -4, j * 3, 0.36, 3.73, 0.29)
        k.box('daylight', 0xd2ecff, s * 4.18, -1.43, j * 3, 0.16, 0.16, 2.7, base)
      }
    }
    for (let i = -24; i <= 24; i++) {
      k.box('timber', 0x675b54, 0, -4.98, i * 0.6, 3.02, 0.18, 0.19)
      for (const s of [-1, 1]) k.box('metal', ink, s * 0.78, -4.8, i * 0.6, 0.29, 0.07, 0.26)
    }
    for (const s of [-1, 1]) {
      k.box('metal', steel, s * 0.78, -4.79, 0, 0.12, 0.21, 30)
      k.box('plain', 0xd0c8b6, s * 0.78, -4.58, 0, 0.076, 0.025, 30)
      k.box('metal', ink, s * 2.1, -4.88, 0, 0.14, 0.36, 30)
    }
  })
  const panels = new T.CylinderGeometry(1, 1, 1.21, 64, 1, true)
  panels.scale(a, 1, b)
  const glass = new T.Mesh(
    panels,
    new T.MeshBasicMaterial({
      color: 0x79c8cd,
      transparent: true,
      opacity: 0.23,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  )
  glass.position.set(x, 0.66, z)
  return glass
}
