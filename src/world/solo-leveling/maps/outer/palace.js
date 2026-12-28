import { archiveDecor, hallDecor } from './vault.js'
import { arch, circle, column, PI, sides, sin, cos, pavement } from '../../../province-craft.js'
import { basalt, beacon, crystal, gold, ice, ink, iris, seal, silver, tower } from './stone.js'

// A double row of swept blades frames the opening. Bronze inlay traces
// the cutting edge, with a second, shorter array visible from the rear.
export function gate(s) {
  for (const d of sides) {
    tower(s.at(d * 15, 0), 5, 42)
    s.block('ashlar', basalt, d * 9, 0, 0, 4, 22, 5)
    for (let i = 0; i < 5; i++) {
      const h = 12 + i * 3.2,
        reach = 22 - i * 3.3
      const blade = s.at(d * (10 + i * 0.57), -3.2, h)
      const angle = -d * (1.07 - i * 0.187)
      for (let j = 0; j < 6; j++) {
        const t = (j + 0.5) / 6,
          w = t < 0.23 ? 1.7 : 2.33 * (1 - t)
        const axis = t * reach
        blade.hit(
          -sin(angle) * axis,
          0,
          (Math.abs(sin(angle)) * reach) / 6 + w,
          2 * w,
          cos(angle) * axis + w,
          cos(angle) * axis - w,
        )
      }
      blade.draw((k) => {
        k.at(
          0,
          0,
          0,
          0,
          () => {
            k.lathe(
              'metal',
              ink,
              0,
              0,
              0,
              [
                [1.27, -2],
                [1.91, reach * 0.23],
                [0, reach],
              ],
              4,
            )
            k.lathe(
              'daylight',
              i % 2 ? iris : ice,
              0,
              0,
              0,
              [
                [0.24, 0],
                [0.11, reach * 0.79],
                [0, reach],
              ],
              4,
            )
            k.box('metal', silver, 0, 0, 1.22, 0.26, reach * 0.48, 0.16)
          },
          0,
          angle,
        )
      })
    }
    for (const t of sides) {
      const x = d * 8.35
      s.draw((k) => {
        column(k, x, 0, t * 2.63, 0.73, 15, silver, 8)
        crystal(k, x, 15, t * 2.63, 0.76, 8)
        k.box('daylight', iris, x + d * 1.32, 0.5, t * 2.54, 0.115, 20, 0.11)
      })
    }
  }
  vault(s, 0, 11, 7, 1.17, 4.2)
  s.disk(0, 0, 1.73, 24.5, 16)
  s.draw((k) => {
    arch(k, 0, 11, 0, 7, 1.17, 4.2, basalt, 25)
    for (const t of sides) arch(k, 0, 11, t * 2.2, 7.53, 0.23, 0.28, silver, 25)
    crystal(k, 0, 16, 0, 1.76, 8.5, ice)
    seal(k, 0, 0.065, 0, 5.7)
  })
}

function aisle(s, z) {
  for (const d of sides) {
    s.disk(d * 9, z, 1.24, 17)
    s.draw((k) => {
      column(k, d * 9, 0, z, 0.92, 13, 0x625582, 8)
      for (const y of [0.49, 3.73, 11.8])
        k.lathe(
          'metal',
          gold,
          d * 9,
          y,
          z,
          [
            [0.93, 0],
            [1.09, 0.12],
            [0.91, 0.23],
          ],
          8,
        )
      k.box('daylight', ice, d * 8.09, 1, z, 0.13, 10, 0.15)
      k.box('cloth', 0x632b94, d * 12, 5, z, 2.8, 10, 0.08)
      for (const t of sides) {
        k.box('metal', gold, d * 12 + t * 1.27, 5, z, 0.055, 10, 0.11)
        k.box('daylight', iris, d * 12, 7, z + t * 0.06, 0.17, 6, 0.055)
      }
    })
    beacon(s, d * 7.2, z)
  }
  s.draw((k) => {
    arch(k, 0, 7, z, 8.42, 0.73, 1.24, silver, 21)
    crystal(k, 0, 11.5, z, 0.87, 4.25)
    k.box('metal', ink, 0, 16, z, 34, 1, 1.62, { base: true })
  })
  vault(s, z, 7, 8.3, 0.85, 1.24)
  s.disk(0, z, 0.87, 15.75, 11.5)
  s.hit(0, z, 34, 1.62, 17, 16)
}

