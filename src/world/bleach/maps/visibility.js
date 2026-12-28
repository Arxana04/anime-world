import { gates, gapHalf, hill, wall } from './plan.js'

// From below the parapet a ray to an outer house must pass through a gate.
// A cell's footprint is enclosed in a disc. Widen the disc for the longest
// shadow from the afternoon key and the gate for the segmented wall ends.
export function visibleBeyondWall(eye, center, radius, top) {
  if (eye.y >= wall.high || top >= wall.high || Math.hypot(eye.x, eye.z) >= wall.r - 8) return true
  if (Math.hypot(center.x, center.z) - radius <= wall.r) return true
  const dx = center.x - eye.x
  const dz = center.z - eye.z
  const distance = Math.hypot(dx, dz)
  const extent = radius + wall.high
  if (distance <= extent) return true
  const cone = Math.asin(extent / distance)
  for (const gate of gates) {
    const x = gate.x - eye.x
    const z = gate.z - eye.z
    const range = Math.hypot(x, z)
    const half = gapHalf + 4
    if (range <= half) return true
    const spread = cone + Math.asin(half / range)
    if (dx * x + dz * z >= Math.cos(spread) * range * distance) return true
  }
  return false
}

// A vertical rectangle through the centre is entirely inside the solid
// mesa. Project each box corner onto that plane from the current eye. Its
// shadow cone is convex, so all eight corners inside proves full occlusion.
// Leave the skyline, summit, and objects crossing the plane untouched.
export function behindHill(eye, box) {
  const range = Math.hypot(eye.x, eye.z)
  if (range < hill.r || eye.y >= hill.top || eye.y <= 0) return false
  const nx = eye.x / range, nz = eye.z / range
  for (let i = 0; i < 4; i++) {
    const x = i & 1 ? box.max.x : box.min.x
    const z = i & 2 ? box.max.z : box.min.z
    const depth = -(x * nx + z * nz)
    if (depth <= 0) return false
    const t = range / (range + depth)
    if (Math.abs(x * nz - z * nx) * t >= hill.r - 5) return false
    if (eye.y + (box.min.y - eye.y) * t <= 0) return false
    if (eye.y + (box.max.y - eye.y) * t >= hill.top - 3) return false
  }
  return true
}

// From outside the ring, the near intersections of a convex box's rays
// with the city wall form a continuous arc. Its two angular extremes come
// from footprint corners. Require every corner to cross solid stone in
// the same quadrant, leaving clearance around openings and tangencies.
// This is only a lens test. Never suppress a shadow or reflection layer.
export function behindCityWall(eye, box) {
  if (eye.y <= 0 || eye.y >= wall.high || box.max.y >= wall.high) return false
  const radius2 = wall.r * wall.r
  const outside = eye.x * eye.x + eye.z * eye.z - radius2
  if (outside < wall.r * 16) return false
  let quadrant
  for (let i = 0; i < 4; i++) {
    const dx = (i & 1 ? box.max.x : box.min.x) - eye.x
    const dz = (i & 2 ? box.max.z : box.min.z) - eye.z
    const along = -(eye.x * dx + eye.z * dz)
    if (along <= 0) return false
    const length2 = dx * dx + dz * dz
    const disc = along * along - length2 * outside
    if (disc <= length2 * wall.r * 2) return false
    const t = (along - Math.sqrt(disc)) / length2
    // Do not cull the wall itself or anything in front of it.
    if (t >= 1 || (1-t)**2 * length2 < 64) return false
    const x = eye.x + t * dx
    const z = eye.z + t * dz
    if (Math.min(Math.abs(x), Math.abs(z)) < gapHalf + 4) return false
    const side = (x > 0 ? 1 : 0) + (z > 0 ? 2 : 0)
    if (i && side !== quadrant) return false
    quadrant = side
  }
  return true
}
