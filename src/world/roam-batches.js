import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { canopyMaterial } from './canopy.js'
import { skins, masonry, grain, relief } from './black-clover/maps/surface-nodes.js'

// Plain paint, metal and luminous panels have zero relief, grain, brick
// joints and weathering in masonry(). Keep their lighting parameters and
// vertex tints, without evaluating every stone and timber texture per pixel.
function enamel(night) {
  const material = new T.MeshStandardNodeMaterial()
  const id = N.attribute('skin', 'float')
  const metal = N.step(N.abs(id.sub(skins.metal)), 0.5)
  const light = N.step(N.abs(id.sub(skins.daylight)), 0.5)
  const color = N.attribute('color', 'vec3')
  const sky = N.mix(
    N.vec3(0.8, 0.9, 1),
    N.vec3(0.02, 0.035, 0.09),
    N.reference('value', 'float', night),
  )
  material.colorNode = color
  material.roughnessNode = N.mix(0.92, 0.34, metal)
  material.metalnessNode = metal.mul(0.45)
  material.emissiveNode = sky.mul(color).mul(light.mul(1.15))
  return material
}

// Curtain walls are sealed. Their image of the sky moves with the viewer,
// with a slight normal shift across each pane. Behind the glass, whole rooms
// light up independently in the evening. No extra camera or cubemap pass.
function curtainWall(night) {
 const m=new T.MeshBasicNodeMaterial()
 const hour=N.reference('value','float',night)
 const eye=N.positionWorld.sub(N.cameraPosition).normalize()
 const normal=N.normalWorld
 const st=N.vec2(N.positionWorld.x.mul(normal.z).sub(N.positionWorld.z.mul(normal.x)),N.positionWorld.y)
 const cells=st.div(N.vec2(3.5,3.81))
 const lattice=cells.floor()
 const texture=grain()
 const varied=N.texture(texture,lattice.add(.5).div(256)).level(0).r
 const reflect=N.reflect(eye,normal)
 const horiz=reflect.y.add(varied.sub(.5).mul(.023))
 const path=reflect.xz.div(horiz.abs().add(.42)).mul(.015)
 const clouds=N.texture(texture,path).r.mul(.78).add(N.texture(texture,path.mul(2.74)).r.mul(.22))
 const cloud=N.smoothstep(.575,.69,clouds)
 const ambient=N.smoothstep(-.009,.44,horiz)
 const view=N.attribute('color','vec3')
 const day=N.mix(view.mul(.48),view.mul(1.06),ambient)
 const sky=N.mix(day,N.color(0x94e1f7),cloud.mul(ambient).mul(.79))
 const room=N.smoothstep(.55,.65,varied).mul(N.smoothstep(.09,.12,cells.y.fract()))
 const interior=N.mix(N.color(0x112440),N.mix(N.color(0x77c6ed),N.color(0xffdd9f),N.step(.78,varied)),room.mul(.79))
 const fresnel=N.normalWorld.dot(eye).abs().oneMinus().pow(3)
 m.colorNode=N.mix(sky,interior,hour).mul(varied.mul(.22).add(.85)).add(N.vec3(.18,.32,.41).mul(fresnel))
 return m
}

// Raw cliff faces are not courses of masonry. Sample a tilted world-space
// stratum across adjacent triangles so the strata line up at sharp corners.
function cliff() {
 const m=new T.MeshStandardNodeMaterial()
 const p=N.positionWorld
 const uv=N.vec2(p.x.add(p.z.mul(.81)),p.y.add(p.z.mul(.21)).sub(p.x.mul(.18)))
 const texture=grain()
 const oct=N.texture(texture,uv.mul(.0049)).r
 const pebble=N.texture(texture,uv.mul(.036)).r
 const dust=N.texture(texture,uv.mul(.216)).r
 const band=uv.y.mul(.67).add(oct.mul(1.63)).add(pebble.mul(.12)).sin().abs()
 const split=N.smoothstep(.015,.085,band).oneMinus()
 const fissure=split.mul(N.smoothstep(.28,.65,pebble))
 const color=N.attribute('color','vec3')
 const detail=pebble.mul(.36).add(dust.mul(.19)).add(oct.mul(.58))
 const level=detail.add(.56).sub(fissure.mul(.42))
 m.colorNode=color.mul(level)
 m.roughnessNode=N.float(.74).add(oct.mul(.23))
 const elevation=detail.sub(fissure.mul(.14))
 m.normalNode=relief(elevation,.023)
 return m
}
export function streetMaterials(night) {
  const detailed = masonry(night),smooth = enamel(night)
  let glass, rock, leaves
  return {
    detailed, smooth,
    get glass(){ return glass ??= curtainWall(night) },
    get rock(){ return rock ??= cliff() },
    get leaves(){ return leaves ??= canopyMaterial(night) },
  }
}

