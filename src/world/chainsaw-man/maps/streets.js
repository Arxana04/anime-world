import { random } from '../../../shared/terrain-math.js'

export const stops = [
  ['bureau', 'Public Safety Bureau', 0, 14, 0, -0.235],
  ['division', 'Special Division • Dispatch', 0, 3.1, 0, 0.08],
  ['alley', 'Lantern Alley', 44, 18.8, 0, -0.13],
  ['cafe', 'Rain Café', -44, 15, 0, -0.12],
  ['coffee', 'Kissaten • Blue Hour', -44, 3, 0, 0.06],
  ['apartments', 'Higashi Apartments', -44, -30, 0, -0.19],
  ['flat', 'Apartment 103', -44, -41, 0, 0.1],
  ['hotel', 'Hotel • Floor Eight', 0, -30, 0, -0.095],
  ['loop', 'The Returning Hall', 0, -39, 0, 0.06],
  ['hospital', 'Central Hospital', -88, -74, 0, -0.135],
  ['ward', 'Recovery Ward', -88, -85, 0, 0.06],
  ['school', 'Fourth District High', -44, -74, 0, -0.1],
  ['cinema', 'Twilight Cinema', 88, -74, 0, -0.135],
  ['theater', 'Screen One', 88, -85, 0, 0.08],
  ['station', 'North Station', 0, -74, 0, -0.08],
  ['graveyard', 'Hillside Cemetery', -132, -72, 0, 0.13],
  ['yards', 'East Freight Depot', 88, 100, 0, 0.06],
  ['river', 'Sumida Rail Crossing', 0, 111, Math.PI, 0.025],
  ['shrine', 'Kyoto • Pact Shrine', -88, 198, 0, -0.08],
  ['warehouse', 'Abandoned Warehouse', 0, 196, 0, -0.08],
  ['doors', 'Hell • The Door Field', 88, 202, 0, -0.185],
  ['ocean', 'Enoshima • Black Sand', -36, 233, Math.PI, 0.12],
]
export { people } from '../character/residents.js'
export const links = [
  [0, -51.5, 'Follow the eighth-floor signs', 'loop'],
  [1.56, -44, 'Take the service lift', 'hotel'],
  [0, -95, 'Board the shrine express', 'shrine'],
  [-88, 183, 'Return to North Station', 'station'],
  [0, 167, 'Open the sealed door', 'doors'],
  [88, 175, 'Leave the door field', 'warehouse'],
]
export const bridges = [-88, 0, 88]
export const deck = { z: 133, halfLength: 19, halfWidth: 4.2, bottom: -0.51 }
export function cross(x) {
  let distance = Infinity
  for (const cx of bridges) distance = Math.min(distance, Math.abs(cx - x))
  return distance
}
export function atDeck(x, z, pad = 0) {
  return Math.abs(z - deck.z) <= deck.halfLength + pad && cross(x) <= deck.halfWidth + pad
}
export function ground(x, z) {
  const bank = Math.min(z - 114, 152 - z)
  const sea = Math.max(Math.abs(x) - 192, -z - 150, z - 233)
  return 0 - Math.min(4.5, Math.max(0, bank * 0.35, sea * 0.29))
}
export const torii = Array.from({ length: 5 }, (_, i) => 7 + i * 3.42)
export const paths = {
  cemetery: { x: -132, z: -88, half: 1.68, start: -16, end: 18, level: 0.042 },
  shrine: { x: -88, z: 176, half: 1.9, start: 3, end: 28, level: 0.042 },
}
// Unqualified position queries select the upper surface. A swimmer
// approaching below the slab stays on the river's lower layer.
export function floor(x, z, y = Infinity) {
  if (y >= deck.bottom && atDeck(x, z)) return 0
  const path = z < 0 ? paths.cemetery : paths.shrine
  if (Math.abs(x - path.x) <= path.half && z >= path.z + path.start && z <= path.z + path.end)
    return path.level
  return ground(x, z)
}
export const water = (x, z, y) => (floor(x, z, y) < -1.8 ? -1.8 : -Infinity)
export const landmarks = [
  [0, 0, 'bureau', '公 安 対 魔', 'PUBLIC SAFETY  /  SPECIAL DIVISION', 28, 20, 9],
  [-44, 0, 'cafe', '喫 茶   青 時 間', 'BLUE HOUR   •   COFFEE', 18, 18, 2],
  [-44, -44, 'flat', '東 町 荘', 'HIGASHI   •   RESIDENCES', 24, 18, 4],
  [0, -44, 'hotel', 'ホ テ ル  八', 'HOTEL EIGHT    /    VACANCY', 22, 20, 7],
  [-88, -88, 'ward', '中 央 病 院', 'EMERGENCY   /   NIGHT WARD', 28, 20, 5],
  [-44, -88, 'school', '第 四 高 校', 'DISTRICT FOUR   •   HIGH SCHOOL', 30, 20, 3],
  [88, -88, 'cinema', '夕 暮 劇 場', 'TWILIGHT   /   SCREEN ONE', 24, 20, 3],
  [0, -88, 'station', '北 口 駅', 'NORTH STATION    /    LOCAL', 28, 20, 2],
  [0, 177, 'warehouse', '第 三 倉 庫', 'RESTRICTED   /   DEPOT  03', 28, 26, 1],
]
export const canopyWidth = (type, w) => (type === 'cinema' || type === 'bureau' ? w * 0.89 : 12)
export const shops = [
  ['青 心 薬 局', 'PHARMACY', 0x41cdc4],
  ['立 食 蕎 麦', 'SOBA', 0xe94029],
  ['純 喫 茶', 'COFFEE', 0xc68d46],
  ['夜 光 酒 場', 'BAR   /   OPEN', 0xf04d39],
  ['丸 屋 電 器', 'RADIO', 0x4494bd],
  ['中 華 料 理', 'NOODLES', 0xf47939],
  ['古 本 市 場', 'USED BOOKS', 0xcfa861],
  ['映 画 館', 'CINEMA', 0xbd3061],
]
export function blocks() {
  const out = [],
    rand = random(88086)
  for (let x = -132; x <= 132; x += 44)
    for (let z = -88; z <= 88; z += 44) {
      if (
        landmarks.some(([a, b]) => a === x && b === z) ||
        (z === 0 && x === 44) ||
        (x === -132 && z === -88) ||
        (x === 88 && z === 88)
      )
        continue
      const style = z === 88 ? 'industrial' : x <= -88 || z === 44 ? 'housing' : 'shops'
      for (const s of [-1, 1])
        for (const t of [-1, 1]) {
          const levels =
            style === 'shops'
              ? 3 + Math.floor(rand() * 8)
              : style === 'housing'
                ? 2 + Math.floor(rand() * 4)
                : 1 + Math.floor(rand() * 2)
          out.push([
            x + s * 8.4,
            z + t * 8.4,
            14 + rand(),
            14 + rand(),
            levels,
            style,
            t,
            Math.floor(rand() * shops.length),
          ])
        }
    }
  return out
}

