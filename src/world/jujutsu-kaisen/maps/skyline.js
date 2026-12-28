import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { random } from '../../../shared/terrain-math.js'
import { Builder, contacts, ink, gold, base } from './fitout.js'

const stone = 0xbebcb6
const brass = 0xd5ab6c
const slate = 0x334051

// A window atlas shared by the whole district. One pane contains a ceiling,
// a roller blind, fluorescent strips, desk silhouettes and a recessed sill.
function windows() {
  const rng = random(61229)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const c = canvas.getContext('2d')
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 8; j++) {
      c.save()
      c.translate(i * 64, j * 128)
      const lit = rng() < 0.32
      c.fillStyle = '#172539'
      c.fillRect(0, 0, 64, 128)
      const glass = c.createLinearGradient(0, 12, 0, 109)
      glass.addColorStop(0, lit ? '#eec897' : '#435669')
      glass.addColorStop(1, lit ? '#957062' : '#182638')
      c.fillStyle = glass
      c.fillRect(2, 7, 61, 99)
      c.fillStyle = lit ? '#fff6cb' : '#82959c'
      c.fillRect(7, 16, 50, 3)
      c.fillRect(15, 26, 34, 2)
      for (let n = 0; n < 4; n++) {
        c.fillStyle = lit ? '#674f48' : '#152639'
        c.fillRect(rng() * 42 + 3, 80 + rng() * 18, 10 + rng() * 8, 16)
      }
      const blind = rng() ** 3 * 87
      c.fillStyle = lit ? '#dbbc92' : '#52647a'
      c.fillRect(2, 7, 61, blind)
      c.fillStyle = '#11182733'
      for (let b = 10; b < blind + 7; b += 4) c.fillRect(2, b, 61, 1)
      c.fillStyle = '#91a7aa'
      c.fillRect(2, 106, 61, 2)
      c.fillRect(0, 0, 1, 128)
      c.fillStyle = '#334057'
      c.fillRect(2, 112, 61, 12)
      c.restore()
    }
  }
  const map = new T.CanvasTexture(canvas)
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.colorSpace = T.SRGBColorSpace
  map.anisotropy = 4
  const material = new T.MeshBasicNodeMaterial({ map })
  // Mirror a stylised opposite skyline, with the tint changing at grazing angles.
  const ray = N.reflect(N.positionWorld.sub(N.cameraPosition).normalize(), N.normalWorld)
  const az = ray.x.mul(11).add(ray.z.mul(13))
  const roof = N.fract(N.sin(az.floor().mul(47.3)).mul(946.3))
    .mul(0.27)
    .sub(0.11)
  const sky = N.mix(N.color(0xffceaa), N.color(0x548edf), N.smoothstep(0, 0.65, ray.y))
  const reflection = N.mix(N.color(0x273955), sky, N.smoothstep(roof, roof.add(0.012), ray.y))
  const rim = N.pow(
    N.float(1)
      .sub(N.abs(N.dot(N.normalWorld, ray)))
      .max(0),
    3,
  )
  material.colorNode = N.texture(map)
    .rgb.mul(N.attribute('tint', 'vec3'))
    .add(reflection.mul(rim.mul(0.39).add(0.19)))
  return material
}

