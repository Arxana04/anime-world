import * as G from 'three/tsl'
import { onRealmExit } from '../../../../shared/realm-life.js'
import * as T from 'three/webgpu'
import { resetSeed, canvas, texture } from '../core/math.js'
import { patterns, N, periods } from './patterns.js'
// A repeating material array. R stores albedo with cavity occlusion, GB the
// tangent normal and A the local roughness. Tile periods are in metres.
export const S = {
  plain: 0,
  oak: 1,
  plaster: 2,
  wall: 3,
  tile: 4,
  paving: 5,
  dirt: 6,
  foundation: 7,
  field: 8,
  glass: 9,
  metal: 10,
  leaf: 11,
  light: 12,
  cloth: 13,
  water: 14,
}
let pending
let prepared
// On a cold visit generate the entire 15-layer array off the main thread
// while the model, GPU and entry screen load. Keep only the transferred bytes.
export function prepareSurfaces(){
  if (pending) return pending
  if (typeof Worker === 'undefined') return
  pending = new Promise(resolve=>{
    let worker, timer
    const finish = (data) => {
      clearTimeout(timer)
      worker?.terminate()
      prepared=data
      resolve()
    }
    try {
      worker=new Worker(new URL('./pattern-worker.js',import.meta.url),{type:'module'})
      worker.onmessage=e=>finish(e.data)
      worker.onerror=e=>{ e.preventDefault(); finish() }
      worker.onmessageerror=()=>finish()
      timer=setTimeout(()=>finish(),15000)
    } catch {finish()}
  })
  return pending
}
function textureArray(){
  const {data,seed}=prepared??patterns()
  resetSeed(seed)
  const t = new T.DataArrayTexture(data, N, N, periods.length)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.generateMipmaps = true
  t.magFilter = T.LinearFilter
  t.minFilter = T.LinearMipmapLinearFilter
  t.anisotropy = 4
  t.needsUpdate = true
  return t
}
export const time = G.uniform(0),
  night = G.uniform(0)