function stairs(s) {
  // Continuous support along the stair edge prevents a backward descent
  // from dropping to the terrain between two treads.
  const length = 48,
    rise = 18
  const ramp = s.hit(0, 24, 6, length, rise, 0)
  ramp.deck = true
  ramp.soffit = (x, z) => s.y + (Math.abs(z + 12) < 6.4 ? 6 : 0)
  ramp.roof = (x, z) => s.y + rise * (0.5 - z / length)
  s.draw((k) => {
    for (let j = 0; j < 90; j++) {
      const h = (90 - j) * 0.2,
        z = ((j + 0.5) * length) / 90
      const vault = Math.abs(z - 12) < 6.4 ? 6 : 0
      k.box('ashlar', basalt, 0, vault, z, 6, h - vault, length / 90, { base: !!vault })
      k.box('metal', j % 5 ? silver : gold, 0, h - 0.072, z + 0.27, 6, 0.074, 0.032)
    }
  })
}

function archive(s, d) {
  archiveDecor(s, d)
  s.block('paving', basalt, 0, -0.24, 0, 26, 0.29, 30)
  s.block('ashlar', ink, 0, 0, -14, 26, 11, 1.6)
  s.block('paving', basalt, 0, 10, 0, 27, 1, 31).deck = true
  for (const t of sides) {
    s.block('ashlar', basalt, t * 12, 0, 0, 1.7, 10, 28)
    s.block('ashlar', basalt, t * 8, 0, 14, 10, 10, 1.3)
    tower(s.at(t * 14, 14), 2.7, 29)
    for (const z of [-9, -3, 3, 9]) {
      s.block('timber', ink, t * 10.4, 0, z, 1.46, 6, 5.5)
      s.draw((k) => {
        for (let j = 0; j < 6; j++) {
          k.box('metal', gold, t * 10.23, j + 0.08, z, 1.61, 0.087, 5.57)
          for (let i = 0; i < 12; i++) {
            const c = [0x624073, 0xa64a58, 0x365673, 0xada0b8, 0x805633, 0x4f4351][(i + j * j) % 6]
            k.box('metal', gold, t * 9.47, j + 0.28, z - 2.34 + i * 0.42, 0.035, 0.046, 0.32)
            k.box(
              'cloth',
              c,
              t * 9.61,
              j + 0.18,
              z - 2.34 + i * 0.42,
              0.27,
              0.49 + 0.17 * ((i + j) % 3),
              0.37,
            )
          }
        }
      }, 85)
    }
    beacon(s, t * 4, 10)
  }
  s.draw((k) => {
    arch(k, 0, 5, 14, 3, 0.62, 1.84, silver)
    seal(k, 0, 0.08, 0, 5.5)
    k.box('metal', gold, 0, 9.48, 14.72, 26, 0.2, 0.15)
    circle(12, (a) => crystal(k, 3.6 * cos(a), 3.2 + 2.1 * sin(a), -12.8, 0.29, 2.7, d === 1 ? ice : iris))
  })
  vault(s, 14, 5, 3, 0.62, 1.84, 10)
  for (const t of sides) {
    s.block('timber', ink, 5 * t, 0, -3, 2, 1.1, 7)
    s.draw((k) => {
      for (let j = 0; j < 5; j++) {
        const z = -5.3 + j * 1.25
        k.box('cloth', 0xe4c999, 5 * t, 1.12, z, 1.25, 0.045, 0.83, { yaw: 0.13 * j })
        k.box('metal', gold, 5 * t, 1.17, z, 0.76, 0.032, 0.09, { yaw: 0.13 * j })
      }
    }, 80)
  }
}

