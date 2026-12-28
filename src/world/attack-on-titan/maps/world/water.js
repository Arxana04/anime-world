import * as N from 'three/tsl'
import { onRealmExit } from '../../../../shared/realm-life.js'
import * as T from 'three/webgpu'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { time, night } from '../materials/surfaces.js'
import { mesh, vec, PI, TAU, seeded, sin, cos } from '../core/math.js'
import { gravity, spout, waves, waveHeight, waterline } from './hydraulics.js'

import { currentMap, disturbances, canalColor } from './current.js'

// Use the same phases for buoyancy on the CPU and displacement on the GPU.
// yz is the analytical gradient, so the surface responds even between vertices.
function field(p, basin) {
  const layers = waves.map(([x, z, amplitude, speed, phase]) => {
    const k = N.vec2(x, z)
    const angle = p.dot(k).sub(time.mul(speed)).add(phase)
    return N.vec3(angle.sin(), k.mul(angle.cos())).mul(amplitude)
  })
  const field = layers.reduce((a, b) => a.add(b))
  return basin ? field.mul(0.19) : field
}
function basinColor({ sky, sun, lightColor }, h) {
  const { positionWorld: point, vec2, vec3, smoothstep, mix } = N
  const p = point.xz
  // The lower and upper tier each have nine equally spaced impacts.
  const angle = N.atan(p.x, p.y)
    .add(PI / 9)
    .mod(TAU / 9)
    .sub(PI / 9)
  const radius = point.y.lessThan(1.8).select(2.063, 1.24)
  const impact = vec2(angle.sin(), angle.cos()).mul(p.length()).sub(vec2(0, radius))
  const r = impact.length()
  const fall = r
    .mul(-3.75)
    .exp()
    .mul(smoothstep(2.7, 3.7, point.y).oneMinus())
  const rings = r.mul(51).sub(time.mul(16)).add(time.mul(3.7).sin().mul(1.3)).cos()
  const tiny = r.mul(91).sub(time.mul(27)).cos()
  const slope = h.yz.add(
    impact
      .div(r.max(0.001))
      .mul(fall)
      .mul(rings.mul(0.32).add(tiny.mul(0.17))),
  )
  const n = vec3(slope.x.negate(), 1, slope.y.negate()).normalize()
  const eye = N.cameraPosition.sub(point).normalize()
  const ray = N.reflect(eye.negate(), n)
  const blend = n.dot(eye).saturate().oneMinus().pow(4).mul(0.83).add(0.295).saturate()
  const reflection = sky.mul(ray.y.max(0).mul(0.84).add(0.43))
  const scatter = p.x
    .mul(3)
    .add(p.y.mul(4.2).add(time).sin())
    .add(h.y.mul(18))
    .sin()
    .mul(0.23)
    .add(p.y.mul(1.3).add(h.z.mul(13)).sin().mul(0.23))
    .add(0.46)
  const tint = mix(vec3(0.017, 0.118, 0.148), vec3(0.074, 0.38, 0.346), scatter)
    .mul(1.2)
    .mul(night.mul(0.9).oneMinus())
  const glint = lightColor.mul(ray.dot(sun).saturate().pow(413)).mul(4)
  const foam = fall
    .mul(
      rings
        .mul(0.25)
        .add(0.42)
        .add(tiny.mul(0.21))
        .add(smoothstep(0.03, 0.15, r).oneMinus().mul(0.67)),
    )
    .saturate()
  return mix(
    mix(tint, reflection, blend).add(glint),
    vec3(0.84, 1, 1).mul(night.mul(0.84).oneMinus()),
    foam,
  )
}
function liquidMaterial(uniforms, basin, mirror = null) {
  const m = new T.MeshBasicNodeMaterial({ transparent: !basin, depthWrite: true })
  const p = N.positionLocal.xz.add(N.modelPosition.xz)
  m.positionNode = N.positionLocal.add(N.vec3(0, field(p, basin).x, 0))
  const wave = field(N.positionWorld.xz, basin)
  m.colorNode = basin ? basinColor(uniforms, wave) : canalColor(uniforms, wave, mirror)
  return m
}
function jets(group) {
  const strokes = [],
    random = seeded(1107),
    spray = []
  for (const tier of [0, 1]) {
    const impact = tier ? 1.24 : 2.063,
      level = tier ? 2.68 : 0.87
    for (let i = 0; i < 9; i++) {
      const a = (i * TAU) / 9
      const arc = spout(
        tier ? 4.337 : 2.676,
        level - 0.018,
        tier ? 0.879 : 1.436,
        impact,
        random(0.37, 0.63),
      )
      const points = Array.from({ length: 25 }, (_, j) => {
        const [r, y] = arc.at((arc.duration * j) / 24)
        return vec(r * sin(a), y, r * cos(a))
      })
      const g = new T.TubeGeometry(
        new T.CatmullRomCurve3(points),
        26,
        tier ? 0.023 : 0.036,
        8,
        false,
      )
      // The stream narrows as gravity accelerates the flow.
      const p = g.attributes.position
      for (let j = 0; j < p.count; j++) {
        const u = g.attributes.uv.getX(j)
        const mid = g.parameters.path.getPointAt(u)
        const v = vec()
          .fromBufferAttribute(p, j)
          .lerp(mid, 0.47 * Math.sqrt(u))
        p.setXYZ(j, v.x, v.y, v.z)
      }
      strokes.push(g)
      for (let j = 0; j < 37; j++) {
        const speed = random(0.32, 1.87),
          angle = random(0, TAU),
          size = random(0.006, 0.022)
        spray.push([
          impact * sin(a),
          level,
          impact * cos(a),
          speed,
          random(),
          cos(angle) * speed * 0.68,
          sin(angle) * speed * 0.68,
          size,
        ])
      }
    }
  }
  const streams = mesh(
    group,
    mergeGeometries(strokes),
    new T.MeshPhysicalNodeMaterial({
      color: 0x9ad7dd,
      roughness: 0.11,
      transparent: true,
      opacity: 0.78,
      metalness: 0.12,
      clearcoat: 1,
    }),
  )

  const uv = N.uv()
  const flow = uv.x
    .mul(52)
    .sub(time.mul(21))
    .add(uv.x.mul(17).sub(time.mul(13)).sin().mul(1.3))
    .add(uv.y.mul(4 * PI))
    .sin()
  const offset = flow.mul(0.003).add(uv.x.mul(0.0035).mul(uv.x.mul(77).sub(time.mul(32)).sin()))
  streams.material.positionNode = N.positionLocal.add(N.normalLocal.mul(offset))
  const gain = N.smoothstep(-0.45, 0.58, flow)
    .mul(0.43)
    .add(N.smoothstep(0.8, 0.99, flow).mul(0.48))
    .add(0.58)
  streams.material.colorNode = N.color(0x9ad7dd).mul(gain)
  const drops = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshStandardMaterial({ color: 0xd5f7ff, roughness: 0.16 }),
    spray.length,
  )
  group.add(drops)
  drops.frustumCulled = false
  const m = new T.Matrix4()
  return (clock, close) => {
    drops.visible = close
    if (!close) return
    spray.forEach(([x, y, z, v, phase, dx, dz, r], i) => {
      const period = (2 * v) / gravity,
        t = (clock + phase) % period
      drops.setMatrixAt(
        i,
        m
          .makeScale(r, r * 1.43, r)
          .setPosition(x + dx * t, y + v * t - 0.5 * gravity * t * t, z + dz * t),
      )
    })
    drops.instanceMatrix.needsUpdate = true
  }
}
export function water(w) {
  const liquid = new T.Group()
  w.scene.add(liquid)
  const mirror = N.reflector({ resolutionScale: 0.5, bounces: false })
  mirror.target.rotation.x = -PI / 2
  mirror.target.position.y = waterline
  liquid.add(mirror.target)
  w.batch.mirror = {
    flip: new T.Matrix4().makeScale(1, -1, 1).setPosition(0, 2 * waterline, 0),
    frustum: new T.Frustum(),
    active: (x, y, z, quality) =>
      quality > 0 && Math.abs(x + 32) < 26 && y < 51 && z > -162 && z < 110,
  }
  const wake = disturbances(w, liquid)

  const uniforms = {
    current: currentMap(),
    wakes: N.uniformArray(wake.rings, 'vec4'),
    clock: time,
    dark: night,
    sky: N.uniform(w.scene.fog?.color ?? new T.Color(0xa2b8cb)),
    sun: N.uniform(w.sun.position).normalize(),
    lightColor: N.uniform(w.sun.color),
    live: N.uniform(0),
  }
  const pool = liquidMaterial(uniforms, true)
  const canal = liquidMaterial(uniforms, false)
  const reflected = liquidMaterial(uniforms, false, mirror)
  onRealmExit(() => {
    uniforms.current.dispose()
    mirror.dispose()
    canal.dispose()
    reflected.dispose()
    pool.dispose()
  })
  const sheet = mesh(
    liquid,
    new T.PlaneGeometry(10, 208, 44, 896).rotateX(-PI / 2),
    canal,
    -32,
    waterline,
    -26,
  )
  sheet.renderOrder = -3
  // PlaneGeometry indexes consecutive rows from north to south. Clip
  // against the camera planes expanded by the canal width and wave height.
  const view = new T.Frustum(),
    projection = new T.Matrix4()
  function visibleWater(camera) {
    camera.updateMatrixWorld()
    view.setFromProjectionMatrix(
      projection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      camera.coordinateSystem,
      camera.reversedDepth,
    )
    let lo = -130,
      hi = 78
    for (const { normal: n, constant } of view.planes) {
      const margin =
        constant - 32 * n.x + waterline * n.y + 5 * Math.abs(n.x) + 0.06 * Math.abs(n.y)
      if (n.z > 0) lo = Math.max(lo, -margin / n.z)
      else if (n.z < 0) hi = Math.min(hi, -margin / n.z)
      else if (margin < 0) return false
      if (lo > hi) return false
    }
    const row = 44 * 6
    const start = Math.floor(((lo + 130) * 896) / 208)
    const end = Math.ceil(((hi + 130) * 896) / 208)
    sheet.geometry.setDrawRange(row * start, row * (end - start))
    return true
  }
  for (const [x, z, r, y] of [
    [0, 0, 2.78, 0.87],
    [0, 0, 1.42, 2.674],
    [0, 0, 0.88, 4.337],
    ...w.wells,
  ]) {
    mesh(liquid, new T.RingGeometry(0.001, r, 72, 20).rotateX(-PI / 2), pool, x, y, z)
  }
  const splash = jets(liquid)
  w.water = uniforms
  return (quality = 3) => {
    const t = time.value,
      eye = w.camera.position
    wake.update(t)
    splash(t, eye.lengthSq() < 35 * 35)
    for (const hull of w.boats) {
      const { x, z } = hull.position
      hull.visible = eye.distanceToSquared(hull.position) < 230 * 230
      if (!hull.visible) continue
      const h = (dx, dz) => waveHeight(x + dx, z + dz, t)
      hull.position.y = (h(0, 2) + h(0, -2) + h(0, 0)) * 0.333
      hull.rotation.x = (h(0, -2) - h(0, 2)) * 0.25
      hull.rotation.z = (h(1, 0) - h(-1, 0)) * 0.5
    }
    sheet.visible = visibleWater(w.camera)

    // Keep the reflection graph completely out of distant views. Reducing
    // opacity alone would leave its scene pass running on every frame.
    uniforms.live.value =
      sheet.visible && quality > 0 && eye.y > waterline
        ? Math.max(
            0,
            Math.min(
              1,
              (18 - Math.abs(eye.x + 32)) / 4,
              (43 - eye.y) / 8,
              (eye.z + 154) / 10,
              (102 - eye.z) / 10,
            ),
          )
        : 0
    sheet.material = uniforms.live.value > 0 ? reflected : canal
  }
}
