import { random } from '../../../shared/terrain-math.js'

// One survey supplies the render cells and the walker/flight obstacle index.
// The nearest villages start at |x| = 97.5 and flare out as the road goes south.
export function southRoad() {
  const randomValue = random(56391)
  const trees = [],
    rails = [],
    boards = [],
    lanterns = []
  const sides = [-1, 1]
  for (const side of sides) {
    for (let z = 468; z <= 960; z += 68) lanterns.push({ x: side * 13.5, z })
    for (const z of side < 0 ? [982, 817, 623, 498] : [938, 744, 555]) boards.push({ x: side * 8.3, z })
    for (let i = 0; i < 12; i++) {
      const z = side < 0 ? 972 - 42 * i : 982 - 44 * i - (i === 1 ? 10 : 0)
      rails.push({ x: side * (7.65 + randomValue() * 0.71), z, length: 8 + randomValue() * 5 })
    }
  }
  function plant(x, z, scale, kind) {
    if (trees.some((t) => Math.hypot(x - t.x, z - t.z) < 5.7)) return
    if (lanterns.some((l) => Math.hypot(x - l.x, z - l.z) < 3.9)) return
    if (boards.some((b) => Math.hypot(x - b.x, z - b.z) < 4.9)) return
    trees.push({ x, z, scale, kind, yaw: randomValue() * Math.PI * 2 })
  }
  plant(9.7, 984, 1.26, 'sakuraHero')
  plant(-11.3, 976, 1.23, 'pineHero')
  plant(-17.3, 987, 1.02, 'sakuraHero')
  plant(12.6, 970, 1.21, 'pineHero')
  for (const side of sides) {
    for (let i = 0; i < 22; i++) {
      const z = 476 + i * 24 + randomValue() * 9
      const bloom = (i + (side < 0 ? 1 : 0)) % 4 === 1
      plant(
        side * (10.1 + randomValue() * 5),
        z,
        0.94 + randomValue() * 0.39,
        bloom ? 'sakuraHero' : 'pineHero',
      )
      // Dense islands behind a few trunks, with broad views of the roofs
      // between them. The shoulders remain open across both village lanes.
      if (i % 3 === 1) continue
      const width = Math.min(104, z * 0.19 - 65)
      for (let j = 0; j < 6; j++) {
        const x = side * (18 + randomValue() * (width - 18))
        plant(
          x,
          z + randomValue() * 24 - 12,
          0.76 + randomValue() * 0.98,
          j === 0 && bloom ? 'sakuraFar' : j % 2 ? 'pineFar' : 'oak',
        )
      }
    }
  }
  return { trees, rails, boards, lanterns }
}

const wood = 0x704327,
  stone = 0x958b7c,
  ink = 0x233747,
  brass = 0xc89b51
export function roadside(blocks, road) {
  const rng = random(992)
  for (const { x, z, length } of road.rails) {
    const k = blocks.at(x, z)
    for (let i = 0; i <= 4; i++) {
      const v = z + length * (i / 4 - 0.5)
      k.box('timber', wood, x, 0, v, 0.21, 1.12, 0.21)
      k.box('bronze', ink, x, 1.12, v, 0.24, 0.073, 0.24)
      k.box('mikage', stone, x, -0.05, v, 0.37, 0.29, 0.37)
      for (const y of [0.39, 0.85]) k.box('banner', 0xb79a6a, x, y, v, 0.32, 0.082, 0.12)
    }
    for (const y of [0.37, 0.83]) k.box('timber', wood, x, y, z, 0.128, 0.137, length + 0.3)
    // Folded grass and butter-coloured seed heads grow behind the rails.
    for (let j = 0; j < 57; j++) {
      const a = x + Math.sign(x) * (0.28 + 1.63 * rng()),
        b = z + (rng() - 0.5) * length
      const h = 0.19 + 0.41 * rng(),
        shade = j % 7 === 0 ? 0xc7ae51 : 0x657f39
      for (let n = 0; n < 4; n++) {
        const angle = n * 1.57 + j,
          dx = Math.sin(angle) * 0.11,
          dz = Math.cos(angle) * 0.11
        k.face('plain', shade, [
          [a - dz, 0, b + dx],
          [a + dz, 0, b - dx],
          [a + dx * 3, h, b + dz * 3],
        ])
      }
    }
  }
  for (const { x, z } of road.boards) {
    const k = blocks.at(x, z)
    k.at(x, 0, z, -Math.sign(x) * 0.71, () => {
      for (const u of [-1.4, 1.4]) {
        k.box('mikage', stone, u, 0, 0, 0.52, 0.49, 0.52)
        k.box('timber', wood, u, 0.46, 0, 0.26, 2.64, 0.26)
        k.box('bronze', brass, u, 2.51, 0, 0.31, 0.097, 0.31)
      }
      k.box('yakisugi', ink, 0, 0.92, 0, 2.65, 1.67, 0.18)
      for (const h of [0.82, 2.55]) k.box('timber', wood, 0, h, 0, 3.26, 0.14, 0.26)
      for (let i = 0; i < 4; i++) {
        const u = 0.58 * i - 0.87,
          v = 1.17 + rng() * 0.3
        k.box('banner', i === 1 ? 0xb14833 : 0xf0d6a2, u, v, 0.104, 0.49, 0.93, 0.03)
        for (let j = 0; j < 4; j++)
          k.box(
            'plain',
            i === 1 ? 0xf1c778 : ink,
            u - 0.158 + 0.106 * j,
            v + 0.18,
            0.129,
            0.027,
            0.22 + rng() * 0.42,
            0.026,
          )
      }
      k.curvedRoof('kawara', 0x3d4650, 0, 2.97, 0, 3.18, 0.86, 0.83, {
        lift: 0.21,
        eave: 0.46,
        steps: 3,
      })
    })
  }
}
