import * as N from 'three/tsl'
import * as T from 'three/webgpu'
import { sin, cos, seeded, TAU, vec } from '../core/math.js'
import { gravity, waterline, waveHeight } from './hydraulics.js'

// A tileable field of small capillary waves, light filaments and foam.
// Only the larger gravity waves displace the mesh or affect buoyancy.
export function currentMap() {
  const n = 256,
    k = 12,
    r = seeded(9305),
    data = new Uint8Array(4 * n * n)
  const cells = Array.from({ length: k * k }, () => [r(0.06, 0.94), r(0.06, 0.94)])
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const u = i / n,
        v = j / n
      const x = u * k + 0.32 * sin(TAU * (u + v * 3)) + 0.19 * sin(TAU * (u * 6 - v))
      const y = v * k + 0.41 * cos(TAU * (u * 2 + v)) + 0.13 * cos(TAU * (v * 5 + u * 4))
      let a = 2,
        b = 2
      for (let q = Math.floor(y) - 1; q <= Math.floor(y) + 1; q++)
        for (let p = Math.floor(x) - 1; p <= Math.floor(x) + 1; p++) {
          const f = cells[((q + k) % k) * k + ((p + k) % k)]
          const d = (p + f[0] - x) ** 2 + (q + f[1] - y) ** 2
          if (d < a) {
            b = a
            a = d
          } else if (d < b) b = d
        }
      const offset = (j * n + i) * 4
      data[offset] =
        128 +
        53 * sin(x * TAU + 0.63 * sin(y * TAU)) +
        36 * cos(TAU * (x + y)) +
        29 * sin(TAU * (x * 3 + y))
      data[offset + 1] =
        128 + 55 * cos(TAU * y) + 43 * sin(TAU * (x - y)) + 25 * cos(TAU * (2 * y + x))
      data[offset + 2] = 255 * Math.exp(-14 * (Math.sqrt(b) - Math.sqrt(a)))
      data[offset + 3] = 255 * Math.min(1, Math.sqrt(a) * 1.36)
    }
  const tex = new T.DataTexture(data, n, n)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.magFilter = T.LinearFilter
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.generateMipmaps = tex.needsUpdate = true
  return tex
}

export function disturbances(w, liquid) {
  const rings = Array.from({ length: 8 }, () => new T.Vector4(0, 0, -10, 0))
  const drops = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshStandardMaterial({
      color: 0xb8ecf5,
      roughness: 0.14,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    }),
    192,
  )
  liquid.add(drops)
  drops.frustumCulled = false
  drops.renderOrder = 1
  const particles = Array.from({ length: drops.instanceMatrix.count }, () => ({
    t: -10,
    p: vec(),
    v: vec(),
  }))
  const r = seeded(7238),
    o = new T.Object3D()
  let cursor = 0,
    index = 0
  w.wake = (pos, strength) => {
    const now = w.water.clock.value
    rings[cursor++ % rings.length].set(pos.x, pos.z, now, strength)
    for (let i = 0; i < 36 * strength; i++) {
      const p = particles[index++ % particles.length],
        ang = r(0, TAU),
        speed = r(0.48, 1.8) * Math.sqrt(strength)
      p.t = now
      p.p.set(
        pos.x + 0.24 * cos(ang),
        waterline + waveHeight(pos.x, pos.z, now),
        pos.z + 0.24 * sin(ang),
      )
      p.v.set(cos(ang) * speed, r(1.1, 4.1) * Math.sqrt(strength), sin(ang) * speed)
      p.size = r(0.012, 0.038) * Math.sqrt(strength)
    }
  }
  return {
    rings,
    update(t) {
      drops.count = 0
      for (const p of particles) {
        const age = t - p.t
        if (age < 0 || age > (2 * p.v.y) / gravity) continue
        o.position.copy(p.p).addScaledVector(p.v, age)
        o.position.y -= 0.5 * gravity * age * age
        const s = p.size
        o.scale.set(s, s * (1.2 + Math.abs(p.v.y - gravity * age) * 0.46), s)
        o.rotation.z = -p.v.x * 0.28
        o.rotation.x = p.v.z * 0.28
        o.updateMatrix()
        drops.setMatrixAt(drops.count++, o.matrix)
      }
      if (drops.count) drops.instanceMatrix.needsUpdate = true
    },
  }
}

