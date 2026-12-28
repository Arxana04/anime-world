import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three/webgpu'
import {match} from '../src/world/tokyo-ghoul/maps/duel.js'
import {entries,doors} from '../src/world/tokyo-ghoul/maps/shopfronts.js'
import {layout} from '../src/world/tokyo-ghoul/maps/plan.js'
import {ferryMotion,quay,wharf,platform,onLaunch} from '../src/world/tokyo-ghoul/maps/ferry.js'
import {district} from '../src/world/tokyo-ghoul/maps/streets.js'
import {world} from '../src/world/tokyo-ghoul/maps/index.js'

const passenger=()=>({x:22,z:quay,y:platform,yaw:0,stride:0,gait:0})
test('launch and supporting deck stay attached in both directions and on a cancelled trip',()=>{
 const pilot=ferryMotion()
 const body=passenger()
 for(const [to,end] of [['terminal',wharf],['pier',quay]]){
  const tick=pilot.transport({to},body,0,.1)
  for(let i=0;i<1300;i++){
   const {done}=tick(1/60)
   if(Math.abs(pilot.state.speed)>.01){
     assert.equal(body.z,pilot.state.z)
     assert.ok(onLaunch(body.x,body.z,pilot.state.z))
   }
   assert.equal(body.y,platform)
   if(done)break
  }
  assert.equal(pilot.state.z,end)
  assert.equal(body.z,end)
  assert.equal(pilot.state.moving,false)
 }
 const ride=pilot.transport({to:'terminal'},body,0,0)
 for(let i=0;i<400;i++)ride(.016)
 assert.ok(pilot.state.moving)
 pilot.arrive({x:88,z:-84})
 assert.equal(pilot.state.speed,0)
 assert.equal(pilot.state.moving,false)
 assert.equal(pilot.transport({to:'gallery'},body,0,0),null)
})
test('the three storefronts open on approach, stay open when occupied and close behind',()=>{
 const p=layout(),doorways=entries(p)
 const scene=new T.Scene(),mat=new T.MeshBasicMaterial()
 const tick=doors(scene,doorways,{detailed:mat,smooth:mat})
 for(const {x,z,h} of doorways){
   const top=()=>p.obstacle(x,z,.32,0)
   assert.equal(top(),h)
   for(const dir of [-1,1]){
     for(let i=0;i<30;i++)tick(1/60,{x,z:z+dir*2.2,y:0})
     assert.equal(top(),-Infinity)
     tick(1,{x,z,y:1.45})
     assert.equal(top(),-Infinity)
     tick(1,{x,z:z-dir*7,y:0})
     assert.equal(top(),h)
   }
 }
})
test('all street batches have finite geometry, including the bridge cables',()=>{
 let n=0
 for(const kit of district().batches()){
   assert.ok(kit.xyz.every(Number.isFinite))
   n++
 }
 assert.ok(n>4)
 assert.equal(world.floor(0,266,10),10)
 assert.ok(world.floor(0,266,-2)<-2)
 assert.ok(world.ceiling(0,266,-2)>3)
})
const entrant=()=>({x:88,y:0,z:-84,flying:false})
const step=(m,b,goal)=>{for(let i=0;i<2000&&m.state!==goal;i++)m.tick(.016,b);assert.equal(m.state,goal)}
test('ward fight telegraphs a locked target, allows dodging and counts only nearby blows',()=>{
 const m=match(),b=entrant()
 assert.ok(m.prompt(b))
 assert.ok(m.start(b))
 assert.equal(m.start(b),false)
 assert.equal(m.aim(b,0,10),undefined)
 assert.equal(m.aim(b,Math.PI,10),m.target)
 assert.equal(m.aim(b,Math.PI,2),undefined)
 assert.equal(m.strike({x:10,z:-84,y:0},3,3),false)
 step(m,b,'windup')
 const old=m.mark.x
 b.x+=4.2
 step(m,b,'swing')
 assert.equal(m.mark.x,old)
 assert.equal(m.health,100)
 for(let i=0;i<4;i++)m.strike(m.target,1,3)
 assert.equal(m.state,'won')
 assert.equal(m.guard,0)
 assert.ok(m.start(b))
 assert.equal(m.guard,340)
 b.flying=true
 m.tick(.02,b)
 assert.equal(m.state,'idle')
 assert.equal(m.prompt(b),'')
})
test('a failed fight is retryable and does not write a campaign reward',()=>{
 const b=entrant(),m=match()
 assert.ok(m.start(b))
 step(m,b,'lost')
 assert.equal(m.health,0)
 assert.match(m.prompt(b),/Retry/)
 assert.ok(m.start(b))
 assert.equal(m.health,100)
 b.z=-53
 m.tick(.016,b)
 assert.equal(m.state,'idle')
})
