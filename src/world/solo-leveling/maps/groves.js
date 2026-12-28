import * as T from 'three/webgpu'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { random } from '../../../shared/terrain-math.js'
import { seed, solid } from './plan.js'

const { sin, cos, PI, hypot } = Math
const spruce = [],
  pine = []
const tau = 2 * PI

// Register once with the static plan, never inside a streamed draw callback.
export function spruceAt(x, y, z, h) {
  solid(x, z, 0.74, 0.74, y + h)
  spruce.push({ x, y, z, h })
}
export function pineAt(x, y, z, h) {
  solid(x, z, 0.62, 0.64, h + y, y || -Infinity)
  pine.push({ x, y, z, h })
}

// Sweep a tapered tube around its axis. Radii decay towards the crown.
function wood(k, from, to, r, t, n = 4) {
  const a = new T.Vector3(...from),
    b = new T.Vector3(...to)
  const axis = b.clone().sub(a).normalize()
  const u = new T.Vector3(0, 0, 1).cross(axis).normalize()
  const v = axis.clone().cross(u)
  const ring = (p, w, i) =>
    p
      .clone()
      .addScaledVector(u, w * cos((tau * i) / n))
      .addScaledVector(v, w * sin((tau * i) / n))
      .toArray()
  for (let i = 0; i < n; i++) {
    k.face('timber', i % 3 ? 0x513a30 : 0x392b2d, [
      ring(a, r, i),
      ring(a, r, i + 1),
      ring(b, t, i + 1),
      ring(b, t, i),
    ])
  }
}

// Shared vertex normals on the lobes soften the transition between facets.
// Each vertex has a position and local normal. The rim is uneven in both
// radius and altitude, with independent colour above and below the snowline.
function patch(k, tone, ...points) {
  const first = k.normal.length
  k.face(
    'canopy',
    tone,
    points.map((p) => p.slice(0, 3)),
  )
  for (let i = 0; i < points.length; i++) {
    const p = points[i]
    const n = new T.Vector3(p[3], p[4], p[5]).transformDirection(k.m)
    n.toArray(k.normal, first + 3 * i)
  }
}

// A branch points down local +Z. The tip hangs below the trunk end, with
// some fresh snow retained on the upper needles and bare fans beneath.
function spray(k, l, w, fall, phase, count, rich) {
  const shade = sin(phase) > 0 ? 0x12363a : 0x1e4545
  const cap = cos(phase) > 0 ? 0xe3efff : 0xc7e0ef
  const start = [0, 0, 0, 0, 0.4, -1],
    end = [0.04 * w, -fall, l, 0, -0.24, 1]
  const circle = (i, t, s) => {
    const a = (tau * i) / count
    const r = s * (1 + 0.18 * sin(3 * a + phase))
    return [
      cos(a) * w * r,
      -fall * t * t + w * (sin(a) * r * 0.8 + 0.13 * cos(phase + a)),
      l * (t + 0.056 * sin(phase + a * 3)),
      cos(a),
      sin(a) * 1.21,
      (fall * t) / l,
    ]
  }
  for (let i = 0; i < count; i++) {
    const a = circle(i, rich ? 0.43 : 0.61, 1),
      b = circle(i + 1, rich ? 0.43 : 0.61, 1)
    const c = rich ? circle(i, 0.8, 0.73) : a,
      d = rich ? circle(i + 1, 0.8, 0.73) : b
    const color = i < count / 2 ? cap : shade
    patch(k, color, start, b, a)
    if (rich) patch(k, color, a, b, d, c)
    patch(k, color, c, d, end)
  }
}

