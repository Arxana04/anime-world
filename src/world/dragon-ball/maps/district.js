// West City. The street builder and movement queries share these dimensions.
export const campus = {
  x: -175,
  z: -56,
  radius: 15.5,
  height: 19,
  rise: 0.56,
  door: 2.3,
  lintel: 3.72,
  ceiling: 8.8,
  display: 2.92,
}
export const bridge = { x: -175, z: 20, width: 45, depth: 4.5, base: 14.25, deck: 15 }
export const signals = [-1, 1].flatMap((s) => [-1, 1].map((t) => [s * 6.66, t * 10.38]))
export const benches = [-1, 1].flatMap((s) => [-1, 1].map((t) => [s * 9.15, t * 5.6]))
export const lights = [-1, 1].flatMap((s) => [-56, -34, -18, 18, 34, 56].map((a) => [a, s * 7.16]))
export const streetY = 6
export function capHeight(r, h, distance) {
  const crown = h - r * campus.rise
  if (distance <= r * 0.22) return h + 0.43
  // Same ten rows of latitude as the rendered dome. Keep the foot point at
  // the centre of the stance instead of inflating the roof by the body radius.
  if (distance >= r) return crown + 0.03
  const step = Math.PI / 20
  const a = Math.floor(Math.asin(distance / r) / step) * step
  const t = (distance / r - Math.sin(a)) / (Math.sin(a + step) - Math.sin(a))
  return crown + r * campus.rise * (Math.cos(a) * (1 - t) + Math.cos(a + step) * t)
}
export function underCampusRoof(u, v) {
  // A recessed threshold avoids an invisible strip across the door.
  if (u < campus.door && v > 13.7) return campus.lintel
  return campus.ceiling
}
export function onBridge(x, z) {
  return Math.abs(x - bridge.x) <= bridge.width / 2 && Math.abs(z - bridge.z) <= bridge.depth / 2
}