export function palace(p) {
  const s = p.site(0, -120, 3)
  s.block('paving', 0x514668, 0, -0.15, 0, 35, 0.19, 46)
  s.block('ashlar', basalt, 0, 0, -22, 34, 17, 2)
  s.block('paving', 0x605583, 0, 17, 0, 52, 1, 46).deck = true
  for (const d of sides) {
    stairs(s.at(d * 22, 23))
    s.block('ashlar', basalt, d * 17, 0, 0, 1.25, 17, 44)
    s.block('ashlar', basalt, d * 12, 0, 22, 10, 17, 2)
    for (const z of [-16, -8, 0, 8, 16]) {
      s.draw((k) => {
        for (let i = -2; i <= 2; i++) {
          const height = 10 - i * i * 1.31
          k.box('daylight', i % 2 ? iris : ice, d * 17, 4, z + i, 1.36, height, 0.66)
        }
        k.box('metal', silver, d * 17, 0, z + 3.45, 1.89, 17, 0.27)
      })
    }
    tower(s.at(d * 21, -17), 4.7, 51)
    tower(s.at(d * 14, 21), 3.6, 37)
    tower(s.at(d * 36, 12), 6.8, 59)
    tower(s.at(d * 44, -20), 7.8, 81)
    tower(s.at(d * 63, -52), 8, 58)
    tower(s.at(d * 19, -51), 9, 97)
    for (let i = 0; i < 9; i++) {
      const z = -17 + i * 4
      const roof = s.at(0, 0, 18)
      roof.block('metal', silver, d * 25.72, 0, z, 0.41, 0.79, 3.7)
      roof.block('ashlar', basalt, d * 25.72, 0.79, z, 0.69, 0.92, 0.86)
      if (i % 2 === 0) roof.draw((k) => crystal(k, d * 25.72, 1.71, z, 0.39, 1.74))
      if (i < 8) {
        const x = (i - 3.5) * 3.44
        if (d > 0) {
          roof.block('metal', silver, x, 0, 22.63, 3.41, 0.71, 0.44)
          roof.block('ashlar', basalt, x, 0.71, 22.63, 0.75, 0.57, 0.62)
        }
      }
    }
    for (const z of [-7, 3, 13]) beacon(s.at(0, 0, 18), d * 24.64, z)
    s.draw((k) => {
      for (let i = 0; i < 8; i++) {
        const x = d * (29 + i * 6.2)
        arch(k, x + 3.1 * d, 6.21, 46, 2.52, 0.44, 0.97, basalt, 11)
        k.box('metal', gold, x, 8.88, 46, 1.6, 0.19, 1.62)
        crystal(k, x, 9.77, 46, 0.41, 2.36, i % 2 ? iris : ice)
      }
    })
    for (let i = 0; i <= 8; i++) {
      const u = d * (29 + i * 6.2)
      const a = s.at(u, 46)
      a.disk(0, 0, 0.94, 9)
      a.draw((k) => column(k, 0, 0, 0, 0.7, 9, silver, 8))
      if (i < 8) {
        a.block('ashlar', basalt, d * 3.1, 9, 0, 6.3, 0.82, 1.3)
        vault(a.at(d * 3.1, 0), 0, 6.21, 2.52, 0.44, 0.97)
      }
    }
    pavement(s, d * 54, 34, 65, 11, 0x655885)
    pavement(s, d * 84, 25, 10, 20, 0x655885, 0.027)
    archive(s.at(d * 84, 0), d)
  }
  hallDecor(s)
  tower(s.at(0, -76), 12, 128)
  for (const z of [-12, -2, 8, 18]) aisle(s, z)
  s.draw((k) => {
    arch(k, 0, 8, 22, 7, 1.09, 2.3, silver, 23)
    k.box('cloth', 0x51267b, 0, 0.042, 6, 6, 0.021, 34)
    for (const d of sides) k.box('metal', gold, d * 2.77, 0.063, 6, 0.076, 0.009, 34)
    seal(k, 0, 0.082, -11, 6)
    seal(k, 0, 18.04, 0, 12)
    // Tall astrolabe above a buried lens at the back of the hall.
    k.at(0, 8, -20.76, 0, () => seal(k, 0, 0, 0, 6.9), PI / 2)
    k.lathe(
      'metal',
      ink,
      0,
      0,
      -17,
      [
        [3, 0],
        [2.2, 0.8],
        [0.97, 1.1],
        [1.46, 2],
        [0, 2],
      ],
      10,
    )
    crystal(k, 0, 2, -17, 1.18, 7.6, ice)
  })
  vault(s, 22, 8, 7, 1.09, 2.3, 17)
  s.disk(0, -17, 2.9, 9.6)
}

// Match the arched opening when flying back into the hall. A single box
// across this span would catch the camera in the empty space under the crown.
function vault(s, z, y, r, trim, depth, wall = 0) {
  const edge = (x, radius) => y + Math.sqrt(Math.max(0, radius * radius - x * x))
  const band = s.hit(0, z, r * 2, depth, wall || y + r + trim, y)
  band.soffit = (x) => s.y + edge(x, r)
  if (!wall) band.roof = (x) => s.y + edge(x, r + trim)
  else
    s.draw((k) => {
      const w = r / 18
      for (let j = -18; j < 18; j++) {
        const x = (j + 0.5) * w
        const low = edge(x, r + trim * 0.39)
        k.box('ashlar', basalt, x, low, z, w, wall - low, depth * 0.8)
      }
      for (const d of sides)
        for (let j = 0; j < 4; j++) {
          const x = d * (r - ((j + 0.5) * r) / 5)
          const low = edge(x, r + trim * 0.78)
          k.box('daylight', j % 2 ? iris : ice, x, low, z, r * 0.043, wall - low, depth * 0.82)
        }
    })
}
