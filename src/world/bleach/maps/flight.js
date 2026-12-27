import { airFloor, blocked, clamp, edge, footing, overhead } from './plan.js'

// Sample presses at input time so two taps can arrive in one rendered frame.
export function jumpGesture() {
  let last = -Infinity
  return {
    reset() { last = -Infinity },
    press(now) {
      const twice = now - last <= 320
      last = twice ? -Infinity : now
      return twice
    },
  }
}

export function takeOff(x, z, y, raised = false, surface) {
  if (!raised) {
    const roof = surface ? surface.height(x, z, overhead(x, z)) : airFloor(x, z, y)
    if (blocked(x, z) || roof > footing(x, z) + 0.3) return null
  }
  return { y, vy: 10, landing: false }
}

// Stay on the same connected roof or deck until the player takes off.
export function traverse(surface, x, z, y, dx, dz) {
  const count = Math.ceil(Math.hypot(dx, dz) / 0.16)
  for (let i = 0; i < count; i++) {
    const u = x + dx / count, v = z + dz / count
    const ceiling = y < overhead(u, v) ? overhead(u, v) : Infinity
    const h = surface.height(u, v, ceiling)
    if (Math.abs(h - y) > 0.45 || !surface.supported(u, v, h, ceiling) || Math.hypot(u, v) >= edge) break
    x = u
    z = v
    y = h
  }
  return { x, z, y }
}

export function fly(state, x, z, dx, dz, rise, dt, surface) {
  const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / 0.3)
  function floorAt(u, v) {
    if (!surface) return airFloor(u, v, state.y)
    const ceiling = overhead(u, v)
    const under = state.y <= ceiling - 2.1 && ceiling < Infinity
    const top = surface.height(u, v, under ? ceiling : Infinity)
    const base = footing(u, v)
    if (top > base + 0.03) return top
    return blocked(u, v) ? airFloor(u, v, state.y) : base
  }
  const clear = (u, v) => Math.hypot(u, v) < edge && floorAt(u, v) <= state.y
  for (let i = 0; i < steps; i++) {
    if (dx && clear(x + dx / steps, z)) x += dx / steps
    if (dz && clear(x, z + dz / steps)) z += dz / steps
  }
  const base = footing(x, z)
  const floor = floorAt(x, z)
  const lintel = overhead(x, z)
  const ceiling = state.y <= lintel - 2.1 ? lintel : Infinity
  const open = floor <= base + 0.01 && !blocked(x, z)
  const raised = state.landing && !open && surface && floor > base + 0.01 &&
    surface.supported(x, z, floor, ceiling)
  const target = state.landing ? -clamp((state.y - floor) * 2, 3, 24) : rise * 18
  state.vy += (target - state.vy) * (1 - Math.exp(-5 * dt))
  const lower = state.landing && (open || raised) ? floor : floor + 0.4
  const upper = state.y < ceiling ? Math.min(180, ceiling - 2.1) : 180
  state.y = clamp(state.y + state.vy * dt, lower, upper)
  if ((state.y === lower && state.vy < 0) || state.y === upper) state.vy = 0
  const landed = !!(state.landing && (open || raised) && state.y === floor)
  return { x, z, landed, raised: landed && raised ? floor : null }
}