export function highRises(scene, at, towers) {
  const xyz = [],
    uv = [],
    tint = [],
    indices = []
  for (const t of towers) {
    const { x, z, w, d, h, type } = t
    if (type !== 'office' && type !== 'spire') continue
    const twin = type === 'spire'
    const start = twin ? 5 : 13.6
    if (h <= start) continue
    const k = at(x, z)
    const style = twin ? 0 : 1 + (Math.abs(x + z) % 3)
    const trim = [stone, 0x8898a6, 0x586677, 0xc2a783][style]
    const courses = Math.round((h - start) / 3.2)
    const level = (h - start) / courses
    const tintColor = new T.Color([0xfff3da, 0xccffff, 0xebdbff, 0xffdec5][style])
    if (twin) {
      k.box('ashlar', slate, x, -0.15, z - 5.46, w, 5.15, 1.08)
      for (const s of [-1, 1]) {
        k.box('ashlar', slate, x + s * 6.34, -0.15, z, 0.3, 5.15, d)
        k.box('metal', slate, x + s * 3.91, -0.15, z + 5.89, 5.18, 5.15, 0.2)
      }
      k.box('metal', slate, x, 3.23, z + 5.89, 2.66, 1.77, 0.2)
      k.box('metal', ink, x, 5, z, w - 0.3, h - 5, d - 0.3)
    }
    for (let side = 0; side < 4; side++) {
      const span = side % 2 ? d : w
      const half = span / 2
      const v = (side % 2 ? w : d) / 2
      const bays = Math.round(span / (twin ? 1.55 : 1.87))
      const pitch = span / bays
      k.at(x, 0, z, (side * Math.PI) / 2, () => {
        const n = xyz.length / 3
        for (const [a, b] of [
          [0, 0],
          [1, 0],
          [1, 1],
          [0, 1],
        ]) {
          xyz.push(
            ...new T.Vector3((a - 0.5) * span, start + b * (h - start), v + 0.033)
              .applyMatrix4(k.m)
              .toArray(),
          )
          uv.push((a * bays + side + x) / 16, (b * courses + z) / 8)
          tint.push(...tintColor.toArray())
        }
        indices.push(n, n + 1, n + 2, n, n + 2, n + 3)
        for (let i = 0; i <= bays; i++) {
          const edge = i === 0 || i === bays
          if (!edge && style === 2) continue
          const width = edge ? 0.24 : twin && i % 2 === 0 ? 0.23 : 0.074
          k.box('metal', trim, i * pitch - half, start, v + 0.11, width, h - start, 0.18, base)
        }
        for (let i = 0; i < courses; i += style === 2 ? 1 : 5) {
          const y = start + i * level
          k.box('metal', trim, 0, y, v + 0.13, span + 0.25, 0.15, 0.36, base)
          if (style !== 2) {
            k.box('metal', ink, 0, y + 0.15, v + 0.12, span, 0.39, 0.18)
            for (let j = 0; j < 3; j++)
              k.box('metal', slate, 0, y + 0.17 + j * 0.12, v + 0.24, span, 0.05, 0.08)
          }
        }
        if (style === 2 || twin) {
          const run = span * 0.5
          for (let i = 0; i + 4 <= courses; i += 4) {
            const rise = level * 4
            for (const s of [-1, 1]) {
              k.at(
                s * run * 0.5,
                start + (i + 2) * level,
                v + 0.32,
                0,
                () => {
                  const l = Math.hypot(run, rise)
                  k.box('metal', trim, 0, -l / 2, 0, 0.17, l, 0.19, base)
                },
                0,
                s * (i % 8 ? 1 : -1) * Math.atan2(run, rise),
              )
            }
          }
        }
        if (!twin) return
        for (let i = -3; i <= 3; i++) {
          if (!side && Math.abs(i) <= 1) continue
          k.box('metal', 0x455969, i * 1.55, 0.25, v + 0.04, 1.49, 4.54, 0.07)
          k.box('metal', brass, i * 1.55 - 0.75, 0.2, v + 0.1, 0.045, 4.63, 0.09)
        }
        for (const s of [-1, 1]) {
          k.box('ashlar', stone, s * (half - 0.44), 0, v, 0.83, 5.13, 0.36)
          k.box('metal', brass, s * (half - 0.44), 0.06, v + 0.19, 0.53, 0.4, 0.046)
        }
        k.box('metal', ink, 0, 4.73, v + 0.28, span, 0.31, 0.8, base)
        k.box('daylight', 0xffd499, 0, 4.7, v + 0.62, span - 0.28, 0.05, 0.09, base)
        if (side === 0) {
          k.box('metal', slate, 0, 3.56, v + 1.22, 8, 0.22, 2.67, base)
          for (let j = -6; j <= 6; j++)
            k.box('timber', 0x956541, j * 0.6, 3.49, v + 1.22, 0.39, 0.075, 2.52, base)
          for (const a of [-1, 1]) {
            k.box('daylight', 0xffda9c, a * 2.7, 3.48, v + 1.22, 0.06, 0.04, 2.42, base)
            k.sign(
              a * 3,
              2.09,
              v + 0.17,
              1.86,
              0.69,
              x < 102 ? '西  WEST' : '東  EAST',
              '展望室   ↑   21F',
              gold,
            )
          }
        }
      })
    }
    // Leave the observation band open so the interior can see the same city.
    const y = h + (twin ? 4.6 : 0)
    k.box('metal', slate, x, y, z, w + 0.62, 0.48, d + 0.62, base)
    k.box('metal', trim, x, y + 0.48, z, w + 0.24, 0.32, d + 0.24)
    const steps = twin ? 3 : style === 3 ? 2 : 1
    for (let i = 0; i < steps; i++) {
      const scale = 0.84 - i * 0.19
      k.box('metal', ink, x, y + 0.8 + i * 2, z, w * scale, 2, d * scale)
      for (const s of [-1, 1]) {
        for (let j = 0; j < 5; j++)
          k.box(
            'metal',
            trim,
            x,
            y + 1 + j * 0.33 + i * 2,
            z + s * d * scale * 0.5,
            w * scale,
            0.13,
            0.13,
          )
        k.box(
          'daylight',
          twin ? 0xffce87 : 0x89c3ca,
          x,
          y + 2.68 + i * 2,
          z + s * d * scale * 0.5,
          w * scale,
          0.09,
          0.15,
        )
      }
    }
    if (twin || style === 1) {
      const roof = y + 0.8 + steps * 2
      k.box('metal', trim, x, roof, z, 0.23, 7, 0.23)
      k.box('daylight', 0xff3737, x, roof + 7, z, 0.29, 0.42, 0.29)
    }
    if (twin) {
      k.box('metal', slate, x, h, z, w + 0.3, 0.26, d + 0.3)
      for (const s of [-1, 1])
        for (let i = -3; i <= 3; i++) {
          k.box('metal', trim, x + i * 2, h, z + s * 5.95, 0.13, 4.64, 0.22)
          k.box('metal', trim, x + s * 6.4, h, z + i * 1.9, 0.21, 4.64, 0.12)
        }
    }
  }
  const geo = new T.BufferGeometry()
  for (const [key, a, size] of [
    ['position', xyz, 3],
    ['uv', uv, 2],
    ['tint', tint, 3],
  ])
    geo.setAttribute(key, new T.Float32BufferAttribute(a, size))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  scene.add(new T.Mesh(geo, windows()))
}

