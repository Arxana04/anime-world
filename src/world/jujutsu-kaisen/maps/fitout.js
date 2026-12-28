import * as T from 'three/webgpu'
import { Kit } from '../../black-clover/maps/kit.js'
import { grain, skins } from '../../black-clover/maps/surface-nodes.js'
import * as N from 'three/tsl'

export const ink = 0x222738,
  steel = 0x888e9d,
  enamel = 0xe6e2d6,
  gold = 0xffb729,
  blue = 0x226c9a,
  red = 0xc23839,
  oak = 0x985434,
  dark = 0x43292b
export const base = { base: true }

// The sign painter uses a single atlas per hall. Geometry stays in the same
// coordinate system as the frame, even on the backs of suspended wayfinders.
export class Builder extends Kit {
  constructor() {
    super({ indexed: true })
    this.signs = []
  }
  sign(x, y, z, w, h, line, small = '', stripe = gold, turn = 0, style) {
    this.at(x, y, z, turn, () => this.signs.push({ m: this.m.clone(), w, h, line, small, stripe, style }))
  }
  finish(material) {
    const group = new T.Group()
    const model = new T.Mesh(this.build(), material)
    model.receiveShadow = true
    group.add(model)
    if (this.signs.length) group.add(this.placards())
    return group
  }
  placards(paint) {
    const canvas = document.createElement('canvas')
    // Reuse the same tile on both ends of the platform and on repeated train bays.
    const tiles = new Map()
    const indicesForSigns = this.signs.map(({ line, small, stripe, style }) => {
      const key = JSON.stringify([line, small, stripe, style])
      if (!tiles.has(key)) tiles.set(key, tiles.size)
      return tiles.get(key)
    })
    const columns = Math.ceil(Math.sqrt(tiles.size / 4))
    canvas.width = 512 * columns
    canvas.height = 128 * Math.ceil(tiles.size / columns)
    const ctx = canvas.getContext('2d')
    const points = [],
      coords = [],
      indices = []
    for (const [i, { m, w, h, line, small, stripe }] of this.signs.entries()) {
      const slot = indicesForSigns[i]
      const u = (slot % columns) * 512,
        v = Math.floor(slot / columns) * 128
      if (indicesForSigns.indexOf(slot) === i && paint) {
        ctx.save()
        ctx.translate(u,v)
        paint(ctx,this.signs[i])
        ctx.restore()
      } else if (indicesForSigns.indexOf(slot) === i) {
        ctx.fillStyle = '#111c2b'
        ctx.fillRect(u, v, 512, 128)
        ctx.fillStyle = '#' + stripe.toString(16).padStart(6, '0')
        ctx.fillRect(u + 4, v + 112, 504, 11)
        ctx.textAlign = 'center'
        ctx.fillStyle = '#fffbea'
        if (line.length === 1) {
          ctx.save()
          ctx.translate(u + 256, v + 95)
          ctx.scale(4, 1)
          ctx.font = 'bold 95px sans-serif'
          ctx.fillText(line, 0, 0)
          ctx.restore()
        } else {
          ctx.font = 'bold 47px sans-serif'
          ctx.fillText(line, u + 256, v + (small ? 58 : 74), 470)
        }
        if (small) {
          ctx.font = 'bold 28px sans-serif'
          ctx.fillText(small, u + 256, v + 96, 475)
        }
      }
      for (const [a, b] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]) {
        points.push(...new T.Vector3((a - 0.5) * w, (b - 0.5) * h, 0).applyMatrix4(m).toArray())
        coords.push((u + 2 + a * 508) / canvas.width, 1 - (v + 2 + (1 - b) * 124) / canvas.height)
      }
      for (const n of [0, 1, 2, 0, 2, 3]) indices.push(i * 4 + n)
    }
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(coords, 2))
    geo.setIndex(indices)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = 4
    return new T.Mesh(geo, new T.MeshBasicMaterial({ map }))
  }
}
export function insideMaterial() {
  // Fixed fluorescent and lantern light. The surface normal, grain and
  // roughness use metre-space face UVs, independent of each room's scale.
  const m = new T.MeshBasicNodeMaterial()
  const tint = N.attribute('color', 'vec3')
  const skin = N.attribute('skin', 'float')
  const is = (id) => N.step(N.abs(skin.sub(skins[id])), 0.5)
  const wood = is('timber')
  const metal = is('metal')
  const glass = is('glass')
  const light = is('daylight')
  const flooring = is('paving')
  const uv = N.uv()
  const p = N.positionLocal
  const g = N.texture(grain(), uv.mul(0.37)).r
  const fine = N.texture(grain(), uv.mul(N.vec2(0.012, 0.27))).r
  const marble = N.texture(grain(), uv.mul(0.009)).r
  const grooves = uv.mul(1.24).fract().sub(0.5).abs()
  const seam = N.smoothstep(0.48, 0.498, N.max(grooves.x, grooves.y)).mul(flooring)
  const variation = g
    .sub(0.5)
    .mul(0.081)
    .add(fine.sub(0.5).mul(wood.mul(0.32).add(0.09)))
    .add(marble.sub(0.5).mul(0.092))
  const relief = variation.sub(seam.mul(0.16))
  const roughness = N.float(0.82)
    .sub(metal.mul(0.46))
    .sub(glass.mul(0.55))
    .sub(flooring.mul(0.28))
    .add(variation)
    .clamp(0.08, 0.98)
  const spec = roughness.oneMinus()
  const n = N.normalize(N.normalView.add(N.vec3(relief.dFdx(), relief.dFdy(), 0).mul(0.44)))
  const rim = N.dot(n, N.positionViewDirection).abs().clamp().oneMinus().pow(3)
  const strip = N.cos(p.x.mul(1.637)).mul(0.5).add(0.5)
  const pool = N.cos(p.z.mul(2.094)).mul(0.5).add(0.5)
  const edge = N.smoothstep(0.04, 0.62, p.y)
  const up = N.normalLocal.y.max(0)
  const shade = N.normalLocal.z.mul(0.11).add(up.mul(0.17)).add(edge.mul(0.18)).add(0.59)
  const band = strip.mul(0.12).add(pool.mul(0.07)).add(0.91)
  const gloss = strip.pow(18).mul(0.11).mul(up).add(rim.mul(0.32)).mul(spec)
  const diffuse = tint.mul(shade.mul(band).add(relief)).mul(N.vec3(0.99, 1, 1.028))
  const bright = tint.mul(light.mul(2.06)).add(glass.mul(N.vec3(1.61, 0.77, 0.23)))
  m.colorNode = diffuse.add(gloss).add(bright)
  return m
}

