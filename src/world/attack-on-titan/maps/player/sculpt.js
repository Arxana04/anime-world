import * as T from 'three/webgpu'
import { vec } from '../core/math.js'

export function geometry(pos, indices, uv) {
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
const sphere = new T.SphereGeometry(1, 12, 8)
// A plant is merged once, then instanced. The joint marks petals for tinting.
export class Sculpt {
  pos = []
  idx = []
  colors = []
  joints = []
  joint = 0
  add(g, color, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    const v = vec(),
      off = this.pos.length / 3
    const rot = new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz))
    const c = new T.Color(color)
    const { position: p, color: t } = g.attributes
    for (let j = 0; j < p.count; j++) {
      v.fromBufferAttribute(p, j)
      v.x *= sx
      v.y *= sy
      v.z *= sz
      v.applyQuaternion(rot)
      this.pos.push(v.x + x, v.y + y, v.z + z)
      this.colors.push(c.r * (t?.getX(j) ?? 1), c.g * (t?.getY(j) ?? 1), c.b * (t?.getZ(j) ?? 1))
      this.joints.push(this.joint)
    }
    for (const k of g.index.array) this.idx.push(off + k)
  }
  oval(c, ...args) {
    this.add(sphere, c, ...args)
  }
  line(c, r, points, segments = 9) {
    this.add(
      new T.TubeGeometry(new T.CatmullRomCurve3(points.map((p) => vec(...p))), segments, r, 5),
      c,
    )
  }
  build() {
    const g = geometry(this.pos, this.idx)
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    g.setAttribute('joint', new T.Float32BufferAttribute(this.joints, 1))
    return g
  }
}
