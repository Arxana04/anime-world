import { inside, south } from '../world/layout.js'

// The district is convex. A ray from its interior to a point past the
// south rampart must cross masonry unless it passes through the gate.
// Test an expanded silhouette so the reveal never cuts through an edge.
export function behindWall(eye, low, high, margin = 0) {
  if (low.z < south + 5 || eye.y > 46 || eye.z > south - 12 || !inside(eye.x, eye.z, 10))
    return false
  const far = (south - eye.z) / (high.z - eye.z)
  const near = (south - eye.z) / (low.z - eye.z)
  const top = eye.y + Math.max(0, high.y - eye.y) * near
  if (top > 49 - margin) return false
  const left = eye.x + Math.min((low.x - eye.x) * far, (low.x - eye.x) * near)
  const right = eye.x + Math.max((high.x - eye.x) * far, (high.x - eye.x) * near)
  if (left > 10 + margin || right < -10 - margin) return true
  // Above the arch, test at the inner face as well as at the centre.
  return (
    low.y > eye.y &&
    eye.y + ((low.y - eye.y) * (south - 6 - eye.z)) / (high.z - eye.z) > 26 + margin
  )
}
