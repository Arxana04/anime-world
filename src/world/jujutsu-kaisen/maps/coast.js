import { noise, smooth } from '../../../shared/terrain-math.js'

export const sea = -0.43
export const islands = [
  [-33, 163, 24, 9],
  [-15, 157, 9, 4],
  [48, 178, 27, 10],
  [57, 145, 10, 4],
  [22, 139, 6, 3],
]
const { min, max, abs, hypot, floor } = Math
export const bridges = [12, -62, 78]
export const span = (z, pad = 0) => bridges.some((b) => abs(z - b) <= 4 + pad)
export const inChannel = (x) => abs(x - 45) < 6.5
export const swimDepth = (y) => smooth(sea - y, 0.75, 1.29)
// The apron is terraced on all three sea-facing sides. Its footprint is
// shared with the blocks in waterfront.js so the last tread meets the sea.
export const harborSteps = Array.from({ length: 8 }, (_, i) => ({ drop: i * 0.205, run: i * 0.33 }))
export function pierHeight(x, z) {
  if (z < 96 || z > 135 || abs(x + 60) > 7) return -3
  for (const { drop, run } of harborSteps) {
    if (
      (z <= 124 && abs(x + 60) <= 2.4 + run) ||
      (z >= 124 - run && z <= 132 + run && abs(x + 60) <= 4 + run)
    )
      return 0 - drop
  }
  return -3
}
export const stones = Array.from({ length: 11 }, (_, i) => [
  39 + 1.2 * i,
  41 + Math.sin(i * 0.61) * 0.7,
])

// Match the same diagonal as PlaneGeometry, including on sloping shores.
function heightAt(x, z, step, vertex) {
  const u = floor(x / step) * step,
    v = floor(z / step) * step
  const a = (x - u) / step,
    b = (z - v) / step
  const p = vertex(u + step, v),
    q = vertex(u, v + step)
  if (a + b < 1) return (1 - a - b) * vertex(u, v) + a * p + b * q
  return (a + b - 1) * vertex(u + step, v + step) + (1 - b) * p + (1 - a) * q
}
export function islandVertex(x, z) {
  let h = -3
  for (const [u, v, w, rise] of islands) {
    if (abs(x - u) > w * 1.4 || abs(z - v) > w * 0.75) continue
    const d = hypot(x - u, (z - v) * 1.94) / w
    const rim = d + 0.11 * noise(x * 0.21, z * 0.2) + 0.036 * noise(x, z)
    const crown = rise * (1 - smooth(rim, 0.08, 1.06))
    const ledge = 0.52 * noise(x * 0.42, z * 0.53) + 0.18 * noise(x * 1.13, z * 1.21)
    h = max(h, crown + ledge - 3.8 * smooth(rim, 0.85, 1.25))
  }
  return h
}
export function coastVertex(x, z) {
  if (abs(x - 45) === 7 && z % 2 !== 0) return (coastVertex(x, z - 1) + coastVertex(x, z + 1)) * 0.5
  const north = -z - 140,
    side = abs(x) - 146
  const edge = max(north, side)
  const inlet = noise(x / 19, z / 23)
  const inland = max(0, edge) * (1 + inlet * 0.18)
  const sand = 1 - smooth(z, 67, 96)
  const ridge = smooth(inland, 0, 18) * (1 - smooth(inland, 20, 45))
  const river = smooth(abs(x - 45), 7, 22)
  const trail = x < 0 ? smooth(abs(z - 54), 6, 19) : 1
  const hill =
    ridge * (6 + 3.6 * noise(x / 17, z / 15) + 1.2 * noise(x / 5, z / 7)) * sand * river * trail
  const beach = max(0, z - 96)
  const offshore = 3 * smooth(inland, 36, 57)
  const channel = 2.4 * (1 - smooth(abs(x - 45), 2, 7))
  return hill - min(3, max(offshore, beach * 0.133, channel))
}

export function terrain(x, z) {
  if (z >= 128) return z <= 204 && abs(x) <= 90 ? heightAt(x, z, 1, islandVertex) : -3
  if (abs(x) >= 222 || z <= -216) return -3
  if (abs(x - 45) < 7) return heightAt(x, z, 1, coastVertex)
  if (abs(x) <= 146 && z >= -140 && z <= 96) return 0
  return heightAt(x, z, 2, coastVertex)
}

export function outdoorFloor(x, z, under = false) {
  if (!under && abs(x - 45) < 13 && span(z)) return 2.6 * min(1, (13 - abs(x - 45)) / 5)
  if (z >= 96 && abs(x + 60) < 7) return max(terrain(x, z), pierHeight(x, z))
  if (abs(z - 41) < 1.5 && inChannel(x)) {
    for (const [a, b] of stones) if (hypot(x - a, z - b) < 0.71) return -0.08
  }
  return terrain(x, z)
}

export function bridgeBarrier(x, z, pad, under) {
  if (!span(z, pad)) return 0
  if (under) return abs(x - 45) > 6.5 - pad ? 2.6 : 0
  if (abs(x - 45) > 13 + pad) return 0
  return bridges.some((b) => abs(abs(z - b) - 3.9) < 0.1 + pad) ? 3.8 : 0
}
