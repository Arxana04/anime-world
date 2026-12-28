import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { blocks, landmarks, shops, canopyWidth } from './streets.js'
import { random } from '../../../shared/terrain-math.js'
import { auditorium, ticketWindows } from './cinema.js'
import { riverfront } from './riverfront.js'

const black = 0x172131,
  white = 0xd2c5a6,
  gold = 0xb28a47,
  red = 0xb52720,
  wood = 0x6e3927,
  blue = 0x244557,
  stone = 0x727675
const shell = [0x91867a, 0xa89979, 0x576573, 0xb99981, 0x8c8282, 0x6c6860, 0x947866, 0x4b5363]
const base = { base: true }
const pi = Math.PI

// Emit collisions in the same frame as the mesh. A dry run builds the
// spatial index even on a server without a browser or texture support.
export function district(solid, draw) {
  const parts = new Map(),
    rand = random(9841)
  let k, ox, oz
  function at(x, z, fn) {
    ox = x
    oz = z
    if (!draw) return fn()
    const cell = Math.floor((x + 20) / 44) * 100 + Math.floor((z + 20) / 44)
    if (!parts.has(cell)) parts.set(cell, new Builder())
    k = parts.get(cell)
    k.at(x, 0, z, 0, fn)
  }
  const wall = (x, y, z, w, h, d, c, skin = 'plaster') => {
    solid(ox + x, oz + z, w, d, y + h)
    box(x, y, z, w, h, d, c, skin)
  }
  const box = (x, y, z, w, h, d, c, skin = 'metal', options = base) =>
    k?.box(skin, c, x, y, z, w, h, d, options)
  const lamp = (x, y, z, w, h, d, c = 0xffcb7b) => box(x, y, z, w, h, d, c, 'daylight')
  const sign = (x, y, z, w, h, text, sub = '', c = red, a = 0) =>
    k?.sign(x, y, z, w, h, text, sub, c, a)
  const pillar = (x, y, z, r, h, c, skin = 'metal') =>
    k?.lathe(
      skin,
      c,
      x,
      y,
      z,
      [
        [r, 0],
        [r, h],
        [0, h],
      ],
      8,
    )
  function paper(x, y, z) {
    pillar(x, y + 0.68, z, 0.019, 0.36, black)
    k?.lathe(
      'daylight',
      0xfe4820,
      x,
      y,
      z,
      [
        [0.1, 0],
        [0.25, 0.15],
        [0.265, 0.36],
        [0.22, 0.56],
        [0.11, 0.66],
      ],
      10,
    )
    for (const a of [-0.02, 0.64]) pillar(x, y + a, z, 0.14, 0.067, black)
    for (let i = 0; i < 4; i++) pillar(x, y + 0.19 + i * 0.085, z, 0.266, 0.012, red)
  }
  function machine(x, z) {
    wall(x, 0, z, 1.18, 2.05, 0.83, red, 'metal')
    box(x, 1, z + 0.42, 1.07, 0.92, 0.04, black)
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 3; j++)
        lamp(
          x - 0.43 + i * 0.17,
          1.08 + j * 0.28,
          z + 0.46,
          0.11,
          0.184,
          0.09,
          [0xddd98e, 0x6bd2da, 0xff6630][(i + j) % 3],
        )
    box(x, 0.21, z + 0.43, 0.77, 0.21, 0.06, black)
    lamp(x + 0.33, 0.74, z + 0.46, 0.28, 0.11, 0.045, 0xb7e5b1)
    sign(x - 0.16, 0.72, z + 0.46, 0.64, 0.27, '冷  飲', '', 0x66acca)
  }
  function shopfront(w, d, type) {
    const [jp, en, c] = shops[type]
    for (const s of [-1, 1]) {
      box(s * w * 0.24, 0.42, d / 2 + 0.045, w * 0.461, 2.25, 0.095, blue)
      for (let i = 0; i < 4; i++)
        lamp(
          s * (i + 0.52) * w * 0.115,
          0.57,
          d / 2 + 0.105,
          w * 0.1,
          1.85,
          0.04,
          i === 0 || type % 3 === 0 ? 0xe7bf88 : 0x568393,
        )
      box(s * (w * 0.5 - 0.2), 0, d / 2 + 0.1, 0.29, 3.16, 0.26, black)
    }
    box(0, 2.71, d / 2 + 0.31, w, 0.42, 1.08, c)
    box(0, 3.18, d / 2 + 0.12, w - 0.43, 1.26, 0.22, black)
    sign(0, 3.81, d / 2 + 0.245, Math.min(w - 0.48, 7.2), 1.21, jp, en, c)
    for (let i = -3; i <= 3; i++) lamp(i * w * 0.126, 2.68, d / 2 + 0.73, 0.55, 0.043, 0.11)
    for (let i = 0; i < 4; i++)
      box((i - 1.5) * 0.61, 1.91, d / 2 + 0.19, 0.577, 0.77, 0.045, c, 'cloth')
  }
  function upper(w, d, n, type, tint, lux = false) {
    const h = n * 3.25
    box(0, 4.5, 0, w, h, d, tint, 'plaster')
    for (let side = 0; side < 4; side++) {
      const width = side % 2 ? d : w,
        v = (side % 2 ? w : d) * 0.5
      k?.at(0, 0, 0, (side * pi) / 2, () => {
        const b = Math.floor(width / (lux ? 2.43 : 3.32))
        for (let j = 0; j < n; j++) {
          const y = 5.08 + j * 3.25
          box(0, y, v + 0.045, width - 0.45, 2.22, 0.13, black)
          for (let i = 0; i < b; i++) {
            const x = ((i + 0.5 - b / 2) * (width - 0.55)) / b
            const light = rand() < 0.33
            box(
              x,
              y + 0.1,
              v + 0.119,
              (width - 0.55) / b - 0.16,
              1.97,
              0.042,
              light ? (rand() < 0.7 ? 0xf3ba72 : 0xb4dae0) : blue,
              light ? 'daylight' : 'metal',
            )
            if (lux) {
              box(x, y + 0.12, v + 0.17, 0.057, 1.95, 0.066, black)
              if (light) box(x, y + 1.66, v + 0.18, (width - 0.6) / b - 0.16, 0.42, 0.048, stone)
            }
          }
          if (type === 'housing' && side === 0) {
            box(0, y - 0.32, v + 0.53, width, 0.19, 1.28, white)
            box(0, y - 0.18, v + 1.1, width, 0.92, 0.1, tint)
            box(0, y + 0.76, v + 1.1, width, 0.052, 0.083, black)
            for (const a of [-1, 1])
              box(a * width * 0.245, y - 0.25, v + 0.51, 0.12, 2.83, 1.27, stone)
          } else box(0, y - 0.19, v + 0.095, width, 0.11, 0.28, stone)
        }
        if (lux)
          for (const s of [-1, 1]) {
            box(s * (width * 0.5 - 0.58), 4.5, v + 0.22, 0.85, h + 0.54, 0.5, tint, 'ashlar')
            box(s * (width * 0.5 - 0.58), 4.5, v + 0.48, 0.035, h + 0.4, 0.03, gold)
          }
      })
    }
    box(0, h + 4.5, 0, w + 0.65, 0.45, d + 0.66, stone)
    box(w * 0.2, h + 4.95, -d * 0.14, w * 0.35, 2.01, d * 0.29, stone)
    box(-w * 0.27, h + 4.95, 1, 0.1, lux ? 6 : 3, 0.1, black)
    lamp(-w * 0.27, h + (lux ? 10.95 : 7.95), 1, 0.23, 0.24, 0.23, 0xff3615)
    if (lux) for (let i = 0; i < 3; i++) box(-w * 0.27, h + 7 + i, 1, 1.45, 0.042, 0.07, black)
  }
  // Buildings away from the named locations have solid service entrances.
  for (const [x, z, w, d, n, style, dir, type] of blocks())
    at(x, z, () => {
      wall(0, 0, 0, w, 4.5, d, shell[type])
      solid(x, z, w, d, 4.5 + n * 3.25)
      if (!draw) return
      upper(w, d, n, style, shell[type])
      k.at(0, 0, 0, dir === 1 ? 0 : pi, () => {
        if (style === 'shops') {
          shopfront(w, d, type)
          const [jp, , stripe] = shops[type]
          box(-w * 0.41, 4.62, d / 2 + 0.36, 1.54, 6, 0.68, black)
          const glyphs = jp.replaceAll(' ', '')
          for (let j = 0; j < glyphs.length; j++)
            sign(-w * 0.41, 9.8 - j * 1.43, d / 2 + 0.724, 1.41, 1.43, glyphs[j], '', stripe)
        } else {
          const width = style === 'housing' ? 2.5 : 7
          box(0, 0, d / 2 + 0.045, width, 3.22, 0.12, stone)
          for (let i = 0; i < 11; i++)
            box(0, 0.13 + i * 0.275, d / 2 + 0.124, width, 0.04, 0.049, black)
          box(0, 3.25, d / 2 + 0.5, width + 0.88, 0.21, 1.43, black)
          for (const s of [-1, 1])
            lamp(s * (width * 0.5 + 0.35), 2.84, d / 2 + 0.13, 0.29, 0.32, 0.23)
        }
      })
    })
  function seat(x, z, c) {
    wall(x, 0.04, z, 1.05, 0.42, 0.93, c, 'cloth')
    solid(ox + x, oz + z + 0.39, 1.04, 0.16, 1)
    box(x, 0.43, z + 0.39, 1.04, 0.57, 0.16, c, 'cloth')
    for (const s of [-1, 1]) box(x + s * 0.47, 0.4, z, 0.1, 0.29, 0.88, wood, 'timber')
  }
  function counter(x, z, w = 2.6) {
    wall(x, 0.01, z, w, 0.91, 1.02, wood, 'timber')
    box(x, 0.92, z, w + 0.14, 0.09, 1.1, white, 'paving')
    for (let i = 0; i < 3; i++)
      box(x - 0.5 + i * 0.034, 1.02 + i * 0.025, z, 0.48, 0.025, 0.31, white)
    box(x + 0.56, 1.02, z, 0.66, 0.52, 0.53, stone)
    box(x + 0.56, 1.09, z + 0.275, 0.56, 0.36, 0.038, black)
    lamp(x + 0.56, 1.12, z + 0.299, 0.47, 0.3, 0.013, 0x79a9b1)
  }
  function bed(x, z, medical) {
    wall(x, 0.01, z, 2.08, 0.48, 3.54, medical ? white : wood)
    box(x, 0.5, z, 2.03, 0.21, 3.4, white, 'cloth')
    box(x, 0.72, z + 0.44, 2.07, 0.102, 2.38, medical ? 0x9ebfc2 : 0x997253, 'cloth')
    box(x, 0.71, z - 1.19, 1.38, 0.19, 0.71, 0xf1dfcb, 'cloth')
    box(x, 0.48, z - 1.74, 2.05, 0.69, 0.13, stone)
    if (medical) {
      pillar(x + 1.13, 0, z - 1.05, 0.034, 2.3, stone)
      lamp(x + 1.13, 1.6, z - 1.05, 0.18, 0.42, 0.105, 0xbabf9d)
    }
  }
  function interior(type, w, d) {
    const front = d / 2,
      back = -front + 0.43
    const old = ['flat', 'cafe', 'warehouse', 'hotel'].includes(type)
    box(0, 0.009, 0, w - 0.25, 0.02, d - 0.25, old ? 0x744838 : 0x858889, old ? 'timber' : 'paving')
    for (let i = -1; i <= 1; i++)
      for (const s of [-1, 1]) {
        const x = s * w * 0.24,
          z = i * d * 0.3
        box(x, 4.32, z, 3.22, 0.17, 0.57, black)
        lamp(x, 4.299, z, 3, 0.058, 0.39, old ? 0xffb952 : 0xc8e2d9)
      }
    for (const s of [-1, 1]) {
      box(s * (w / 2 - 0.45), 0, 0, 0.25, 0.19, d, black)
      if (type === 'cinema') continue
      for (let j = -2; j <= 2; j++) {
        const x = s * (w / 2 - 0.37),
          z = j * d * 0.176
        box(x, 0.88, z, 0.11, 2.02, 2.72, black)
        lamp(x - s * 0.08, 0.97, z, 0.08, 1.84, 2.42, old ? 0xdf9959 : 0x608892)
        box(x - s * 0.16, 0.96, z, 0.12, 1.9, 0.051, black)
      }
    }
    if (type === 'bureau') {
      box(0, 0.035, 0, 3.02, 0.016, 18, 0x33444c, 'cloth')
      for (const s of [-1, 1]) {
        box(s * 1.4, 0.054, 0, 0.044, 0.012, 18, gold)
        for (let j = -2; j <= 2; j++) {
          box(s * 1.85, 3.58, j * 3.8, 0.042, 0.98, 0.062, black)
          box(s * 2.66, 3.1, j * 3.8, 1.83, 0.65, 0.09, black)
          sign(
            s * 2.66,
            3.41,
            j * 3.8 + 0.056,
            1.76,
            0.57,
            s < 0 ? '記 録 係' : '対 魔 課',
            s < 0 ? 'ARCHIVES' : 'DIVISION 04',
            s < 0 ? gold : red,
          )
        }
      }
      for (const s of [-1, 1]) {
        for (const a of [4, 9])
          for (const z of [-6, -1.5, 3.5]) {
            counter(s * a, z)
            seat(s * a, z + 1.31, blue)
          }
        for (let i = 0; i < 6; i++) {
          const x = s * (3.32 + i * 1.66)
          wall(x, 0, back + 0.44, 1.58, 2.74, 0.87, stone, 'metal')
          for (let j = 0; j < 5; j++) {
            box(x, 0.15 + 0.49 * j, back + 0.9, 1.44, 0.43, 0.045, 0x47545a)
            box(x, 0.31 + 0.49 * j, back + 0.95, 0.36, 0.09, 0.053, white)
          }
        }
      }
      sign(0, 2.2, back + 0.05, 5, 0.98, '極 秘    /   04', 'SPECIAL DIVISION   •   DISPATCH', gold)
    } else if (type === 'cafe') {
      for (let i = -1; i <= 1; i++) {
        const z = i * 4.8
        wall(-4.8, 0.01, z, 1.72, 0.81, 1.38, wood, 'timber')
        for (const s of [-1, 1]) {
          wall(-4.8, 0, z + s * 1.39, 2.45, 0.48, 0.91, 0x612429, 'cloth')
          box(-4.8, 0.43, z + s * 1.74, 2.46, 0.86, 0.24, 0x7e3832, 'cloth')
          pillar(-4.8 + s * 0.47, 0.82, z, 0.098, 0.18, white)
        }
        pillar(-4.8, 2.84, z, 0.018, 1.66, black)
        k?.lathe(
          'daylight',
          0xfba449,
          -4.8,
          2.54,
          z,
          [
            [0.42, 0],
            [0.16, 0.32],
          ],
          12,
        )
      }
      wall(4, 0.01, 0, 1.25, 1.1, 12, wood, 'timber')
      box(4, 1.1, 0, 1.45, 0.12, 12.13, 0xb47e44, 'timber')
      for (let i = -3; i <= 3; i++) {
        const z = i * 1.57
        solid(ox + 2.63, oz + z, 0.8, 0.8, 0.85)
        pillar(2.63, 0, z, 0.11, 0.74, black)
        pillar(2.63, 0.74, z, 0.39, 0.115, 0x9e4530, 'cloth')
        pillar(2.63, 0, z, 0.29, 0.061, black)
        pillar(2.63, 0.66, z, 0.21, 0.078, gold)
        box(3.84, 1.221, z, 0.69, 0.012, 1.08, 0x493a38, 'cloth')
        pillar(3.78, 1.235, z, 0.157, 0.023, white)
        pillar(3.78, 1.258, z, 0.104, 0.155, white)
        pillar(3.78, 1.413, z, 0.09, 0.005, 0x39201b)
        box(3.78, 1.31, z + 0.117, 0.051, 0.063, 0.099, white)
        if (i % 2 === 0) {
          box(4.4, 1.23, z, 0.31, 0.37, 0.13, black)
          box(4.318, 1.27, z + 0.075, 0.09, 0.23, 0.032, gold)
          pillar(4.4, 1.6, z, 0.104, 0.19, red)
        }
        for (let j = 0; j < 3; j++) {
          box(7.77, 1 + j * 0.63, z, 1.28, 0.1, 1.58, wood, 'timber')
          for (let q = 0; q < 4; q++)
            pillar(
              7.46,
              1.1 + j * 0.63,
              z - 0.6 + q * 0.38,
              0.115,
              0.36 + 0.05 * q,
              [0x87512d, 0x367062, 0xa87323][j],
            )
        }
      }
      for (let i = -2; i <= 2; i++) {
        const z = i * 2.4
        pillar(3.93, 2.85, z, 0.022, 1.65, black)
        k?.lathe(
          'metal',
          0x38433e,
          3.93,
          2.53,
          z,
          [
            [0.47, 0],
            [0.14, 0.33],
            [0, 0.33],
          ],
          16,
        )
        lamp(3.93, 2.47, z, 0.28, 0.12, 0.25, 0xffc579)
      }
      for (const s of [-1, 1]) {
        box(2.94 * s, 0, back + 0.09, 0.12, 4.48, 0.13, gold)
        box(1.43 * s, 0.19, back + 0.09, 2.78, 0.9, 0.13, wood, 'timber')
        box(1.43 * s, 3.21, back + 0.09, 2.78, 0.075, 0.13, gold)
      }
      sign(0, 2.28, back, 5, 1.25, '青 時 間', 'SIPHON COFFEE    •    ¥350', gold)
    } else if (type === 'ward' || type === 'flat') {
      for (const s of [-1, 1]) for (const z of [-5, 2]) bed(s * 7, z, type === 'ward')
      if (type === 'flat') {
        counter(-3.6, -6, 3.7)
        seat(3, -1, 0x674a38)
        wall(3, 0.01, -4, 2.8, 0.45, 1.37, wood, 'timber')
        wall(3, 0.01, -7, 2.2, 0.81, 0.79, wood)
        box(3, 0.82, -7, 1.24, 0.94, 0.91, black)
        lamp(3, 0.93, -6.53, 1, 0.69, 0.03, 0x688c88)
        for (let j = 0; j < 5; j++)
          box(-3, 0.04 + j * 0.11, -2, 0.6, 0.11, 0.47, j % 2 ? red : gold)
      } else {
        sign(0, 2.1, back, 4, 1, '安 静', 'OBSERVATION WARD', 0x4ec7bc)
        for (const s of [-1, 1]) {
          box(6.8 * s, 1.17, back, 8, 0.16, 0.12, 0x29616f)
          wall(4.33 * s, 0, back + 0.41, 3.6, 0.92, 0.97, 0x55868b)
          for (let j = 0; j < 5; j++) {
            box(4.33 * s + (j - 2) * 0.69, 0.09, back + 0.92, 0.63, 0.72, 0.068, white)
            box(4.33 * s + (j - 2) * 0.69, 0.71, back + 0.97, 0.23, 0.06, 0.037, black)
          }
          for (const z of [-5, 2]) {
            box(7 * s, 3.96, z, 5.86, 0.11, 0.08, stone)
            for (let j = 0; j < 14; j++)
              box(
                9.12 * s,
                1.01,
                z - 2.01 + j * 0.3,
                0.21,
                2.96,
                0.32,
                j % 2 ? 0x80a9aa : 0xa4bab6,
                'cloth',
              )
            solid(ox + 9.12 * s, oz + z, 0.21, 4.32, 4)
          }
        }
      }
    } else if (type === 'cinema') {
      auditorium({ wall, box, lamp, sign, pillar, seat, kit: k }, back, w)
    } else if (type === 'hotel') {
      box(0, 0.032, 0, 3.8, 0.024, d - 1, 0x642232, 'cloth')
      for (const s of [-1, 1]) {
        wall(s * 6.5, 0.01, 0, 8.5, 4.54, d, wood, 'timber')
        box(s * 1.69, 0.056, 0, 0.07, 0.024, d - 1, gold)
        for (let j = -2; j <= 2; j++) {
          const z = j * 3.72
          box(s * 2.23, 0, z, 0.13, 3, 1.87, black)
          box(s * 2.16, 0, z, 0.06, 2.91, 1.65, 0x7f412d, 'timber')
          pillar(s * 2.04, 1.14, z + 0.65, 0.076, 0.1, gold)
          sign(s * 2.1, 2.29, z, 1.14, 0.37, '808', '', gold, (-s * pi) / 2)
          lamp(s * 2.1, 2.34, z - 1.27, 0.24, 0.45, 0.26)
        }
      }
      for (let i = -2; i <= 2; i++) lamp(0, 4.32, i * 3.72, 0.65, 0.19, 1.32)
      sign(0, 2, back, 3.52, 0.84, '↑   8 F', 'FLOOR EIGHT   /   EXIT', red)
    } else if (type === 'school') {
      for (const s of [-1, 1])
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 4; j++) {
            const x = s * (2 + i * 3.1),
              z = -4.68 + j * 3.26
            wall(x, 0, z, 1.62, 0.78, 0.95, wood, 'timber')
            seat(x, z + 1.1, stone)
          }
      box(0, 0.85, back, 14, 2.42, 0.21, 0x234840)
      for (let i = -3; i <= 3; i++) box(i * 0.46, 0.82, back + 0.143, 0.19, 0.04, 0.05, white)
    } else if (type === 'station') {
      for (const s of [-1, 1]) {
        for (let i = 0; i < 3; i++) machine(s * (7 + i * 1.45), -7.8)
        for (let j = 0; j < 4; j++) {
          const x = s * (1.72 + j * 2.01)
          wall(x, 0, 0, 0.54, 1.04, 2.86, stone, 'metal')
          lamp(x, 1.04, 0.82, 0.36, 0.05, 0.38, 0x65cb91)
        }
      }
      sign(0, 2.44, back, 6, 1, '急 行   京 都', 'SHRINE EXPRESS   /   3', 0x5eb7ac)
    } else {
      for (const s of [-1, 1])
        for (let i = 0; i < 4; i++)
          for (let j = 0; j < 5; j++) {
            const x = s * (3 + i * 2.55),
              z = j * 4 - 8
            const height = 1.44 + ((j * 7 + i) % 3)
            wall(x, 0, z, 2.33, height, 2.67, wood, 'timber')
            for (const a of [-1, 1]) box(x + a * 0.87, 0, z, 0.18, height + 0.04, 2.72, black)
          }
      box(0, 0, back, 3.1, 3.6, 0.19, black)
      for (const s of [-1, 1])
        for (let i = 0; i < 4; i++) {
          box(s * 1.39, 0, -9 + i * 5.6, 0.22, 4.6, 0.21, black)
          lamp(s * 1.39, 1.6, -9 + i * 5.6 + 0.12, 0.12, 0.92, 0.09, 0xeb2917)
          solid(ox + s * 1.39, oz - 9 + i * 5.6, 0.22, 0.21, 4.6)
        }
      lamp(0, 0.1, back + 0.1, 0.05, 3.41, 0.04, 0xff3636)
    }
  }
  for (const [x, z, type, jp, en, w, d, n] of landmarks)
    at(x, z, () => {
      const front = d / 2,
        color = type === 'cafe' || type === 'hotel' ? wood : type === 'warehouse' ? stone : white
      // Stop plaster below the office windows on the river elevation.
      solid(ox, oz - front, w, 0.46, 4.55 + n * 3.25)
      box(0, 0, -front, w, 4.5, 0.46, color, 'plaster')
      for (const s of [-1, 1]) {
        // High ceilings and complete wall collision up to the residential floors.
        solid(ox + s * (w / 2 - 0.15), oz, 0.42, d, 4.55 + n * 3.25)
        box(s * (w / 2 - 0.15), 0, 0, 0.42, 4.5, d, color, 'plaster')
        wall(s * (w / 4 + 0.82), 0, front, w / 2 - 1.64, 4.5, 0.42, color)
        const count = Math.floor((w / 2 - 2) / 2)
        for (let i = 0; i < count; i++) {
          const x = s * (2.86 + i * 2.03)
          box(x, 0.6, front + 0.22, 1.97, 2.36, 0.18, black)
          lamp(x, 0.75, front + 0.33, 1.74, 2.04, 0.041, type === 'cafe' ? 0xffb65e : 0x91afb2)
          box(x, 0.75, front + 0.4, 0.06, 2.04, 0.116, black)
          box(x, 2.35, front + 0.4, 1.79, 0.084, 0.116, black)
          if (type === 'cafe') {
            box(x, 3.28, front + 0.47, 0.057, 0.06, 0.85, black)
            paper(x, 2.26, front + 0.8)
          }
        }
        box(s * 1.63, 0, front, 0.18, 3.35, 0.78, black)
        solid(ox + s * 1.54, oz + front - 0.7, 0.097, 1.29, 3.12)
        box(s * 1.54, 0, front - 0.7, 0.097, 3.12, 1.29, wood, 'timber')
        pillar(s * 1.39, 0.98, front - 1.11, 0.04, 0.47, gold)
      }
      const canopy = canopyWidth(type, w)
      box(0, 3.25, front + 0.77, canopy, 0.35, 2.86, black)
      lamp(0, 3.21, front + 2.08, canopy - 0.15, 0.05, 0.14)
      box(0, 3.54, front + 1.97, 10.4, 1.12, 0.55, black)
      sign(
        0,
        4.09,
        front + 2.27,
        9.86,
        1.04,
        jp,
        en,
        type === 'bureau' ? gold : type === 'ward' ? 0x47c5d1 : red,
      )
      for (const s of [-1, 1]) {
        box(4.86 * s, 4.1, front + 1.11, 0.11, 0.21, 1.94, black)
        box(1.75 * s, 0, front + 0.47, 0.08, 3.18, 0.17, gold)
        lamp(1.77 * s, 0.16, front + 0.58, 0.05, 2.88, 0.04, type === 'cafe' ? 0xf48936 : 0xffdeae)
        for (let j = 0; j < 3; j++) box(1.51 * s, 0.19 + j * 1.27, front, 0.09, 0.16, 0.08, gold)
        solid(ox + 2.65 * s, oz + front + 0.43, 1.12, 0.46, 2.13)
        box(2.65 * s, 0.18, front + 0.56, 1.12, 1.95, 0.09, black)
        box(
          2.65 * s,
          0.29,
          front + 0.62,
          0.972,
          1.73,
          0.047,
          s === 1 ? 0xdec7a1 : 0xccae8e,
          'cloth',
        )
        const notice = {
          cinema: ['本日上映', '21:40   •   FINAL'],
          bureau: ['警 告', 'ACCESS  /  04'],
          ward: ['救 急', '24 HOUR'],
          school: ['放 課 後', 'CLUBS  /  16:00'],
          station: ['時 刻 表', 'TRACK   03'],
          warehouse: ['危 険', 'KEEP OUT'],
          flat: ['入 居', 'NO. 103'],
          hotel: ['八 階', 'VACANCY'],
          cafe: ['珈 琲', 'HOUSE  /  350'],
        }[type]
        sign(2.65 * s, 1.67, front + 0.66, 0.91, 0.55, ...notice, s === 1 ? red : gold)
        for (let j = 0; j < 9; j++)
          box(
            2.65 * s,
            0.45 + j * 0.096,
            front + 0.654,
            0.61 + (j % 3) * 0.07,
            0.024,
            0.02,
            j % 3 ? black : red,
          )
        box(s * 0.7125, 0.04, front + 0.16, 1.425, 0.04, 1.36, black)
        for (let j = 0; j < 6; j++)
          box(s * 0.67, 0.084, front - 0.32 + j * 0.18, 1.34, 0.013, 0.053, stone)
      }
      if (type === 'cafe') {
        for (const s of [-1, 1])
          for (let j = 0; j < 8; j++) {
            const u = s * (2 + j * 0.87)
            box(u, 2.88, front + 1.12, 0.86, 0.12, 1.89, j % 2 ? 0xefc9a5 : 0x892622, 'cloth', {
              base: true,
              rx: 0.27,
            })
            box(u, 2.42, front + 1.97, 0.86, 0.29, 0.09, j % 2 ? 0xefc9a5 : 0x892622, 'cloth')
          }
      } else if (type === 'station') {
        for (const s of [-1, 1]) {
          wall(s * 4.81, 0, front + 1.8, 0.49, 3.39, 0.49, 0x345456, 'metal')
          for (let j = 0; j < 4; j++)
            box(s * (5.9 + 1.87 * j), 0, front + 0.38, 0.14, 3.37, 0.17, stone)
          box(s * 9, 3.32, front + 1.38, 8, 0.18, 2.89, 0x396964)
          sign(
            s * 8.34,
            2.49,
            front + 1.5,
            4.2,
            0.76,
            s === 1 ? '→   南 口' : '←   北 口',
            s === 1 ? 'EXIT   /   SOUTH' : 'NORTH    /    BUS',
            0x60db9c,
          )
          for (const v of [-1, 1]) box(s * 8.34 + v, 2.79, front + 1.5, 0.054, 0.63, 0.06, black)
        }
      } else if (type === 'warehouse') {
        // The quay's cargo shutter is closed. The south personnel door
        // admits the player to the transfer point on the other side.
        const rear = -front - 0.25
        box(0, 0, rear, 9.56, 4.42, 0.12, black)
        for (let j = 0; j < 16; j++)
          box(0, 0.04 + j * 0.24, rear - 0.09, 8.56, 0.213, 0.083, 0x414958)
        box(0, 4.12, rear - 0.61, 11.8, 0.22, 1.54, red)
        box(0, 4.33, rear - 1.28, 7.89, 1.54, 0.18, black)
        sign(0, 5.1, rear - 1.39, 7.6, 1.45, '第 三 倉 庫', 'DEPOT    03    /    CARGO', red, pi)
        for (const s of [-1, 1]) {
          box(s * 9.36, 1.52, rear, 7.06, 1.92, 0.17, black)
          for (let j = 0; j < 6; j++) {
            lamp(
              s * (6.56 + 1.12 * j),
              1.72,
              rear - 0.106,
              0.96,
              1.53,
              0.074,
              j % 3 ? 0x345164 : 0xaf6231,
            )
            box(s * 4.54, 0.21 + j * 0.56, rear - 0.09, 0.32, 0.22, 0.11, gold, 'metal', {
              base: true,
              rz: s * 0.36,
            })
          }
          lamp(s * 3.79, 4.01, rear - 0.94, 1.62, 0.11, 0.32)
          wall(s * 4.54, 0, rear - 1.28, 0.46, 1.23, 0.46, black, 'metal')
          for (const y of [0.45, 0.94]) box(s * 4.54, y, rear - 1.28, 0.47, 0.17, 0.47, gold)
        }
        for (const s of [-1, 1])
          for (let j = 0; j < 18; j++)
            box(s * (3.45 + j * 0.58), 0.07, front + 0.54, 0.37, 3.4, 0.16, stone)
      }

      if (type === 'cinema') ticketWindows({ wall, box, sign, lamp }, front)
      upper(w, d, n, type === 'flat' ? 'housing' : type, color, true)
      if (type === 'bureau') {
        for (let i = -2; i <= 2; i++)
          for (const s of [-1, 1])
            box(s * (8.3 + i * 2.46), 4.46, front + 0.62, 0.43, 29.5, 0.67, white, 'ashlar')
        box(0, 13.3, front + 0.67, 4.55, 4.55, 0.62, black)
        for (let j = 0; j < 8; j++) {
          const a = (j * pi) / 4
          box(
            1.33 * Math.sin(a),
            15.63 + 1.33 * Math.cos(a),
            front + 1.04,
            0.23,
            1.3,
            0.18,
            gold,
            'metal',
            { rz: -a, base: true },
          )
        }
        sign(0, 7.8, front + 1.19, 6.5, 2.23, '公安対魔特異課', 'TOKYO    /    BUREAU   04', gold)
        for (const s of [-1, 1]) {
          wall(5 * s, 0, front + 2.23, 0.84, 3.26, 0.84, stone, 'ashlar')
          lamp(5 * s, 1.3, front + 2.67, 0.55, 1.58, 0.086)
        }
      }
      if (type === 'ward') {
        for (const [w, h] of [
          [4.32, 1.19],
          [1.18, 4.38],
        ])
          lamp(0, 13 - h / 2, front + 0.61, w, h, 0.73, 0xec2517)
      }
      if (type === 'cinema' || type === 'hotel') {
        const txt = type === 'cinema' ? '映画館' : 'ホテル八'
        box(w / 2 - 1.86, 4.48, front + 0.97, 2.4, txt.length * 2.24, 1.57, red)
        for (let j = 0; j < txt.length; j++)
          sign(
            w / 2 - 1.86,
            5.59 + (txt.length - 1 - j) * 2.24,
            front + 1.78,
            2.24,
            2.2,
            txt[j],
            '',
            red,
          )
        const bulbs = Math.floor((canopy - 0.36) / 1.08)
        for (let j = -bulbs; j <= bulbs; j++) lamp(j * 0.54, 3.36, front + 2.22, 0.102, 0.12, 0.078)
      }
      interior(type, w, d)
    })
  for (const s of [-1, 1])
    for (let i = -2; i <= 2; i++)
      at(44 + s * 8, i * 6.32, () => {
        solid(ox - s * 5.38, oz, 0.55, 5.8, 2.55)
        wall(0, 0, 0, 10.22, 7.72 + (i % 2) * 2, 6.28, wood, 'timber')
        k?.at(0, 0, 0, (-s * pi) / 2, () => {
          shopfront(6.27, 10.22, (i + 3 + (s === 1 ? 2 : 0)) % shops.length)
          for (let j = -1; j <= 1; j++) paper(j * 1.76, 1.83, 5.97)
          for (let i = -7; i <= 7; i++) box(i * 0.36, 0.46, 5.34, 0.035, 1.97, 0.12, black)
          box(0, 0.11, 5.42, 5.79, 0.53, 0.31, wood, 'timber')
          for (const a of [-1, 1]) {
            box(2.63 * a, 0, 5.34, 0.164, 2.71, 0.37, black)
            box(2.13 * a, 0.21, 5.59, 0.69, 1.84, 0.16, white)
            sign(2.13 * a, 1.57, 5.7, 0.61, 0.55, '本日', 'OPEN', red)
            for (let j = 0; j < 8; j++)
              box(2.13 * a, 0.42 + j * 0.091, 5.7, 0.47, 0.023, 0.044, wood)
          }
          for (let j = 0; j < 11; j++)
            box((j - 5) * 0.51, 2.71, 5.74, 0.38, 0.08, 0.74, j % 2 ? white : red)

          box(0, 4.57, 5.47, 6.22, 0.14, 1.57, stone)
          box(0, 5.03, 5.16, 5.47, 1.68, 0.24, blue)
          for (let j = -3; j <= 3; j++) box(0.75 * j, 5.06, 5.32, 0.066, 1.56, 0.09, black)
        })
      })
  at(44, 0, () => {
    for (let i = -2; i <= 2; i++) {
      box(0, 5.1, i * 6.32, 6.66, 0.042, 0.042, black)
      for (let j = -2; j <= 2; j++) paper(j, 4.11, i * 6.32)
    }
    for (const s of [-1, 1]) {
      wall(s * 2.71, 0, 15.9, 0.34, 4.3, 0.34, black, 'metal')
      lamp(s * 2.71, 0.4, 16.11, 0.092, 3.34, 0.05, 0xff3820)
    }
    box(0, 3.41, 15.92, 6.23, 1.24, 0.41, black)
    sign(0, 4.03, 16.16, 5.85, 1.14, '赤 提 灯 横 丁', 'LANTERN ALLEY', red)
  })
  for (let i = -3; i <= 3; i++)
    for (let j = -2; j <= 2; j++)
      at(44 * i + 19, 44 * j + 19, () => {
        wall(0, 0, 0, 0.28, 8.71, 0.28, stone)
        for (const y of [7.4, 8.28]) box(0, y, 0, 0.127, 0.116, 2.86, black)
        for (const s of [-1, 1]) pillar(0, 8.34, s * 1.22, 0.087, 0.22, white)
        box(1.03, 5.7, 0, 2.31, 0.12, 0.14, stone)
        lamp(1.93, 5.56, 0, 1.34, 0.15, 0.37, 0xffdfa6)
        if (i < 3)
          for (const s of [-1, 1])
            for (let m = 0; m < 8; m++) {
              const y = (t) => 8.47 - Math.sin((t * pi) / 8) * 1.25
              const rise = y(m + 1) - y(m)
              box(
                (m + 0.5) * 5.5,
                (y(m + 1) + y(m)) / 2,
                s * 1.22,
                Math.hypot(5.5, rise),
                0.026,
                0.025,
                black,
                'metal',
                { rz: Math.atan2(rise, 5.5), base: true },
              )
            }
        if (j <= 1) {
          for (let l = -3; l <= 3; l++) box(3 + 0.73 * l, 0.013, -2, 0.42, 0.012, 2.73, white)
          box(3, 0.012, 14, 0.113, 0.018, 6, 0xc5ac65)
        }
      })
  for (const s of [-1, 1]) at(44 * s + 14, 12, () => machine(0, 0))
  riverfront({ at, wall, box, sign, lamp, pillar, paper, solid, draw, getKit: () => k })
  return parts
}
