import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { random, smooth } from '../../../shared/terrain-math.js'
import { Kit } from '../../black-clover/maps/kit.js'
import { meadows } from '../../meadows.js'
import { weatherBands } from '../../weather-bands.js'

// The clearing fits between the south shore and the railway. Do not tint
// the warehouse, the shrine or a traveler swimming under the bridge.
export function clearing(x,z) {
  return 1-smooth(Math.hypot((x-88)*.77,z-189),23,36)
}

export const climateBands=weatherBands([{
  weight:clearing,
  sky:0x44668b, haze:0xffd9ae, clouds:0xf8e7df, density:.0305,
  sun:0xffeaca, power:1.04, ambient:1.09, dimming:.88
}])

function coffer() {
  const k=new Kit()
  k.box('metal',0x5d6175,0,-2.52,0,2.7,5.04,.26,{base:true})
  for(const d of [-1,1]){
    k.box('timber',0xb6c6e0,d*1.22,-2.4,.18,.17,4.8,.14,{base:true})
    k.box('metal',0xa5b7bd,0,d*2.36-.058,.18,2.28,.116,.13,{base:true})
    k.box('ashlar',0x98a4be,0,d*1.13-.97,.161,1.9,1.94,.16,{base:true})
    k.box('timber',0x747f9b,0,d*1.13-.85,.245,1.68,1.7,.045,{base:true})
  }
  k.box('metal',0xffe199,.89,-.14,.29,.18,.28,.16,{base:true})
  return k.build().rotateX(Math.PI/2)
}

// A vault of individually framed shutters, fenestrated along its spine.
// One indexed geometry and one instanced draw for the entire ceiling.
export function vault() {
  const material = new T.MeshBasicNodeMaterial({transparent:true, fog:false})
  const r=random(976), dummy=new T.Object3D(), col=new T.Color()
  const panels=new T.InstancedMesh(coffer(),material,49*31)
  panels.name='Door Field • vaulted gallery'
  panels.position.set(88,0,189)
  panels.renderOrder=3
  const finishes=[0xbbebff,0x7581ad,0x818388,0xffc3a9,0x7ebac7,0x9c8d94,0x8ac9ee]
  let n=0
  for(let i=-24;i<=24;i++)for(let j=-15;j<=15;j++){
    if((!i && j%4) || r()<.029) continue
    const x=i*2.8,z=(j+.5*(i&1))*5.15
    if(x*x+z*z>77*77)continue
    const rad=Math.hypot(x,z)
    const h=33.8-.0024*rad*rad
    dummy.position.set(x,h-r()*.74,z)
    dummy.rotation.set(.0048*z,0,-.0048*x)
    dummy.updateMatrix()
    panels.setMatrixAt(n,dummy.matrix)
    const tint=finishes[Math.floor(r()*finishes.length)]
    panels.setColorAt(n++,col.set(tint).multiplyScalar(.54+.68*r()))
  }
  panels.count=n
  panels.computeBoundingSphere()
  return panels
}

export function doorField(scene, clock, night, ground, obstacle) {
  const gallery=vault()
  // The exit seam is visible through the fog at either end of the walk.
  const seam = new T.MeshBasicNodeMaterial({fog:false})
  const t = N.reference('value','float',clock)
  seam.colorNode = N.vec3(2.71, .71, .26).mul(t.mul(1.7).sin().mul(.12).add(.88))
  const exit = new T.Group()
  exit.position.set(88,0,173.225)
  const jamb = new T.BoxGeometry(.065,3.42,.042)
  for(const d of [-1,1]) {
    const light = new T.Mesh(jamb,seam)
    light.position.set(.907*d,1.71,0)
    exit.add(light)
  }
  const lintel = new T.Mesh(new T.BoxGeometry(1.87,.065,.042),seam)
  lintel.position.y=3.39
  exit.add(lintel)
  scene.add(exit)
  const amount=N.uniform(0)
  const distance=N.positionWorld.xz.sub(N.cameraPosition.xz).length()
  const light=N.reference('value','float',night).mul(-.72).add(1)
  gallery.material.opacityNode=N.smoothstep(42,78,distance).oneMinus().mul(amount)
  gallery.material.colorNode=N.attribute('color','vec3').mul(light)
  gallery.visible=false
  scene.add(gallery)
  const flowers=[0xffd984,0xe55263,0xfff3e9,0xbca5ff,0xffb452]
  meadows(scene,clock,{ground,obstacle,beds:[
    [88,188,66,54,3950,null,1.06],
    [88,189,61,49,2100,flowers,1.04],
    ...[-1,1].map(d=>[88+d*4.52,190,6.4,33,475,flowers,1.45]),
  ]})
  return ({x,z})=>{
    amount.value=clearing(x,z)
    gallery.visible=amount.value>0
    exit.visible=amount.value>0
  }
}
