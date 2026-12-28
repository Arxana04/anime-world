// Each opaque box casts a convex occluded region. All eight corners
// must lie behind the *same* box, including the far corners of a grove.
// Intervals are in fractions of the segment from the eye to a corner.
export function concealed(bounds, wall, eye) {
  const lo = wall.min,
    hi = wall.max
  const x0 = lo.x - eye.x,
    x1 = hi.x - eye.x
  const y0 = lo.y - eye.y,
    y1 = hi.y - eye.y
  const z0 = lo.z - eye.z,
    z1 = hi.z - eye.z
  // An eye in or grazing the core, or a batch spanning its near face,
  // must stay visible. Also leave room for near-plane clipping.
  if (!(
    (x0 > 0.3 && bounds.min.x > lo.x) ||
    (x1 < -0.3 && bounds.max.x < hi.x) ||
    (z0 > 0.3 && bounds.min.z > lo.z) ||
    (z1 < -0.3 && bounds.max.z < hi.z)
  ))
    return false
  for (let i = 0; i < 8; i++) {
    const u = (i & 1 ? bounds.max.x : bounds.min.x) - eye.x
    const v = (i & 2 ? bounds.max.y : bounds.min.y) - eye.y
    const w = (i & 4 ? bounds.max.z : bounds.min.z) - eye.z
    const enter = Math.max(
      0,
      (u >= 0 ? x0 : x1) / u,
      (v >= 0 ? y0 : y1) / v,
      (w >= 0 ? z0 : z1) / w,
    )
    const leave = Math.min(
      1,
      (u >= 0 ? x1 : x0) / u,
      (v >= 0 ? y1 : y0) / v,
      (w >= 0 ? z1 : z0) / w,
    )
    if (!(enter < leave)) return false
  }
  return true
}
