import {
  contacts,
  Builder,
  board,
  tube,
  furniture,
  lamp,
  base,
  steel,
  ink,
  gold,
  red,
  enamel,
  blue,
} from './fitout.js'
import { overlook } from './overlook.js'
import { eastHall, shibuyaTracks } from './rail.js'
import { sightlines } from './sightlines.js'
import { sideWall, passage } from './passage.js'
import {
  decks,
  axis,
  lip,
  stairWidth,
  passages,
  deckAt,
  extension,
  f15,
  east,
  eastAt,
} from './routes.js'

const accents = [0x46b4a0, 0xf3b538, 0x9269cc, 0x7c91ab, 0xbc4338]
const tile = 0xb9b7ad
function tactile(k, x, z, w, d) {
  k.box('plain', gold, x, 0.004, z, w, 0.016, d)
  const horizontal = w > d
  for (const s of [-1, 0, 1])
    k.box(
      'plain',
      0xffdb58,
      x + (horizontal ? 0 : s * 0.087),
      0.02,
      z + (horizontal ? s * 0.087 : 0),
      horizontal ? w : 0.036,
      0.011,
      horizontal ? 0.036 : d,
    )
}
function stairs(k, r) {
  // The origin is the lower landing. Positive Z climbs back towards daylight.
  for (let i = 0; i < 30; i++) {
    const y = i / 6,
      z = (i + 0.5) / 3
    k.box('paving', 0x898984, 0, y - 0.21, z, stairWidth, 0.21, 0.334)
    k.box('metal', steel, 0, y, z - 0.145, stairWidth, 0.013, 0.036)
    for (const s of [-1, 1]) k.box('plain', gold, s * 2.13, y + 0.002, z, 0.15, 0.016, 0.29)
  }
  const tilt = -Math.atan(0.5)
  for (const s of [-1, 1]) {
    if (r.level === 1) k.box('plaster', tile, s * 2.58, -0.35, 5, 0.16, 5.34, 10, base)
    else k.box('plaster', tile, s * 2.58, 2.17, 5, 0.16, 5.4, 11.22, { rx: tilt, base: true })
    for (let i = 0; i < 10; i++) {
      const y = 0.5 * i,
        z = i + 0.37
      k.box('metal', steel, 2.3 * s, y, z, 0.068, 1.09, 0.068)
      k.box('daylight', 0xffe9a1, 2.49 * s, y + 0.49, z, 0.037, 0.1, 0.32)
    }
    for (const y of [0.28, 1.02])
      k.box('metal', ink, s * 2.3, 2.5 + y, 5, 0.077, 0.069, 11.24, { rx: tilt, base: true })
  }
  if (r.level > 1) {
    k.box('plain', 0x7a7d85, 0, 6.6, 5, 5.4, 0.25, 11.38, { rx: tilt, base: true })
    for (const s of [-1, 1])
      k.box('daylight', 0xedfaff, s * 1.48, 6.55, 5, 0.14, 0.077, 11.21, { rx: tilt, base: true })
  }
}
function shell(k, r) {
  const w = r.width,
    d = r.depth
  const opening = r.items.find((f) => f.kind === 'overlook')
  const panels = opening ? overlook(k, r, opening, tile) : null
  if (!opening) {
    const floor = r.level === 3 ? 21.23 : d
    k.box('paving', tile, 0, -0.17, -floor / 2, w, 0.17, floor)
    if (r.level === 3) k.box('paving', tile, 0, -0.17, -21.615, 5, 0.17, 0.77)
    for (let i = -Math.floor(w / 3); i <= w / 3; i++)
      k.box('plain', 0x898b89, i * 1.5, 0.001, -floor / 2, 0.018, 0.002, floor)
    for (let i = 1; i < floor; i += 1.5) k.box('plain', 0x898b89, 0, 0.001, -i, w, 0.002, 0.018)
  }
  for (const s of [-1, 1]) {
    sideWall(k, r, s)
    for (const z of [0, -d]) {
      if (z === -d && (r.level === 3 || r.level === 5)) continue
      const span = (w - stairWidth) / 2,
        x = (s * (w + stairWidth)) / 4
      k.box('plaster', enamel, x, 0, z, span, 5.4, 0.15)
      k.box('metal', steel, x, 0, z + (z ? 0.09 : -0.09), span, 0.27, 0.1)
      k.box('plain', accents[r.level - 1], x, 1.69, z + (z ? 0.09 : -0.09), span, 0.22, 0.08)
    }
  }
  k.box('metal', 0x70737c, 0, 4.99, -d / 2, w, 0.24, d, base)
  if (r.level === 5) k.box('plain', ink, 0, -1, -26, 116, 7, 0.4)
  for (let i = 0; i < d; i += 1.25) k.box('metal', 0x454556, 0, 4.86, -i, w, 0.12, 0.09, base)
  for (let i = -Math.floor(w / 8); i <= Math.floor(w / 8); i++) {
    lamp(k, i * 3.84, 4.72, -d / 2, 0.16, d - 0.56, 0xe7f6ff)
  }
  for (const z of [0, -d]) {
    if (z === -d && r.level === 5) continue
    k.box('metal', steel, 0, 4.08, z, 5.14, 1.08, 0.19, base)
  }
  if (r.level !== 5) tactile(k, 0, -d / 2, 0.31, d)
  else tactile(k, 0, -9, 0.31, 18)
  for (const x of [-1.69, 1.69]) tube(k, ink, x, 3.55, -2.1, 0.026, 1.43)
  board(
    k,
    0,
    3.55,
    -2.1,
    4.74,
    r.jp + '   B' + r.level,
    r.name.split('· ')[1],
    accents[r.level - 1],
  )
  if (r.level < 5) {
    for (const x of [-1.69, 1.69]) tube(k, ink, x, 3.37, -d + 1, 0.026, 1.63)
    board(
      k,
      0,
      3.37,
      -d + 1,
      4.6,
      '↓  B' + (r.level + 1) + '   地下鉄',
      'Subway   •   B5  Platform',
      gold,
    )
  }
  return panels
}
function vault(k) {
  // Two independent shells, with a recessed dark belt and a lit inner rim.
  // The front half cuts away diagonally as the ribs approach the top.
  for (let j = 0; j < 24; j++) {
    const a = (Math.PI * (j + 0.5)) / 24
    const gap = 0.48 + Math.sin(a) * 0.55
    for (let i = -40; i <= 40; i++) {
      const z = i * 0.14
      const cut = Math.cos(a) * 1.64 + 0.12
      if (z < cut && z > cut - gap) continue
      const arch = Math.sqrt(1 - (z / 5.72) ** 2) * (z >= cut ? 0.92 : 1)
      const edge = Math.abs(z - cut) < 0.15 || Math.abs(z - cut + gap) < 0.15
      k.box(
        'plain',
        edge ? 0x88898b : 0xe4e2da,
        3.31 * Math.cos(a) * arch,
        3.38 * Math.sin(a) * arch,
        z,
        0.45 * arch,
        0.135,
        0.136,
        { rz: a - Math.PI / 2, base: true },
      )
    }
    const arc = Math.cos(a) * 1.64 - 0.35
    k.box('metal', 0x273945, 2.87 * Math.cos(a), 2.93 * Math.sin(a), arc, 0.43, 0.12, 2.61, {
      rz: a - Math.PI / 2,
      base: true,
    })
    k.box(
      'daylight',
      0xaececc,
      2.98 * Math.cos(a),
      3.04 * Math.sin(a),
      arc + 0.15,
      0.411,
      0.09,
      0.046,
      { rz: a - Math.PI / 2 },
    )
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < 9; i++) tube(k, steel, 3.51 * s, 0, i * 1.5 - 6, 0.036, 1.04)
    for (const h of [0.14, 0.91, 1.04]) k.box('metal', steel, s * 3.51, h, 0, 0.08, 0.06, 12)
  }
}
function carriage(k) {
  // Full-height openings in both the platform screen and car shell share the route coordinates.
  k.box('plain', 0x282936, 0, -1, -23, 116, 0.1, 6)
  for (const z of [-20.9, -22.42]) k.box('metal', steel, 0, -0.7, z, 116, 0.13, 0.08)
  for (let i = -71; i <= 71; i++) k.box('timber', ink, i * 0.8, -0.87, -21.65, 0.22, 0.16, 2.85)
  k.box('metal', steel, 0, -0.18, -21.84, 96, 0.19, 3.42)
  k.box('plain', enamel, 0, 0, -23.5, 96, 3.32, 0.24)
  k.box('metal', enamel, 0, 3.24, -21.78, 96, 0.22, 3.61, base)
  lamp(k, 0, 3.16, -21.65, 95, 0.21, 0xe3f9ff)
  for (let i = -6; i <= 5; i++) {
    const x = i * 8 + 4
    k.box('metal', steel, x, 0.02, -20.23, 5.5, 3.13, 0.28)
    for (const y of [0.71, 2.67]) k.box('plain', red, x, y, -20.065, 5.5, 0.16, 0.064)
    for (const s of [-1, 1]) {
      const u = x + 1.28 * s
      for (const z of [-20.05, -23.31]) {
        k.box('metal', ink, u, 1.28, z, 2.21, 1.17, 0.09)
        k.box('metal', 0x415365, u, 1.37, z + 0.051, 2.03, 0.98, 0.043)
      }
      k.box('metal', enamel, x + s * 2.62, 0, -20.02, 0.18, 3.25, 0.26)
      tube(k, steel, x + s * 2.27, 0, -22.58, 0.034, 3.24)
    }
    for (const side of [-1, 1]) {
      k.box('metal', ink, x + side * 1.28, 1.28, -20.39, 2.24, 1.18, 0.052)
      k.box('metal', 0x43587b, x + side * 1.28, 1.346, -20.425, 2.09, 1.049, 0.032)
    }
    k.box('cloth', 0x467d9c, x, 0.16, -23, 4.56, 0.36, 0.74)
    k.box('cloth', 0x35657c, x, 0.48, -23.28, 4.56, 0.69, 0.17)
    for (let j = -3; j <= 3; j++) {
      const u = x + j * 0.61
      tube(k, ink, u, 2.38, -22, 0.022, 0.85)
      for (const s of [-1, 1])
        k.box('plain', enamel, u + 0.053 * s, 2.227, -22, 0.027, 0.18, 0.029, { rz: s * 0.61 })
      k.box('plain', enamel, u, 2.236, -22, 0.211, 0.032, 0.032)
    }
    k.box('metal', 0xb9c6cf, x, 0, -19.94, 5.48, 1.15, 0.12)
    k.box('plain', 0x917560, x, 0.84, -19.85, 5.46, 0.136, 0.06)
    k.sign(x, 1.39, -19.96, 1.26, 0.35, '渋谷  F16', '', red)
  }
  for (let j = -5; j <= 5; j++) {
    const x = j * 8
    // A contrasting threshold and route map make the open door legible.
    k.sign(x, 2.33, -23.36, 2.69, 0.53, '渋谷    →    代官山', 'Shibuya   /   Daikanyama', red)
    k.box('metal', 0x70838b, x, 0.012, -23.29, 2.45, 0.25, 0.11)
    for (const s of [-1, 1]) {
      k.box('metal', ink, x + s * 1.22, 0, -20.24, 0.061, 2.83, 0.38)
      k.box('plain', gold, x + s * 1.184, 0.11, -20.21, 0.04, 2.5, 0.32)
      tube(k, steel, x + s * 0.76, 2.82, -21.74, 0.031, 0.43)
      k.box('metal', steel, x + s * 0.76, 2.82, -21.74, 0.047, 0.044, 3.02)
    }
    k.box('metal', enamel, x, 2.83, -20.23, 2.5, 0.33, 0.26, base)
    k.box('paving', tile, x, -0.12, -20, 2.5, 0.134, 0.56)
    k.box('daylight', 0x72ffba, x, 2.93, -20.067, 0.51, 0.09, 0.069)
  }
  for (const s of [-1, 1]) {
    k.box('metal', ink, 48 * s, 0, -21.69, 0.2, 3.42, 3.72)
    k.box('metal', steel, 53 * s, 0, -20, 10, 1.18, 0.19)
    k.box('plain', ink, 53 * s, 0.93, -19.88, 10, 0.12, 0.12)
  }
  tactile(k, 0, -18.46, 115, 0.44)
  for (let i = -5; i <= 5; i++) {
    k.box('plain', blue, i * 8, 0.008, -17.27, 1.84, 0.012, 1.41)
    for (const s of [-1, 1])
      k.box('plain', enamel, i * 8 + s * 0.21, 0.023, -17.27, 0.61, 0.013, 0.108, {
        yaw: s * -0.74,
      })
  }
  for (const x of [-39, -20, 0, 20, 39]) {
    for (const s of [-1, 1]) tube(k, ink, x + 1.69 * s, 3.52, -15, 0.04, 1.48)
    board(k, x, 3.49, -15, 4.84, '⑤  渋谷   Shibuya', 'Yokohama   →    横浜方面', red)
  }
}
export function stationLevel(r, material) {
  const k = new Builder()
  const panels = shell(k, r)
  for (const f of r.items)
    k.at(f.x, 0, f.z, f.turn, () => {
      if (f.kind === 'vault') vault(k)
      else furniture(k, f)
    })
  if (r.level === 5) carriage(k)
  if (r.level === 3 || r.level === 5)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const x = s * (6 + i * 6.8)
        k.sign(
          x,
          2.55,
          -0.1,
          4.8,
          1.68,
          ['渋谷駅', 'HIKARIE', '東 横 線', 'SHIBUYA'][i],
          ['SHIBUYA', 'Shopping gallery', 'TRANSFER', 'F16'][i],
          accents[i],
          Math.PI,
        )
      }
    }
  if (r.level === 3) {
    shibuyaTracks(k, r)
    for (const s of [-1, 1]) tactile(k, s * 18, -20.37, 29, 0.38)
  }
  const group = k.finish(material)
  if (panels) group.add(panels)
  contacts(group, r)
  group.position.set(axis, r.y, r.z)
  return group
}
export function subway(scene, material) {
  const view = sightlines()
  const levels = new Map(),
    flights = new Map(),
    wings = new Map()
  let previous
  for (const r of decks) {
    const level = stationLevel(r, material)
    levels.set(r, level)
    const flight = new Builder()
    stairs(flight, r)
    const steps = flight.finish(material)
    steps.position.copy(level.position)
    scene.add(level, steps)
    flights.set(r, steps)
    view.connect(steps, level, axis, r.y, r.z)
    if (previous) view.connect(previous, steps, axis, r.y + 5, r.z + 10)
    previous = level
    for (const p of passages.filter((p) => p.deck === r)) {
      const k = new Builder()
      passage(k, p)
      const wing = k.finish(material)
      wing.position.copy(level.position)
      scene.add(wing)
      wings.set(p, wing)
      view.connect(level, wing, axis + p.x, r.y, r.z + p.z, true)
    }
  }
  previous = wings.get(f15)
  for (const r of east) {
    const k = new Builder()
    if (r.flight) stairs(k, { level: 2 })
    else eastHall(k, r)
    const model = k.finish(material)
    model.rotation.y = ((r.flight ? 1 : -1) * Math.PI) / 2
    model.position.set(r.x, r.y, r.z)
    if (!r.flight) contacts(model, r)
    scene.add(model)
    levels.set(r, model)
    view.connect(previous, model, r.x, r.y, r.z, true)
    previous = model
  }
  return (camera, below) => {
    const { x, z } = camera.position
    if (!below || z > lip) {
      view.show(Math.hypot(x - axis, z - lip) < 58 ? flights.get(decks[0]) : null, camera)
      return
    }
    const route = eastAt(x)
    if (route) return view.show(levels.get(route), camera)
    const deck = deckAt(z)
    const branch = extension(deck, x, z)
    view.show(branch ? wings.get(branch.p) : (z > deck.z ? flights : levels).get(deck), camera)
  }
}
