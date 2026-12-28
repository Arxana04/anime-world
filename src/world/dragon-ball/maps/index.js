import * as T from 'three/webgpu'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { streetMaterials, streetMesh } from '../../roam-batches.js'
import { foliage, release } from '../../black-clover/maps/surface-nodes.js'
import { palm, pine } from '../../black-clover/maps/trees.js'
import { random } from '../../../shared/terrain-math.js'
import { scenery, stops, portal, links, people, obstacle, ceiling } from './plan.js'
import { landscape, floor, drawMap, path } from './terrain.js'
import { campusMotion } from './boulevard.js'
import { make } from './landmarks.js'

function build(scene, clock, {night}) {
  const follow = landscape(scene, clock)
  const materials = streetMaterials(night),
    paint = materials.detailed,
    leaf = foliage(clock)
  const cells = new Map(),
    labels = new Builder(),
    rng = random(912)
  for (const o of scenery) {
    const { x, y, z, kind } = o
    const id = [Math.floor(x / 64), Math.floor(y / 40), Math.floor(z / 64)].join(',')
    if (!cells.has(id)) cells.set(id, { palm: [], pine: [], k: new Builder() })
    const cell = cells.get(id)
    if (kind === 'pine' || kind === 'palm') {
      const s = kind === 'pine' ? 0.53 + rng() * 0.53 : 0.88 + rng() * 0.21
      cell[kind].push(
        new T.Matrix4()
          .makeRotationY(rng() * 6.28)
          .scale(new T.Vector3(s, s, s))
          .setPosition(x, y - 0.12, z),
      )
    } else cell.k.at(x, y, z, 0, () => make(cell.k, o))
  }
  const trees = { pine: pine(86, 2), palm: palm(817, 1) }
  for (const cell of cells.values()) {
    for (const kind of ['pine', 'palm']) {
      const list = cell[kind]
      if (!list.length) continue
      const grove = new T.InstancedMesh(trees[kind], leaf, list.length)
      list.forEach((m, i) => grove.setMatrixAt(i, m))
      grove.computeBoundingSphere()
      grove.boundingSphere.radius += 0.5
      grove.castShadow = grove.receiveShadow = true
      scene.add(grove)
    }
    const k = cell.k
    if (k.xyz.length) {
      labels.signs.push(...k.signs)
      k.signs.length = 0
      const mesh = streetMesh(k, materials)
      mesh.userData.fixedBatch = true
      mesh.castShadow = mesh.receiveShadow = true
      scene.add(mesh)
    }
  }
  scene.add(labels.placards())
  const halos = new T.InstancedMesh(
    new T.TorusGeometry(0.79, 0.043, 6, 38).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0xffdb61 }),
    links.length,
  )
  halos.frustumCulled = false
  scene.add(halos)
  const craft = new T.Group(),
    ship = new Builder()
  ship.lathe(
    'metal',
    0xe3ded4,
    0,
    0,
    0,
    [
      [0, -0.8],
      [1.65, -0.7],
      [2.7, -0.18],
      [2.56, 0.26],
      [0, 0.35],
    ],
    24,
  )
  ship.lathe(
    'metal',
    0x235b71,
    0,
    0,
    0,
    [
      [1.59, 0.3],
      [1.25, 0.94],
      [0.82, 1.21],
      [0, 1.35],
    ],
    24,
  )
  ship.lathe(
    'daylight',
    0x83edff,
    0,
    0,
    0,
    [
      [2.69, -0.19],
      [2.65, 0.11],
    ],
    24,
  )
  craft.add(ship.finish(paint))
  scene.add(craft)
  const labMotion = campusMotion(scene, paint)
  const matrix = new T.Matrix4()
  return {
    update(t, dt, body, camera) {
      follow(camera)
      labMotion(t, body)
      craft.position.set(
        -175 + Math.sin(t * 0.2) * 44,
        59 + 2.3 * Math.cos(0.6 * t),
        -20 + Math.cos(t * 0.2) * 47,
      )
      craft.rotation.z = Math.cos(t * 0.2) * 0.19
      for (const [i, [x, z, , , y]] of links.entries()) {
        const h = floor(x, z, y) + 0.22 + Math.sin(t * 2.8 + i) * 0.13
        halos.setMatrixAt(i, matrix.makeTranslation(x, h, z))
      }
      halos.instanceMatrix.needsUpdate = true
    },
    dispose: release,
  }
}
function atlas(ctx) {
  drawMap(ctx)
  ctx.fillStyle = '#fff1bf'
  for (const { x, z, w, d } of scenery) if (w > 2) ctx.fillRect(x - w / 2, z - d / 2, w, d)
  ctx.strokeStyle = '#f8df79'
  ctx.lineWidth = 4
  ctx.beginPath()
  for (const [x, , z] of path) ctx.lineTo(x, z)
  ctx.stroke()
  for (const [x, z, r] of [
    [0, -64, 31],
    [0, -287, 25],
    [-170, 180, 17],
  ]) {
    ctx.beginPath()
    ctx.arc(x, z, r, 0, Math.PI * 2)
    ctx.stroke()
  }
}
export const world = {
  id: 'dragon',
  realm: 'dragon-ball',
  title: 'Dragon Ball',
  number: '09',
  half: 352,
  fly: true,
  portal,
  stops,
  links,
  people,
  floor,
  obstacle,
  ceiling,
  water: () => 0,
  drawMap: atlas,
  build,
  sky: 0x71cef5,
  fog: 0xaadffe,
  density: 0.0037,
  sun: 0xffedc1,
  power: 2.41,
  ambient: 1.76,
}
