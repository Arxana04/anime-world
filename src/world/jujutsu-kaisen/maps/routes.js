// Metres in the same axes as the street. The subway passes under the eastern district.
import { halls, towers, upperGates, blocked, footing, topAt } from './plan.js'
import { span, inChannel } from './coast.js'
export const axis = 92,
  lip = -13,
  stairWidth = 5
export const decks = [
  ['tickets', 'B1 · Shibuya ticket hall', 42, '改札口'],
  ['arcade', 'B2 · Underground shopping street', 54, '地下街'],
  ['transfer', 'B3 · Hikarie interchange', 68, 'ヒカリエ連絡通路'],
  ['atrium', 'B4 · Underground atrium', 46, '吹抜け'],
  ['subway', 'B5 · Shibuya subway', 116, '渋谷駅 ホーム'],
].map(([id, name, width, jp], i) => ({
  id,
  name,
  width,
  jp,
  level: i + 1,
  x: axis,
  y: -5 * (i + 1),
  z: lip - 10 - 32 * i,
  depth: i === 4 ? 26 : 22,
  items: [],
}))

function item(room, kind, x, z, w, d, h = 2, turn = 0) {
  room.items.push({ kind, x, z, w, d, h, turn })
}
for (const r of decks) {
  const n = r.level
  for (const side of [-1, 1]) {
    if (n < 5) {
      if (n !== 3)
        for (let i = 0; i < 4; i++) item(r, 'column', side * 5, -4 - i * 4.5, 0.82, 0.82, 5)
      for (let i = 0; i < 3; i++)
        item(
          r,
          n === 2 ? 'stall' : i === 0 ? 'vend' : i === 1 ? 'lockers' : 'bench',
          side * (r.width / 2 - 1.6),
          -4 - i * 7,
          n === 2 ? 3 : 1.2,
          5,
          n === 2 ? 3.5 : 2.2,
          (-side * Math.PI) / 2,
        )
    }
    if (n === 1)
      for (let i = 0; i < 9; i++) item(r, 'fare', side * (1.46 + i * 1.61), -10.5, 0.4, 2.22, 1.12)
    if (n === 2)
      for (let i = 0; i < 4; i++) item(r, 'kiosk', side * (8.5 + i * 4.6), -11, 3.65, 4.7, 3)
    if (n === 3 || n === 5) {
      for (let i = 0; i < (n === 5 ? 7 : 4); i++) {
        const x = side * (5 + i * 7.74)
        item(r, 'column', x, -10, 0.9, 0.9, 5)
        item(r, i % 2 ? 'bench' : 'timetable', x, -13, 3.5, 0.85, i % 2 ? 1.1 : 2.4)
      }
    }
    if (n === 4) {
      if (side < 0) item(r, 'vault', side * 11, -10, 7, 12, 3.2)
      else item(r, 'overlook', 11, -10, 7, 11, 1.32)
      for (let i = 0; i < 3; i++)
        item(r, 'bench', side * 17, -5 - i * 6, 0.85, 3.6, 1, (side * Math.PI) / 2)
    }
  }
}
const hallsList = [
  ['school', 'Tokyo High · Classroom', 'class'],
  ['dorm', 'Student residence', 'dorm'],
  ['clinic', 'Infirmary', 'clinic'],
  ['kyoto-hall', 'Kyoto · Lecture hall', 'class'],
  ['dojo', 'Kyoto · Training hall', 'dojo'],
  ['library', 'Kyoto · Library', 'archive'],
  ['zenin', 'Zenin · Reception', 'tatami'],
  ['armoury', 'Zenin · Armoury', 'weapons'],
  ['vault', 'Zenin · Storehouse', 'archive'],
]
export const rooms = []
function add(id, name, type, x, z, angle = 0) {
  const wide = ['court', 'prison', 'roots', 'rail', 'mall'].includes(type)
  const room = {
    id,
    name,
    type,
    door: [x, z, angle],
    width: wide ? 32 : 18,
    depth: wide ? 36 : 22,
    height: wide ? 7 : 4.6,
    items: [],
  }
  rooms.push(room)
  return room
}
for (const [i, [x, z, , d]] of halls.entries()) add(...hallsList[i], x, z + d / 2 + 0.4)
add('star', 'Tombs · Star Corridor', 'roots', 0, -106.97)
for (const t of towers) {
  if (t.type === 'platform' || t.type === 'spire') continue
  const { x, z, d, type } = t
  if (type === 'aquarium') {
    const r = add('aquarium', 'Kuroshio · Ocean gallery', 'aquarium', x, z + d / 2 + 0.78)
    Object.assign(r, { width: 30, depth: 17.7, height: 11 })
    continue
  }
  const main = type === 'court' || type === 'station' || (type === 'prison' && x === 102)
  const kind =
    type === 'court'
      ? 'court'
      : type === 'station'
        ? 'rail'
        : type === 'prison'
          ? main
            ? 'prison'
            : 'cells'
          : ['mall', 'office', 'cafe', 'hotel', 'archive'][rooms.length % 5]
  const labels = {
    court: 'Tokyo · Courtroom',
    rail: 'Sendai · Station',
    prison: 'Detention · Intake',
    cells: 'Detention · Cell block',
    mall: 'Shopping gallery',
    office: 'Tower offices',
    cafe: 'Kissaten',
    hotel: 'Hotel lobby',
    archive: 'Records office',
  }
  const id = main ? kind : kind + '-' + x + '-' + z
  const door = [0, Math.PI, Math.PI / 2, -Math.PI / 2]
    .map((yaw) => [x + Math.sin(yaw) * (t.w / 2 + 0.78), z + Math.cos(yaw) * (d / 2 + 0.78), yaw])
    .find(([a, b, yaw]) =>
      [0.65, 1.6, 2.2].every(
        (offset) => !blocked(a + Math.sin(yaw) * offset, b + Math.cos(yaw) * offset),
      ),
    )
  if (!door) throw Error('No street access for ' + id)
  add(id, labels[kind], kind, ...door)
}
export const observatories = []
// Append the decks so the existing shop IDs and assignments are stable.
for (const t of towers.filter((t) => t.type === 'spire')) {
  const west = t.x < 102
  const side = west ? 'west' : 'east'
  const name = west ? 'West' : 'East'
  const r = add(side + '-lobby', name + ' Tower Lobby', 'lobby', t.x, t.z + t.d / 2 + 0.78)
  Object.assign(r, { width: 12.2, depth: 10.5, height: 4.15, up: side + '-deck' })
  observatories.push({
    id: r.up,
    name: name + ' Observatory',
    type: 'observatory',
    door: r.door,
    width: 12.6,
    depth: 11.5,
    height: 4.1,
    tower: t,
    down: r.id,
    items: [],
  })
}
for (const r of [...rooms, ...observatories]) {
  const { type, depth } = r
  const put = (...args) => item(r, ...args)
  if (type === 'lobby') {
    put('reception', -3.54, -5.5, 3.26, 1.31, 1.7)
    put('couch', 4.76, -5.55, 1.09, 2.9, 1)
    for (const s of [-1, 1]) for (const z of [-2, -9]) put('plant', s * 4.74, z, 0.96, 0.96, 1.76)
  } else if (type === 'observatory') {
    for (const s of [-1, 1]) {
      put('scope', s * 3.08, -10, 0.64, 0.64, 1.6)
      put('seat', s * 3.9, -4.76, 2.36, 0.9, 0.51)
    }
  } else if (type === 'aquarium') {
    for (const s of [-1, 1])
      for (const u of [4, 10]) put('bench', u * s, -7, 4.24, 0.92, 1.1, Math.PI)
  } else if (type === 'roots') {
    put('tree', 0, -24, 6, 6, 20)
    for (const side of [-1, 1])
      for (let j = 0; j < 12; j++) put('votive', side * 5, -1.5 - 3 * j, 0.42, 0.42, 1.9)
    for (const s of [-1, 1])
      for (let i = 0; i < 6; i++) put('shrine', s * 11, -4.5 - 5 * i, 5.6, 4, 4, (-s * Math.PI) / 2)
  } else if (type === 'court') {
    put('benchCourt', 0, -30, 15, 3, 2)
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) put('pew', s * 6, -4 - i * 2.7, 8, 1.3, 1)
      put('desk', s * 6, -21, 7.65, 2.4, 1.2)
    }
  } else if (type === 'rail') {
    for (const s of [-1, 1])
      for (let i = 0; i < 4; i++) {
        put('column', s * 6, -5 - 6 * i, 1, 1, 7)
        put(i % 2 ? 'ticket' : 'vend', s * 12, -5 - i * 6, 1.3, 4, 2.3, (-s * Math.PI) / 2)
      }
  } else
    for (const s of [-1, 1]) {
      const edge = r.width / 2
      if (type === 'class') {
        for (let j = 0; j < 3; j++)
          for (let i = 0; i < 4; i++) put('study', s * (1.95 + 2.35 * j), -5 - i * 3, 1.45, 1.65, 1)
        if (s === 1) put('desk', 0, -18, 3.5, 1.5, 1.2)
      } else if (type === 'dojo' || type === 'weapons' || type === 'tatami') {
        for (let i = 0; i < 4; i++)
          put(
            type === 'weapons' ? 'blades' : type === 'dojo' ? 'dummy' : 'scroll',
            s * 7,
            -4 - i * 4.6,
            1.35,
            3,
            2.3,
            (-s * Math.PI) / 2,
          )
        if (type === 'tatami')
          for (let i = 0; i < 3; i++) put('tea', s * 3.4, -6 - i * 5.3, 3.8, 2.6, 0.95)
      } else if (type === 'prison' || type === 'cells') {
        for (let i = 0; i < (depth - 3) / 5 - 1; i++)
          put('cell', s * (edge - 3.1), -4.2 - i * 5, 6, 4.8, 3.8, (-s * Math.PI) / 2)
        if (type === 'prison')
          for (let i = 0; i < 3; i++) put('desk', s * 5, -6 - 9 * i, 4, 2.5, 1.3)
      } else if (type === 'mall') {
        for (let i = 0; i < 5; i++) {
          put('stall', s * 13, -4.2 - i * 6.4, 5, 5.8, 3.8, (-s * Math.PI) / 2)
          put(i % 2 ? 'bench' : 'kiosk', s * 6, -4.2 - i * 6.4, 3.7, 3.3, 2.5)
        }
      } else if (type === 'clinic' || type === 'dorm') {
        for (let i = 0; i < 4; i++) {
          put(
            type === 'clinic' ? 'cot' : 'bed',
            s * 6.55,
            -4 - i * 4.4,
            4,
            2.3,
            1.4,
            (-s * Math.PI) / 2,
          )
          put(
            type === 'clinic' ? 'medical' : 'locker',
            s * 8,
            -6 - i * 4.4,
            1.1,
            1.25,
            2,
            (-s * Math.PI) / 2,
          )
        }
      } else if (type === 'archive') {
        for (let i = 0; i < 5; i++) put('books', s * 5.55, -4 - i * 3.55, 5, 0.92, 3.2)
      } else if (type === 'office' || type === 'hotel') {
        for (let i = 0; i < 4; i++)
          put(type === 'office' ? 'computer' : 'sofa', s * 5.5, -4 - i * 3.45, 4, 2, 1.5)
        if (s === 1) put('desk', 0, -19, 6, 1.8, 1.45)
      } else {
        for (let i = 0; i < 3; i++) put('dining', s * 5.35, -5 - i * 4.2, 4, 3, 1.45)
        if (s === 1) put('counter', 0, -19, 12, 3, 2)
      }
    }
}
export function entrance(x, z) {
  return entrances.find(({ door: [a, b, yaw] }) => {
    const length = (z - b) * Math.cos(yaw) + (x - a) * Math.sin(yaw)
    return (
      Math.abs((x - a) * Math.cos(yaw) - (z - b) * Math.sin(yaw)) < 1.9 &&
      length > -0.52 &&
      length < 3.1
    )
  })
}
export function deckAt(z) {
  return decks[Math.min(4, Math.max(0, Math.floor((lip - z) / 32)))]
}
export function stairs(z) {
  const r = deckAt(z)
  return Math.min(0, r.y + Math.max(0, z - r.z) * 0.5)
}
export function insideBounds(room, x, z, pad) {
  if (room.level) {
    const u = Math.abs(x - axis)
    const v = room.z - z
    if (v < pad) return u < stairWidth / 2 - pad
    if (room.level < 5 && v > room.depth - pad) return u < stairWidth / 2 - pad
    if (u > room.width / 2 - pad || v > room.depth - pad) return false
    if (room.level === 3 && v > 21.1 - pad) return u < stairWidth / 2 - pad
    // On B5, the open carriage doors line up with the yellow platform edge.
    if (room.level === 5 && v > 20 - pad) {
      if (u > 48 - pad || v > 23.3 - pad) return false
      const bay = Math.abs((u % 8) - 4)
      if (v > 22.58 - pad && Math.abs(bay - 2.27) < pad + 0.035) return false
      if (v > 22.61 - pad && bay < 2.38 + pad) return false
      if (v < 20.4 + pad && Math.abs(x - axis - Math.round((x - axis) / 8) * 8) > 1.23 - pad)
        return false
    }
    return true
  }
  return (
    Math.abs(x) <= room.width / 2 - pad - 0.2 &&
    z <= -pad - (room.down ? 0.88 : 0.48) &&
    z >= -room.depth + pad - 0.15
  )
}
export function obstruction(room, x, z, pad = 0.32) {
  if (room.level === 5 && x >= eastStart - pad && Math.abs(z - eastZ) < 8) {
    if (x < eastStart) return Math.abs(z - eastZ) < stairWidth / 2 - pad ? 0 : Infinity
    return eastObstacle(x, z, pad)
  }
  const wing = room.level && extension(room, x, z, pad)
  if (wing) {
    const { p, across, depth } = wing
    for (const f of p.items)
      if (Math.abs(across - f.x) < f.w / 2 + pad && Math.abs(-depth - f.z) < f.d / 2 + pad)
        return f.h
    return 0
  }
  if (!insideBounds(room, x, z, pad)) return Infinity
  const u = x - (room.level ? axis : 0),
    v = z - (room.level ? room.z : 0)
  for (const f of room.items) {
    const dx = Math.abs(u - f.x),
      dz = Math.abs(v - f.z)
    if (dx >= f.w / 2 + pad || dz >= f.d / 2 + pad) continue
    if (f.kind === 'overlook' && Math.hypot(dx / (f.w / 2 + pad), dz / (f.d / 2 + pad)) >= 1)
      continue
    return f.h
  }
  return 0
}
// Stop at the face of each projecting entrance, including side doors.
function hitsDoor(x, z) {
  const r = entrance(x, z)
  if (!r || r.link) return false
  const [a, b, yaw] = r.door
  return (z - b) * Math.cos(yaw) + (x - a) * Math.sin(yaw) < 0.59
}
export function navigation() {
  let room = null,
    underground = false,
    under = false
  const below = (u, v) =>
    !room && v < lip && (underground || (Math.abs(u - axis) < stairWidth / 2 && v > lip - 0.65))
  function height(u, v) {
    if (underground && u >= eastStart) {
      const run = eastAt(u)
      if (run) return run.y + (run.flight ? (u - run.x) * 0.5 : 0)
    }
    return room
      ? ['tatami', 'dojo'].includes(room.type) && Math.abs(u) < 6.09 && v < -1 && v > -20.8
        ? 0.053
        : 0
      : below(u, v)
        ? stairs(v)
        : footing(u, v, under)
  }
  function obstacle(u, v, pad = 0.32) {
    if (room) return obstruction(room, u, v, pad)
    if (below(u, v)) return obstruction(deckAt(v), u, v, pad)
    return topAt(u, v, pad, under)
  }
  function solid(u, v) {
    if (room || below(u, v)) return obstacle(u, v) > 0
    return blocked(u, v, 0.32, under) || hitsDoor(u, v)
  }
  return {
    get room() {
      return room
    },
    get below() {
      return underground
    },
    get inside() {
      return room || underground
    },
    get under() {
      return under
    },
    locate(x, z) {
      under = !room && !underground && inChannel(x) && !span(z, 0.32)
    },
    set(target) {
      under = false
      room = target?.level ? null : target
      underground = !!target?.level
    },
    height,
    solid,
    obstacle,
    move(x, z, dx, dz) {
      if (!room && !underground && !span(z, 0.32)) under = inChannel(x)
      const n = Math.ceil(Math.hypot(dx, dz) / 0.12)
      for (let i = 0; i < n; i++) {
        if (!solid(x + dx / n, z)) x += dx / n
        if (!solid(x, z + dz / n)) z += dz / n
        underground = below(x, z)
        if (!room && !underground && !span(z, 0.32)) under = inChannel(x)
      }
      return [x, z]
    },
  }
}
// Each passage continues in the same physical space as its concourse.
// Local -Z points away from the platform, and local X runs across the hall.
export const passages = [
  ['exit13', 1, -1, '13番出口', 'Exit 13', 28, 7],
  ['avenue', 1, 1, '道玄坂改札', 'Dogenzaka gates', 32, 10],
  ['washroom', 2, -1, 'お手洗い', 'Station washrooms', 18, 10],
  ['market', 2, 1, '地下街', 'Food arcade', 38, 12],
  ['hikarie', 3, 1, 'ヒカリエ', 'Hikarie passage', 36, 13],
  ['link', 4, -1, '連絡通路', 'Transfer hall', 42, 9],
  ['meiji', 5, 1, '明治神宮前', 'Meiji-jingumae', 78, 16],
].map(([id, n, side, jp, name, depth, width]) => {
  const deck = decks[n - 1]
  const z = n === 5 ? -10 : -11
  const x = (deck.width / 2) * side
  const items = []
  // Replace the centre wall fixture with the opening.
  deck.items = deck.items.filter((f) => !(f.x * side > deck.width / 2 - 2 && Math.abs(f.z - z) < 2))
  const passage = { id, n, side, jp, name, depth, width, z, x, items, deck }
  if (id === 'washroom') {
    for (let i = 0; i < 5; i++) {
      item(passage, 'basin', -4, -4 - i * 2.8, 1.66, 2.43, 2.5, Math.PI / 2)
      item(passage, 'cubicle', 3.56, -4 - i * 2.8, 2.62, 2.62, 2.5, -Math.PI / 2)
    }
  } else if (id === 'meiji') {
    for (let i = 0; i < 10; i++) {
      item(passage, 'column', 1.62, -5 - i * 7.42, 0.88, 0.88, 5)
      item(
        passage,
        i % 2 ? 'timetable' : 'bench',
        4.92,
        -5 - i * 7.42,
        0.87,
        3.68,
        2.5,
        -Math.PI / 2,
      )
    }
    item(passage, 'tracks', -6, -depth / 2, 4, depth, 1.32, Math.PI / 2)
  } else
    for (const s of [-1, 1]) {
      const shops = id === 'market' || id === 'hikarie'
      for (let i = 0; i < Math.floor((depth - 4) / 6); i++) {
        item(
          passage,
          shops ? 'stall' : i % 2 ? 'vend' : 'bench',
          s * (width / 2 - (shops ? 1.58 : 0.8)),
          -5 - 6 * i,
          shops ? 3 : 1.26,
          5.48,
          shops ? 3.6 : 2.12,
          (-s * Math.PI) / 2,
        )
      }
      if (id === 'avenue')
        for (let j = 0; j < 2; j++)
          item(passage, 'fare', s * (1.57 + 1.41 * j), -depth + 3, 0.44, 2.22, 1.12)
    }
  return passage
})
export function extension(room, x, z, pad = 0) {
  for (const p of passages) {
    if (p.deck !== room) continue
    const depth = (x - axis - p.x) * p.side
    if (depth < -pad || depth > p.depth - pad) continue
    const across = (z - room.z - p.z) * p.side
    if (Math.abs(across) < (depth < pad ? 2.5 : p.width / 2) - pad) return { p, across, depth }
  }
  return null
}