export function surfaces() {
  const map = textureArray()
  const ctx = canvas(2048)
  ctx.fillStyle = 'white'
  ctx.fillRect(0, 0, 2048, 2048)
  ctx.translate(1024, 1024)
  ctx.scale(5, 5)
  const occlusion = texture(ctx, false)
  function footprint(x, z, w, d, angle = 0, intensity = 1) {
    ctx.save()
    ctx.translate(x, z)
    ctx.rotate(-angle)
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = 'rgba(35,29,24,' + intensity * (0.06 + i * 0.04) + ')'
      const p = 1.3 * (1 - i / 6) ** 2
      ctx.fillRect(-w / 2 - p, -d / 2 - p, w + 2 * p, d + 2 * p)
    }
    ctx.restore()
  }
  onRealmExit(() => {
    map.dispose()
    occlusion.dispose()
  })
  const mat = new T.MeshStandardNodeMaterial()
  const { vec2, vec3, mix, smoothstep, float, positionWorld: p } = G
  // Reuse the transform already bound by Three for each instanced draw.
  // Dimensions and UV orientation stay constant while cells are repacked.
  const matrix = G.referenceAttribute('instanceMatrix', 'mat4')
  const origin = matrix.element(3).xyz
  const axis = matrix.element(0).xyz
  const scale = vec3(axis.length(), matrix.element(1).xyz.length(), matrix.element(2).xyz.length())
  const normal = G.normalGeometry
  const span = normal.y
    .abs()
    .greaterThan(0.9)
    .select(scale.xz, normal.x.abs().greaterThan(0.9).select(scale.zy, scale.xy))
  const finish = G.attribute('finish', 'vec2')
  const uv = G.uv()
  const st = uv
    .mul(span)
    .mul(finish.y)
    .add(origin.xy.mul(0.337).add(origin.z.mul(0.219)).fract())
  const tile = finish.x
    .equal(S.tile)
    .and(axis.y.abs().greaterThan(0.15))
    .and(normal.y.greaterThan(0.95))
  const pat = G.varying(vec3(tile.select(st.yx.mul(vec2(1, axis.y.sign())), st), finish.x))
  const kind = pat.z.round()
  const seed = G.varying(origin.dot(vec3(0.378, 0.612, 0.776)).fract())
  const local = G.positionGeometry
  const wind = origin.x
    .mul(0.8)
    .add(origin.z.mul(0.3))
    .add(time.mul(2))
    .add(local.y.mul(2))
    .sin()
    .mul(0.6)
    .add(time.mul(3).add(origin.z).add(local.z.mul(4)).sin().mul(0.4))
  const sway = finish.x
    .equal(S.leaf)
    .select(
      local.y.add(0.65).mul(0.041),
      finish.x.equal(S.cloth).select(float(0.5).sub(local.y).mul(0.115), 0),
    )
  mat.positionNode = G.positionLocal.add(axis.mul(wind.mul(sway)))

  const coord = kind.equal(S.water).select(pat.xy.add(vec2(0.043, 0.019).mul(time)), pat.xy)
  const sample = (uv, layer) => G.texture(map, uv).depth(layer)
  const surface = sample(coord, kind)
  const dirt = (uv) => sample(uv, S.dirt).r
  // Filtered, low-frequency weather in world space, independent of object UV seams.
  const cloud = dirt(
    p.xz
      .add(p.y.mul(vec2(0.88, 0.62)))
      .mul(0.0033)
      .add(vec2(time.mul(0.00091), 0.52)),
  )
  const shade = float(1.055).sub(smoothstep(0.65, 0.97, cloud).mul(0.27))
  const ao = G.texture(occlusion, p.xz.mul(vec2(1, -1)).div(409.6).add(0.5)).r
  const base = surface.r.mul(shade).mul(mix(ao, 1, smoothstep(0, 1.8, p.y)))

  mat.colorNode = G.Fn(() => {
    const color = vec3(base).toVar()
    const road = kind.equal(S.paving)
    G.If(road.or(kind.equal(S.dirt)).or(kind.equal(S.field)), () => {
      const moss = smoothstep(0.1, 0.55, dirt(p.xz.mul(0.066)).oneMinus())
      const rut = smoothstep(
        0.07,
        0.54,
        p.x.add(p.z.mul(0.18).sin().mul(0.23)).abs().sub(2.1).abs(),
      ).oneMinus()
      color.mulAssign(mix(vec3(1.04, 1.02, 1), vec3(0.53, 0.48, 0.28), moss.mul(0.52)))
      color.mulAssign(road.select(rut.mul(-0.18).add(1), 1))
    })
    G.If(kind.equal(S.plaster), () => {
      const stain = dirt(p.xz.mul(0.26).add(p.y.mul(vec2(0.021, 0.045))))
      color.mulAssign(
        mix(
          vec3(0.42, 0.29, 0.15),
          vec3(1),
          smoothstep(0, 0.96, p.y.mul(0.17).add(stain.mul(0.67))),
        ),
      )
    })
    G.If(kind.equal(S.wall), () => {
      const stain = dirt(p.xz.mul(0.022).add(p.y.mul(0.002)))
      const seam = dirt(p.xz.mul(0.012).add(p.y.mul(0.008)))
      const grime = stain
        .oneMinus()
        .mul(0.88)
        .add(smoothstep(0, 8, p.y).oneMinus().mul(0.56))
        .clamp(0, 0.83)
        .add(smoothstep(0.14, 0.57, seam.oneMinus()).mul(0.46))
      color.mulAssign(mix(vec3(1), vec3(0.39, 0.43, 0.33), grime))
      color.mulAssign(smoothstep(0.1, 4, p.y.sub(46).abs()).mul(0.19).add(0.81))
    })
    G.If(kind.equal(S.glass), () => {
      const margin = G.min(uv, uv.oneMinus())
      const gather = uv.y.sub(0.46).abs().mul(1.8).pow(1.71).mul(0.169).add(0.103)
      const fold = uv.x
        .mul(97)
        .add(uv.y.mul(4.8).sin().mul(2.7))
        .cos()
        .mul(0.19)
        .add(0.69)
        .add(uv.x.mul(210).sin().mul(0.081))
      const curtain = G.step(0.34, seed).mul(
        smoothstep(gather.sub(0.007), gather.add(0.005), margin.x).oneMinus(),
      )
      const room = mix(vec3(0.016, 0.033, 0.046), vec3(0.085, 0.142, 0.151), uv.y)
      const glass = mix(room, vec3(0.46, 0.354, 0.229).mul(fold), curtain)
      const glint = smoothstep(
        0.955,
        0.995,
        uv.x.sub(uv.y.mul(0.67)).mul(10).add(seed.mul(2)).cos(),
      )
      const rim = smoothstep(0, 0.068, G.min(margin.x, margin.y)).mul(0.39).add(0.61)
      color.assign(glass.add(glint.mul(vec3(0.034, 0.041, 0.048))).mul(rim))
    })
    return color
  })()
  mat.roughnessNode = surface.a
  mat.metalnessNode = kind.equal(S.metal).select(0.57, kind.equal(S.glass).select(0.32, 0))

  // Derive the tangent frame from the scaled and rotated pattern coordinates.
  const n = G.normalViewGeometry
  const u = G.positionView.dFdy().cross(n)
  const v = n.cross(G.positionView.dFdx())
  const tangent = u.mul(coord.dFdx().x).add(v.mul(coord.dFdy().x))
  const bitangent = u.mul(coord.dFdx().y).add(v.mul(coord.dFdy().y))
  const inv = G.max(tangent.dot(tangent), bitangent.dot(bitangent)).max(1e-12).inverseSqrt()
  const relief = surface.gb.sub(128 / 255).mul(1.78)
  mat.normalNode = n.add(tangent.mul(relief.x).add(bitangent.mul(relief.y)).mul(inv)).normalize()
  mat.emissiveNode = G.Fn(() => {
    const light = vec3(0).toVar()
    G.If(kind.equal(S.light), () => {
      light.assign(G.diffuseColor.rgb.mul(night.mul(4).add(1.4)))
    })
    G.If(kind.equal(S.glass), () => {
      const ray = G.reflect(p.sub(G.cameraPosition).normalize(), G.normalWorld)
      const sky = smoothstep(0.018, 0.35, ray.y)
      const glass = mix(vec3(0.018, 0.03, 0.038), vec3(0.092, 0.174, 0.248).mul(shade), sky)
      const warm = vec3(1, 0.43, 0.109).mul(
        G.step(0.37, seed).mul(surface.r.mul(0.35).add(0.7)).add(0.061),
      )
      light.assign(mix(glass, warm, night))
    })
    G.If(night.greaterThan(0).and(kind.lessThanEqual(S.foundation)), () => {
      const lamp = vec3(p.x.abs().sub(6.45), p.z.add(119).mod(16).sub(8), p.y.sub(3.2))
      const pool = lamp.length().div(8).oneMinus().max(0)
      light.addAssign(
        vec3(0.9, 0.345, 0.068)
          .mul(night)
          .mul(pool.mul(pool))
          .mul(time.mul(4.3).sin().mul(0.06).add(0.94))
          .mul(surface.r),
      )
    })
    return light
  })()
  // Static masonry shares the full lighting and material graph, but does
  // not need any gust evaluation during either the main or shadow draw.
  const rigid=mat.clone()
  rigid.positionNode=null
  mat.userData.rigid=rigid
  return { mat, footprint }
}
export const period = (s) => 1 / periods[s]
