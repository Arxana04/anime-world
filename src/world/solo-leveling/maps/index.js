import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { grain, skins } from '../../black-clover/maps/surface-nodes.js'
import { random, smooth } from '../../../shared/terrain-math.js'
import {
  drawMap,
  portal,
  stops,
  floor,
  obstacle,
  ceiling,
  links,
  people,
  vertex,
  places,
  draws,
  sea,
  portals,
  seed,
} from './plan.js'
import './city.js'
import './breaches.js'
const { PI, hypot } = Math
const stone = 0x393953
const glow = N.vec3(0.42, 0.76, 1)
const haze = 0x435581

function surfaces(hasWindows) {
  const m = new T.MeshStandardNodeMaterial()
  const p = N.positionWorld
  const uv = N.uv()
  const id = N.attribute('skin', 'float')
  const is = (k) => N.step(N.abs(id.sub(skins[k])), 0.5)
  const tint = N.attribute('color', 'vec3')
  const glass = is('glass'),
    metal = is('metal'),
    light = is('daylight')
  const joint = is('paving').add(is('ashlar')).add(is('rubble'))
  const grainA = N.texture(grain(), uv.mul(0.29)).r
  const grainB = N.texture(grain(), uv.mul(0.014)).r
  const stoneUV = uv.mul(N.vec2(0.64, 1.43))
  const seam = stoneUV
    .add(N.vec2(stoneUV.y.floor().mul(0.5), 0))
    .fract()
    .sub(0.5)
    .abs()
  const line = N.smoothstep(0.476, 0.496, seam.x.max(seam.y)).mul(joint)
  const block = N.texture(
    grain(),
    stoneUV
      .add(N.vec2(stoneUV.y.floor().mul(0.5), 0))
      .floor()
      .add(0.5)
      .div(256),
  ).r
  const relief = grainA
    .sub(0.5)
    .mul(0.185)
    .add(grainB.sub(0.5).mul(0.21))
    .add(block.sub(0.5).mul(0.27).mul(joint))
    .sub(line.mul(0.48))
  const paving = is('paving')
  const aisle = p.x.add(600).abs().min(p.x.abs())
  const groove = N.smoothstep(0.01, 1.45, aisle.sub(3.1).abs()).oneMinus()
  const temple = N.smoothstep(300, 350, p.x.abs().max(p.z.abs()))
  const torch = N.mix(N.vec3(0.15, 0.52, 1), N.vec3(1, 0.36, 0.05), N.step(400, p.z))
  const spill = torch.mul(groove.mul(paving).mul(temple).mul(0.092))
  const contact = N.smoothstep(0, 0.76, p.y).mul(0.27).add(0.73)
  // Dungeon batches contain no curtain walls. Leave the building-height
  // and occupancy lookups out of those programs, preserving all relief.
  if (hasWindows) {
    // Bay positions are based on actual floor heights. Shadows of blinds and
    // office partitions alternate behind the curtain wall.
    const bay = N.vec2(p.x.add(p.z).div(1.95), p.y.sub(5).div(3))
    const cell = bay.fract()
    const lit = N.texture(grain(), bay.floor().add(0.5).div(256)).r
    const frame = N.smoothstep(0.026, 0.037, cell.x)
      .mul(N.smoothstep(0.13, 0.15, cell.y))
      .mul(N.smoothstep(0.88, 0.93, cell.y).oneMinus())
    const blind = N.smoothstep(lit.mul(0.36).add(0.56), lit.mul(0.36).add(0.61), cell.y)
    const shine = N.smoothstep(0.75, 0.8, cell.y).mul(0.82).add(0.27)
    const occupied = N.smoothstep(0.51, 0.57, lit).mul(blind.mul(-0.4).add(1)).mul(frame).mul(shine)
    const glassLight = N.mix(glow, N.vec3(1, 0.59, 0.29), N.step(0.77, lit))
    const fresnel = N.dot(N.normalView, N.positionViewDirection).abs().oneMinus().pow(3)
    m.colorNode = tint
      .mul(relief.add(1))
      .mul(contact)
      .mul(N.mix(1, frame.mul(0.62).add(0.19), glass))
    m.emissiveNode = tint
      .mul(light.mul(2.1))
      .add(
        glassLight
          .mul(occupied)
          .add(glow.mul(fresnel.mul(0.35).add(0.028)))
          .mul(glass),
      )
      .add(tint.mul(0.15))
      .add(spill)
  } else {
    m.colorNode = tint.mul(relief.add(1)).mul(contact)
    m.emissiveNode = tint.mul(light.mul(2.1)).add(tint.mul(0.15)).add(spill)
  }
  m.roughnessNode = N.float(0.87)
    .sub(glass.mul(0.66))
    .sub(metal.mul(0.46))
    .sub(paving.mul(0.39))
    .add(relief.mul(0.23))
    .clamp(0.11, 1)
  m.metalnessNode = metal.mul(0.35).add(glass.mul(0.12))
  m.normalNode = N.normalize(N.normalView.add(N.vec3(relief.dFdx(), relief.dFdy(), 0).mul(0.38)))
  return m
}

