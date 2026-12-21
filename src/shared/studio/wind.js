// Morphora Studio • wind.ts
import { MathUtils, Vector3 } from 'three'
export class PreviewWind {
  automatic = true
  direction = new Vector3(1, 0, -0.25)
  intensity = 0.18
  ambient = new Vector3()
  vector = new Vector3()
  elapsed = 0
  phase = 0
  duration = 0
  random
  strength = 0
  phases = ['rest', 'build-up', 'breeze', 'decay', 'recovery']
  constructor(seed) {
    this.random =
      seed === undefined
        ? Math.random
        : () => {
            seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
            return seed / 4294967296
          }
    this.reset()
  }
  get state() {
    return this.phases[this.phase]
  }
  reset() {
    this.phase = 0
    this.elapsed = 0
    this.duration = 6 + 9 * this.random()
    this.vector.setScalar(0)
  }
  trigger(manual = true) {
    if (this.phase !== 0 && this.phase !== 4) return
    this.phase = 1
    this.elapsed = 0
    this.duration = 0.4 + 0.4 * this.random()
    this.vector.copy(this.direction).normalize()
    if (!manual) this.vector.applyAxisAngle(up, (this.random() - 0.5) * 0.9)
    this.strength =
      MathUtils.clamp(this.intensity, 0, 1) * (manual ? 1 : 0.65 + 0.35 * this.random())
  }
  update(dt) {
    if (dt > 0.25 || !Number.isFinite(dt)) {
      this.reset()
      return
    }
    if (this.phase === 0 && !this.automatic) return
    this.elapsed += dt
    if (this.elapsed >= this.duration) {
      const extra = this.elapsed - this.duration
      switch (this.phase) {
        case 0:
          this.trigger(false)
          break
        case 1:
          this.phase = 2
          this.duration = 0.5 + this.random()
          break
        case 2:
          this.phase = 3
          this.duration = 0.4 + 0.3 * this.random()
          break
        case 3:
          this.phase = 4
          this.duration = 0.8 + 0.7 * this.random()
          break
        default:
          this.reset()
      }
      this.elapsed = extra
    }
  }
  sample(_position, out) {
    const t = MathUtils.smoothstep(this.elapsed, 0, this.duration)
    const envelope = this.phase === 1 ? t : this.phase === 2 ? 1 : this.phase === 3 ? 1 - t : 0
    out
      .copy(this.ambient)
      .addScaledVector(this.vector, this.strength * envelope)
      .clampLength(0, 1)
  }
}
const up = new Vector3(0, 1, 0)
