import {
  ink,
  enamel,
  blue,
  red,
  steel,
  gold,
  base,
  lamp,
  tube,
  board,
  furniture,
} from './fitout.js'
import { elevator } from './gates.js'
import { passages, gateStops } from './routes.js'
export function sideWall(k, r, side) {
  const p = passages.find((p) => p.deck === r && p.side === side)
  if (!p) {
    k.box('plain', 0x929493, (side * r.width) / 2, 0, -r.depth / 2, 0.16, 5.45, r.depth)
    return
  }
  k.at(p.x, 0, p.z, (-side * Math.PI) / 2, () => {
    const left = side > 0 ? r.depth + p.z : -p.z,
      right = r.depth - left
    for (const [span, s] of [
      [left, -1],
      [right, 1],
    ]) {
      k.box('plain', steel, (s * (span + 2.5)) / 2, 0, 0, span - 2.5, 5, 0.16)
      k.box('metal', ink, s * 2.52, 0, 0, 0.11, 3.6, 0.34)
    }
    k.box('plain', ink, 0, 3.51, 0, 5.01, 1.49, 0.16, base)
    board(k, 0, 3.61, 0.18, 4.76, p.jp, p.name, gold, '↑   渋谷駅   Shibuya')
  })
}
export function passage(k, p) {
  const { width: w, depth: d, id, side } = p
  k.at(p.x, 0, p.z, (-side * Math.PI) / 2, () => {
    k.box('paving', 0xbcbab0, 0, -0.16, -d / 2, w, 0.16, d)
    k.box('metal', 0x858891, 0, 4.97, -d / 2, w, 0.17, d, base)
    if (id === 'meiji') {
      k.box('plaster', steel, -3.5, 0, -d, 9, 5, 0.26)
      k.box('plaster', steel, 7, 0, -d, 2, 5, 0.26)
      k.box('metal', ink, 3.5, 4.08, -d, 5, 0.92, 0.26, base)
      board(k, 3.5, 3.67, -d + 0.27, 4.65, '↑  千代田線   C03', 'Transfer    •    Exit 2', 0x17ba92)
    } else k.box('plaster', steel, 0, 0, -d, w, 5, 0.26)
    const toilet = id === 'washroom',
      train = id === 'meiji'
    for (const s of [-1, 1]) {
      const x = (s * w) / 2
      k.box('plaster', toilet ? 0x347277 : enamel, x, 0, -d / 2, 0.16, 5, d)
      for (const y of [0.12, 2.72, 3.28]) k.box('metal', ink, x - 0.09 * s, y, -d / 2, 0.08, 0.1, d)
      if (!toilet) k.box('plain', gold, s * 0.97, 0.004, -d / 2, 0.16, 0.024, d)
      for (let i = 0; i < Math.floor(d / 4); i++) {
        const z = -i * 4 - 2
        lamp(
          k,
          s * w * 0.22,
          4.83,
          z,
          0.23,
          3.69,
          toilet ? (s === 1 ? 0xff695e : 0x47ffaf) : 0xd3fafa,
        )
        if (!train) k.box('metal', ink, 0, 4.91, z, w, 0.11, 0.08, base)
        if (train && s === 1) {
          if (i % 3 === 0) {
            k.sign(
              -x + 0.1,
              2.16,
              z,
              3.83,
              0.89,
              '明治神宮前   F15',
              'Meiji-jingumae    →',
              0xa15c5d,
              Math.PI / 2,
            )
          }
          // A backlit tile mural with a branching design across the glazing bars.
          for (let j = 0; j < 8; j++) {
            const col = i * 8 + j
            const v = z + 1.75 - j * 0.5
            const stem = 1.63 + 0.88 * Math.sin(col * 0.19)
            for (let row = 0; row < 6; row++) {
              const y = 0.54 + row * 0.48
              const c =
                Math.abs(stem - y) < 0.23
                  ? 0x295a59
                  : y > stem && Math.sin(col * 2 + row * 3.24) > 0.39
                    ? 0x399788
                    : Math.cos(col * 2.27 + row) > 0.86
                      ? 0xef9c47
                      : 0xcfe1e2
              k.box('daylight', c, x - 0.13, y, v, 0.046, 0.456, 0.478)
            }
          }
        }
      }
    }
    for (let i = 9; i < d; i += 14) {
      for (const s of [-1, 1]) tube(k, ink, s * 1.44, 3.68, -i, 0.032, 1.24)
      board(k, 0, 3.66, -i, 4.13, p.jp, p.name, id === 'meiji' ? blue : gold, '←   Shibuya')
    }
    const gate = gateStops.find((g) => g.link === p)
    if (gate) elevator(k, -d + 0.29, gate, true)
    else k.sign(train ? -2.7 : 0, 2.63, -d + 0.14, 4.82, 0.85, p.jp, p.name)
    if (toilet) {
      for (let j = 0; j < d; j++)
        for (const s of [-1, 1]) {
          k.box('metal', ink, s * 3.61, 0.022, -j, 0.28, 0.025, 0.97)
          k.box('plain', 0x33787b, s * 1.8, 0.001, -j, 3.4, 0.02, 0.96)
        }
    }
    for (const f of p.items)
      k.at(f.x, 0, f.z, f.turn, () => {
        if (furniture(k, train ? { ...f, location: [p.jp, 'F15'] } : f)) return
        if (f.kind === 'basin') {
          k.box('metal', steel, 0, 0, 0, 2.4, 0.84, 1.14)
          k.box('plain', enamel, 0, 0.84, 0, 2.39, 0.14, 1.15)
          k.box('metal', 0x587789, 0, 0.98, 0.09, 1.41, 0.022, 0.58)
          k.box('metal', 0x96bcbc, 0, 1.18, -0.41, 2.33, 1.61, 0.13)
          lamp(k, 0, 2.79, -0.32, 2.25, 0.13, 0x9fffd0)
          tube(k, steel, 0, 0.96, -0.25, 0.052, 0.34)
          k.box('metal', steel, 0, 1.25, -0.06, 0.083, 0.061, 0.41)
        } else if (f.kind === 'cubicle') {
          for (const s of [-1, 1]) k.box('metal', ink, s * 1.26, 0.12, 0, 0.08, 2.7, 2.62)
          k.box('plain', 0x53676b, 0, 0.15, 1.22, 2.42, 2.55, 0.08)
          k.box('metal', steel, -0.84, 1.11, 1.33, 0.32, 0.056, 0.06)
          k.box('daylight', red, -0.84, 1.36, 1.31, 0.13, 0.078, 0.026)
        } else if (f.kind === 'tracks') {
          k.box('metal', ink, 0, 0, 0, d, 0.04, 4)
          for (let i = 0; i < d; i++)
            k.box('timber', 0x4d3934, i - d / 2, 0.045, 0, 0.21, 0.16, 3.36)
          for (const z of [-0.86, 0.86]) k.box('metal', steel, 0, 0.21, z, d, 0.11, 0.088)
          for (let i = 0; i < d / 2; i++)
            k.box('metal', enamel, i * 2 - d / 2 + 1, 0, 1.81, 1.96, 1.24, 0.2)
          k.box('plain', blue, 0, 0.83, 1.94, d, 0.13, 0.06)
          k.box('plain', gold, 0, 0.004, 2.63, d, 0.018, 0.49)
        }
      })
  })
}
