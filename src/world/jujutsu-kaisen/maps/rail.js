import { base, ink, steel, enamel, gold, lamp, board, tube, furniture } from './fitout.js'
import { chiyoda } from './routes.js'

const jade = 0x08a986
const violet = 0x9868b8
// Work along X, with the yellow safety strip on the positive Z side.
function track(k, w, trees) {
  const c = trees ? jade : violet
  k.box('plain', 0x202331, 0, -1.1, -1.69, w, 0.16, 3.6)
  for (const z of [-2.36, -1.03]) {
    k.box('metal', ink, 0, -0.77, z, w, 0.12, 0.095)
    k.box('metal', steel, 0, -0.65, z, w, 0.045, 0.11)
  }
  for (let i = 0; i < w; i++)
    k.box('timber', 0x624e45, i - w / 2 + 0.5, -0.94, -1.67, 0.22, 0.17, 2.93)
  k.box('plaster', 0x797878, 0, -1.12, -3.39, w, 6.19, 0.22)
  k.box('plain', 0xd6d7d4, 0, 0.18, -3.24, w, 3.34, 0.12)
  k.box('metal', ink, 0, 3.52, -3.16, w, 0.58, 0.39, base)
  for (const y of [3.7, 3.87, 4.28, 4.49])
    k.box('metal', 0x635e63, 0, y, -2.98, w, 0.085, 0.12, base)
  if (!trees) k.box('plain', violet, 0, 1.48, -3.16, w, 0.19, 0.07)
  for (let i = 0; i < Math.floor(w / 2); i++) {
    const x = i * 2 - w / 2 + 1
    k.box('metal', steel, x, 3.59, -2.92, 0.068, 0.99, 0.08)
    k.box('plain', 0x969896, x - 0.985, 0.18, -3.176, 0.02, 3.33, 0.014)
    if (trees) {
      for (let j = 0; j < 5; j++) {
        const h = 0.22 + 0.24 * Math.cos(i * 57.7 + j * 36.1)
        k.box('plain', 0x999d9f, x - 0.8 + j * 0.4, 0.18, -3.16, 0.385, 0.25 + h, 0.06)
      }
      if (i % 3 !== 1) {
        const h = 1.46 + 0.56 * Math.sin(i * 25.8)
        k.box('timber', 0x786457, x, 0.4, -3.107, 0.047, h, 0.035)
        for (let j = 0; j < 3; j++) {
          const y = h - 0.2 + j * 0.43,
            a = 0.86 - j * 0.165
          k.face('plain', [0x348e80, 0xb7b962, 0xd69058, 0x6c97a1][(i + j) % 4], [
            [x - a, y, -3.08 + j * 0.01],
            [x + a, y, -3.08 + j * 0.01],
            [x, y + 0.86, -3.08 + j * 0.01],
          ])
        }
      }
    }
    if (i % 6 === 1) {
      k.box('metal', ink, x, 1.17, -3.01, 3.21, 0.96, 0.18)
      k.sign(
        x,
        1.65,
        -2.91,
        3.11,
        0.87,
        trees ? '明治神宮前   C03' : '渋 谷    Z01',
        trees ? 'Meiji-jingumae 〈Harajuku〉' : 'Shibuya   •   DT01',
        c,
      )
    }
    const post = i % 2 === 0
    k.box(
      'metal',
      post ? 0xd9dcdd : 0xadb4bc,
      x,
      0,
      0,
      1.975,
      post ? 1.33 : 1.15,
      post ? 0.25 : 0.12,
    )
    k.box('plain', c, x, 0.81, 0.14, 1.98, 0.115, 0.07)
    k.box('metal', ink, x, post ? 1.31 : 1.14, 0, 1.98, 0.045, 0.27)
    if (post) {
      k.box('metal', ink, x, 1.09, 0.14, 0.38, 0.11, 0.043)
      k.box('daylight', 0x64eda7, x, 1.11, 0.17, 0.27, 0.063, 0.021)
    } else {
      k.box('metal', ink, x, 0.02, 0.08, 0.039, 1.13, 0.036)
      for (const s of [-1, 1])
        k.box('metal', 0x3d5365, x + s * 0.49, 0.34, 0.072, 0.68, 0.34, 0.049)
    }
  }
  for (const s of [-1, 1]) k.box('plain', ink, s * (w / 2 - 0.04), -1.12, -1.69, 0.08, 6.14, 3.51)
  lamp(k, 0, 4.51, 0.31, w - 0.2, 0.14, 0xf8feff)
}
export function shibuyaTracks(k, r) {
  const span = (r.width - 5) / 2
  for (const s of [-1, 1]) {
    const x = s * (2.5 + span / 2)
    k.at(x, 0, -21.23, 0, () => track(k, span, false))
    k.box('metal', 0x4c535e, x, 4.95, -23, span, 0.19, 3.7, base)
    for (const i of [9, 24]) {
      for (const u of [-1.62, 1.62]) tube(k, ink, s * i + u, 3.6, -18.31, 0.028, 1.39)
      board(
        k,
        s * i,
        3.6,
        -18.31,
        4.51,
        s > 0 ? '半蔵門線   Z01' : '田園都市線   DT01',
        s > 0 ? 'Hanzomon   →   Oshiage' : 'Den-en-toshi   →   Chuo-rinkan',
        violet,
      )
    }
  }
}
function wall(k, x, z, w) {
  k.box('plaster', enamel, x, 0, z, w, 5, 0.19)
  k.box('metal', steel, x, 0, z, w, 0.24, 0.29)
  k.box('plain', jade, x, 1.31, z, w, 0.21, 0.24)
}
export function eastHall(k, r) {
  const d = r.depth,
    w = r.width,
    island = r === chiyoda,
    slide = (w - 5) / 2
  k.box('paving', 0xbcbdb8, 0, -0.18, -d / 2, island ? 7.6 : w, 0.18, d)
  k.box('metal', 0x66717b, 0, 4.98, -d / 2, w + 0.7, 0.21, d, base)
  for (const z of [0, -d]) {
    if (island && z === -d) wall(k, 0, z, w)
    else {
      for (const s of [-1, 1]) wall(k, s * (2.5 + slide / 2), z, slide)
      k.box('metal', ink, 0, 4.08, z, 5, 0.92, 0.17, base)
    }
  }
  for (const s of [-1, 1]) {
    if (island) k.at(3.72 * s, 0, -d / 2, (-s * Math.PI) / 2, () => track(k, d, true))
    else
      k.at((w * s) / 2, 0, -d / 2, (-s * Math.PI) / 2, () => {
        wall(k, 0, 0, d)
        for (let i = 0; i < d / 5 - 1; i++) {
          const x = i * 5 - d / 2 + 3
          k.box('metal', ink, x, 1.45, 0.16, 3.66, 1.58, 0.13)
          k.sign(
            x,
            2.24,
            0.24,
            3.51,
            1.42,
            i % 2 ? '表 参 道' : '原 宿',
            i % 2 ? 'OMOTESANDO • 01' : 'HARAJUKU • 02',
            i % 2 ? 0xff8546 : jade,
          )
          lamp(k, x, 3.17, 0.34, 3.67, 0.16)
        }
      })
    const edge = island ? 2.98 : 0.39
    k.box('plain', gold, s * edge, 0.002, -d / 2, island ? 0.38 : 0.18, 0.021, d)
    for (const dx of [-0.052, 0.052])
      k.box('plain', 0xffdd54, s * edge + dx, 0.023, -d / 2, 0.038, 0.013, d)
    lamp(k, 1.53 * s, 4.69, -d / 2, 0.17, d - 0.37, 0xe8ffff)
  }
  for (let i = 0; i < d; i += 1.2) k.box('metal', 0x414650, 0, 4.85, -i, w, 0.126, 0.08, base)
  for (let j = 3; j < d - 1; j += 14) {
    for (const s of [-1, 1]) tube(k, ink, 1.38 * s, 3.55, -j, 0.034, 1.43)
    board(
      k,
      0,
      3.55,
      -j,
      3.77,
      island ? '②   原宿駅方面   ↑' : '↑   千代田線   C03',
      island ? 'Exit 2   •   Harajuku' : 'Chiyoda Line   •   B2',
      island ? gold : jade,
      '↓    F15   副都心線',
    )
  }
  if (island) {
    k.box('metal', ink, 0, 0, -d + 0.17, 3.72, 3.4, 0.24)
    for (const s of [-1, 1]) {
      k.box('metal', steel, s * 0.83, 0, -d + 0.31, 1.61, 2.47, 0.12)
      k.box('metal', 0x325967, s * 0.83, 0.91, -d + 0.4, 1.22, 1.31, 0.064)
      k.box('daylight', gold, s * 1.78, 0, -d + 0.3, 0.066, 2.65, 0.08)
    }
    k.sign(0, 2.94, -d + 0.31, 3.5, 0.72, '2   出口   Exit', 'Harajuku  /  Street level', gold)
  }
  for (const f of r.items)
    if (f.kind !== 'rail')
      k.at(f.x, 0, f.z, f.turn, () => furniture(k, { ...f, location: ['明治神宮前', 'C03'] }))
}
