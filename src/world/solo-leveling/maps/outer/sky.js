import * as N from 'three/tsl'
import * as T from 'three/webgpu'
import { weatherBands } from '../../../weather-bands.js'
import { grain } from '../../../black-clover/maps/surface-nodes.js'

// Project onto a cylinder to carry the curtains around behind the traveler.
// The eclipse uses angular distance so it stays round even at high pitch.
function twilight({ ray, paint, time, dark, cloud }) {
  const bend = ray.x.mul(4.1).add(ray.z.mul(2)).add(time.mul(0.052))
  const fringe = bend.mul(3).sin().mul(0.042).add(bend.sin().mul(0.106))
  const altitude = ray.y.sub(fringe).sub(0.33)
  const folds = N.texture(grain(), ray.xz.mul(0.44).add(time.mul(0.0008))).r
  const edge = altitude.add(folds.mul(0.025))
  const veil = N.smoothstep(-0.08, 0.022, edge).mul(N.smoothstep(0.025, 0.35, edge).oneMinus())
  const ribbon = N.mix(N.color(0xf478ff), N.color(0x53f4ff), N.smoothstep(-0.02, 0.19, edge))
  const sky = paint.add(ribbon.mul(veil).mul(folds.add(0.21)).mul(dark.mul(0.18).add(0.41)))
  const radius = ray.sub(N.vec3(-0.22, 0.325, -1).normalize()).length()
  const distance = radius.sub(0.098).abs()
  const corona = distance.mul(-35).exp().mul(cloud.add(0.37))
  const ring = N.smoothstep(0.001, 0.005, distance).oneMinus()
  return N.mix(N.color(0x130d29), sky, N.smoothstep(0.093, 0.099, radius))
    .add(N.vec3(0.82, 0.29, 1).mul(corona))
    .add(N.vec3(1.6, 1.1, 2).mul(ring))
}
export const climateBands = weatherBands([
  {
    weight: () => 1,
    sky: 0x211548,
    clouds: 0x7966a9,
    haze: 0xc393d8,
    density: 0.0035,
    sun: 0xffddfc,
    power: 0.88,
    ambient: 1.04,
    dimming: 0.63,
    paint: twilight,
  },
])

// Thin, interrupted streams break into a spreading fan of spray at the foot.
export function falls(site) {
  site.move((group) => {
    const time = N.uniform(0)
    const mat = new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide })
    const v = N.uv(),
      h = v.y
    const drift = v.x.mul(0.34).add(h.mul(4).add(time).sin().mul(0.002))
    const streaks = N.texture(grain(), N.vec2(drift, h.mul(0.035).add(time.mul(0.023)))).r
    const dust = N.texture(grain(), N.vec2(drift.mul(1.9), h.mul(0.2).add(time.mul(0.07)))).r
    const spray = N.smoothstep(0.035, 0.23, h).oneMinus()
    const edge = N.smoothstep(0.28, 0.5, v.x.sub(0.5).abs()).oneMinus()
    const body = streaks.mul(0.73).add(dust.mul(0.35)).add(spray.mul(0.36))
    mat.positionNode = N.positionLocal.add(N.vec3(v.x.sub(0.5).mul(spray).mul(10), 0, spray.mul(3)))
    mat.colorNode = N.mix(N.color(0x7044de), N.color(0xcdf9ff), body)
    mat.opacityNode = N.smoothstep(0.13, 0.87, body).mul(edge)
    const curtain = new T.Mesh(new T.PlaneGeometry(33, 32, 8, 32), mat)
    curtain.position.y = 16
    group.add(curtain)
    return (t) => {
      time.value = t
    }
  })
}

// Each group shares a single soft light volume mesh. Modulate the falloff
// by view angle so the edge dissolves when viewed from the balcony.
export function halos(site, lights) {
  site.move((group) => {
    const mat = new T.MeshBasicNodeMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    })
    const time = N.uniform(0)
    const falloff = N.normalView.dot(N.positionViewDirection).max(0).pow(5)
    const pulse = time.mul(2.27).add(N.positionWorld.x).sin().mul(0.054).add(0.28)
    mat.opacityNode = falloff.mul(pulse)
    const mesh = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), mat, lights.length)
    const frame = new T.Matrix4()
    lights.forEach(([x, y, z, r, color], i) => {
      mesh.setMatrixAt(i, frame.makeScale(r, r, r).setPosition(x, y, z))
      mesh.setColorAt(i, new T.Color(color))
    })
    group.add(mesh)
    return (t) => {
      time.value = t
    }
  })
}

// Slow currents of luminous seed pods rise from the flowers and collect
// in the roof vaults. No camera-dependent billboards.
export function motes(site, count, w, h, d, shade, seed) {
  site.move((group) => {
    const time = N.uniform(0)
    const random = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
    const offsets = new Float32Array(count * 3)
    for (let i = 0; i < offsets.length; i++) offsets[i] = random()
    const geo = new T.OctahedronGeometry(0.043)
    geo.setAttribute('bed', new T.InstancedBufferAttribute(offsets, 3))
    const a = N.attribute('bed', 'vec3')
    const y = a.y.add(time.mul(0.045)).fract()
    const sway = a.z.mul(83).add(time.mul(0.67))
    const mat = new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false })
    mat.colorNode = N.color(shade).mul(2.3)
    mat.opacityNode = y.mul(Math.PI).sin().mul(0.83)
    const pos = N.vec3(a.x.sub(0.5).mul(w).add(sway.sin()), y.mul(h), a.z.sub(0.5).mul(d).add(sway.cos()))
    mat.positionNode = N.positionLocal.mul(N.vec3(1, 1.67, 0.85)).add(pos)
    const mesh = new T.InstancedMesh(geo, mat, count)
    mesh.boundingSphere = new T.Sphere(new T.Vector3(0, h * 0.5, 0), Math.hypot(w, h, d) * 0.5 + 2)
    group.add(mesh)
    return (t, dt, b, camera) => {
      group.visible =
        camera.position.distanceToSquared(group.position) < (144 + mesh.boundingSphere.radius) ** 2
      time.value = t
    }
  })
}