// A feathered contact under anchored furniture. Keep the thin layer
// independent of the pole and seat materials so it never writes to depth.
export function contacts(group, r) {
  const geometry = new T.CircleGeometry(1, 18).rotateX(-Math.PI / 2)
  const rgba = []
  for (let i = 0; i < geometry.attributes.position.count; i++)
    rgba.push(0.015, 0.019, 0.032, i === 0 ? 0.63 : 0)
  geometry.setAttribute('color', new T.Float32BufferAttribute(rgba, 4))
  const m = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, vertexColors: true })
  const footprints = new T.InstancedMesh(geometry, m, r.items.length)
  const transform = new T.Matrix4()
  for (const [i, f] of r.items.entries()) {
    const y = ['dojo', 'tatami'].includes(r.type) ? 0.064 : 0.036
    footprints.setMatrixAt(
      i,
      transform.makeScale(f.w * 0.69 + 0.26, 1, f.d * 0.69 + 0.26).setPosition(f.x, y, f.z),
    )
  }
  group.add(footprints)
}
export function freeGroup(group, shared) {
  group.removeFromParent()
  group.traverse((o) => {
    if (o.isInstancedMesh) o.dispose()
    o.geometry?.dispose()
    if (o.material && o.material !== shared) {
      o.material.map?.dispose()
      o.material.dispose()
    }
  })
}
export function tube(k, c, x, y, z, r, h) {
  k.lathe(
    'metal',
    c,
    x,
    y,
    z,
    [
      [r, 0],
      [r, h],
    ],
    16,
  )
}
export function lamp(k, x, y, z, w, d, c = 0xfff6cd) {
  k.box('metal', ink, x, y, z, w + 0.09, 0.09, d + 0.08, base)
  k.box('daylight', c, x, y - 0.035, z, w, 0.052, d, base)
}
export function board(k, x, y, z, w, line, detail, accent = gold, back = '↑   出口   Exit') {
  k.box('metal', ink, x, y - 0.39, z, w + 0.06, 0.78, 0.19, base)
  k.sign(x, y, z + 0.1, w, 0.75, line, detail, accent)
  k.sign(x, y, z - 0.1, w, 0.75, back, 'Shibuya Sta.', gold, Math.PI)
}
export function furniture(k, f) {
  const w = Math.abs(Math.sin(f.turn)) > 0.7 ? f.d : f.w
  const kind = f.kind
  if (kind === 'column') {
    tube(k, enamel, 0, 0, 0, 0.414, f.h)
    tube(k, steel, 0, 0, 0, 0.445, 0.29)
    for (const y of [1.53, 1.85, f.h - 0.18]) tube(k, ink, 0, y, 0, 0.429, 0.09)
    for (const a of [0, Math.PI])
      k.at(0, 0, 0, a, () => {
        k.box('metal', blue, 0, 1.21, 0.399, 0.54, 0.85, 0.076)
        k.sign(
          0,
          1.64,
          0.441,
          0.53,
          0.62,
          f.location?.[0] ?? '渋谷',
          f.location?.[1] ?? 'SHIBUYA',
          red,
        )
      })
  } else if (kind === 'fare') {
    k.box('metal', steel, 0, 0, 0, 0.4, 0.95, 2.22)
    k.box('metal', ink, 0, 0.95, 0, 0.42, 0.11, 2.24)
    k.box('daylight', 0x49e9e1, 0, 1.064, 0.66, 0.28, 0.026, 0.39)
    k.box('daylight', 0x8dff84, 0, 0.63, 1.122, 0.21, 0.076, 0.026)
    k.box('metal', ink, 0, 0.81, 1.122, 0.27, 0.041, 0.034)
    for (const s of [-1, 1]) k.box('metal', red, s * 0.205, 0.34, 0, 0.04, 0.56, 0.47)
  } else if (kind === 'bench' || kind === 'pew' || kind === 'sofa') {
    for (const s of [-1, 1]) k.box('metal', ink, s * w * 0.37, 0, 0, 0.09, 0.48, 0.58)
    k.box('metal', steel, 0, 0.38, 0, w, 0.087, 0.6)
    const count = Math.floor(w / 0.64)
    for (let i = 0; i < count; i++) {
      const x = ((i - (count - 1) / 2) * w) / count
      if (kind === 'bench') {
        for (const s of [-1, 1]) {
          const edge = x + (s * (w / count - 0.06)) / 2
          k.box('metal', steel, edge, 0.44, 0, 0.031, 0.22, 0.045)
          k.box('metal', steel, edge, 0.64, -0.02, 0.037, 0.044, 0.48)
        }
        for (let j = 0; j < 5; j++)
          k.box(
            'metal',
            0x97b4be,
            x,
            0.48 + j * 0.096,
            -0.31 - j * 0.013,
            w / count - 0.026,
            0.08,
            0.064,
          )
        k.box('metal', 0x83bbc5, x, 0.47, 0, w / count - 0.026, 0.053, 0.51)
        continue
      }
      const c = kind === 'pew' ? oak : kind === 'sofa' ? dark : 0x2c8796
      k.box('cloth', c, x, 0.46, 0, w / count - 0.024, 0.13, 0.58)
      k.box('cloth', c, x, 0.5, -0.28, w / count - 0.024, 0.53, 0.12, { rx: -0.12 })
    }
  } else if (kind === 'vend' || kind === 'ticket') {
    const count = Math.floor(w / 1.18)
    for (let i = 0; i < count; i++)
      k.at((i - (count - 1) / 2) * 1.2, 0, 0, 0, () => {
        k.box('metal', i % 2 ? red : enamel, 0, 0, 0, 1.17, 2.05, 0.9)
        k.box('metal', ink, 0, 0.19, 0.46, 0.77, 0.28, 0.08)
        k.box('daylight', 0xfffceb, 0, 0.91, 0.46, 1.04, 0.99, 0.053)
        for (let a = 0; a < 3; a++) {
          for (let j = -3; j <= 3; j++) {
            const x = j * 0.135,
              y = 1 + a * 0.3
            tube(k, [blue, red, gold, 0x5a9131][(a + j + 3) % 4], x, y, 0.52, 0.049, 0.181)
            tube(k, steel, x, y + 0.18, 0.52, 0.034, 0.035)
          }
          k.box('metal', ink, 0, 0.95 + a * 0.3, 0.53, 1.08, 0.05, 0.14)
        }
        k.sign(0, 0.71, 0.46, 0.78, 0.26, '冷たい', 'COLD DRINKS', blue)
      })
  } else if (kind === 'lockers' || kind === 'locker') {
    k.box('metal', ink, 0, 0, 0, w, 2.05, 1)
    for (let a = 0; a < 4; a++)
      for (let j = 0; j < Math.floor(w / 0.5); j++) {
        const x = 0.25 + j * 0.5 - w / 2,
          y = 0.02 + a * 0.51
        k.box('metal', enamel, x, y, 0.51, 0.47, 0.48, 0.055)
        k.box('metal', ink, x + 0.16, y + 0.23, 0.55, 0.05, 0.1, 0.04)
      }
  } else if (kind === 'timetable') {
    for (const x of [-1.3, 1.3]) tube(k, steel, x, 0, 0, 0.045, 2.4)
    k.box('metal', steel, 0, 0.9, 0, 3.4, 1.53, 0.24)
    k.sign(0, 2.15, 0.124, 3.33, 0.47, '発車案内   Departures', '', blue)
    for (let i = 0; i < 3; i++)
      k.sign(
        0,
        1.74 - i * 0.34,
        0.123,
        3.33,
        0.34,
        ['20:14    EXPRESS    横浜', '20:19    LOCAL       和光市', '20:25    RAPID       新宿'][i],
        '',
        i ? blue : red,
      )
  } else if (kind === 'stall' || kind === 'kiosk') {
    const d = kind === 'stall' ? f.w : f.d
    const tint = [0xaf353e, 0x368577, 0x546686][Math.floor(Math.abs(f.z / 6 + f.x)) % 3]
    k.box('timber', dark, 0, 0, 0, w, 1, d)
    k.box('timber', oak, 0, 0.98, 0, w + 0.05, 0.1, d + 0.06)
    for (const s of [-1, 1])
      for (const t of [-1, 1])
        k.box('metal', ink, s * (w / 2 - 0.08), 0, t * (d / 2 - 0.08), 0.14, 2.8, 0.14)
    k.box('metal', tint, 0, 2.58, 0, w, 0.53, d, base)
    // A lit menu spine fills the back of each kiosk. Work on both sides
    // so the signs face each aisle, including the free-standing stalls.
    k.box('timber', dark, 0, 1.07, 0, w - 0.18, 1.52, 0.11)
    for (const a of [0, Math.PI])
      k.at(0, 0, 0, a, () => {
        const drinks = tint !== 0xaf353e
        k.sign(
          0,
          1.81,
          0.064,
          w - 0.28,
          0.64,
          drinks ? 'HOT   320     /     ICED   380' : '味噌   760     /     醤油   720',
          '',
          tint,
        )
        for (const s of [-1, 1]) {
          k.box('timber', 0xbd9756, s * w * 0.36, 1.16, 0.18, 0.49, 1.15, 0.22)
          k.sign(s * w * 0.36, 1.79, 0.298, 0.44, 0.93, s < 0 ? '新' : '品', '', tint)
          k.box('metal', ink, s * w * 0.39, 1.08, d / 2 - 0.27, 0.38, 0.25, 0.36)
          k.box('metal', steel, s * w * 0.39, 1.33, d / 2 - 0.27, 0.41, 0.027, 0.37)
        }
        for (let j = -3; j <= 3; j++)
          k.box('timber', 0xb07644, (j * w) / 8, 0.1, d / 2 + 0.018, 0.06, 0.88, 0.036)
        k.sign(
          0,
          2.84,
          d / 2 + 0.01,
          w * 0.82,
          0.44,
          tint === 0xaf353e
            ? 'らーめん   NOODLES'
            : tint === 0x368577
              ? '抹茶   MATCHA'
              : '喫茶店   COFFEE',
          '',
          gold,
        )
        for (let j = -3; j <= 3; j++) {
          k.box('cloth', tint, (j * w) / 7, 2.14, d / 2 - 0.045, w / 7 - 0.034, 0.44, 0.062)
          const u = j * 0.36,
            v = d / 2 - 0.24
          if (drinks) {
            tube(k, j % 2 ? enamel : tint, u, 1.08, v, 0.104, 0.196)
            k.lathe(
              'plain',
              tint === 0x368577 ? 0x65853c : 0x462a14,
              u,
              1.273,
              v,
              [
                [0.1, 0],
                [0, 0],
              ],
              10,
            )
            continue
          }
          k.lathe(
            'plain',
            0xd08942,
            u,
            1.196,
            v,
            [
              [0.123, 0],
              [0, 0],
            ],
            10,
          )
          for (const s of [-1, 1])
            k.box('timber', oak, u + 0.063 + s * 0.016, 1.229, v, 0.011, 0.012, 0.33, { yaw: 0.17 })
          k.lathe(
            'plain',
            enamel,
            j * 0.36,
            1.08,
            d / 2 - 0.24,
            [
              [0.08, 0],
              [0.151, 0.138],
              [0.132, 0.146],
              [0.05, 0.024],
            ],
            10,
          )
        }
        lamp(k, 0, 2.57, d / 2 - 0.26, w - 0.38, 0.12)
      })
  } else return false
  return true
}
