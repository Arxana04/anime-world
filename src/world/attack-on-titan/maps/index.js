import { serviceStair } from './world/rooftop.js'
import { hoist } from './world/hoist.js'
import * as T from 'three/webgpu'
import { Batch } from './core/batch.js'
import { resetSeed, damp } from './core/math.js'
import { surfaces, prepareSurfaces, time, night } from './materials/surfaces.js'
import { Collision } from './player/collision.js'
import { district } from './world/district.js'
import { terrain } from './world/terrain.js'
import { walls } from './world/walls.js'
import { waterfront } from './world/wharf.js'
import { greenery } from './world/foliage.js'
import { water } from './world/water.js'
import { inCanal, waterline } from './world/hydraulics.js'
import { inside } from './world/layout.js'
import { stops, links, people, portal, atlas } from './plan.js'
import { atmosphere } from './sky.js'

let physics = new Collision(), houses=[]
const height = y => Number.isFinite(y) ? y : 0

function build(scene,clock,{camera,renderer,sun,sunDir,night:phase}){
  resetSeed()
  time.value=night.value=0
  houses=[]
  physics=new Collision()
  const w = {
    scene,camera,sun,physics,houses,
    door:new T.Group(),northDoor:new T.Group(),lift:new T.Group(),gates:[],
    smoke:[],boats:[],wells:[],trees:[],shrubs:[],doors:[],
    ...surfaces(),
  }
  scene.add(w.lift,w.door,w.northDoor)
  w.batch=new Batch(scene,w.mat,true)
  terrain(w)
  walls(w)
  district(w)
  waterfront(w)
  serviceStair(w)
  w.batch.finish()
  w.paintGround(sunDir)
  const grow=greenery(w),flow=water(w),sky=atmosphere(w,sunDir)
  const car=hoist(w)
  let foot=-1, lastWake=0
  return {
    transport:car.transport, arrive:car.arrive,
    update(t,dt,body){
      time.value=t
      night.value=phase.value
      const eye=camera.position
      for(const d of w.doors){
        const near=body.y<3 && Math.hypot(body.x-d.x,body.z-d.z)<(d.open?3.4:2.9)
        d.open=near
        d.amount=damp(d.amount,+near,10,dt)
        d.hinge.rotation.y=d.yaw+d.amount*1.52
        d.col.on=d.amount<0.8
      }
      for(const {group,collider,z} of w.gates){
        const near=Math.abs(body.x)<11 && Math.abs(body.z-z)<18 && body.y<22
        group.position.y=damp(group.position.y,near?14:0,2,dt)
        collider.base=group.position.y
      }
      car.call(body,dt)
      const beat=Math.floor(body.stride/Math.PI)
      if(body.gait>0.5 && !body.air && foot!==beat){
        foot=beat
        const s=beat%2===0?0.11:-0.11
        w.tracks.stamp(body.x+s*Math.cos(body.yaw),body.z-s*Math.sin(body.yaw),body.yaw,0.14,0.29)
      }
      if(body.swim>0.4 && body.gait>0.15 && t-lastWake>0.17){
        w.wake(body,body.gait)
        lastWake=t
      }
      w.bell.rotation.x=Math.sin(t*4.6)*Math.exp(-(t%45)*0.53)*0.54
      sky.update(t)
      w.groundPatches.visible=eye.y>32 || !inside(eye.x,eye.z,12) || w.gates.some(({group})=>group.position.y>.1)
      w.streamLand(eye)
      grow(4)
      flow(4)
      w.batch.update(eye.x,eye.y,eye.z,4,false,renderer.shadowMap.needsUpdate?null:camera)
    },
    dispose(){
      sky.dispose()
      houses=[]
      physics=new Collision()
    }
  }
}
export const world = {
  id:'titan', realm:'attack-on-titan', number:'10',title:'Attack on Titan',
  half:330, outside:"Paradis • Open countryside", prepare:prepareSurfaces, fly:true, stops,links,people,portal,
  floor:(x,z,y)=>physics.ground(x,z,height(y)),
  obstacle:(x,z,pad=.32,y)=>physics.bound(x,z,pad,height(y),false),
  ceiling:(x,z,y)=>physics.bound(x,z,.18,height(y),true),
  water:(x,z)=>inCanal(x,z)?waterline:-Infinity,
  drawMap:ctx=>atlas(ctx,houses), build,
  sky:0x86c9f2,fog:0xc6dbdf,density:.0027,sun:0xffe1ab,power:2.42,ambient:1.71
}