// Cast a short, feathered contact on each level separately. The same wall
// coordinates appear in both the cellar and the balcony collision grid.
export function shade(p) {
  const feet = []
  for (const r of p.solids) {
    if (r.deck || r.top - r.low < 0.64 || r.a > 5 || r.b > 5) continue
    const y = p.floor(r.x, r.z, r.low - 0.06)
    if (y < 0 || Math.abs(y - r.low) > 0.26) continue
    feet.push([r.x, y + 0.091, r.z, r.a * 1.58 + 0.42, r.b * 1.58 + 0.42, r.angle])
  }
  p.site(0, 0, 0).move((group) => {
    const geo = new T.CircleGeometry(1, 14).rotateX(-Math.PI / 2)
    const rgba = []
    for (let i = 0; i < geo.attributes.position.count; i++) rgba.push(0.006, 0.003, 0.021, i ? 0 : 0.87)
    geo.setAttribute('color', new T.Float32BufferAttribute(rgba, 4))
    const mat = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, vertexColors: true })
    const mesh = new T.InstancedMesh(geo, mat, feet.length)
    const m = new T.Matrix4()
    feet.forEach(([x, y, z, w, d, yaw], i) => {
      mesh.setMatrixAt(
        i,
        m
          .makeRotationY(yaw)
          .scale(new T.Vector3(w, 1, d))
          .setPosition(x, y, z),
      )
    })
    group.add(mesh)
    return () => {}
  })
}

// Two joints per wing, with the tips folding up just after the shoulders.
// Fly around fixed banks, keeping the procession and roof clear.
export function flock(site, radius, seed) {
  site.move((group) => {
    const time = N.uniform(0)
    const geo = new T.BufferGeometry()
    const vertices = [0, 0, 0.61, -0.16, 0, -0.5, 0.16, 0, -0.5, 0, 0.14, 0]
    const indices = [0, 1, 3, 0, 3, 2, 1, 2, 3, 0, 2, 1]
    for (const d of [-1, 1]) {
      const i = vertices.length / 3
      vertices.push(d * 0.71, 0.15, 0.24, d * 0.68, 0.08, -0.28, d * 1.54, 0, -0.38, d * 1.2, 0, -0.45)
      indices.push(0, i, 3, i, 3, i + 1, i + 1, 3, d === 1 ? 2 : 1, i, i + 1, i + 2, i + 1, i + 2, i + 3)
    }
    geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    const count = 28
    const data = new Float32Array(count * 3)
    for (let i = 0; i < data.length; i++)
      data[i] = (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
    geo.setAttribute('flight', new T.InstancedBufferAttribute(data, 3))
    const q = N.attribute('flight', 'vec3')
    const p = N.positionGeometry
    const a = q.x.mul(1.1).add(q.z.mul(0.2)).add(time.mul(0.19))
    const phase = q.y.mul(8).add(time.mul(4.7))
    const shoulder = phase.sin().mul(0.48)
    const tip = phase.sub(0.64).sin().mul(0.94)
    const spread = p.x.abs()
    const flap = spread.min(0.71).mul(shoulder).add(spread.sub(0.71).max(0).mul(tip))
    const r = q.y.mul(19).add(radius).add(p.x)
    const height = q.z.mul(9).add(a.mul(3).sin().mul(2)).add(flap).add(p.y)
    const material = new T.MeshBasicNodeMaterial({ side: T.DoubleSide })
    material.positionNode = N.vec3(
      r.mul(a.cos()).sub(p.z.mul(a.sin())),
      height,
      r.mul(a.sin()).add(p.z.mul(a.cos())),
    )
    material.colorNode = N.mix(N.color(0x100e24), N.color(0xb276fa), N.smoothstep(1.08, 1.52, spread))
    const mesh = new T.InstancedMesh(geo, material, count)
    mesh.boundingSphere = new T.Sphere(new T.Vector3(), radius + 26)
    group.add(mesh)
    return (t) => {
      time.value = t
    }
  })
}

// The shared ocean still supplies waves, shore transparency and swimming.
// Streaks of reflected purple light break up in the faster cross current.
export function afterglow(site) {
  site.move((group) => {
    const t = N.uniform(0)
    const film = new T.MeshBasicNodeMaterial({ transparent: true, depthWrite: false })
    const p = N.positionWorld.xz
    const drift = N.vec2(t.mul(0.008), t.mul(0.003))
    const a = N.texture(grain(), p.mul(N.vec2(0.002, 0.016)).add(drift)).r
    const b = N.texture(grain(), p.mul(N.vec2(0.004, 0.023)).sub(drift)).r
    const wave = a.mul(0.58).add(b.mul(0.42))
    const strength = N.smoothstep(88, 114, p.x.abs())
      .oneMinus()
      .mul(N.smoothstep(29, 45, p.y.sub(32).abs()).oneMinus())
    film.colorNode = N.mix(N.color(0x432089), N.color(0xe492ff), N.smoothstep(0.36, 0.84, wave))
    film.opacityNode = N.float(0.49).add(wave.mul(0.22)).mul(strength)
    const sheen = new T.Mesh(new T.PlaneGeometry(232, 92).rotateX(-Math.PI / 2), film)
    sheen.renderOrder = 1
    group.add(sheen)
    return (value) => {
      t.value = value
    }
  })
}