// Deck space faces south. The district is turned about its actual tower
// in game.js so the neighbouring tower and streets keep their parallax.
export function observatory(r, material) {
  const k = new Builder()
  const accent = r.id === 'west-deck' ? 0xffc269 : 0x74dbdf
  k.box('paving', 0x534943, 0, -0.12, -6, 13, 0.12, 12)
  k.box('metal', slate, 0, 0, -0.12, 13, 4.28, 0.24)
  k.box('plain', ink, 0, 4.12, -6, 13, 0.15, 12, base)
  for (let i = -15; i <= 15; i++) {
    k.box('timber', 0x986440, i * 0.41, 3.97, -6, 0.264, 0.16, 11.9, base)
    if (i % 4 === 0) k.box('daylight', 0xffdb9a, i * 0.41 + 0.2, 4, -6, 0.054, 0.07, 10.6, base)
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 12; i++)
      k.box('timber', 0x95613f, s * (1.87 + i * 0.38), 0, -0.28, 0.22, 4, 0.19)
    k.sign(s * 3.7, 2.24, -0.4, 3.15, 0.84, '展望室  •  21F', r.name, accent, Math.PI)
    k.box('metal', brass, s * 5.97, 0, -6, 0.033, 0.012, 11.72)
    k.box('metal', brass, s * 1.34, 0, -6, 0.026, 0.012, 11.68)
  }
  for (const side of [-1, 0, 1]) {
    const len = side ? 11.55 : 12.8
    k.at(side * 6.28, 0, side ? -6 : -11.75, (-side * Math.PI) / 2, () => {
      k.box('metal', ink, 0, 0, 0, len, 0.24, 0.36)
      k.box('daylight', accent, 0, 0.18, 0.195, len, 0.025, 0.036)
      k.box('metal', brass, 0, 0.91, 0.19, len, 0.055, 0.082)
      for (let i = -3; i <= 3; i++)
        k.box('metal', slate, i * (side ? 1.9 : 2), 0.22, 0, 0.075, 0.7, 0.38)
    })
  }
  k.sign(
    0,
    3.53,
    -11.57,
    3.93,
    0.52,
    '南  S    •    SHIBUYA',
    'TOKYO   /   ' + r.name,
    accent,
    Math.PI,
  )
  for (const f of r.items)
    k.at(f.x, 0, f.z, 0, () => {
      if (f.kind === 'scope') {
        k.lathe(
          'metal',
          ink,
          0,
          0,
          0,
          [
            [0.32, 0],
            [0.32, 0.08],
            [0.11, 0.17],
            [0.081, 1.22],
            [0.18, 1.28],
          ],
          16,
        )
        k.at(
          0,
          1.39,
          0,
          0,
          () => {
            for (const s of [-1, 1]) {
              k.lathe(
                'metal',
                brass,
                s * 0.1,
                -0.3,
                0,
                [
                  [0.096, 0],
                  [0.096, 0.21],
                  [0.068, 0.4],
                  [0.051, 0.55],
                ],
                16,
              )
              k.lathe(
                'metal',
                ink,
                s * 0.1,
                0.23,
                0,
                [
                  [0.06, 0],
                  [0.06, 0.09],
                ],
                12,
              )
            }
          },
          Math.PI / 2 - 0.22,
        )
      } else {
        k.box('metal', ink, 0, 0, 0, 1.97, 0.33, 0.67)
        k.box('metal', brass, 0, 0.32, 0, 2.27, 0.05, 0.81)
        for (let i = -1; i <= 1; i++) k.box('plain', 0x765242, i * 0.78, 0.37, 0, 0.756, 0.14, 0.89)
      }
    })
  const group = k.finish(material)
  contacts(group, r)
  liftBank(group, r, material)
  return group
}

