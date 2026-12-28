import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { grain } from '../../black-clover/maps/surface-nodes.js'
import { random } from '../../../shared/terrain-math.js'

// Rotate Cartesian coordinates instead of sampling an angle. Turbulence
// remains continuous across the negative x axis throughout the animation.
function wind(p, a) {
  const c = a.cos(),
    s = a.sin()
  return N.vec2(p.x.mul(c).sub(p.y.mul(s)), p.x.mul(s).add(p.y.mul(c)))
}
function aperture(color, time) {
  const mat = new T.MeshBasicNodeMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
  })
  mat.forceSinglePass = true
  const p = N.uv().sub(0.5).mul(2.69)
  const radius = p.length()
  const mist = (q, k) => N.texture(grain(), q.mul(k / 256).add(0.514)).r.sub(0.5)
  const drift = wind(p, time.mul(-0.17))
  const curl = wind(p, radius.mul(3.21).sub(time.mul(0.35)))
  const plume = mist(curl, 4).mul(0.44).add(mist(curl, 11).mul(0.28)).add(mist(drift, 29).mul(0.12))
  const edge = radius.add(plume.mul(0.225)).add(mist(drift, 7).mul(0.088))
  const filaments = wind(p, edge.mul(2.42).sub(time.mul(0.24)))
  const veins = mist(filaments, 13).mul(0.43).add(mist(filaments, 39).mul(0.18))
  const dust = N.smoothstep(0.31, 0.47, mist(drift, 113)).mul(veins.add(0.34))
  const core = N.smoothstep(0.07, 0.43, edge.add(veins.mul(0.148))).oneMinus()
  const flare = N.smoothstep(0.015, 0.102, edge.add(veins.mul(0.22)).sub(0.84).abs()).oneMinus()
  const cirrus = veins.mul(0.49).add(plume).add(flare.mul(0.41))
  const value = N.smoothstep(0.03, 1.12, edge).oneMinus().pow(1.35).mul(1.64)
  const light = N.color(color)
  const azure = light.mul(N.vec3(0.25, 0.55, 1)).mul(cirrus.mul(0.65).add(0.25).max(0.055))
  const crest = light.sqrt().mul(flare.mul(0.15).add(dust.mul(0.46)).add(core.mul(1.54)))
  mat.colorNode = azure
    .add(light.mul(value.mul(cirrus.add(1.48))))
    .add(crest)
    .add(core.mul(1.4))
  mat.opacityNode = N.smoothstep(0.84, 1.18, edge.sub(veins.mul(0.32)))
    .oneMinus()
    .mul(N.smoothstep(1.17, 1.34, radius).oneMinus())
  return mat
}

function fragments(tone, time) {
  const rng = random(tone)
  const count = 356
  const data = new Float32Array(count * 4)
  for (let i = 0; i < data.length; i++) data[i] = rng()
  const unit = N.instancedBufferAttribute(new T.InstancedBufferAttribute(data, 4))
  const angle = unit.x.mul(6.283185).add(time.mul(unit.y.mul(0.46).add(0.18)))
  const dist = unit.y.mul(2.62).add(4.31)
  const height = angle.sin().mul(dist)
  const mat = new T.SpriteNodeMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  mat.positionNode = N.vec3(angle.cos().mul(dist), height, unit.z.sub(0.5).mul(3.6))
  mat.scaleNode = N.vec2(unit.w.mul(0.111).add(0.021))
  mat.colorNode = N.color(tone).sqrt().mul(2.08)
  const q = N.uv().sub(0.5)
  mat.opacityNode = N.smoothstep(0.015, 0.24, N.dot(q, q))
    .oneMinus()
    .mul(N.varying(unit.y.oneMinus()))
  const sparks = new T.Sprite(mat)
  sparks.count = count
  sparks.frustumCulled = false
  return sparks
}
export function breach(group, x, z, c, dir, time) {
  const g = new T.Group()
  g.position.set(x, 5.33, z)
  g.rotation.y = dir > 0 ? 0 : Math.PI
  group.add(g)
  const disk = new T.Mesh(new T.PlaneGeometry(14.86, 14.86), aperture(c, time))
  const glow = new T.MeshBasicNodeMaterial({
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  glow.forceSinglePass = true
  const p = N.uv().sub(0.5).mul(2)
  const haze = N.smoothstep(0, 1, p.length()).oneMinus().pow(3)
  glow.colorNode = N.color(c).mul(haze.mul(0.68))
  const cloud = new T.Mesh(new T.PlaneGeometry(19, 17), glow)
  cloud.position.z = 0.46
  const pool = new T.Mesh(new T.PlaneGeometry(16, 17).rotateX(-Math.PI / 2), glow)
  pool.position.set(0, -5.24, 1.5)
  const motes = fragments(c, time)
  g.add(disk, cloud, pool, motes)
  return (t, body) => {
    const dx = x - body.x,
      dz = z - body.z
    const dist = dx * dx + dz * dz
    g.visible = dist < 260 * 260
    if (!g.visible) return
    motes.visible = dist < 86 * 86
    disk.scale.setScalar(1 + Math.sin(t * 1.62) * 0.012)
    cloud.position.z = 0.37 + 0.16 * Math.sin(t * 2)
  }
}