// Road and pavement share one ground mesh. Metre-space grooves stay aligned
// across the entire grid, including both approaches to the river bridges.
function street(p, a, b) {
  const road = p.add(22).div(44).fract().sub(0.5).abs().mul(44)
  const curb = road.x.min(road.y)
  const side = N.smoothstep(4.78, 4.87, curb)
  const joint = p.mul(N.vec2(1.25, 2.5)).fract().sub(0.5).abs()
  const seam = N.smoothstep(0.452, 0.495, joint.x.max(joint.y))
  const block = N.texture(grain(), p.mul(N.vec2(1.25, 2.5)).floor().add(0.5).div(256)).r
  const tile = N.color(0x666579).mul(block.mul(0.21).add(0.98).sub(seam.mul(0.43)))
  const ribs = curb.mul(13).fract().sub(0.5).abs()
  const guide = N.smoothstep(0.14, 0.18, curb.sub(5.69).abs()).oneMinus()
  const concrete = N.mix(
    tile,
    N.color(0xe6ad45).mul(ribs.mul(0.83).add(0.67).sub(seam.mul(0.22))),
    guide,
  )
  const paint = N.smoothstep(0.024, 0.071, curb.sub(4.52).abs()).oneMinus()
  const tar = N.mix(N.color(0x232838), N.color(0x96a2b4), paint)
  const wet = N.smoothstep(0.32, 0.72, b.mul(0.76).add(a.mul(0.24)))
  const lane = N.mix(tar, concrete, side).mul(wet.mul(-0.22).add(1))
  // Corner lamps at (±5.37, ±9.07) and the cool spill of the tenant strips.
  const lamp = road.sub(N.vec2(5.37, 9.07)).length()
  const pool = N.smoothstep(0, 6.5, lamp).oneMinus()
  const band = N.smoothstep(2.6, 8.2, curb).mul(side.oneMinus().mul(0.9).add(0.15))
  const light = N.vec3(1, 0.55, 0.23)
    .mul(pool.mul(0.17))
    .add(glow.mul(band.mul(0.16)))
  return { lane, light, roughness: N.float(0.52).add(side.mul(0.22)).sub(wet.mul(0.31)) }
}
function land(i, group) {
  const [x, z, r, grass, rock] = places[i]
  const extent = Math.ceil((r + 30) / 4) * 4
  const geo = new T.PlaneGeometry(extent * 2, extent * 2, extent / 2, extent / 2).rotateX(-PI / 2)
  const pos = geo.attributes.position
  for (let j = 0; j < pos.count; j++) pos.setY(j, vertex(x + pos.getX(j), z + pos.getZ(j)))
  geo.computeVertexNormals()
  const m = new T.MeshStandardNodeMaterial()
  const p = N.positionWorld.xz
  const a = N.texture(grain(), p.mul(0.34)).r,
    b = N.texture(grain(), p.mul(0.017)).r
  const slope = N.normalWorldGeometry.y
  const dry = N.mix(N.color(rock), N.color(grass), N.smoothstep(0.58, 0.93, slope))
  const city = i === 0 ? street(p, a, b) : null
  const edge = N.smoothstep(170, 183, p.abs().x.max(p.abs().y))
  const soil = city ? N.mix(city.lane, dry, edge) : dry
  const base = N.mix(N.color(0x365368), soil, N.smoothstep(-0.95, -0.25, N.positionWorld.y))
  m.colorNode = base.mul(a.mul(0.2).add(0.76).add(b.mul(0.24)))
  m.roughnessNode = city ? city.roughness : a.mul(0.25).add(0.64)
  m.normalNode = N.normalize(N.normalView.add(N.vec3(a.dFdx(), a.dFdy(), 0).mul(i ? 0.23 : 0.084)))
  m.emissiveNode = base.mul(0.12)
  if (city)
    m.emissiveNode = m.emissiveNode.add(
      city.light.mul(edge.oneMinus()).mul(N.smoothstep(-0.5, 0, N.positionWorld.y)),
    )
  if (i === 2) {
    // Wind ripples and a compressed blue trail through the drift field.
    const wind = N.texture(grain(), p.mul(N.vec2(0.003, 0.031))).r
    const route = p.x.sub(600).sub(p.y.mul(0.096).sin().mul(1.24)).abs()
    const track = N.smoothstep(0.39, 2.8, route.add(wind.sub(0.5).mul(1.62)))
      .oneMinus()
      .mul(N.smoothstep(91, 110, p.y.abs()).oneMinus())
    const ice = N.smoothstep(0.31, 0.68, wind.mul(0.59).add(b.mul(0.41)))
    const shade = N.mix(N.vec3(0.57, 0.71, 0.86), N.vec3(0.96, 0.98, 1), ice)
    m.colorNode = m.colorNode.mul(shade).mul(N.mix(N.vec3(1), N.vec3(0.48, 0.66, 0.83), track))
    m.roughnessNode = N.float(0.94).sub(ice.mul(0.17)).sub(track.mul(0.33))
    m.emissiveNode = base.mul(0.054)
  }
  if (i === 3) {
    const hot = p.x.mul(1.2).add(b.mul(9)).sin().abs().mul(0.73)
    m.emissiveNode = N.color(0xff631b).mul(N.smoothstep(0.013, 0.046, hot).oneMinus().mul(0.9))
  }
  const ground = new T.Mesh(geo, m)
  ground.userData.fixedBatch = true
  ground.position.set(x, 0, z)
  ground.receiveShadow = true
  group.add(ground)
}
function ocean(scene, time) {
  const m = new T.MeshStandardNodeMaterial({
    roughness: 0.22,
    metalness: 0.16,
    transparent: true,
    depthWrite: false,
  })
  const p = N.positionWorld.xz
  const a = N.texture(grain(), p.mul(0.056).add(time.mul(0.017))).r
  const b = N.texture(grain(), p.mul(N.vec2(0.019, 0.087)).sub(time.mul(0.023))).r
  const ripple = a.mul(0.6).add(b.mul(0.4))
  const n = N.vec3(ripple.sub(0.5).mul(0.43), 1, b.sub(0.5).mul(0.33)).normalize()
  m.normalNode = N.cameraViewMatrix.mul(N.vec4(n, 0)).xyz.normalize()
  const rim = N.dot(m.normalNode, N.positionViewDirection).clamp().oneMinus().pow(3)
  m.colorNode = N.mix(N.color(0x145375), N.color(0x62aeb7), ripple)
  m.opacityNode = rim.mul(0.22).add(0.76)
  m.emissiveNode = glow.mul(rim.mul(0.21).add(N.smoothstep(0.72, 0.92, ripple).mul(0.23)))
  const water = new T.Mesh(new T.PlaneGeometry(4400, 4400).rotateX(-PI / 2), m)
  water.position.y = sea
  scene.add(water)
  return water
}

