import * as nodes from './material-nodes.js'
import * as T from 'three/webgpu'
import { surface } from './surface.js'

import { lightLevels } from '../render/daylight.ts'

export function backdrop(scene, light, clock, cover = { value: 0 }, climate = 'mild') {
  const uniforms = {
    clock,
    night: { value: 0 },
    cover,
    clouds: { value: surface('sky') },
    dusk: { value: 0 },
  }
  const sky = new T.Mesh(
    new T.SphereGeometry(1, 40, 24),
    nodes.daylightSky({ side: T.BackSide, depthWrite: false, uniforms }, light, climate),
  )
  sky.name = 'High cloud and sky'
  sky.frustumCulled = false
  sky.renderOrder = 100
  scene.add(sky)
  return uniforms
}

export function atmosphere({ scene, mat }) {
  const light = new T.DirectionalLight()
  const sky = backdrop(scene, light, mat.breeze, mat.cover)
  const hemi = new T.HemisphereLight(0xfffaff, 0xeac0a1)
  light.castShadow = true
  Object.assign(light.shadow.camera, {
    left: -278,
    right: 278,
    bottom: -258,
    top: 258,
    near: 2,
    far: 800,
  })
  light.shadow.camera.updateProjectionMatrix()
  light.shadow.mapSize.set(4096, 4096)
  light.shadow.normalBias = 0.068
  light.shadow.bias = -0.00013
  light.shadow.radius = 1.6
  light.target.position.z = -34
  scene.add(hemi, light, light.target)
  const fog = new T.Fog(0x93b7cd, 38, 615)
  scene.fog = fog
  const ramp = (target, day, dusk, night) => {
    const a = new T.Color(day), b = new T.Color(dusk), c = new T.Color(night)
    return (gold, dark) => target.copy(a).lerp(b, gold).lerp(c, dark)
  }
  const colours = [
    ramp(fog.color,0x93b7cd,0xcc8a70,0x374765),
    ramp(light.color,0xffe5c1,0xff9858,0xadc9ff),
    ramp(hemi.color,0xcde3ff,0xb3baff,0x89a5ec),
    ramp(hemi.groundColor,0xf2c69a,0x9c6864,0x767197),
  ]
  const mix=T.MathUtils.lerp
  return (dusk, night = 0) => {
    const gold = Number(dusk)
    fog.near = 38 - gold*19
    fog.far = 615 - gold*105 - night*95
    for (const colour of colours) colour(gold, night)
    const y=309 - 200*gold + 55*night
    const moved = Math.abs(light.position.y-y)>1
    if(moved)light.position.set(-259,y,217-99*gold-100*night)
    const {grove,sunset,moon} = lightLevels
    light.intensity = mix(mix(grove.key,sunset.key,gold),moon.key,night)
    hemi.intensity = mix(mix(grove.fill,sunset.fill,gold),moon.fill,night)
    sky.dusk.value = gold
    sky.night.value = night
    return moved
  }
}