// East of F15, a second set of stairs runs across the first station's
// north-south axis. The stair is offset from the tracks and their buffer.
export const f15 = passages.find((p) => p.id === 'meiji')
export const eastZ = f15.deck.z + f15.z + 3.5
export const eastStart = axis + f15.x + f15.depth
export const east = []
let end = eastStart
for (const [id, name, level, length, width] of [
  ['meiji-transfer', 'B4 · Meiji-jingumae transfer', 4, 22, 12],
  ['meiji-gallery', 'B3 · Harajuku gallery', 3, 12, 10],
  ['chiyoda', 'B2 · Chiyoda line · Exit 2', 2, 58, 14],
]) {
  east.push({
    id: id + '-steps',
    name,
    flight: true,
    x: end,
    z: eastZ,
    y: -5 * (level + 1),
    width: 5,
    depth: 10,
    items: [],
  })
  const r = { id, name, x: end + 10, z: eastZ, y: -5 * level, width, depth: length, items: [] }
  for (const s of [-1, 1]) {
    if (level === 4) {
      for (let i = 0; i < 3; i++) item(r, 'fare', s * (1.6 + i * 1.4), -12, 0.44, 2.22, 1.12)
      item(r, 'timetable', s * 5.5, -5, 0.85, 3.5, 2.4, (-s * Math.PI) / 2)
      item(r, 'vend', s * 5.25, -17, 1.27, 4, 2.3, (-s * Math.PI) / 2)
    } else if (level === 3) {
      item(r, 'bench', s * 4.42, -6, 1, 3.6, 1.1, (-s * Math.PI) / 2)
    } else {
      item(r, 'rail', s * 5.35, -length / 2, 3.3, length, 1.4)
      for (let i = 0; i < 6; i++) {
        item(r, 'column', s * 2, -6 - 9 * i, 0.9, 0.9, 5)
        if (i % 2 === (s > 0 ? 1 : 0))
          item(r, 'bench', s * 2, -10 - 9 * i, 1, 3.6, 1.1, (-s * Math.PI) / 2)
      }
    }
  }
  end = r.x + length
  east.push(r)
}
export const chiyoda = east.at(-1)
export const eastStops = east.filter((r) => !r.flight)
export function eastAt(x) {
  return east.find((r) => x >= r.x && x < r.x + r.depth)
}
function eastObstacle(x, z, pad) {
  const r = eastAt(x)
  const u = z - eastZ
  if (!r || x >= chiyoda.x + chiyoda.depth - pad) return Infinity
  const v = x - r.x
  const narrow = v < pad || (r !== chiyoda && v > r.depth - pad)
  if (Math.abs(u) >= (narrow ? stairWidth : r.width) / 2 - pad) return Infinity
  for (const f of r.items)
    if (Math.abs(u - f.x) < f.w / 2 + pad && Math.abs(v + f.z) < f.d / 2 + pad) return f.h
  return 0
}

