import * as T from 'three/webgpu'
import { random } from '../../../shared/terrain-math.js'
import { Kit } from '../../black-clover/maps/kit.js'
import { streetTree } from '../../street-trees.js'
import { obstacle, solid, seed, gates, inSubway } from './plan.js'
import './city.js'
import './subway.js'

export const streetPlanting = []
const next = random(seed + 885)
const radius = 2.05
// Try a second tree pit if the first would strike a canopy, a doorway, a
// parked vehicle or the pylon of an exit. Never change the global city seed.
for (let i = -3; i <= 3; i++)
  for (let j = -3; j <= 1; j++)
    for (const side of [-1, 1]) {
      for (const along of [-1, 1]) {
        const x = i * 44 + side * 5.33
        for (const offset of [9.56, 11.05, 7.03, 6.04]) {
          const z = j * 44 + 22 + offset * along
          if (
            inSubway(x, z) ||
            gates.some(([a, b]) => Math.abs(a - x) < 9.7 && Math.abs(b - z) < 6)
          )
            continue
          if (Number.isFinite(obstacle(x, z, 0.885)) || obstacle(x, z, radius, 6) > 2.37) continue
          const h = 5.65 + next() * 1.47
          streetPlanting.push({
            x,
            z,
            h,
            yaw: (Math.floor(next() * 4) * Math.PI) / 2,
            type: Math.floor(next() * 3),
          })
          solid(x, z, 0.267, 0.267, h * 0.692)
          break
        }
      }
    }
const swatches = [
  undefined,
  [0x384331, 0x47603c, 0x77904c, 0x93ab5c, 0xbdc573],
  [0x253a31, 0x36583e, 0x527f4f, 0x639655, 0xa6bd68],
]
export function boulevardTrees(group, material) {
  const batches = []
  const m = new T.Matrix4()
  for (const [type, tone] of swatches.entries()) {
    const rows = streetPlanting.filter((t) => t.type === type)
    if (!rows.length) continue
    const k = new Kit({ indexed: true })
    streetTree(k, random(seed + 381 + type), 0, -0.025, 0, 6, tone)
    // A slotted iron tree pit, recessed around the buttressed root.
    k.box('plain', 0x493b32, 0, 0.002, 0, 1, 0.024, 1)
    for (const s of [-1, 1]) {
      k.box('metal', 0x667073, s * 0.47, 0.014, 0, 0.056, 0.038, 1)
      k.box('metal', 0x667073, 0, 0.014, s * 0.47, 0.878, 0.038, 0.056)
      for (let j = -5; j <= 5; j++) {
        const end = Math.abs(j) < 3 ? 0.17 : 0
        k.box(
          'metal',
          0x363e42,
          s * (0.221 + end * 0.5),
          0.022,
          j * 0.079,
          0.442 - end,
          0.021,
          0.047,
        )
      }
    }
    const geometry = k.build()
    geometry.computeBoundingBox()
    const { max, min } = geometry.boundingBox
    const spread = Math.min(1, radius / Math.max(max.x, -min.x, max.z, -min.z))
    const mesh = new T.InstancedMesh(geometry, material, rows.length)
    for (const [i, { x, z, h, yaw }] of rows.entries()) {
      m.makeRotationY(yaw)
        .scale(new T.Vector3(spread, h / 6, spread))
        .setPosition(x, 0, z)
      mesh.setMatrixAt(i, m)
    }
    mesh.castShadow = mesh.receiveShadow = true
    mesh.computeBoundingSphere()
    group.add(mesh)
    batches.push(mesh)
  }
  return (hidden) => {
    for (const m of batches) {
      if (hidden) m.layers.disable(0)
      else m.layers.enable(0)
    }
  }
}