// A shared pair of sliding doors. The light box and the call panel stay
// fixed on the wall. The opening reveals the wood-lined car behind it.
export function liftBank(group, r, material) {
  const upstairs = r.type === 'observatory'
  const z = upstairs ? -0.39 : -11.16
  const k = new Builder()
  const color = r.door[0] < 102 ? 0xffc469 : 0x74dbdf
  k.at(0, 0, z, upstairs ? Math.PI : 0, () => {
    k.box('timber', 0x694534, 0, 0, 0.006, 2.82, 2.86, 0.12)
    for (let j = -7; j <= 7; j++) k.box('timber', 0x91684b, j * 0.16, 0.08, 0.08, 0.136, 2.62, 0.05)
    k.box('metal', brass, 0, 0.92, 0.14, 2.35, 0.064, 0.06)
    for (const s of [-1, 1]) {
      k.box('metal', ink, s * 1.36, 0, 0.21, 0.3, 2.9, 0.45)
      k.box('metal', brass, s * 1.22, 0.02, 0.42, 0.065, 2.76, 0.08)
      k.box('daylight', color, s * 1.16, 0.08, 0.17, 0.043, 2.61, 0.05)
    }
    k.box('metal', ink, 0, 2.76, 0.23, 3.06, 0.76, 0.44)
    k.sign(
      0,
      3.14,
      0.46,
      2.96,
      0.7,
      upstairs ? '↓  1F    ロビー' : '↑  21F    展望室',
      upstairs ? 'Lobby' : 'Observation floor',
      color,
    )
    k.box('metal', brass, 1.401, 0.92, 0.45, 0.174, 0.46, 0.032)
    k.box('daylight', color, 1.401, 1.06, 0.477, 0.11, 0.11, 0.03)
    k.box('daylight', color, 0, 2.61, 0.19, 2.24, 0.059, 0.06)
    k.box('metal', brass, 0, 0.012, 0.38, 2.46, 0.024, 0.18)
  })
  group.add(k.finish(material))
  const panels = []
  for (const s of [-1, 1]) {
    const leaf = new Builder()
    leaf.box('metal', 0x8b8791, 0, 0.03, 0, 1.18, 2.73, 0.1)
    leaf.box('metal', brass, -s * 0.562, 0.04, 0, 0.035, 2.69, 0.119)
    for (let j = 0; j < 3; j++)
      leaf.box('metal', 0x514652, 0, 0.26 + j * 0.044, 0, 1.13, 0.014, 0.109)
    const model = leaf.finish(material)
    model.position.z = z + (upstairs ? -0.312 : 0.312)
    group.add(model)
    panels.push((open) => {
      model.position.x = s * (0.595 + open * 1.12)
    })
  }
  group.userData.lift = (angle) => panels.forEach((move) => move(angle / 1.47))
  group.userData.lift(0)
}