function breach(group, x, z, c, dir, clock) {
  const g = new T.Group()
  g.position.set(x, 5.33, z)
  g.rotation.y = dir > 0 ? 0 : PI
  group.add(g)
  const disk = new T.MeshBasicNodeMaterial({ side: T.DoubleSide })
  const p = N.uv().sub(0.5).mul(2)
  const r = p.length(),
    ang = N.atan(p.y, p.x)
  const turbulence = N.texture(grain(), p.mul(0.032).add(clock.mul(0.009))).r.sub(0.5)
  const ring = ang.mul(7).add(r.mul(14)).sub(clock.mul(1.8)).sin().mul(0.04)
  const edge = r.add(ring).add(turbulence.mul(0.11))
  const flux = edge.mul(24).add(ang.mul(3)).sub(clock.mul(2.7)).sin().mul(0.5).add(0.5)
  const strength = N.smoothstep(0.59, 0.98, edge).mul(1.6).add(flux.mul(0.27).mul(r)).add(0.027)
  disk.colorNode = N.color(c)
    .mul(strength)
    .add(N.smoothstep(0.89, 0.98, edge).mul(0.49))
  g.add(new T.Mesh(new T.CircleGeometry(5.37, 96), disk))
  const frame = new Builder()
  for (let j = 0; j < 54; j++) {
    const theta = (j * PI) / 27
    frame.at(
      0,
      0,
      0,
      0,
      () => {
        const u = 5.55 + 0.18 * Math.cos(j * 5)
        frame.box('metal', stone, u, 0, 0, j % 3 ? 0.47 : 0.81, 0.54, 0.73, { base: true })
        frame.box('daylight', c, u, 0.07, 0.4, 0.27, 0.43, 0.09)
        if (j % 3 === 0) frame.box('daylight', c, u, 0.07, -0.4, 0.27, 0.43, 0.09)
      },
      0,
      theta,
    )
  }
  const mat = new T.MeshBasicNodeMaterial()
  mat.colorNode = N.attribute('color', 'vec3').mul(
    N.step(11.9, N.attribute('skin', 'float')).mul(2.5).add(0.64),
  )
  const rim = new T.Mesh(frame.build(), mat)
  g.add(rim)
  return (t, body) => {
    g.visible = near(body, x, z, 457 * 457)
    if (!g.visible) return
    rim.rotation.z = t * 0.13
    rim.scale.setScalar(1 + 0.02 * Math.sin(t * 2))
  }
}