function fir(k, level) {
  const rng = random(seed + 713)
  const near = level === 0
  const tiers = [7, 7, 5][level]
  wood(k, [0, -0.32, 0], [0, 11.9, 0], 0.33, 0.04, near ? 9 : 5)
  if (near) {
    k.lathe(
      'canopy',
      0xc1d7e6,
      0,
      -0.06,
      0,
      [
        [1.21, 0],
        [0.56, 0.33],
        [0.28, 0.41],
      ],
      8,
    )
    for (let j = 0; j < 7; j++) {
      const a = j * 2.43,
        y = 1.92 + 0.16 * j
      const tip = [sin(a) * 0.89, y + 0.27, cos(a) * 0.89]
      wood(k, [0, y, 0], tip, 0.085, 0.033)
      wood(k, tip, [tip[0] * 1.53, y + 0.16, tip[2] * 1.53], 0.037, 0.014, 3)
    }
  }
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1)
    const count = level === 2 ? 4 : 7 - Math.round(3 * t)
    for (let j = 0; j < count; j++) {
      const a = (j * tau) / count + i * 2.391 + 0.19 * rng()
      const y = 3.95 + t * 7.64 + 0.71 * (rng() - 0.5)
      const l = (2.82 - 1.97 * t) * (0.78 + 0.54 * rng())
      const fall = l * (0.29 + 0.28 * rng())
      const w = l * (0.157 + 0.086 * rng())
      k.at(0, y, 0, a, () => {
        if (near) wood(k, [0, -0.08, 0], [0, -fall * 0.63 - 0.13, l * 0.8], 0.082, 0.031, 4)
        spray(k, l, near ? w : w * 1.31, fall, a, near ? 8 : level === 1 ? 6 : 4, near)
        if (level === 2) return
        for (const s of [-1, 1]) {
          const count = near ? 3 : 1
          for (let m = 0; m < count; m++) {
            const p = near ? 0.31 + 0.197 * m : 0.54
            const q = sin(i * 34 + j * 1.63 + s + m)
            const len = l * (0.54 - 0.29 * p + 0.076 * q)
            k.at(0, -fall * p * p, l * p, s * (1.11 - 0.59 * p + 0.21 * q), () => {
              spray(k, len, w * (0.84 - 0.23 * p), len * (0.52 + 0.18 * q), a + m, near ? 6 : 4, false)
              if (!near) return
              // Groups of downward shoots break the edge into fine points.
              for (let n = 0; n < 6; n++) {
                const angle = n * 2.399,
                  b = 0.73 + 0.17 * sin(angle)
                const x = w * 0.49 * cos(angle)
                const z = len * b,
                  v = -len * (0.52 + 0.18 * q) * b * b
                const edge = [
                  x + w * 0.3 * cos(angle),
                  v - w * (0.67 + 0.41 * sin(a + n)),
                  z + w * 0.73,
                ]
                k.face('canopy', n % 3 ? 0x19413b : 0x2a5450, [
                  [x - 0.22 * w, v, z],
                  edge,
                  [x + 0.22 * w, v, z + 0.19 * w],
                ])
              }
            })
          }
        }
      })
    }
  }
  k.lathe(
    'canopy',
    0xdbeaf1,
    0,
    11.4,
    0,
    [
      [0.32, 0],
      [0.21, 0.31],
      [0, 0.6],
    ],
    5,
  )
}

function foliage(k, x, y, z, w, h, d, id, n) {
  const top = [x - w * 0.17, y + h * 0.89, z, 0, 1, 0],
    bottom = [x, y - h * 0.69, z, 0, -1, 0]
  const ring = (i, t) => {
    const a = (tau * i) / n,
      r = (1 + 0.24 * sin(3 * a + id) + 0.14 * sin(a * 5 - id)) * (1 - t * 0.24)
    return [
      x + w * r * sin(a),
      y + h * (t + 0.27 * cos(2 * a + id)),
      z + d * r * cos(a),
      sin(a),
      t,
      cos(a),
    ]
  }
  const light = id % 3 ? 0x537d36 : 0x7c993c
  for (let i = 0; i < n; i++) {
    const a = ring(i, -0.16),
      b = ring(i + 1, -0.16)
    patch(k, 0x234933, b, a, bottom)
    if (n <= 5) patch(k, light, a, b, top)
    else {
      const c = ring(i, 0.49),
        d = ring(i + 1, 0.49)
      patch(k, i % 3 ? 0x3a6632 : 0x315837, a, b, d, c)
      patch(k, light, c, d, top)
    }
  }
}
function maritime(k, level) {
  const rng = random(seed + 9273)
  const near = level === 0
  const fork = [0.19, 2.35, -0.07],
    elbow = [-0.39, 3.76, 0.19],
    peak = [0.61, 5.46, 0.28]
  wood(k, [0, -0.45, 0], fork, 0.33, 0.19, near ? 8 : 5)
  wood(k, fork, elbow, 0.19, 0.127)
  wood(k, elbow, peak, 0.127, 0.069)
  for (let j = 0; j < 9; j++) {
    const a = j * 2.37,
      r = j === 8 ? 0 : 2.31 - 0.16 * j + 0.37 * rng()
    const x = sin(a) * r + 0.54,
      z = cos(a) * r * 0.81,
      y = 3.28 + j * 0.274 + 0.32 * rng()
    const from = j < 4 ? fork : elbow
    const joint = [0.67 * x, y - 0.53, 0.76 * z]
    if (level < 2) {
      wood(k, from, joint, 0.11, 0.074)
      wood(k, joint, [x, y, z], 0.074, 0.028, 3)
    } else wood(k, from, [x, y, z], 0.075, 0.04, 3)
    foliage(k, x, y, z, 1.13, 0.79, 0.91, j, near ? 8 : 5)
    if (level === 2) continue
    for (let m = 0; m < (near ? 6 : 2); m++) {
      const t = m * 2.39 + j
      const u = x + sin(t) * 0.86,
        v = z + cos(t) * 0.73,
        b = y + 0.37 * sin(3.76 * m + j)
      if (near && m % 2 === 0) wood(k, joint, [u, b, v], 0.051, 0.021, 3)
      foliage(k, u, b, v, 0.69, 0.44, 0.57, j + m, near ? 6 : 4)
      if (near) {
        for (let i = 0; i < 6; i++) {
          const p = t + i * 1.017,
            dx = sin(p) * 0.56,
            dz = cos(p) * 0.48
          k.face('canopy', i % 2 ? 0x648b3f : 0x3c652f, [
            [u + dx - 0.11, b, v + dz],
            [u + dx + 0.11, b, v + dz],
            [u + dx * 1.4, b + 0.16 + 0.27 * sin(t + i), v + dz * 1.52],
          ])
        }
      }
    }
  }
  if (near) foliage(k, -0.41, 0.34, 0.2, 1.15, 0.67, 0.91, 7, 9)
}