// Mirror and ordinary views share the same flow, refraction, edge and wake
// calculation. Only views near the canal include the planar render pass.
// Basins (fountain tiers and wells) pass { edge, spouts } so they reuse the
// exact same canal water surface without hardcoded canal bank bounds.
export function canalColor(
  { clock: t, dark, sun, sky, lightColor, current, wakes, live },
  wave,
  mirror,
  basin = null,
) {
  const { vec2, vec3, vec4, mix, smoothstep, min, max, positionWorld: point } = N
  const p = point.xz
  const view = N.cameraPosition.sub(point)
  const dist = view.length()
  const eye = view.normalize()
  let edge
  if (basin) {
    edge = basin.edge
  } else {
    const bank = p.x.add(32).abs().negate().add(4.73)
    function hull(x, z) {
      const d = p.sub(vec2(x, z)).abs().sub(vec2(1.24, 3.45))
      return d.max(vec2(0)).length().add(max(d.x, d.y).min(0))
    }
    const side = min(
      min(hull(-32.92, 52), hull(-31.08, -16)),
      min(hull(-31.08, -58), hull(-32.92, -109)),
    )
    edge = min(side, bank).max(0)
  }
  const fine = smoothstep(9, 55, dist).oneMinus()
  const flow = (uv) => N.texture(current, uv)
  const micro = flow(p.mul(vec2(0.16, 0.21)).add(vec2(0.008, -0.048).mul(t)))
  const cross = flow(
    p.yx.mul(vec2(0.29, -0.34)).add(micro.rg.mul(0.038)).add(vec2(-0.024, 0.009).mul(t)),
  )
  const ripple = micro.rg.add(cross.gr).sub(1)
  const wake = basin
    ? basin.spouts
    : N.Fn(() => {
        const data = vec4(0).toVar()
        N.Loop(8, ({ i }) => {
          const w = wakes.element(i)
          const age = t.sub(w.z)
          N.If(age.greaterThanEqual(0).and(age.lessThan(2)).and(w.w.greaterThan(0)), () => {
            const delta = p.sub(w.xy).sub(vec2(0, age.mul(0.17)))
            const d = delta.length()
            const front = d.sub(0.16).sub(age.mul(1.82))
            const amp = w.w.mul(smoothstep(0.04, 2, age).oneMinus()).mul(front.abs().mul(-4).exp())
            const band = front.mul(24).cos()
            const slope = delta
              .div(d.max(0.025))
              .mul(amp)
              .mul(band.mul(0.34).add(front.mul(41).add(age.mul(5)).sin().mul(0.15)))
            const crest = amp.mul(smoothstep(0.18, 0.96, band)).mul(micro.a.add(0.54))
            const churn = amp
              .mul(micro.b.add(0.33))
              .add(
                w.w.mul(smoothstep(0, 0.65, age).oneMinus()).mul(smoothstep(0.12, 0.66, d).oneMinus()),
              )
            data.addAssign(vec4(slope, crest, churn))
          })
        })
        return data
      })()
  const slope = wave.yz.mul(0.66).add(ripple.mul(0.067).mul(fine)).add(wake.xy)
  const n = vec3(slope.x.negate(), 1, slope.y.negate()).normalize()
  const ray = N.reflect(eye.negate(), n)
  const blend = n.dot(eye).saturate().oneMinus().pow(4.7).mul(0.9).add(0.085).min(0.95)
  let reflection = sky.mul(ray.y.max(0).mul(0.6).add(0.36))
  if (mirror) {
    const uv = N.screenUV.flipX()
    const e = min(uv, uv.oneMinus())
    const fade = smoothstep(0, 0.046, min(e.x, e.y))
    const screen = N.cameraViewMatrix.mul(vec4(slope.x, 0, slope.y, 0)).xy
    const shift = screen.mul(vec2(0.052, 0.083)).add(slope.yx.mul(0.044)).mul(fine.mul(0.5).add(1))
    mirror.uvNode = uv.add(shift.mul(fade)).clamp(0.002, 0.998)
    const image = mirror.rgb
    const compressed = image.div(max(image.r, max(image.g, image.b)).mul(0.51).add(1))
    reflection = mix(reflection, compressed, fade.mul(live))
  }
  // Project two crossing caustic fields onto the submerged cobbles.
  const through = N.refract(eye.negate(), n, 0.7502)
  const path = wave.x.add(0.982).div(through.y.negate().max(0.28))
  const bed = p.add(through.xz.mul(path))
  const a = flow(bed.mul(0.109).add(vec2(0.014, -0.027).mul(t)).add(ripple.mul(0.024)))
  const b = flow(bed.yx.mul(0.143).add(vec2(-0.015, -0.013).mul(t)))
  const caustic = min(a.b, b.b).add(max(a.b, b.b).mul(0.27)).pow(1.1)
  const light = dark.mul(0.92).oneMinus()
  const ao = mix(0.37, 1, smoothstep(0, basin ? 0.35 : 1.45, edge))
  const shade = mix(0.55, 1, smoothstep(-0.08, 1.1, sun.y))
  const tint = mix(vec3(0.008, 0.145, 0.143), vec3(0.008, 0.074, 0.09), smoothstep(1, 1.67, path))
  const body = tint
    .mul(a.a.mul(0.31).add(b.a.mul(0.17)).add(0.76))
    .add(vec3(0.38, 0.56, 0.37).mul(caustic).mul(0.48).mul(shade).mul(fine))
    .mul(light)
    .mul(ao)
  const shine = ray.dot(sun).saturate()
  const glint = lightColor.mul(shine.pow(850).mul(4.6).add(shine.pow(100).mul(0.24))).mul(light)
  const laceRange = basin ? 0.16 : 0.22
  const lace = smoothstep(0.01, laceRange, edge.add(micro.a.sub(0.5).mul(-0.23)).add(wave.x)).oneMinus()
  const foam = lace
    .mul(micro.b.mul(0.54).add(cross.b.mul(0.31)).add(0.055))
    .add(wake.w.mul(cross.b.mul(0.66).add(0.51)))
    .clamp(0, 0.96)
  const crest = smoothstep(0.125, 0.195, slope.dot(vec2(0.78, 0.67))).mul(fine)
  const color = mix(body, reflection.mul(mix(0.7, 1, ao)), blend)
    .add(glint)
    .add(vec3(0.35, 0.54, 0.61).mul(light).mul(wake.z))
    .add(vec3(0.52, 0.75, 0.8).mul(light).mul(crest))
  const alpha = blend
    .mul(0.34)
    .add(0.73)
    .add(foam.mul(0.31))
    .add(glint.r.mul(0.3))
    .add(dark.mul(0.18))
    .clamp(0.62, 1)
  return vec4(mix(color, vec3(0.8, 0.98, 0.96).mul(light), foam), alpha)
}
