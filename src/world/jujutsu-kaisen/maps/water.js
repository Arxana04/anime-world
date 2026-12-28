import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { mirrorLens } from '../../../render/mirror.js'
import { waterView } from '../../../render/water-view.ts'
import { grain } from '../../black-clover/maps/surface-nodes.js'

import { sea as level } from './coast.js'
export { level }
const layers = 1
// A noise-warped interference pattern is evaluated on submerged receivers,
// so the bright lines stay on the bed when the player turns.
export function caustics(time) {
  const p = N.positionWorld.xz
  const phase = N.sin(p.y.mul(2.9).add(time)).add(N.cos(p.x.mul(2.3).sub(time.mul(0.87))))
  const a = N.sin(p.x.mul(5.1).add(p.y.mul(1.2)).add(phase.mul(1.9)))
  const b = N.cos(p.y.mul(4.2).sub(p.x.mul(1.9)).sub(phase))
  const focus = N.smoothstep(0.04, 0.28, N.abs(a.add(b))).oneMinus()
  return focus.mul(0.54).mul(N.smoothstep(0.42, 0.64, N.positionWorld.y.negate()))
}
// A river may intersect the frustum far down the street even though its
// nearest bank lies entirely off screen. Bound the distance to the visible
// part of the water before scheduling a second render. Projection onto a
// convex rectangle and the remaining trip form a right or obtuse angle.
export function visibleRange(frustum, box, eye) {
  if (!frustum.intersectsBox(box)) return Infinity
  const x = T.MathUtils.clamp(eye.x, box.min.x, box.max.x)
  const z = T.MathUtils.clamp(eye.z, box.min.z, box.max.z)
  let extra = 0
  for (const plane of frustum.planes) {
    const n = plane.normal
    const outside = -(n.x * x + n.y * level + n.z * z + plane.constant)
    if (outside > 0) extra = Math.max(extra, outside / Math.hypot(n.x, n.z))
  }
  return Math.hypot(x - eye.x, z - eye.z, extra)
}
export function shoreline(district, clock) {
  const target = new T.RenderTarget(640, 360, { type: T.HalfFloatType })
  const cadence = waterView(target, 1 / 24)
  const clip = new T.Matrix4(),
    frustum = new T.Frustum()
  const riverBox = new T.Box3(
    new T.Vector3(37.95, level - 0.2, -140),
    new T.Vector3(52.05, level + 0.2, 98),
  )
  const shores = [
    riverBox,
    ...[
      [-1200, 98, 1200, 1200],
      [-1200, -1200, 1200, -166],
      [-1200, -166, -174, 98],
      [174, -166, 1200, 98],
    ].map(
      ([x, z, u, v]) =>
        new T.Box3(new T.Vector3(x, level - 0.2, z), new T.Vector3(u, level + 0.2, v)),
    ),
  ]
  const lens = new T.PerspectiveCamera(),
    reflect = mirrorLens(lens)
  const transform = { value: new T.Matrix4() },
    weight = { value: 0 }
  const swimmer = N.uniform(new T.Vector4())
  const water = new T.MeshStandardNodeMaterial({
    transparent: true,
    depthWrite: false,
    roughness: 0.165,
    metalness: 0.18,
  })
  const t = N.reference('value', 'float', clock)
  // Evaluate at the undisplaced vertex. Both surfaces share a flat
  // seam at the river mouth, then the surf runs up the sloping shore.
  const site = N.modelWorldMatrix.mul(N.vec4(N.positionLocal, 1)).xz
  const surge = N.sin(
    site.y
      .sub(99.22)
      .mul(2.27)
      .add(t.mul(1.52))
      .add(N.sin(site.x.mul(0.34)).mul(0.75)),
  )
  const lift = surge
    .mul(0.069)
    .add(N.sin(site.x.mul(1.13).add(site.y.mul(0.87)).sub(t)).mul(0.028))
    .mul(N.smoothstep(98, 99, site.y))
    .mul(N.smoothstep(111, 127, site.y).oneMinus())
  water.positionNode = N.positionLocal.add(N.vec3(0, lift, 0))
  const p = N.positionWorld.xz
  const river = N.smoothstep(97, 110, p.y).oneMinus()
  const far = N.length(N.positionView)
  const detail = N.smoothstep(20, 120, far).oneMinus()
  const normal = N.Fn(() => {
    const slope = N.vec2(0).toVar()
    const bend = N.sin(p.x.mul(0.21).sub(p.y.mul(0.17)).sub(t.mul(0.32)))
      .mul(0.55)
      .toVar()
    for (const [period, angle, amp] of [
      [8, 0.49, 0.084],
      [4.1, -0.18, 0.057],
      [2.72, 1, 0.044],
      [1.61, -1.3, 0.041],
      [0.94, 2.8, 0.035],
      [0.45, -0.51, 0.027],
      [0.23, 0.34, 0.019],
    ]) {
      const k = (2 * Math.PI) / period
      const dir = N.vec2(Math.sin(angle), Math.cos(angle))
      // Wave amplitudes already reach exactly zero here. Coherent bands
      // of distant water can skip the trig for the short wavelengths.
      const addWave = () => {
        const wave = N.dot(p, dir)
          .mul(k)
          .sub(t.mul(0.48 * Math.sqrt(k * 9.8)))
          .add(bend.mul(1 + 2 / period))
        slope.addAssign(
          dir
            .mul(N.cos(wave))
            .mul(amp)
            .mul(N.smoothstep(period * 15, period * 95, far).oneMinus()),
        )
      }
      if (period < 3) N.If(far.lessThan(period * 95), addWave)
      else addWave()
    }
    return N.normalize(N.vec3(slope.x.negate(), 1, slope.y.negate()))
  })()
  water.normalNode = N.normalize(N.cameraViewMatrix.mul(N.vec4(normal, 0)).xyz)
  const at = N.reference('value', 'mat4', transform).mul(N.vec4(N.positionWorld, 1))
  const uv = at.xy.div(at.w.max(0.001)).mul(N.vec2(0.5, -0.5)).add(0.5).add(normal.xz.mul(0.119))
  const margin = N.min(uv, uv.oneMinus())
  const valid = N.smoothstep(0.001, 0.05, N.min(margin.x, margin.y)).mul(
    N.reference('value', 'float', weight),
  )
  // There are no mip levels on the planar target. Avoid fetching a
  // stale mirror when disabled, outside its projection or on open sea.
  const reflected = N.Fn(() => {
    const sky = N.vec3(0.33, 0.59, 0.79).toVar()
    N.If(valid.greaterThan(0), () => {
      sky.assign(N.mix(sky, N.texture(target.texture, uv.clamp()).level(0).rgb, valid))
    })
    return sky
  })()
  const fresnel = N.dot(water.normalNode, N.positionViewDirection).clamp().oneMinus().pow(4.2)
  const surf = N.texture(grain(), p.mul(0.019).add(t.mul(0.017))).r
  const coast = p.y
    .sub(99.22)
    .add(N.sin(p.x.mul(0.34)).mul(0.34))
    .add(surf.sub(0.5).mul(0.62))
    .add(N.positionWorld.y.sub(level).mul(7.52))
  const outer = N.max(p.x.abs().sub(178), p.y.negate().sub(172))
  const depth = N.mix(
    N.max(coast, N.max(outer, N.smoothstep(96, 98, p.y).mul(-5).add(1.5))),
    N.float(5),
    N.smoothstep(38, 38.5, p.x)
      .mul(N.smoothstep(51.5, 52, p.x).oneMinus())
      .mul(river),
  )
  const crest = N.sin(depth.mul(2.27).add(t.mul(1.52)).add(surf.mul(1.8)))
  const rippleDistance = N.length(p.sub(swimmer.xy))
  const ripple = N.sin(rippleDistance.mul(13).sub(t.mul(5.2)).add(surf.mul(4)))
  const wake = N.smoothstep(0.64, 1, ripple)
    .mul(N.smoothstep(0.32, 1.64, rippleDistance).oneMinus())
    .mul(swimmer.z)
    .mul(swimmer.w.mul(0.25).add(0.15))
  const foam = N.smoothstep(0.47, 0.99, crest)
    .mul(N.smoothstep(0.38, 7, depth).oneMinus())
    .add(N.smoothstep(0, 1, depth).oneMinus())
    .mul(surf.add(0.22))
    .add(wake)
    .clamp()
  const tint = N.mix(N.color(0x3bc8bf), N.color(0x035577), N.smoothstep(0, 30, depth))
  const salt = N.smoothstep(0, 8, N.max(p.y.sub(99), outer))
  const clear = N.mix(
    tint,
    N.color(0x068fa7),
    salt.mul(N.smoothstep(12, 36, depth).oneMinus()).mul(0.5),
  )
  const gloss = fresnel.mul(0.63).add(0.122)
  water.colorNode = clear.mul(gloss.oneMinus())
  water.emissiveNode = reflected
    .mul(gloss.mul(salt.mul(-0.39).add(1)))
    .mul(N.mix(N.vec3(1), N.vec3(0.54, 0.89, 1.01), salt))
    .add(clear.mul(0.17))
    .add(foam.mul(0.75))
    .add(detail.mul(0.048))
  water.opacityNode = N.smoothstep(0, 6, depth)
    .mul(0.5)
    .add(0.39)
    .add(fresnel.mul(0.18))
    .add(foam.mul(0.48))
    .clamp()
  const bed = new T.MeshStandardNodeMaterial()
  bed.colorNode = N.mix(N.color(0x2d6f65), N.color(0xcbb678), surf)
  bed.emissiveNode = caustics(t).mul(N.vec3(0.69, 1, 0.89))

  // The inner cutout keeps the ocean out of the open subway stairs.
  // Beyond sight of land a following tile replaces the five finite strips.
  const coastal = new T.Group()
  const offshore = new T.Group()
  district.add(coastal, offshore)
  for (const [x, z, w, d, beach, group] of [
    [45, -27, 14, 250, false, coastal],
    [-678, -27, 1044, 250, false, coastal],
    [678, -27, 1044, 250, false, coastal],
    [0, -676, 2400, 1048, false, coastal],
    [0, 649, 2400, 1102, true, coastal],
    [0, 0, 2400, 2400, false, offshore],
  ]) {
    const geometry = new T.PlaneGeometry(w, d, beach ? 224 : 1, beach ? 48 : 1).rotateX(
      -Math.PI / 2,
    )
    if (beach) {
      // Spend vertices within the first 30 m of beach. The horizon and
      // sides stay flat and need only the boundary rows.
      const pos = geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const col = i % 225,
          row = Math.floor(i / 225)
        if (col > 0 && col < 224) pos.setX(i, (col - 112) * 1.6)
        if (row < 48) pos.setZ(i, row * 0.64 - d / 2)
      }
    }
    const top = new T.Mesh(geometry, water),
      bottom = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(-Math.PI / 2), bed)
    top.position.set(x, level, z)
    bottom.position.set(x, -3.07, z)
    top.receiveShadow = bottom.receiveShadow = true
    group.add(top, bottom)
  }
  district.traverse((o) => {
    if (o.isMesh && o.material !== water && o.material !== bed && !o.material.transparent)
      o.layers.enable(layers)
  })
  let enabled = true
  return {
    configure(q, active) {
      enabled = active
      cadence.configure(q)
    },
    dispose() {
      target.dispose()
    },
    weight,
    draw(renderer, scene, view, sun, time, body, showDistrict) {
      swimmer.value.set(body.x, body.z, body.swim, body.gait)
      const { y } = view.position
      view.updateWorldMatrix(true, false)
      frustum.setFromProjectionMatrix(
        clip.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse),
        view.coordinateSystem,
      )
      const atSea = Math.max(Math.abs(view.position.x), Math.abs(view.position.z)) > 660
      coastal.visible = !atSea
      offshore.visible = atSea
      if (atSea) offshore.position.set(view.position.x, 0, view.position.z)
      let dist = Infinity
      for (const bounds of shores)
        dist = Math.min(dist, visibleRange(frustum, bounds, view.position))
      // No reflected geometry is visible beyond the islands.
      if (atSea || Math.max(Math.abs(view.position.x), Math.abs(view.position.z)) > 450)
        dist = Infinity
      if (!enabled || !district.visible || dist > 45 || y < level + 0.08) {
        weight.value = 0
        return
      }
      const strength = 1 - T.MathUtils.smoothstep(dist, 29, 45)
      if (!cadence.due(view, time, !weight.value)) return
      reflect(renderer, view, level, transform.value)
      lens.layers.set(layers)
      showDistrict(lens, layers)
      const prior = renderer.getRenderTarget(),
        needs = sun.shadow.needsUpdate,
        auto = sun.shadow.autoUpdate
      try {
        sun.shadow.needsUpdate = sun.shadow.autoUpdate = false
        renderer.setRenderTarget(target)
        renderer.render(scene, lens)
        weight.value = strength
      } finally {
        renderer.setRenderTarget(prior)
        sun.shadow.needsUpdate = needs
        sun.shadow.autoUpdate = auto
      }
    },
  }
}