function atmosphere(scene) {
  const sky = new T.MeshBasicNodeMaterial({ side: T.BackSide, depthWrite: false, fog: false })
  const top = N.uniform(new T.Color()),
    bottom = N.uniform(new T.Color())
  const d = N.positionWorld.sub(N.cameraPosition).normalize()
  const v = d.xz.div(d.y.abs().max(0.06))
  const cloud = N.texture(grain(), v.mul(0.02))
    .r.mul(0.71)
    .add(N.texture(grain(), v.mul(0.081)).r.mul(0.29))
  const rays = N.dot(d, N.vec3(-0.43, 0.43, -0.794).normalize()).max(0)
  const backdrop = N.mix(bottom, top, N.smoothstep(-0.04, 0.65, d.y))
  sky.colorNode = backdrop
    .mul(N.smoothstep(0.37, 0.78, cloud).mul(0.34).add(0.86))
    .add(glow.mul(rays.pow(14).mul(0.18).add(rays.pow(740).mul(0.92))))
  const dome = new T.Mesh(new T.SphereGeometry(800, 36, 21), sky)
  dome.userData.realmSky=true
  dome.renderOrder = 9
  scene.add(dome)
  const a = new T.Color(),
    b = new T.Color()
  return (camera, body) => {
    dome.position.copy(camera.position)
    top.value.setHex(0x222f50)
    bottom.value.setHex(haze)
    for (const [x, z, r, , , skyColor, fog] of places) {
      const weight = 1 - smooth(hypot(body.x - x, body.z - z), r + 25, r + 120)
      top.value.lerp(a.setHex(skyColor), weight)
      bottom.value.lerp(b.setHex(fog), weight)
    }
    scene.fog?.color.copy(bottom.value)
    if (scene.background?.isColor) scene.background.copy(bottom.value)
  }
}

function near(body, x, z, r2) {
  const dx = body.x - x,
    dz = body.z - z
  return dx * dx + dz * dz < r2
}
export function build(scene, clock) {
  const terrain = new T.Group()
  scene.add(terrain)
  const painter = surfaces(true),
    stonework = surfaces(false),
    tiles = new Map(),
    labels = new Builder()
  for (const [x, z, y, draw] of draws) {
    const id = Math.floor(x / 52) * 3000 + Math.floor(z / 52)
    if (!tiles.has(id)) tiles.set(id, new Builder())
    const k = tiles.get(id)
    k.at(x, y, z, 0, () => draw(k))
  }
  for (const k of tiles.values()) {
    labels.signs.push(...k.signs)
    const mesh = new T.Mesh(k.build(), k.skin.includes(skins.glass) ? painter : stonework)
    mesh.userData.fixedBatch = true
    mesh.castShadow = mesh.receiveShadow = true
    terrain.add(mesh)
  }
  terrain.add(labels.placards())
  for (let i = 0; i < places.length; i++) land(i, terrain)
  const time = N.reference('value', 'float', clock)
  const water = ocean(scene, time)
  const rings = portals.map(([x, z, c, dir]) => breach(terrain, x, z, c, dir, time))
  const sky = atmosphere(scene)
  const rng = random(seed)
  const pos = []
  for (let i = 0; i < 850; i++) pos.push(rng() * 66 - 33, rng() * 32, rng() * 66 - 33)
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  const dust = new T.Points(
    geo,
    new T.PointsMaterial({
      color: 0xa3ddff,
      size: 0.065,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    }),
  )
  scene.add(dust)
  // Only entirely fog-hidden batches can retire. Save bounds in world metres.
  const ranges = terrain.children
    .map((mesh) => {
      if (!mesh.geometry) return null
      if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere()
      const sphere = mesh.geometry.boundingSphere
      return {
        mesh,
        x: mesh.position.x + sphere.center.x,
        z: mesh.position.z + sphere.center.z,
        r2: (sphere.radius + 450) ** 2,
      }
    })
    .filter(Boolean)
  return {
    update(t, dt, body, camera) {
      water.position.x = body.x
      water.position.z = body.z
      sky(camera, body)
      for (const spin of rings) spin(t, body)
      for (const q of ranges) q.mesh.visible = near(body, q.x, q.z, q.r2)
      dust.position.set(body.x, body.y + ((t * 1.8) % 8) - 7, body.z)
      dust.rotation.y = 0.06 * t
    },
  }
}

export const world = {
  id: 'solo',
  realm: 'solo-leveling',
  title: 'Solo Leveling',
  number: '07',
  half: 850,
  portal,
  stops,
  drawMap,
  links,
  people,
  build,
  floor,
  obstacle,
  ceiling,
  water: () => sea,
  sky: 0x18233d,
  fog: haze,
  density: 0.0076,
  sun: 0xffdbbf,
  power: 2.38,
  ambient: 1.67,
}
