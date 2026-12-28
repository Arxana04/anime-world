import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { grain } from '../../black-clover/maps/surface-nodes.js'
import { islandVertex } from './coast.js'
import { random } from '../../../shared/terrain-math.js'

// Group the two overlapping reefs in the west. Heights and triangle
// diagonals are shared with footing, so the shore can be climbed from sea.
export function islets(scene) {
  const vertices = [],
    colors = [],
    triangles = [],
    crowns = []
  const rng = random(21606)
  for (const [x0, x1, z0, z1] of [
    [-69, 0, 143, 183],
    [8, 33, 131, 150],
    [41, 72, 135, 154],
    [9, 88, 156, 200],
  ]) {
    const stride = x1 - x0 + 1
    for (let z = z0; z <= z1; z++)
      for (let x = x0; x <= x1; x++) {
        const y = islandVertex(x, z)
        const i = vertices.length / 3
        vertices.push(x, y, z)
        const c =
          y < 0
            ? 0x5c5351
            : y < 0.74
              ? 0xcdb697
              : y < 1.59
                ? 0xa59986
                : y < 2.45
                  ? 0x948c6e
                  : 0x537735
        new T.Color(c).multiplyScalar(0.75 + 0.42 * rng()).toArray(colors, i * 3)
        if (z < z1 && x < x1)
          triangles.push(i, i + stride, i + 1, i + 1, i + stride, i + stride + 1)
        if (y > 1.8 && rng() < 0.24 && Math.abs(x - 22) > 1.6 && Math.abs(x + 33) > 2) {
          crowns.push([x, y, z, 0.38 + rng() * 0.74])
        }
      }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  g.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  g.setIndex(triangles)
  g.computeVertexNormals()
  const limestone = new T.MeshStandardNodeMaterial()
  const pos = N.positionWorld
  const uv = pos.xz.add(pos.y.mul(N.vec2(0.42, 0.63)))
  const weather = N.texture(grain(), uv.mul(0.028)).r
  const grit = N.texture(grain(), uv.mul(0.53)).r
  const bands = N.sin(pos.y.mul(16).add(weather.mul(7))).mul(0.046)
  const wet = N.smoothstep(-0.5, 0.14, pos.y).oneMinus()
  const tint = N.attribute('color', 'vec3')
  limestone.colorNode = tint
    .mul(weather.mul(0.38).add(grit.mul(0.28)).add(0.67).add(bands))
    .mul(wet.mul(-0.36).add(1))
  limestone.roughnessNode = grit.mul(0.19).add(0.69).sub(wet.mul(0.53))
  limestone.normalNode = N.normalize(
    N.normalView.add(N.vec3(grit.dFdx(), grit.dFdy(), 0).mul(0.54)),
  )
  const cliff = new T.Mesh(g, limestone)
  cliff.receiveShadow = true
  const shrubs = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshLambertMaterial({ flatShading: true }),
    crowns.length,
  )
  const transform = new T.Object3D()
  for (const [i, [x, y, z, r]] of crowns.entries()) {
    transform.position.set(x, y - r * 0.16, z)
    transform.scale.set(r * 1.24, r * (0.52 + 0.47 * rng()), r)
    transform.rotation.y = rng() * Math.PI
    transform.updateMatrix()
    shrubs.setMatrixAt(i, transform.matrix)
    shrubs.setColorAt(
      i,
      new T.Color().setHSL(0.21 + rng() * 0.1, 0.38 + rng() * 0.27, 0.15 + rng() * 0.22),
    )
  }
  scene.add(cliff, shrubs)
}