// Partition complete triangles in the index only. No extra vertices,
// texture atlases or silhouette changes. Omit empty material groups.
export function surfaceGroups(geo, materials, labels, slotFor) {
  const index = geo.index.array
  const skin = geo.attributes.skin.array
  const groups = new Uint8Array(index.length / 3)
  const count = labels.map(() => 0)
  for (let i = 0; i < index.length; i += 3) {
    const slot = slotFor(skin[index[i]])
    groups[i / 3] = slot
    count[slot] += 3
  }
  const single = count.indexOf(index.length)
  if (single >= 0) return new T.Mesh(geo, materials[labels[single]])
  const selected = [], cursor = []
  let offset = 0
  for (let slot = 0; slot < count.length; slot++) {
    if (!count[slot]) continue
    geo.addGroup(offset, count[slot], selected.length)
    selected.push(materials[labels[slot]])
    cursor[slot] = offset
    offset += count[slot]
  }
  const original = index.slice()
  for (let i = 0; i < original.length; i += 3) {
    const slot = groups[i / 3]
    const to = cursor[slot]
    index[to] = original[i]
    index[to + 1] = original[i + 1]
    index[to + 2] = original[i + 2]
    cursor[slot] += 3
  }
  return new T.Mesh(geo, selected)
}

const streetLabels = ['smooth', 'detailed', 'glass', 'rock', 'leaves']
function streetSlot(s) {
  if (s === skins.canopy) return 4
  if (s === skins.rock) return 3
  if (s === skins.facade) return 2
  return s === skins.plain || s === skins.metal || s === skins.daylight ? 0 : 1
}

// Small mixed props stay in one draw.
export function streetMesh(kit, materials) {
  const geo = kit.build()
  const { detailed, smooth } = materials
  const index = geo.index.array
  const skin = geo.attributes.skin.array
  if (skin.includes(skins.facade) || skin.includes(skins.rock) || skin.includes(skins.canopy)) {
    return surfaceGroups(geo, materials, streetLabels, streetSlot)
  }
  const simple = (index, i) => {
    const a = skin[index[i]]
    return (
      (a === skins.plain || a === skins.metal || a === skins.daylight) &&
      a === skin[index[i + 1]] &&
      a === skin[index[i + 2]]
    )
  }
  let count = 0
  for (let i = 0; i < index.length; i += 3) if (simple(index, i)) count += 3
  if (count === index.length) return new T.Mesh(geo, smooth)
  if (count < 768) return new T.Mesh(geo, detailed)
  const original = index.slice()
  let left = 0,
    right = count
  for (let i = 0; i < original.length; i += 3) {
    const plain = simple(original, i)
    const out = plain ? left : right
    index[out] = original[i]
    index[out + 1] = original[i + 1]
    index[out + 2] = original[i + 2]
    if (plain) left += 3
    else right += 3
  }
  geo.addGroup(0, count, 0)
  geo.addGroup(count, index.length - count, 1)
  return new T.Mesh(geo, [smooth, detailed])
}

// Only immutable world-space batches register here. Retain layer 2 on every
// caster even behind the camera, so it still casts its shadow into the shot.
export function fixedVisibility(scene, reflectionHeight) {
  const items = []
  scene.updateMatrixWorld()
  scene.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.userData.fixedBatch) return
    const geo = mesh.geometry
    if (!geo.boundingBox) geo.computeBoundingBox()
    const bounds = geo.boundingBox.clone().applyMatrix4(mesh.matrixWorld).expandByScalar(0.04)
    items.push({ mesh, bounds })
  })
  const planes = new T.Frustum(),
    clip = new T.Matrix4()
  const surface = typeof reflectionHeight === 'function' ? reflectionHeight : () => reflectionHeight
  const reflection=Number.isFinite(surface()) ? new T.Frustum() : null
  const flip=reflection && new T.Matrix4().makeScale(1,-1,1)
  return (camera) => {
    clip.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    planes.setFromProjectionMatrix(clip, camera.coordinateSystem, camera.reversedDepth)
    // A mirrored view can see a tower even when the direct view misses it.
    if(reflection){
      flip.setPosition(0,2*surface(),0)
      reflection.setFromProjectionMatrix(clip.multiply(flip),camera.coordinateSystem,camera.reversedDepth)
    }
    for (const { mesh, bounds } of items) {
      // Opaque room boundaries can hide the surface without invalidating
      // the cached shadow map. Layer 2 remains available to the sun.
      const inView = !mesh.userData.cameraHidden && planes.intersectsBox(bounds)
      if (inView || reflection?.intersectsBox(bounds)) mesh.layers.enable(0)
      else mesh.layers.disable(0)
    }
  }
}
