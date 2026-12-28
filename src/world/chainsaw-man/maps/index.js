import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { streetMaterials, streetMesh } from '../../roam-batches.js'
import { random } from '../../../shared/terrain-math.js'
import {
  cityPlan,
  atDeck,
  deck,
  torii,
  paths,
  stops,
  links,
  water,
  floor,
  people,
  ground,
  landmarks,
  canopyWidth,
} from './streets.js'
import { clearing, climateBands, doorField } from './door-field.js'
import { district } from './district.js'
const plan = cityPlan()
district(plan.solid, false)
const portal = { x: 0, y: 0, z: 21, yaw: Math.PI }
function ceiling(x, z, y = Infinity) {
  if (y < deck.bottom && atDeck(x, z, 0.32)) return deck.bottom
  const lateral = Math.abs(x - paths.shrine.x)
  if (lateral < 11.1) {
    const depth = z - paths.shrine.z
    if (depth > -11.1 && depth < 3.1) {
      if (lateral < 8.4 && Math.abs(depth - 2) < 0.5) return lateral < 2.05 ? 2.34 : 2.76
      return 4.12
    }
    if (lateral < 3.2)
      for (const gate of torii)
        if (Math.abs(depth - gate) < 0.48) return Math.abs(lateral - 1.98) < 0.48 ? 2.83 : 3.7
  }
  for (const [cx, cz, , , , w, d] of landmarks)
    if (Math.abs(x - cx) < w / 2 && Math.abs(z - cz) < d / 2) {
      // The entrance soffit returns 66 cm into the room.
      return Math.abs(x - cx) < 1.64 && z - cz > d / 2 - 0.66 ? 3.21 : 4.5
    }
  return Infinity
}
export const world = {
  id: 'chainsaw',
  realm: 'chainsaw-man',
  title: 'Chainsaw Man',
  number: '08',
  half: 260,
  stops,
  portal,
  people,
  links,
  water,
  floor,
  ceiling,
  drawMap: plan.drawMap,
  obstacle: plan.obstacle,
  sky: 0xc89484,
  fog: 0x8b7981,
  density: 0.0084,
  climateBands,
  sun: 0xffbe8e,
  power: 2.13,
  ambient: 1.53,
  build,
}
// Shading is evaluated per pixel in world space. Keep closely spaced
// vertices along both banks and coastlines, spanning the flat city in
// larger patches. Two flat metres on either side localise normal blending.
export function terrainGeometry() {
  const range = (begin, end, step = 2) =>
    Array.from({ length: Math.floor((end - begin) / step) + 1 }, (_, i) => begin + i * step)
  const coast = 4.5 / 0.29
  const xs = [
    -232,
    -192 - coast,
    ...range(-206, -190),
    ...range(-176, 176, 16),
    ...range(190, 206),
    192 + coast,
    232,
  ]
  const zs = [
    -188,
    -150 - coast,
    ...range(-164, -148),
    ...range(-136, 104, 16),
    ...range(112, 126),
    114 + 4.5 / 0.35,
    152 - 4.5 / 0.35,
    ...range(140, 154),
    ...range(164, 228, 16),
    ...range(231, 247),
    233 + coast,
    268,
  ]
  const shape = new T.PlaneGeometry(1, 1, xs.length - 1, zs.length - 1)
  const pos = shape.attributes.position
  for (const [row, z] of zs.entries())
    for (const [col, x] of xs.entries()) pos.setXYZ(row * xs.length + col, x, ground(x, z), z)
  shape.computeVertexNormals()
  return shape
}
function textures(scene, clock) {
  const rng = random(809)
  const map = new T.DataTexture(
    Uint8Array.from({ length: 65536 }, () => Math.floor(rng() * 256)),
    256,
    256,
    T.RedFormat,
  )
  map.wrapS = map.wrapT = T.RepeatWrapping
  map.magFilter = T.LinearFilter
  map.minFilter = T.LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  const noise = (uv) => N.texture(map, uv).r
  const t = N.reference('value', 'float', clock)
  const p = N.positionWorld.xz
  const sky = new T.MeshBasicNodeMaterial({ fog: false, depthWrite: false, side: T.BackSide })
  const dir = N.positionWorld.sub(N.cameraPosition).normalize()
  const q = dir.xz
    .div(dir.y.max(0.025))
    .mul(N.vec2(0.052, 0.08))
    .add(N.vec2(t.mul(0.00068), 0))
  const puff = noise(q)
    .mul(0.64)
    .add(noise(q.mul(2.64)).mul(0.36))
  const edge = N.smoothstep(0.01, 0.52, dir.y)
  const sunset = N.mix(N.color(0xfeb37f), N.color(0x33435c), edge)
  const clouds = N.smoothstep(0.26, 0.83, puff).mul(N.smoothstep(0.01, 0.27, dir.y))
  const sun = dir.dot(N.vec3(0.36, 0.17, -0.917).normalize()).max(0)
  sky.colorNode = N.mix(sunset, N.color(0x785764), clouds).add(
    N.vec3(1, 0.49, 0.21).mul(sun.pow(10).mul(0.5).add(sun.pow(780).mul(1.72))),
  )
  const dome = new T.Mesh(new T.SphereGeometry(630, 32, 24), sky)
  dome.userData.realmSky=true
  dome.renderOrder = 6
  scene.add(dome)
  const land = new T.MeshStandardNodeMaterial()
  const grid = p.div(44).fract().sub(0.5).abs().mul(44)
  const street = N.smoothstep(2.88, 3, N.min(grid.x, grid.y))
  const salt = noise(p.mul(0.3))
  const wet = noise(p.mul(0.018))
    .mul(0.7)
    .add(noise(p.mul(0.097)).mul(0.3))
  const gap = N.min(p.x.fract(), p.y.fract())
  const base = N.mix(
    N.color(0x1b2332),
    N.color(0x495362),
    street.mul(N.smoothstep(0, 0.022, gap).mul(0.4).add(0.6)),
  )
  const country = N.max(p.x.abs().sub(151), N.max(p.y.negate().sub(105), p.y.sub(110)))
  const grass = N.mix(N.color(0x23372b), N.color(0x7d7444), noise(p.mul(0.006)))
  const field = N.smoothstep(22,34,p.sub(N.vec2(88,189)).mul(N.vec2(.77,1)).length()).oneMinus()
  const moss = N.mix(N.color(0x42633e),N.color(0x98ad5d),noise(p.mul(.041)))
  const soil = N.mix(base, N.mix(grass,moss,field), N.smoothstep(0.1, 5, country))
  land.colorNode = N.mix(soil, N.color(0x4c4141), N.smoothstep(221, 230, p.y)).mul(
    salt.mul(0.32).add(0.77),
  )
  const film = N.smoothstep(0.19, 0.74, wet).mul(
    country.sub(4).mul(-0.078).add(0.78).clamp(0.18, 0.94),
  )
  land.roughnessNode = N.mix(N.mix(0.71, 0.17, film),.92,field)
  const sheen = N.normalView.dot(N.positionViewDirection).clamp().oneMinus().pow(3)
  const grain = noise(p.mul(N.vec2(0.066, 0.56)))
  const lamp = N.smoothstep(0, 1.12, grid.x.sub(3).abs().add(grain.mul(0.56))).oneMinus()
  const alley = N.smoothstep(0, 3.12, p.x.sub(44).abs())
    .oneMinus()
    .mul(N.smoothstep(14, 21, p.y.abs()).oneMinus())
  const reflection = N.vec3(0.84, 0.41, 0.17)
    .mul(lamp)
    .add(N.vec3(1, 0.087, 0.025).mul(alley))
  land.emissiveNode = reflection
    .mul(grain)
    .mul(film)
    .mul(sheen.add(0.24))
    .add(N.vec3(0.081, 0.096, 0.124).mul(sheen).mul(film))
  const city = new T.Mesh(terrainGeometry(), land)
  city.receiveShadow = true
  scene.add(city)
  const surface = new T.MeshStandardNodeMaterial({ roughness: 0.2, metalness: 0.25 })
  const wake = noise(p.mul(N.vec2(0.02, 0.112)).add(t.mul(0.012)))
  const tide = noise(p.mul(0.044).sub(t.mul(0.009)))
  const line = wake.mul(0.55).add(tide.mul(0.45))
  surface.colorNode = N.mix(N.color(0x123545), N.color(0x716973), line)
  surface.emissiveNode = N.mix(
    N.vec3(0.08, 0.11, 0.16),
    N.vec3(0.56, 0.28, 0.17),
    N.smoothstep(0.47, 0.79, line),
  ).mul(sheen.add(0.38))
  surface.normalNode = N.normalize(N.normalView.add(N.vec3(line.dFdx(), line.dFdy(), 0).mul(0.79)))
  const river = new T.Mesh(new T.PlaneGeometry(2200, 2200).rotateX(-Math.PI / 2), surface)
  river.position.y = -1.8
  river.receiveShadow = true
  scene.add(river)
  return { map, dome, river }
}
function railway(scene, material) {
  const kit = new Builder()
  for (let n = -2; n <= 2; n++) {
    const x = 15.95 * n
    kit.box('metal', 0xa3a09b, x, 0, 0, 15.75, 3.21, 3.14, { base: true })
    kit.box('metal', 0x5e676f, x, 3.21, 0, 15.58, 0.32, 2.9)
    kit.box('metal', 0x424a54, x, 3.53, 0, 7.35, 0.35, 2.22)
    for (const s of [-1, 1]) {
      kit.box('metal', 0xb73a24, x, 0.8, s * 1.59, 15.72, 0.34, 0.068)
      for (let j = -4; j <= 4; j++) {
        kit.box('metal', 0x1d2836, x + j * 1.68, 1.19, s * 1.606, 1.49, 1.51, 0.076)
        kit.box('daylight', 0xffd789, x + j * 1.68, 1.32, s * 1.658, 1.32, 1.26, 0.055)
        if (Math.abs(j) === 3)
          kit.box('metal', 0x393c43, x + j * 1.68, 0.02, s * 1.688, 0.081, 2.88, 0.07)
      }
      kit.box('metal', 0x151b25, x + s * 7.9, 1.1, 0, 0.078, 1.81, 2.85)
      kit.box('daylight', 0xffefae, x + s * 7.91, 0.42, s * 1.11, 0.15, 0.35, 0.35)
    }
  }
  const train = kit.finish(material)
  scene.add(train)
  return train
}
// Keep the shower outside when looking down the threshold from inside.
// Exterior awnings still count as outdoors to the camera and HUD.
export function sheltered(x, z, y = Infinity) {
  if (y < deck.bottom && atDeck(x, z)) return true
  if (Math.abs(x - paths.shrine.x) < 11.1 && Math.abs(z - paths.shrine.z + 4) < 7.1) return true
  if (Math.abs(z - 133) <= 2.36) return true
  for (const [cx, cz, type, , , w, d] of landmarks) {
    if (Math.abs(x - cx) >= w / 2) continue
    if (Math.abs(z - cz) < d / 2) return true
    const depth = z - cz - d / 2
    if (depth >= 0 && depth <= 2.2 && Math.abs(x - cx) <= canopyWidth(type, w) / 2) return true
  }
  return false
}
function rain(scene) {
  const rand = random(8117),
    points = []
  for (let i = 0; i < 1550; i++) {
    const x = rand() * 44 - 22,
      z = rand() * 44 - 22,
      y = rand() * 24 - 5
    points.push(x, y, z, x, y, z)
  }
  const geom = new T.BufferGeometry()
  geom.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  // Wrap the origin once for both endpoints. Only the anchor and phase
  // change each frame, instead of rewriting and uploading 3,100 positions.
  const material = new T.LineBasicNodeMaterial({
    transparent: true,
    opacity: 0.19,
    depthWrite: false,
    color: 0xc7dfef,
  })
  const anchor = N.uniform(new T.Vector3())
  const phase = N.uniform(0)
  const period = N.vec3(44, 24, 44)
  const relative = N.positionLocal.sub(anchor).sub(N.vec3(0, phase, 0))
  const tail = N.vec3(-0.046, 0.38, 0).mul(N.float(N.vertexIndex.mod(2)))
  material.positionNode = anchor.add(relative.div(period).fract().mul(period)).add(tail)
  const streaks = new T.LineSegments(geom, material)
  streaks.frustumCulled = false
  scene.add(streaks)
  return (t, body) => {
    material.opacity=.19*(1-clearing(body.x, body.z))
    streaks.visible = material.opacity>.001 && !sheltered(body.x, body.z, body.y)
    anchor.value.set(body.x - 22, body.y - 4, body.z - 22)
    phase.value = (t * 13) % 24
  }
}
function build(scene, clock, {night}) {
  const materials = streetMaterials(night),
    labels = new Builder()
  const parts = district(() => {}, true)
  for (const kit of parts.values()) {
    labels.signs.push(...kit.signs)
    kit.signs.length = 0
    const mesh = streetMesh(kit, materials)
    mesh.userData.fixedBatch = true
    mesh.castShadow = mesh.receiveShadow = true
    scene.add(mesh)
  }
  const signs = labels.placards()
  scene.add(signs)
  const { map, dome, river } = textures(scene, clock)
  const clearingView = doorField(scene,clock,night,ground,plan.obstacle)
  const train = railway(scene, materials.detailed),
    streaks = rain(scene)
  return {
    update(t, dt, body, camera) {
      // Loop beyond the navigation area, fully obscured by coastal fog.
      train.position.set(((t * 17 + 444) % 880) - 440, 7.82, 133)
      streaks(t, body)
      clearingView(body)
      dome.position.copy(camera.position)
      river.position.x = camera.position.x
      river.position.z = camera.position.z
    },
    dispose() {
      map.dispose()
      signs.material.map.dispose()
    },
  }
}