// Raised gate halls use the same interior ownership and collision rules as
// street rooms. A second lift at the far end opens onto a subway passage.
export const gateStops = upperGates.map((g) => {
  const south = g.id === 'south-gate'
  const link = passages.find((p) => p.id === g.branch)
  const width = south ? 22 : 16,
    depth = south ? 36 : 24
  const r = {
    ...g,
    type: 'concourse',
    door: [g.x, g.z + g.d / 2 + 0.1, 0],
    width,
    depth,
    height: 5,
    items: [],
    link,
  }
  for (const s of [-1, 1]) {
    for (let i = 0; i < (south ? 4 : 2); i++)
      item(r, 'fare', s * (1.06 + i * 1.55), -depth / 2, 0.44, 2.28, 1.13)
    for (const z of [-4, -depth + 4]) {
      item(r, 'column', s * (width / 2 - 1.31), z, 0.9, 0.9, 5)
      item(
        r,
        z === -4 ? 'vend' : 'bench',
        s * (width / 2 - 0.83),
        z + (z === -4 ? -3 : 3),
        1.39,
        3.66,
        2.4,
        (-s * Math.PI) / 2,
      )
    }
  }
  item(r, 'booth', -width / 2 + 2, -depth / 2, 3.4, 3.06, 3.8)
  item(r, 'timetable', width / 2 - 1, -depth / 2, 0.78, 3.6, 2.42, -Math.PI / 2)
  return r
})
export const entrances = [...rooms, ...gateStops]
