import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { random } from '../../../shared/terrain-math.js'
import { Builder, base, contacts, steel, ink, furniture, lamp } from './fitout.js'
import { caustics } from './water.js'

export function marineCentre(k, x, z) {
  k.at(x, 0, z, 0, () => {
    k.box('plaster', 0xb8b5ab, 0, -0.1, 0, 30, 10.1, 20)
    for (const s of [-1, 1]) {
      k.box('metal', 0x1d5361, 0, 0.23, 10.02 * s, 29.6, 7.83, 0.17)
      for (let i = -7; i <= 7; i++) {
        const u = i * 1.92
        k.box('metal', 0x40838c, u, 0.4, 10.14 * s, 1.82, 6.93, 0.12)
        if (i % 2 === 1 || i % 2 === -1)
          k.box('ashlar', 0xc2c2b9, u, 0, 10.26 * s, 0.29, 8.74, 0.49)
      }
      for (let j = -4; j <= 4; j++) k.box('ashlar', 0xbcb8af, 15 * s, 0, j * 2.31, 0.51, 9.7, 0.28)
    }
    for (const y of [4.13, 8.19, 9.98]) {
      k.box('ashlar', 0xbcbdb0, 0, y, 0, 31.72, 0.34, 22.88, base)
      k.box('daylight', 0x9ff7f7, 0, y - 0.06, 11.2, 30.7, 0.08, 0.12, base)
    }
    k.box('metal', 0x234860, 0, 4.81, 10.53, 12.21, 2.51, 0.36)
    k.sign(0, 6.06, 10.73, 12, 2.33, '沖 縄 水 族 館', 'O K I N A W A    /    AQUARIUM', 0x35d1cd)
  })
}

