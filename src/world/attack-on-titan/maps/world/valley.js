import { Tracks } from './tracks.js'
import { grove } from './groves.js'
import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { onRealmExit } from '../../../../shared/realm-life.js'
import { abs, mesh, canvas, texture, seeded, smoothstep } from '../core/math.js'
import { fieldHeight, noise, inside, plots } from './layout.js'
import { time } from '../materials/surfaces.js'

function understorey(w) {
  const ground = canvas(3072),
    map = texture(ground, false)
  const pen = canvas(64),
    g = pen.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, '#243322ac')
  g.addColorStop(0.54, '#353d2785')
  g.addColorStop(1, '#34463900')
  pen.fillStyle = g
  pen.fillRect(0, 0, 64, 64)
  w.paintGround = (sun) => {
    ground.fillStyle = '#fff'
    ground.fillRect(0, 0, 3072, 3072)
    const x = -sun.x / sun.y,
      z = -sun.z / sun.y
    const stamp = (u, v, h) =>
      ground.drawImage(pen.canvas, 1536 + u * 2 - h, 1536 + v * 2 - h, 2 * h, 2 * h)
    for (const [u, v, h, , outside] of w.trees)
      if (outside) {
        stamp(u, v, h * 0.83)
        stamp(u + x * h * 0.63, v + z * h * 0.63, h * 1.19)
        stamp(u + x * h * 0.36, v + z * h * 0.36, h * 0.62)
      }
    for (const [u, v, h] of w.shrubs) stamp(u, v, h * 2.8)
    map.needsUpdate = true
  }
  return map
}
function fields() {
  const c = canvas(1024)
  const r = seeded(27361)
  c.translate(512, 512)
  c.scale(3, 3)
  c.translate(0, -390)
  for (const { x, z, w, d, c: cosine, s, color } of plots) {
    c.save()
    c.translate(x, z)
    c.rotate(-Math.atan2(s, cosine))
    c.fillStyle = '#' + new T.Color(color).getHexString()
    c.fillRect(-w, -d, 2 * w, 2 * d)
    for (let i = -w; i < w; i += 0.77) {
      c.fillStyle = i % 4 < 2 ? '#59330936' : '#f8d57e42'
      c.fillRect(i, -d, 0.34, 2 * d)
    }
    for (let i = 0; i < 2200; i++) {
      c.fillStyle = i % 2 ? '#54331533' : '#ffef9d44'
      c.fillRect(r(-w, w), r(-d, d), 0.33, 0.75)
    }
    c.restore()
  }
  return texture(c)
}
function soil(w) {
  const shade = understorey(w),
    farms = fields()
  const sample = (x, z, n) => {
    const a = (x * n) / 512,
      b = (z * n) / 512,
      u = Math.floor(a),
      v = Math.floor(b)
    const fx = smoothstep(a - u, 0, 1),
      fy = smoothstep(b - v, 0, 1)
    const line = (j) => noise(u, j) * (1 - fx) + noise((u + 1) % n, j) * fx
    return line(v) * (1 - fy) + line((v + 1) % n) * fy
  }
  const c = canvas(512),
    random = seeded(721)
  const pixels = c.createImageData(512, 512)
  for (let i = 0; i < 512 * 512; i++) {
    const x = i % 512,
      z = i >> 9
    const layer = (freq) => sample(x, z, freq)
    const grain = 119 + random(-51, 51) + layer(24) * 38 + layer(6) * 24
    pixels.data.set(
      [grain, 128 + layer(3) * 60 + layer(5) * 34 + layer(14) * 23, random(0, 255), 255],
      4 * i,
    )
  }
  c.putImageData(pixels, 0, 0)
  const map = texture(c, false)
  map.wrapS = map.wrapT = T.RepeatWrapping
  const mat = new T.MeshStandardNodeMaterial({
    bumpMap: map,
    bumpScale: 0.019,
    roughness: 0.95,
  })
  const prints = w.tracks.map
  onRealmExit(() => {
    for (const tex of [map, shade, farms, prints]) tex.dispose()
  })
  // The tile vertices are in world coordinates, so fields, wind-driven cloud
  // shadows, cart ruts and footprints meet at the same point across LODs.
  mat.colorNode = N.Fn(() => {
    const p = N.positionLocal.xz
    const t = p.y.abs().sub(N.select(p.y.greaterThan(0), 154, 130))
    const path = N.smoothstep(7, 110, t).mul(
      t.mul(0.026).sin().mul(21).add(t.mul(0.009).sin().mul(31)),
    )
    const warp = N.texture(map, p.mul(0.008)).rg
    const n = N.texture(map, p.mul(0.113).add(warp.mul(0.29))).rgb
    const l = N.texture(map, p.mul(0.011)).g
    const clouds = N.texture(map, p.mul(0.0017).add(time.mul(N.vec2(0.0013, 0.0003)))).g
    const rotated = N.vec2(p.dot(N.vec2(0.00081, 0.00068)), p.dot(N.vec2(-0.00068, 0.00081)))
    const cloud = N.mix(clouds, N.texture(map, rotated.add(time.mul(0.00082))).g, 0.47)
    const distance = p.x.sub(path).add(n.g.sub(0.5).mul(0.32)).abs()
    const edges = distance.add(l.sub(0.5).mul(1.65)).add(n.r.sub(0.5).mul(1.6))
    const road = N.smoothstep(2.66, 3.95, edges)
      .oneMinus()
      .mul(N.smoothstep(-3, 1, t))
    const rut = N.smoothstep(0.09, 0.58, distance.sub(1.03).abs()).oneMinus()
    const dirt = N.mix(N.vec3(0.28, 0.17, 0.078), N.vec3(0.61, 0.44, 0.246), n.r).mul(
      rut.mul(0.26).oneMinus(),
    )
    const pigment = N.attribute('color', 'vec3').mul(
      n.r.mul(0.64).add(0.62).add(l.sub(0.5).mul(0.39)).add(n.g.sub(0.5).mul(0.37)),
    )
    const herb = N.mix(
      pigment,
      N.vec3(0.31, 0.28, 0.068),
      N.smoothstep(0.53, 0.91, n.g.mul(0.4).add(l.mul(0.6))).mul(0.67),
    )
    const fieldUV = p.sub(N.vec2(0, 390)).mul(N.vec2(3, -3)).div(1024).add(0.5)
    const crop = N.texture(farms, fieldUV)
    const fields = N.mix(herb, crop.rgb.mul(l.mul(0.43).add(0.59).add(n.r.mul(0.46))), crop.a)
    const pasture = N.smoothstep(0.46, 0.66, l.mul(0.41).add(n.g.mul(0.59)))
    const track = N.mix(
      dirt,
      fields,
      N.smoothstep(0.18, 0.72, distance).oneMinus().mul(pasture).mul(0.68),
    )
    const stamped = N.texture(shade, p.mul(N.vec2(1, -1)).div(1536).add(0.5)).rgb
    const shadeColor = N.mix(
      stamped,
      N.vec3(1),
      N.smoothstep(716, 757, N.max(p.x.abs(), p.y.abs())),
    )
    const bank = N.smoothstep(
      0.23,
      0.47,
      N.normalWorldGeometry.y.abs().oneMinus().add(n.g.mul(0.24)),
    )
    const slopes = N.mix(
      fields,
      N.vec3(0.22, 0.18, 0.113).mul(n.r.mul(0.77).add(0.63)),
      bank.mul(0.73),
    )
    const surface = N.mix(slopes, track, road)
    const tread = p.sub(N.vec2(0, 190)).div(128)
    const footprint = N.texture(prints, tread.add(0.5))
    const mask = N.step(0.5, N.max(tread.x.abs(), tread.y.abs())).oneMinus().mul(footprint.a)
    const grain = N.texture(map, p.mul(0.39)).b
    const earth = N.vec3(0.36, 0.205, 0.097).mul(
      n.r.mul(0.67).add(0.37).add(l.mul(0.28)).add(grain.mul(0.44)),
    )
    const soil = N.mix(surface, earth.mul(footprint.r.mul(1.38).add(0.08)), mask)
    return soil.mul(N.smoothstep(0.24, 0.61, cloud).mul(0.4).add(0.67)).mul(shadeColor)
  })()
  return mat
}
// Six tiles across per level. The centre three by three tiles of the
// parent are always exactly covered by the finer ring, including for
// negative coordinates. The outermost edge lies beyond the far plane.
export function rings(x, z) {
  const result = []
  let inner = null
  for (const [level, count] of [64, 32, 24, 16, 12].entries()) {
    const span = 96 * 2 ** level
    const x0 = (Math.floor(x / (2 * span)) * 2 - 2) * span
    const z0 = (Math.floor(z / (2 * span)) * 2 - 2) * span
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++) {
        const u = x0 + i * span,
          v = z0 + j * span
        if (inner && u >= inner.x0 && u < inner.x1 && v >= inner.z0 && v < inner.z1) continue
        result.push({ key: level + '/' + u + '/' + v, x: u, z: v, span, count })
      }
    inner = { x0, z0, x1: x0 + 6 * span, z1: z0 + 6 * span }
  }
  return result
}
function patch({ x, z, span, count }) {
  const geo = new T.BufferGeometry()
  const n = count + 1,
    size = n * n + 4 * n,
    step = span / count
  const p = new T.BufferAttribute(new Float32Array(3 * size), 3)
  const rgb = new T.BufferAttribute(new Float32Array(3 * size), 3)
  const uv = new T.BufferAttribute(new Float32Array(2 * size), 2)
  const idx = [],
    low = new T.Color(0x365e33),
    high = new T.Color(0xadc45a),
    col = new T.Color()
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const u = x + i * step,
        v = z + j * step,
        k = j * n + i
      const city = inside(u, v, -4)
      const h =
        fieldHeight(u, v) - (city ? (abs(u + 32) < 9 && v < 84 && v > -144 ? 1.16 : 0.13) : 0.012)
      p.setXYZ(k, u, h, v)
      uv.setXY(k, u * 0.21, v * 0.21)
      const pigment =
        0.5 +
        0.24 * noise(u * 0.016, v * 0.016) +
        0.21 * noise(u * 0.046, v * 0.046) +
        0.06 * noise(u * 0.164, v * 0.164)
      col.lerpColors(low, high, pigment)

      rgb.setXYZ(k, col.r, col.g, col.b)
      if (i && j) idx.push(k - n - 1, k - 1, k, k - n - 1, k, k - n)
    }
  // Soft under-canopy shade beyond the static town atlas. Include the
  // neighbouring stands in every stamp to keep tile boundaries continuous.
  if (span <= 192 && (x < -672 || x + span > 672 || z < -672 || z + span > 672)) {
    for (let u = Math.floor((x - 19) / 96); u <= Math.floor((x + span + 19) / 96); u++)
      for (let v = Math.floor((z - 19) / 96); v <= Math.floor((z + span + 19) / 96); v++) {
        for (const tree of grove(u, v)) {
          const cx = (tree.x - x) / step,
            cz = (tree.z - z) / step,
            rad = (tree.h * 0.59) / step
          for (let j = Math.max(0, Math.ceil(cz - rad)); j <= Math.min(count, cz + rad); j++)
            for (let i = Math.max(0, Math.ceil(cx - rad)); i <= Math.min(count, cx + rad); i++) {
              const k = j * n + i,
                shade =
                  1 - 0.63 * (1 - smoothstep(((i - cx) ** 2 + (j - cz) ** 2) / (rad * rad), 0, 1))
              rgb.setXYZ(k, rgb.getX(k) * shade, rgb.getY(k) * shade, rgb.getZ(k) * shade)
            }
        }
      }
  }
  // Skirts overlap the adjacent sampling grid. Copy surface normals below
  // so the edge cannot leave a black line through grazing-angle sun.
  const border = [(i) => i, (i) => i * n + count, (i) => n * n - 1 - i, (i) => (count - i) * n]
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < n; i++) {
      const k = n * n + j * n + i,
        a = border[j](i)
      p.setXYZ(k, p.getX(a), p.getY(a) - Math.min(step * 1.7, 120), p.getZ(a))
      rgb.copyAt(k, rgb, a)
      uv.copyAt(k, uv, a)
    }
  geo.setAttribute('position', p)
  geo.setAttribute('color', rgb)
  geo.setAttribute('uv', uv)
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const normal = geo.attributes.normal
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < n; i++) {
      const k = n * n + j * n + i,
        a = border[j](i)
      normal.copyAt(k, normal, a)
      if (i) {
        const b = border[j](i - 1)
        idx.push(b, a, k, b, k, k - 1)
      }
    }
  geo.setIndex(idx)
  geo.computeBoundingSphere()
  return geo
}
export function valley(w) {
  w.tracks = new Tracks()
  const material = soil(w)
  w.groundPatches = new T.Group()
  w.scene.add(w.groundPatches)
  const active = new Map()
  const staged = new Map()
  let queue = [],
    wanted = new Set()
  let anchorX = Infinity,
    anchorZ = Infinity
  let targetX = Infinity,
    targetZ = Infinity
  onRealmExit(() => {
    for (const item of active.values()) item.geometry.dispose()
    for (const geometry of staged.values()) geometry.dispose()
    active.clear()
    staged.clear()
    w.groundPatches.clear()
  })
  // A short guard band prevents the camera orbiting over x=0 from constantly
  // rebuilding the west and east strips. Keep the old rings complete until
  // every replacement is ready. A long teleport still gets ground immediately.
  w.streamLand = (eye) => {
    const shift = Math.max(abs(anchorX - eye.x), abs(anchorZ - eye.z))
    if (shift <= 112 && !queue.length) return
    if (abs(targetX - eye.x) > 112 || abs(targetZ - eye.z) > 112) {
      targetX = Math.floor(eye.x / 192) * 192 + 96
      targetZ = Math.floor(eye.z / 192) * 192 + 96
      const tiles = rings(targetX, targetZ)
      wanted = new Set(tiles.map((t) => t.key))
      for (const [key, geo] of staged) {
        if (wanted.has(key)) continue
        geo.dispose()
        staged.delete(key)
      }
      queue = tiles.filter((t) => !active.has(t.key) && !staged.has(t.key))
    }
    const deadline = shift > 192 ? Infinity : performance.now() + 1.2
    while (queue.length) {
      const tile = queue.pop()
      staged.set(tile.key, patch(tile))
      if (queue.length && performance.now() >= deadline) return
    }
    for (const [key, item] of active)
      if (!wanted.has(key)) {
        active.delete(key)
        w.groundPatches.remove(item)
        item.geometry.dispose()
      }
    for (const [key, geometry] of staged) {
      const chunk = mesh(w.groundPatches, geometry, material)
      chunk.receiveShadow = true
      active.set(key, chunk)
    }
    staged.clear()
    anchorX = targetX
    anchorZ = targetZ
  }
}
