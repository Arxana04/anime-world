import * as T from 'three/webgpu'
const cream = 0xfff4dc,
  red = 0xd94832,
  marine = 0x1f5474,
  teak = 0xa7683f
const bottom = { base: true }
export const pier = { x: 185, z: 184, width: 3.6, length: 20, top: 2.42, base: 2.03 }
export const moorings = [0.42, 4.2, 8.2, 12.2, 16.2, 19.58]
export const overPier = (x, z) =>
  Math.abs(x - pier.x) < pier.width / 2 && z >= pier.z && z <= pier.z + pier.length

export function jetty(k) {
  const n = 50,
    step = pier.length / n,
    half = pier.width / 2
  for (let i = 0; i < n; i++) {
    const z = (i + 0.5) * step
    k.box(
      'timber',
      [0xb97b52, 0xca9266, 0xc88958, 0xb2754f][i % 4],
      0,
      -0.14,
      z,
      pier.width,
      0.14,
      step - 0.012,
      bottom,
    )
    for (const s of [-1, 1]) k.box('metal', marine, s * 1.04, 0, z, 0.062, 0.012, 0.062)
  }
  for (const s of [-1, 1]) {
    k.box(
      'timber',
      0x603920,
      s * 1.04,
      pier.base - pier.top,
      pier.length / 2,
      0.26,
      pier.top - pier.base - 0.14,
      pier.length,
      bottom,
    )
    for (const z of moorings) {
      const x = s * (half - 0.17)
      k.lathe(
        'timber',
        teak,
        x,
        0,
        z,
        [
          [0.168, -10.8],
          [0.168, 0.91],
          [0.14, 0.97],
          [0, 0.97],
        ],
        12,
      )
      for (let j = 0; j < 3; j++)
        k.lathe(
          'metal',
          j === 0 ? red : cream,
          x,
          0.52 + j * 0.116,
          z,
          [
            [0.166, 0],
            [0.184, 0.02],
            [0.184, 0.1],
            [0.166, 0.116],
          ],
          12,
        )
      k.box('metal', marine, x, -0.39, z, 0.36, 0.25, 0.36, bottom)
      if (z === moorings.at(-1)) {
        k.lathe(
          'metal',
          marine,
          x,
          0.88,
          z,
          [
            [0.18, 0],
            [0.22, 0.06],
            [0.22, 0.16],
            [0, 0.16],
          ],
          12,
        )
        k.lathe(
          'daylight',
          s < 0 ? 0xff523a : 0x25ffaa,
          x,
          1.04,
          z,
          [
            [0.15, 0],
            [0.15, 0.25],
            [0, 0.25],
          ],
          12,
        )
        k.lathe(
          'metal',
          marine,
          x,
          1.29,
          z,
          [
            [0.19, 0],
            [0.03, 0.13],
            [0, 0.13],
          ],
          12,
        )
      }
    }
    // Rings are hooked to the end posts and face down the pier.
    k.box('metal', marine, 1.63 * s, 0.61, 19.37, 0.087, 0.25, 0.26, bottom)
    for (let i = 0; i < 8; i++)
      k.shape(
        'cloth',
        i % 2 ? cream : red,
        new T.TorusGeometry(0.32, 0.083, 8, 6, Math.PI / 4),
        1.63 * s,
        0.46,
        19.29,
        [1, 1, 1],
        [0, 0, (i * Math.PI) / 4],
      )
  }
}

export function islandTrim(k) {
  // Inset slatted shutters and continuous plinth on either side of the door.
  for (const side of [-1, 1]) {
    k.box('timber', cream, side * 2.6, 0.08, 3.044, 2.8, 0.19, 0.14)
    k.box('timber', cream, side * 2.45, 1.04, 3.141, 2.61, 0.12, 0.33, bottom)
    for (const s of [-1, 1]) {
      const x = side * 2.46 + s * 1.024
      k.box('timber', marine, x, 1.16, 3.054, 0.433, 1.33, 0.115)
      for (let n = 0; n < 7; n++)
        k.box('timber', 0x3d92a7, x, 1.25 + n * 0.16, 3.123, 0.341, 0.082, 0.07, bottom)
    }
    k.box('timber', cream, side * 1.14, 0, 3.21, 0.19, 2.89, 0.22)
    k.box('metal', marine, side * 1.57, 2.55, 3.17, 0.33, 0.09, 0.35, bottom)
    k.box('daylight', 0xffd47a, side * 1.57, 2.64, 3.17, 0.205, 0.25, 0.21)
  }
  // A transverse ridge sits in the main tile slope.
  k.box('plaster', 0xffaaa2, 0, 4.36, 1.84, 2.12, 1.27, 2.06)
  k.gable('tile', red, 0, 5.63, 1.84, 2.19, 2.12, 0.77, {
    yaw: Math.PI / 2,
    wall: 0xffaaa2,
    trim: cream,
    end: 0.22,
    eave: 0.17,
    thick: 0.108,
  })
  k.box('timber', cream, 0, 4.48, 2.89, 1.42, 0.98, 0.123)
  k.box('metal', marine, 0, 4.58, 2.958, 1.21, 0.76, 0.05)
  for (const x of [-0.31, 0, 0.31]) k.box('timber', cream, x, 4.58, 2.99, 0.05, 0.76, 0.05)
  k.box('timber', cream, 0, 4.96, 2.99, 1.2, 0.054, 0.05)
  k.box('timber', cream, 0, 4.38, 2.96, 1.65, 0.112, 0.28, bottom)
  k.box('timber', cream, 0, 2.78, 3.17, 2.64, 0.13, 1.19, bottom)
  for (let i = -4; i <= 4; i++)
    k.box('cloth', i % 2 ? red : cream, i * 0.29, 2.89, 3.38, 0.29, 0.09, 0.87, {
      rx: 0.14,
      base: true,
    })
  k.box('timber', teak, 0, 0, 3.42, 2.82, 0.11, 0.86)
}