export function lobby(r, material) {
  const k = new Builder()
  const color = r.door[0] < 102 ? 0xffc469 : 0x74dbdf
  k.box('paving', 0x776957, 0, -0.1, -5.94, 12.65, 0.124, 11.65)
  k.box('plain', ink, 0, 4.38, -6, 12.98, 0.4, 12, base)
  k.box('metal', slate, 0, 0, -11.36, 12.8, 4.54, 0.28)
  for (let i = -13; i <= 13; i++) {
    k.box('timber', 0x815139, i * 0.46, 4.21, -6, 0.296, 0.18, 11.2, base)
    if (i % 3 === 0) k.box('daylight', color, i * 0.46 + 0.22, 4.27, -6, 0.09, 0.07, 10.74, base)
  }
  for (const s of [-1, 1]) {
    k.box('ashlar', 0xafa696, s * 6.21, 0, -6, 0.2, 4.51, 10.72)
    for (let j = 0; j < 12; j++)
      k.box('timber', 0x905337, s * (1.8 + 0.36 * j), 0, -11.04, 0.28, 4.22, 0.28)
    k.box('metal', brass, s * 1.24, 0.024, -5.66, 0.036, 0.009, 10.18)
    k.box('metal', brass, s * 5.68, 0.024, -6, 0.04, 0.009, 10.23)
    k.sign(
      s * 3.86,
      2.21,
      -10.874,
      3.32,
      0.92,
      s === 1 ? '新宿    SHINJUKU' : '展望室   /   21F',
      r.name,
      color,
    )
    for (let j = 0; j < 3; j++) {
      k.box('metal', slate, s * 6.06, 0.02, -2.4 - 3.55 * j, 0.36, 4.24, 0.39)
      k.box('daylight', color, s * 5.866, 0.37, -2.4 - 3.55 * j, 0.05, 3.51, 0.068)
    }
  }
  for (const f of r.items)
    k.at(f.x, 0, f.z, 0, () => {
      if (f.kind === 'reception') {
        k.box('timber', 0x573426, 0, 0.028, 0, 3.07, 1.02, 1.07)
        for (let i = -10; i <= 10; i++)
          k.box('timber', 0x8b5531, i * 0.14, 0.09, 0.54, 0.096, 0.9, 0.09)
        k.box('daylight', color, 0, 0.94, 0.594, 3.08, 0.066, 0.04)
        k.box('paving', 0xbeb7af, 0, 1, 0, 3.26, 0.102, 1.31)
        for (const s of [-1, 1]) {
          k.box('metal', ink, s * 0.79, 1.1, 0, 0.07, 0.24, 0.09)
          k.box('metal', slate, s * 0.79, 1.24, 0, 0.64, 0.41, 0.066)
        }
        k.sign(0, 0.56, 0.61, 1.54, 0.39, '案内   Information', '', color)
      } else if (f.kind === 'plant') {
        k.lathe(
          'paving',
          0x414556,
          0,
          0.022,
          0,
          [
            [0.29, 0],
            [0.46, 0.57],
            [0.49, 0.66],
            [0.41, 0.67],
          ],
          16,
        )
        for (let j = 0; j < 13; j++)
          k.at(
            0,
            0.6,
            0,
            j * 2.4,
            () => {
              const h = 0.59 + 0.19 * (j % 5)
              k.box('plain', j % 2 ? 0x34634b : 0x57826a, 0, 0, 0, 0.127, h, 0.05, base)
            },
            0.25 + (j % 3) * 0.34,
          )
      } else {
        k.box('metal', slate, 0, 0.02, 0, 1.03, 0.32, 2.85)
        for (let i = -1; i <= 1; i++) k.box('plain', 0x87523f, 0, 0.34, i * 0.97, 1.06, 0.19, 0.942)
        k.box('plain', 0x623b2f, 0.46, 0.52, 0, 0.17, 0.48, 2.9)
      }
    })
  const group = k.finish(material)
  contacts(group, r)
  liftBank(group, r, material)
  return group
}