// A tapered body along +X with a broad snout, swept fins and asymmetric tail.
// The spots and ventral colour travel with the skin as the tail bends.
function shark(t) {
  const k = new Builder()
  const sections = [
    [-4.3, 0.07],
    [-3.3, 0.14],
    [-2.4, 0.33],
    [-1, 0.62],
    [0.5, 0.78],
    [1.9, 0.74],
    [2.75, 0.58],
    [3.31, 0.32],
    [3.39, 0.05],
  ]
  function ring(i, j) {
    const [x, r] = sections[i],
      a = (j * Math.PI) / 12
    return [x, r * Math.sin(a), Math.max(r * 1.2, (x - 2) * 0.42) * Math.cos(a)]
  }
  for (let i = 1; i < sections.length; i++)
    for (let j = 0; j < 24; j++)
      k.face('plain', ink, [ring(i - 1, j), ring(i, j), ring(i, j + 1), ring(i - 1, j + 1)])
  for (const s of [-1, 1]) {
    k.face('plain', ink, [
      [1.4, -0.12, s * 0.52],
      [-0.74, -0.63, s * 2.36],
      [-0.18, -0.32, s * 0.48],
    ])
    k.face('plain', ink, [
      [-2.05, 0, s * 0.28],
      [-2.9, -0.13, s * 0.79],
      [-2.68, 0, s * 0.16],
    ])
    k.face('plain', ink, [
      [-3.89, 0, 0],
      [-5.15, s * (s > 0 ? 1.58 : 1.06), 0],
      [-4.56, 0, 0],
    ])
  }
  k.face('plain', ink, [
    [-0.38, 0.55, 0],
    [-1.57, 1.54, 0],
    [-1.51, 0.43, 0],
  ])
  const m = new T.MeshBasicNodeMaterial({ side: T.DoubleSide })
  const p = N.positionLocal
  const bend = p.x.negate().add(1).max(0).pow(2).mul(0.024)
  m.positionNode = p.add(N.vec3(0, 0, bend.mul(t.mul(2.45).add(p.x.mul(0.91)).sin())))
  const uv = N.vec2(p.x, p.y.add(p.z.mul(0.51))).mul(4.5)
  const dot = N.smoothstep(0.055, 0.18, uv.fract().sub(0.5).length()).oneMinus()
  const flank = N.mix(N.color(0x124065), N.color(0x91deec), dot.mul(0.82))
  const belly = N.smoothstep(-0.41, -0.21, p.y)
  const eye = N.length(p.xy.sub(N.vec2(2.91, 0.035)))
  m.colorNode = N.mix(N.color(0x88c8d7), flank, belly).mul(N.smoothstep(0.066, 0.085, eye))
  return new T.Mesh(k.build(), m)
}
function manta(t) {
  const g = new T.PlaneGeometry(1, 1, 28, 14)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const s = p.getX(i) * 2,
      v = p.getY(i) + 0.5
    const span = 1.95 * (1 - Math.abs(s)) + 0.018
    p.setXYZ(
      i,
      span * (v - 0.34) - Math.abs(s) * 0.64,
      0.33 * Math.cos(s * Math.PI) * Math.sin(v * Math.PI),
      s * 2.8,
    )
  }
  const m = new T.MeshBasicNodeMaterial({ side: T.DoubleSide })
  const a = N.positionLocal
  m.positionNode = a.add(
    N.vec3(
      0,
      N.sin(t.mul(1.64).sub(a.z.abs().mul(0.79)))
        .mul(a.z.mul(a.z))
        .mul(0.106),
      0,
    ),
  )
  m.colorNode = N.mix(N.color(0x083459), N.color(0x68a6c8), N.smoothstep(2.34, 2.8, a.z.abs()))
  const ray = new T.Mesh(g, m)
  const tail = new T.Mesh(
    new T.ConeGeometry(0.045, 2.36, 7),
    new T.MeshBasicMaterial({ color: 0x073451 }),
  )
  tail.rotation.z = Math.PI / 2
  tail.position.x = -1.75
  ray.add(tail)
  return ray
}
export function aquarium(r, material, clock) {
  const k = new Builder(),
    rng = random(6127)
  const t = N.reference('value', 'float', clock)
  k.box('paving', 0x283d51, 0, -0.2, -9, 30, 0.2, 18)
  k.box('plain', 0x121829, 0, 11, -9, 30, 0.2, 18, base)
  k.box('metal', ink, 0, 0, 0, 30, 11, 0.2)
  for (const s of [-1, 1]) {
    k.box('plain', 0x142138, 15 * s, 0, -9, 0.21, 11, 18)
    k.box('metal', 0x09152b, s * 14, 0, -18, 2, 11, 0.54)
    for (const x of [4, 10]) lamp(k, x * s, 10.8, -9, 0.13, 17, 0x68bdde)
    for (let i = 0; i < 5; i++) {
      const x = s * (2 + i * 2.5)
      k.box('daylight', 0x209cbc, x, 0.024, -16.2, 0.87, 0.017, 0.09)
    }
  }
  for (const [y, h] of [
    [0, 0.48],
    [9.47, 1.53],
  ])
    k.box('metal', 0x081425, 0, y, -18, 26, h, 0.51, base)
  for (const f of r.items) k.at(f.x, 0, f.z, f.turn, () => furniture(k, f))
  for (let j = -6; j <= 6; j++) k.box('metal', steel, j * 2, 0, -17.8, 0.045, 0.86, 0.052)
  k.box('metal', steel, 0, 0.85, -17.8, 26, 0.06, 0.069)
  k.sign(-9, 0.68, -17.69, 2.85, 0.62, 'ジンベエザメ', 'Whale shark', 0x44d2e6)
  k.sign(9, 0.68, -17.69, 2.85, 0.62, 'オニイトマキエイ', 'Manta ray', 0x44d2e6)
  const group = k.finish(material)
  contacts(group, r)
  const blue = new T.MeshBasicNodeMaterial({ side: T.DoubleSide, fog: false })
  const p = N.positionWorld
  const beam = p.x.add(p.y.mul(0.36)).add(p.z.mul(0.11))
  const shafts = beam
    .mul(1.7)
    .add(t.mul(0.19))
    .add(beam.mul(0.71).sin().mul(1.8))
    .sin()
    .mul(0.5)
    .add(0.5)
    .pow(6)
    .mul(beam.mul(0.79).sub(t.mul(0.13)).cos().mul(0.4).add(0.6))
  blue.colorNode = N.mix(N.color(0x012256), N.color(0x00b8ed), N.smoothstep(-2, 11, p.y)).add(
    N.vec3(0.03, 0.19, 0.24)
      .mul(shafts)
      .mul(N.smoothstep(0, 10, p.y)),
  )
  const tank = new T.Mesh(new T.BoxGeometry(44, 16, 19), blue)
  // Leave the front open so all visitors see the animals from the side aisles.
  tank.geometry.clearGroups()
  tank.geometry.setDrawRange(0, 24)
  tank.position.set(0, 5, -27.6)
  group.add(tank)
  const far = new T.Mesh(new T.PlaneGeometry(44, 16), blue)
  far.position.set(0, 5, -37)
  group.add(far)
  const sand = new T.MeshBasicNodeMaterial()
  sand.colorNode = N.vec3(0.035, 0.32, 0.53).add(caustics(t).mul(N.vec3(0.11, 0.44, 0.59)))
  const bed = new T.Mesh(new T.PlaneGeometry(44, 20).rotateX(-Math.PI / 2), sand)
  bed.position.set(0, -0.75, -27)
  group.add(bed)
  const rock = new T.InstancedMesh(
    new T.DodecahedronGeometry(),
    new T.MeshLambertMaterial({ color: 0x0b3651, flatShading: true }),
    74,
  )
  const temp = new T.Object3D()
  for (let i = 0; i < 74; i++) {
    temp.position.set((i % 2 ? 1 : -1) * (10 + 7 * rng()), -0.77, -21 - rng() * 14)
    temp.scale.set(1 + 2 * rng(), 1 + rng() * 3, 1 + rng())
    temp.rotation.y = 6 * rng()
    temp.updateMatrix()
    rock.setMatrixAt(i, temp.matrix)
  }
  const fish = new T.InstancedMesh(
    new T.OctahedronGeometry(),
    new T.MeshBasicMaterial({ color: 0x8acee4 }),
    84,
  )
  const school = Array.from({ length: 84 }, () => [rng() * 6.28, 1.65 + rng() * 1.65, rng()])
  const whale = shark(t),
    ray = manta(t)
  group.add(rock, fish, whale, ray)
  function orbit(model, a, w, d, h, z) {
    model.position.set(w * Math.sin(a), h + 0.42 * Math.sin(a * 2), z + d * Math.cos(a))
    model.rotation.y = Math.atan2(d * Math.sin(a), w * Math.cos(a))
  }
  group.userData.update = (time) => {
    orbit(whale, time * 0.17 - 0.46, 9.3, 3.62, 5.22, -26)
    orbit(ray, time * 0.29 + 0.56, 7.44, 3.21, 2.81, -27.5)
    for (const [i, [phase, y, s]] of school.entries()) {
      const a = phase + time * 0.35
      orbit(temp, a, 10 + s, 2.11 + s, y + 1.24 * Math.sin(a * 3), -31)
      temp.scale.set(0.19 + s * 0.19, 0.058 + s * 0.06, 0.08)
      temp.updateMatrix()
      fish.setMatrixAt(i, temp.matrix)
    }
    fish.instanceMatrix.needsUpdate = true
  }
  group.userData.update(0)
  return group
}