export function cityPlan() {
  const cells = new Map(),
    rects = []
  const key = (x, z) => Math.floor(x / 12) * 1000 + Math.floor(z / 12)
  function solid(x, z, w, d, h, bottom = -Infinity) {
    const r = { x, z, w, d, h, bottom }
    rects.push(r)
    for (let i = Math.floor((x - w / 2 - 2) / 12); i <= Math.floor((x + w / 2 + 2) / 12); i++)
      for (let j = Math.floor((z - d / 2 - 2) / 12); j <= Math.floor((z + d / 2 + 2) / 12); j++) {
        const index = i * 1000 + j
        if (!cells.has(index)) cells.set(index, [])
        cells.get(index).push(r)
      }
  }
  function obstacle(x, z, pad = 0.32, y = Infinity) {
    let h = -Infinity
    for (const r of pad > 2 ? rects : (cells.get(key(x, z)) ?? []))
      if (y >= r.bottom && Math.abs(x - r.x) < r.w / 2 + pad && Math.abs(z - r.z) < r.d / 2 + pad)
        h = Math.max(h, r.h)
    return h
  }
  function drawMap(g) {
    const rect = (c, x, z, w, d) => {
      g.fillStyle = c
      g.fillRect(x - w / 2, z - d / 2, w, d)
    }
    rect('#223849', 0, 0, 4000, 4000)
    rect('#8a8985', 0, -18, 396, 274)
    rect('#6a785d', 0, 192, 396, 94)
    for (const x of bridges) rect('#c5b695', x, 133, 8, 42)
    for (let i = -154; i <= 154; i += 44) {
      rect('#ded3ae', i, -6, 6, 240)
      rect('#ded3ae', 0, i - 44, 342, 6)
    }
    for (const { x, z, w, d } of rects) if (w * d > 0.35) rect('#3a3940', x, z, w, d)
    for (const [x, z] of landmarks) rect('#c83e29', x, z + 7, 3, 1)
  }
  return { solid, obstacle, drawMap }
}
