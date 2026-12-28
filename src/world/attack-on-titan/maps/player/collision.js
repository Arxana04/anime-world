import { canalBed, inCanal } from '../world/hydraulics.js'
import { grove } from '../world/groves.js'
import { abs, max, cos, sin, floor, clamp, hypot } from '../core/math.js'
import { stairs as st, lift, fieldHeight, north, radius, R } from '../world/layout.js'
const unit = 10
const key = (x, z) => floor(x / unit) * 10000 + floor(z / unit)
const bank = (x, z) =>
  (abs(z - north) <= 5.12 && abs(x) < R + 5) || (z >= north && abs(radius(x, z) - R) <= 5.15)
// Roof coordinates use the same local X (across the ridge) as Batch.frame.
// top remains a conservative bound for spatial queries and tall obstacles.
export function surfaceY(b, x) {
  return b.pitch ? b.top - b.pitch * max(0, abs(x) - b.flat) : b.top
}

export class Collision {
  wild = new Map()
  nearby(x, z) {
    const local = this.grid.get(key(x, z)) || []
    if (abs(x) < 714 && z > -679 && z < 697) return local
    const i = floor(x / 96),
      j = floor(z / 96),
      id = i + '/' + j
    if (!this.wild.has(id)) {
      if (this.wild.size >= 12) this.wild.clear()
      this.wild.set(id, grove(i, j))
    }
    return local.length ? local.concat(this.wild.get(id)) : this.wild.get(id)
  }
  grid = new Map()
  liftY = 0
  add(x, z, w, d, top, angle = 0, base = -1, tag = '') {
    const c = cos(angle),
      s = sin(angle),
      a = w / 2,
      b = d / 2
    const obj = { x, z, a, b, top, base, c, s, tag, on: true }
    const u = abs(a * c) + abs(b * s) + 1,
      v = abs(a * s) + abs(b * c) + 1
    for (let i = floor((x - u) / unit); i <= floor((x + u) / unit); i++)
      for (let j = floor((z - v) / unit); j <= floor((z + v) / unit); j++) {
        const id = i * 10000 + j
        if (!this.grid.has(id)) this.grid.set(id, [])
        this.grid.get(id).push(obj)
      }
    return obj
  }
  addDisk(x, z, radius, top, base = -1, tag = '') {
    const obj = { x, z, a: radius, b: radius, top, base, c: 1, s: 0, tag, on: true, round: true }
    const u = radius + 1
    for (let i = floor((x - u) / unit); i <= floor((x + u) / unit); i++)
      for (let j = floor((z - u) / unit); j <= floor((z + u) / unit); j++) {
        const id = i * 10000 + j
        if (!this.grid.has(id)) this.grid.set(id, [])
        this.grid.get(id).push(obj)
      }
    return obj
  }
  addRing(x, z, inner, outer, top, base = -1, tag = '') {
    const obj = this.addDisk(x, z, outer, top, base, tag)
    obj.inner = inner
    obj.ring = true
    return obj
  }
  addRoof(x, z, width, depth, peak, pitch, angle, base, flat = 0) {
    const b = this.add(x, z, width, depth, peak, angle, base, 'roof')
    b.pitch = pitch
    b.flat = flat
    return b
  }
  ground(x, z, y) {
    let v = inCanal(x, z) ? canalBed : fieldHeight(x, z)
    if (y >= 49.5 && bank(x, z)) v = 50
    if (abs(z - st.z) < 2.12 && x >= st.start - 0.4 && x < st.end + 2.2) {
      const h = clamp(Math.ceil((x - st.start) / 0.344) * 0.2, 0, 50)
      if (y >= h - 0.48) v = h
    }
    if (abs(z - lift.z) < 2.08 && abs(x - lift.x) < 2.06 && y >= this.liftY - 0.5) v = this.liftY
    for (const b of this.grid.get(key(x, z)) || []) {
      if (!b.on || b.top <= v || b.base > y + 0.36) continue
      const dx = x - b.x,
        dz = z - b.z
      if (b.round) {
        const r = hypot(dx, dz)
        if (r >= b.a + 0.045 || (b.ring && r <= b.inner - 0.045)) continue
        v = b.top
        continue
      }
      const u = dx * b.c - dz * b.s
      if (abs(u) >= b.a + 0.045 || abs(dx * b.s + dz * b.c) >= b.b + 0.045) continue
      const top = surfaceY(b, u)
      if (top > v && top <= y + 0.36) {
        v = top
      }
    }
    return v
  }
  // Resolve a foot / head query in the exact same rotated frame as the
  // instance. Use a rounded footprint at corners, especially for door posts.
  bound(x, z, pad, y, overhead) {
    let limit = overhead ? Infinity : -Infinity
    for (const b of this.nearby(x,z)) {
      if (!b.on || (overhead ? b.base <= y + 0.36 || b.base >= limit : b.base > y + 0.36 || b.top <= limit)) continue
      const dx = x - b.x,
        dz = z - b.z
      if (b.round) {
        const r = hypot(dx, dz)
        if (r > b.a + pad || (b.ring && r < b.inner - pad)) continue
        limit = overhead ? b.base : max(limit, b.top)
        continue
      }
      const u = dx * b.c - dz * b.s,
        v = dx * b.s + dz * b.c
      const a = max(0, abs(u) - b.a),
        d = max(0, abs(v) - b.b)
      if (a * a + d * d > pad * pad) continue
      // Hold on the centre of the tread or pitch, not the next step under the toe.
      if (!overhead && b.tag === 'stair' && a > 0.04 && b.top <= y + 0.44) continue
      limit = overhead ? b.base : max(limit, surfaceY(b, u))
    }
    return limit
  }
}
