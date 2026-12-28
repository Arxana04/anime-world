import { Box3, Frustum, Matrix4, Plane, Vector3 } from 'three/webgpu'

// The underground route forms a tree. Bound each view through an opening
// with four planes through the eye. Test the next doorway against every
// ancestor, keeping marginal cases visible while crossing a threshold.
export function sightlines() {
  const links = new Map()
  const frustum = new Frustum(),
    clip = new Matrix4(),
    planes = []
  function connect(a, b, x, y, z, alongX = false) {
    const mid = new Vector3(x, y + 2.05, z)
    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(
      ([s, t]) =>
        new Vector3(x + (alongX ? 0 : 2.66 * s), mid.y + 2.22 * t, z + (alongX ? 2.66 * s : 0)),
    )
    const bounds = new Box3().setFromPoints(corners).expandByScalar(0.12)
    const edges = corners.map(() => new Plane())
    for (const [here, next] of [
      [a, b],
      [b, a],
    ]) {
      if (!links.has(here)) links.set(here, [])
      links.get(here).push({ next, mid, corners, bounds, edges, alongX })
    }
  }
  function visit(current, prev, eye) {
    current.visible = true
    for (const { next, mid, corners, bounds, edges, alongX } of links.get(current)) {
      if (next === prev || !frustum.intersectsBox(bounds)) continue
      if (planes.some((p) => corners.every((c) => p.distanceToPoint(c) < -0.15))) continue
      const count = planes.length
      if (Math.abs(alongX ? eye.x - mid.x : eye.z - mid.z) > 0.25) {
        for (let i = 0; i < 4; i++) {
          const edge = edges[i].setFromCoplanarPoints(eye, corners[i], corners[(i + 1) % 4])
          if (edge.distanceToPoint(mid) < 0) edge.negate()
          planes.push(edge)
        }
      }
      visit(next, current, eye)
      planes.length = count
    }
  }
  function show(root, camera) {
    for (const part of links.keys()) part.visible = false
    if (!root) return
    camera.updateMatrixWorld()
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    frustum.setFromProjectionMatrix(clip, camera.coordinateSystem)
    visit(root, null, camera.position)
  }
  return { connect, show }
}
