import * as N from 'three/tsl'
import { footing } from './plan.js'
import * as T from 'three/webgpu'
import { Builder, base, ink, dark } from './fitout.js'

const traditional = new Set(['class', 'dorm', 'dojo', 'clinic', 'tatami', 'weapons', 'roots'])
const brass = 0xd7ae68
const pivot = 1.24,
  offset = 0.13,
  grip = 1.065,
  projection = 0.144
export const exitDoor = [0, -0.365, Math.PI]
const { sin, cos } = Math
const ease = (t, a, b) => T.MathUtils.smoothstep(t, a, b)

// Local +Z is the street (or the room on the way out). Both the geometry
// and the hand solver use the same hinge axis and pull-bar centreline.
export function onDoor([x, z, yaw], u, v) {
  return [x + cos(yaw) * u + sin(yaw) * v, z + cos(yaw) * v - sin(yaw) * u]
}
export const crossingTime = 1.52
export const doorDuration = 2.1
export function doorMotion(t) {
  const angle = 1.47 * ease(t, 0.61, 1.15)
  const arc = sin(angle)
  const distance = 0.684 + 0.88 * arc
  return {
    angle,
    align: ease(t, 0, 0.46),
    reach: ease(t, 0.32, 0.59) * (1 - ease(t, 0.85, 1.06)),
    handle: [
      pivot - grip * cos(angle) + projection * arc,
      offset + grip * arc + projection * cos(angle),
    ],
    walk: distance * (1 - ease(t, 1.04, 1.58)),
    veil: ease(t, 1.34, crossingTime) * (1 - ease(t, crossingTime + 0.035, 1.78)),
    arrival: ease(t, crossingTime, doorDuration),
  }
}

export function surround(k, r, inside = false) {
  const [x, z, yaw] = inside ? exitDoor : r.door
  const wood = traditional.has(r.type)
  const trim = wood ? dark : ink
  const glow = wood ? 0xffb558 : r.id === 'east-lobby' ? 0x91e5ea : 0xffd09c
  k.at(x, inside ? 0 : footing(x, z), z, yaw, () => {
    if (r.up) {
      for (const s of [-1, 1]) k.box('metal', trim, s * 1.4, -0.06, -0.38, 0.29, 3.46, 0.74)
      k.box('metal', trim, 0, 2.58, -0.38, 2.59, 0.82, 0.74)
      k.sign(0, 2.96, -0.77, 2.82, 0.65, '出口   /   EXIT', 'Shinjuku', glow, Math.PI)
    } else {
      k.box('metal', trim, 0, -0.06, -0.38, 3.1, 3.46, 0.74)
      // Portal recess, sill, jambs and light escaping from the inner hall.
      k.box('plain', 0x0b1120, 0, 0, 0.003, 2.56, 2.63, 0.026)
    }
    k.box('metal', brass, 0, 0.008, 0.12, 2.54, 0.028, 0.25)
    for (const s of [-1, 1]) {
      k.box('metal', 0x303745, s * 1.3, 0.02, 0.106, 0.092, 2.58, 0.22)
      k.box('daylight', glow, s * 1.39, 0.1, 0.09, 0.032, 2.46, 0.04)
      k.box('metal', brass, s * 1.483, 0.03, 0.061, 0.038, 2.54, 0.115)
      for (const y of [0.28, 1.29, 2.24])
        k.box('metal', brass, s * pivot, y, 0.158, 0.065, 0.18, 0.099)
      if (r.up) continue
      for (let i = 0; i < 3; i++) {
        const a = 1 - i * 0.19
        if (s === 1) k.box('daylight', glow, 0, 1.47 + 0.98 * a, 0.026, 1.83 * a, 0.032, 0.013)
        k.box('metal', 0x455563, s * a * 1.16, 1.47 - a * 1.37, 0.027, 0.046, a * 2.32, 0.019)
      }
    }
    k.box('metal', trim, 0, 2.58, 0.077, 3.1, 0.81, 0.21)
    k.sign(
      0,
      2.962,
      0.19,
      2.9,
      0.68,
      inside ? '出口    /    EXIT' : r.name,
      inside ? 'Return outside' : r.up ? '展望室   /   21F' : '入口    /    ENTER',
      glow,
    )
    if (!inside) {
      k.box('metal', trim, 0, 3.32, 0.06, 3.55, 0.16, 1.08, base)
      k.box('daylight', glow, 0, 3.301, 0.51, 3.28, 0.028, 0.049, base)
    }
  })
}

function doorGlass(side, count) {
  const glass = new T.MeshBasicNodeMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  })
  glass.forceSinglePass = true
  const view = N.positionWorld.sub(N.cameraPosition)
  const ray = N.reflect(view.normalize(), N.normalWorld)
  const sky = N.smoothstep(-0.15, 0.27, ray.y)
  const fresnel = N.float(1).sub(N.dot(ray, N.normalWorld).abs()).clamp().pow(3)
  glass.colorNode = N.mix(N.color(0x172b40), N.color(0x85b3d0), sky).add(fresnel.mul(0.25))
  // At distance the glass becomes opaque before the hidden furnishings retire.
  glass.opacityNode = N.mix(
    fresnel.mul(0.37).add(0.24),
    N.float(1),
    N.smoothstep(15, 22, view.length()),
  )
  const geometry = new T.PlaneGeometry(1.12, 1.56).translate(-side * 0.62, 1.71, 0)
  return new T.InstancedMesh(geometry, glass, count)
}