// Keep one batch per species and detail level. A metre of hysteresis
// prevents repeated buffer uploads while walking along a switch radius.
function grove(parent, material, records, draw, height) {
  const batches = [0, 1, 2].map((level) => {
    const k = new Builder()
    draw(k, level)
    const mesh = new T.InstancedMesh(k.build(), material, records.length)
    mesh.receiveShadow = true
    mesh.castShadow = level !== 2
    mesh.visible = false
    mesh.name = (draw === fir ? 'Red Gate spruce ' : 'Jeju black pine ') + level
    parent.add(mesh)
    return mesh
  })
  const trees = records.map(({ x, y, z, h }, i) => {
    const width = (0.88 + 0.19 * sin(i * 3.59 + x)) * (0.49 + (0.51 * h) / height)
    const matrix = new T.Matrix4().makeRotationY(i * 2.39 + z)
    matrix.scale(new T.Vector3(width, h / height, width)).setPosition(x, y, z)
    const bounds = new T.Sphere(new T.Vector3(x, y + h * 0.5, z), h * 0.55 + 4.7)
    return { x, y, z, matrix, bounds, lod: -1 }
  })
  let active = false
  return (body, view) => {
    const near = draw === fir ? body.x > 300 : body.z > 300
    if (!near && !active) return
    active = near
    let dirty = 0
    for (const t of trees) {
      const distance = hypot(t.x - body.x, t.z - body.z, (body.y ?? 0) - t.y)
      let level =
        !near || distance > 250
          ? -1
          : distance < (t.lod === 0 ? 18 : 16)
            ? 0
            : distance < (t.lod === 1 ? 46 : 44)
              ? 1
              : 2
      // The outer tier receives light but never casts a shadow. Both
      // shadow-casting tiers stay resident even when the camera turns away.
      if (level === 2 && view && !view.intersectsSphere(t.bounds)) level = -1
      if (level !== t.lod) {
        if (t.lod >= 0) dirty |= 1 << t.lod
        if (level >= 0) dirty |= 1 << level
        t.lod = level
      }
    }
    if (!dirty) return
    for (let i = 0; i < batches.length; i++) if (dirty & (1 << i)) batches[i].count = 0
    for (const t of trees)
      if (t.lod >= 0 && dirty & (1 << t.lod)) {
        const mesh = batches[t.lod]
        mesh.setMatrixAt(mesh.count++, t.matrix)
      }
    for (let i = 0; i < batches.length; i++) {
      if (!(dirty & (1 << i))) continue
      const mesh = batches[i]
      mesh.visible = mesh.count > 0
      if (mesh.visible) {
        mesh.instanceMatrix.needsUpdate = true
        mesh.computeBoundingSphere()
      }
    }
  }
}
export function islandGroves(terrain, material) {
  const winter = grove(terrain, material, spruce, fir, 12)
  const coast = grove(terrain, material, pine, maritime, 6)
  const frustum = new T.Frustum(),
    matrix = new T.Matrix4()
  return (body, camera) => {
    if (camera) {
      camera.updateWorldMatrix(true, false)
      matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
      frustum.setFromProjectionMatrix(matrix, camera.coordinateSystem, camera.reversedDepth)
    }
    winter(body, camera && frustum)
    coast(body, camera && frustum)
  }
}