export function plaza(k, planters) {
  const rng = random(61)
  k.box('paving', 0x89878a, 102, -0.076, -111, 33, 0.09, 29)
  for (const s of [-1, 1]) {
    const x = 102 + s * 9
    for (const edge of [-1, 1]) {
      k.box('metal', slate, x + edge * 2, 0.014, -111, 0.21, 0.009, 28)
      k.box('metal', brass, x + edge * 1.85, 0.014, -111, 0.034, 0.009, 28)
      for (let j = 0; j < 9; j++)
        k.box('daylight', 0xffce8b, x + edge * 2, 0.024, -122 + j * 3, 0.13, 0.008, 0.39)
    }
    k.box('metal', ink, x, 0.015, -124.43, 3.48, 0.014, 1.43)
    for (let i = 0; i < 15; i++)
      k.box('metal', slate, x, 0.029, -125 + i * 0.08, 3.28, 0.008, 0.042)
  }
  for (const [x, z] of planters) {
    k.box('ashlar', slate, x, 0, z, 1.82, 0.49, 4.54)
    k.box('metal', brass, x, 0.49, z, 1.86, 0.064, 4.59)
    k.box('timber', 0x583832, x, 0.55, z, 1.73, 0.05, 4.45)
    for (let j = 0; j < 21; j++) {
      const a = x + (rng() - 0.5) * 1.19,
        b = z + (rng() - 0.5) * 3.62
      k.lathe(
        'plain',
        [0x315441, 0x4f7554, 0x667e47][j % 3],
        a,
        0.58,
        b,
        [
          [0.28, 0],
          [0.42, 0.22],
          [0.12, 0.36 + 0.27 * rng()],
          [0, 0.63],
        ],
        6,
      )
    }
    // Paired leaves break up the shrub profile at eye level.
    for (let i = 0; i < 93; i++) {
      const u = x + (rng() - 0.5) * 1.32,
        v = z + (rng() - 0.5) * 3.68
      k.at(u, 0.91 + rng() * 0.2, v, rng() * Math.PI * 2, () => {
        const c = i % 6 === 0 ? 0x9f543b : i % 3 === 0 ? 0x849356 : 0x466746
        for (const s of [-1, 1]) {
          const end = 0.18 + rng() * 0.15
          k.face('plain', c, [
            [0, 0, 0],
            [s * 0.09, 0.12, -0.087],
            [s * 0.21, end, 0],
            [s * 0.09, 0.12, 0.087],
          ])
        }
      })
    }
    k.box('metal', ink, x, 0.58, z, 0.163, 4.1, 0.163)
    k.box('daylight', 0xffdf95, x, 4.68, z, 0.173, 0.83, 0.173)
    k.box('metal', brass, x, 5.5, z, 0.21, 0.116, 0.21)
    k.box('metal', ink, x, 2.03, z, 0.94, 1.63, 0.24)
    k.sign(x, 3.16, z + 0.14, 0.91, 0.69, x < 102 ? '西' : '東', '', gold)
    k.sign(x, 2.43, z + 0.14, 0.91, 0.46, '21F', '↑', gold)
  }
}