function leaf(s, wood, glazed) {
  const k = new Builder()
  const trim = wood ? dark : ink
  const panel = wood ? 'timber' : 'metal'
  k.box(panel, wood ? 0x935735 : 0x344f62, -s * 0.62, 0.064, 0, 1.223, glazed ? 0.86 : 2.5, 0.074)
  for (const u of [0.052, 1.18]) k.box(panel, trim, -s * u, 0.055, 0, 0.092, 2.51, 0.114)
  for (const y of [0.055, 0.87, 2.46]) k.box(panel, trim, -s * 0.62, y, 0, 1.22, 0.108, 0.128)
  k.box('metal', brass, -s * 0.62, 0.11, 0.062, 1.15, 0.14, 0.018)
  for (let i = 0; i < 6; i++) {
    if (wood) k.box('timber', dark, -s * (0.22 + i * 0.156), 0.98, 0.044, 0.028, 1.48, 0.052)
    else
      k.box('metal', 0x9fb6bf, -s * (0.18 + i * 0.17), 1.47, glazed ? 0 : 0.042, 0.09, 0.034, 0.009)
  }
  for (const face of [-1, 1]) {
    for (const y of [0.891, 1.391]) {
      k.box('metal', brass, -s * grip, y, face * 0.087, 0.065, 0.057, 0.114)
      k.box('metal', 0xfbe6af, -s * grip, y - 0.016, face * 0.058, 0.094, 0.09, 0.03)
    }
    k.lathe(
      'metal',
      brass,
      -s * grip,
      0.82,
      face * projection,
      [
        [0.024, 0],
        [0.035, 0.03],
        [0.035, 0.64],
        [0.024, 0.67],
      ],
      12,
    )
  }
  return k.build()
}

// One instance per leaf. The closed doors stay batched while the active
// hinges move, and no animated leaf is baked into the static shadow map.
export function doorBank(parent, rooms, material, inside = false) {
  const moving = new Map()
  const matrix = new T.Matrix4()
  for (const [wood, glazed] of [
    [false, false],
    [true, false],
    [false, true],
  ]) {
    const list = rooms.filter((r) => traditional.has(r.type) === wood && !!r.up === glazed)
    if (!list.length) continue
    for (const s of [-1, 1]) {
      const mesh = new T.InstancedMesh(leaf(s, wood, glazed), material, list.length)
      mesh.receiveShadow = true
      const parts = glazed ? [mesh, doorGlass(s, list.length)] : [mesh]
      parent.add(...parts)
      for (const [i, r] of list.entries()) {
        const door = inside ? exitDoor : r.door
        const [x, z] = onDoor(door, s * pivot, offset)
        const y = inside ? 0 : footing(door[0], door[1])
        const turn = (angle) => {
          matrix.makeRotationY(door[2] + s * angle).setPosition(x, y, z)
          for (const part of parts) {
            part.setMatrixAt(i, matrix)
            part.instanceMatrix.needsUpdate = true
          }
        }
        turn(0)
        if (!moving.has(r)) moving.set(r, [])
        moving.get(r).push(turn)
      }
      for (const part of parts) {
        part.computeBoundingSphere()
        part.boundingSphere.radius += 1.4
      }
    }
  }
  return (r, angle) => moving.get(r)?.forEach((turn) => turn(angle))
}

export function innerDoor(model, r, material) {
  const k = new Builder()
  surround(k, r, true)
  model.add(k.finish(material))
  model.userData.swing = doorBank(model, [r], material, true)
}

// Solve the free arm in chest space after locomotion and before the shared
// skinning pass. Keep the elbow low, bending outwards away from the torso.
export function pullHandle(rig, door, motion) {
  const { arm, fore, hand } = rig.limbs.find((l) => l.s === -1)
  const [x, z] = onDoor(door, ...motion.handle)
  const goal = new T.Vector3(x, 1.195 + rig.root.position.y, z)
  const dir = rig.chest.worldToLocal(goal.clone()).sub(arm.position)
  const a = fore.position.length(),
    b = hand.position.length()
  const d = T.MathUtils.clamp(dir.length(), Math.abs(a - b) + 0.001, a + b - 0.001)
  dir.normalize()
  const along = (a * a - b * b + d * d) / (2 * d)
  const elbow = new T.Vector3(-0.62, -1, 0)
  elbow
    .addScaledVector(dir, -elbow.dot(dir))
    .normalize()
    .multiplyScalar(Math.sqrt(Math.max(0, a * a - along * along)))
    .addScaledVector(dir, along)
  const down = new T.Vector3(0, -1, 0)
  const upper = new T.Quaternion().setFromUnitVectors(down, elbow.clone().normalize())
  const lower = new T.Quaternion().setFromUnitVectors(
    down,
    dir.multiplyScalar(d).sub(elbow).normalize(),
  )
  arm.quaternion.slerp(upper, motion.reach)
  fore.quaternion.slerp(upper.invert().multiply(lower), motion.reach)
  rig.root.updateMatrixWorld()
  return hand.getWorldPosition(new T.Vector3()).distanceTo(goal)
}
