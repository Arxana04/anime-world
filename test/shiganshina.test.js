import { serviceStair, warehouse, rooftop } from "../src/world/attack-on-titan/maps/world/rooftop.js"
import {test} from 'node:test'
import assert from 'node:assert/strict'
import { roamMotion } from '../src/shared/roam-motion.js'
import { atlasPins } from '../src/shared/atlas-pins.js'
import { Collision } from '../src/world/attack-on-titan/maps/player/collision.js'
import { hoist } from '../src/world/attack-on-titan/maps/world/hoist.js'
import { bridges } from '../src/world/attack-on-titan/maps/world/layout.js'
import { footbridge, deckY } from '../src/world/attack-on-titan/maps/world/crossing.js'
import { embankment } from '../src/world/attack-on-titan/maps/world/terrain.js'
import { fountainCollision } from '../src/world/attack-on-titan/maps/world/props.js'
import { inCanal,waterline,canalBed } from '../src/world/attack-on-titan/maps/world/hydraulics.js'
import { stops, people, links, portal } from '../src/world/attack-on-titan/maps/plan.js'
import { emerge } from '../src/shared/emerge.js'

function route(){
  const physics=new Collision()
  const district={physics,batch:{frame:()=>({box(){},part(){},beam(){}})}}
  embankment(district)
  for(const z of bridges)footbridge(district,z)
  const world={
   fly:true,
   floor:(x,z,y)=>physics.ground(x,z,Number.isFinite(y)?y:0),
   water:(x,z)=>inCanal(x,z)?waterline:-Infinity,
   obstacle:(x,z,r,y)=>physics.bound(x,z,r,y,false),
   ceiling:(x,z,y)=>physics.bound(x,z,.18,y,true)
  }
  const m=roamMotion(world)
  return {m,physics,walk(n,dx,dz,options){
     for(let i=0;i<n;i++)m.move(1/60,{dx,dz,rise:0,swing:{x:0,z:0},...options})
  }}
}

test('all five stone bridges retain a dry crossing and a submerged channel in both directions',()=>{
 const {m,walk}=route()
 assert.equal(bridges.length,5)
 for(const z of bridges)for(const sign of [-1,1]){
   m.place(-32-sign*12,z,0,0)
   walk(150,sign,0)
   assert.equal(m.body.y,deckY)
   assert.equal(m.body.swim,0)
   walk(150,sign,0)
   assert.ok(sign*(m.body.x+32)>11.8)
   assert.equal(m.body.y,0)
   m.place(-32,z-7*sign,0,canalBed)
   walk(120,0,sign)
   assert.equal(m.body.y,canalBed)
   assert.ok(m.body.swim>.99)
   walk(120,0,sign)
   assert.ok(sign*(m.body.z-z)>7)
 }
})
test('quay steps on both banks allow a walk in, swim and walk out with no special input',()=>{
 const {m,walk}=route()
 for(const z of [13.7,14.3])for(const sign of [-1,1]){
    m.place(-32-sign*7,z,0)
    walk(105,sign,0)
    assert.ok(m.body.swim>.95)
    walk(110,sign,0)
    assert.ok(sign*(m.body.x+32)>6)
    assert.equal(m.body.y,0)
 }
})
test('atlas destinations, residents and local transport stand on stable ground or a supported level',()=>{
 const {m,walk}=route()
 const pins=atlasPins(stops,330)
 for (const [i, [x,z]] of pins.entries()){
   assert.ok(Math.max(Math.abs(x),Math.abs(z))<330*.94)
   for(const [u,v] of pins.slice(i+1))assert.ok(Math.hypot(x-u,z-v)>.13*330)
 }
 function check(x,z,y,label){
    m.place(x,z,0,y)
    const base=m.body.y
    assert.ok(m.canEnter(x,z,base),label)
    assert.equal(m.body.swim,0,label)
    walk(10,0,0)
    assert.equal(m.body.y,base,label)
 }
 const exit=emerge(portal)
 check(exit.x,exit.z,exit.y,'exit')
 for(const [key,,x,z,,,height] of stops)check(x,z,height,key)
 for(const [label,x,z,,height] of people)check(x,z,height,label)
 for(const [x,z,label,to,height] of links){
   assert.ok(stops.some(([id])=>id===to))
   check(x,z,height,label)
 }
 for(const [u,v] of [[-1,0],[1,0],[0,1],[0,-1]]){
   m.place(u*332,v*332,0)
   walk(60,u,v)
   assert.ok(Math.hypot(m.body.x,m.body.z)>336)
 }
})
test('wall lift carries the traveller on its actual deck and resets between map jumps',()=>{
 const {m,physics}=route()
 const lift={position:{y:0}}
 const control=hoist({lift,physics})
 m.place(24,-116,0)
 control.arrive(m.body)
 for(const to of ['summit','lift']){
    const expected=to==='summit'?50:0
    const ride=control.transport({to},m.body,0,0)
    let previous=m.body.y,done=false
    for(let i=0;i<800;i++){
      const step=ride(1/60)
      assert.equal(m.body.y,physics.liftY)
      assert.equal(m.body.y,lift.position.y)
      assert.ok(Math.abs(previous-m.body.y)<.24)
      previous=m.body.y
      if(step.done){done=true;break}
    }
    assert.ok(done)
    assert.equal(m.body.y,expected)
 }
 control.transport({to:'summit'},m.body,0,0)(3)
 assert.ok(physics.liftY>0)
 m.place(24,-116,0)
 control.arrive(m.body)
 assert.equal(physics.liftY,0)
})

test('warehouse service stair, turn, sloped roof and ridge form one walk both ways',()=>{
 const {m,walk,physics}=route()
 serviceStair({physics,batch:{frame:()=>({box(){},part(){},beam(){}})}})
 const {height:h, rise, x, z}=warehouse
 const pitch=rise/9
 physics.add(x,z,18.13,12.13,h,0,-1,'house')
 physics.addRoof(x,z,19.07,13.02,h+rise+.0925*Math.hypot(pitch,1),pitch,0,h-.46*pitch-.24)
 physics.addRoof(x,z,.64,13.06,h+rise+.365,2.24,0,h+rise-.27,.082)
 const [, , rx,rz, , ,ridge]=rooftop
 m.place(-134.85,rz+15.2,0,0)
 walk(190,0,-1)
 assert.ok(Math.abs(m.body.z-rz)<.01)
 assert.equal(m.body.y,6.42)
 walk(136,1,0)
 assert.ok(Math.abs(m.body.x-rx)<.05)
 assert.equal(m.body.y,ridge)
 walk(136,-1,0)
 assert.ok(Math.abs(m.body.x+134.85)<.05)
 assert.equal(m.body.y,6.42)
 walk(190,0,1)
 assert.ok(m.body.z>-91)
 assert.equal(m.body.y,0)
})

test('market fountain blocks walking, jumping and flying through every circular tier',()=>{
 const {m,walk,physics}=route()
 fountainCollision(physics)
 // Ground approach from all four cardinal directions and diagonals stops on the plinth outside the rim.
 for(const [dx,dz] of [[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1]]){
   const len=Math.hypot(dx,dz)
   const ux=dx/len, uz=dz/len
   m.place(-ux*6,-uz*6,0,0)
   walk(180,ux,uz,{run:1})
   const dist=Math.hypot(m.body.x,m.body.z)
   assert.ok(dist>3.3 && dist<3.55,`expected stop on plinth outside circular rim, got ${dist.toFixed(3)}`)
   assert.equal(m.body.y,0.26)
 }
 // Jump from the plaza or plinth while sprinting straight toward the center: cannot pass through.
 for(const start of [4.2,3.6]){
   m.place(0,start,0,0)
   for(let i=0;i<220;i++)m.move(1/60,{dx:0,dz:-1,run:1,jump:i===15,rise:0,swing:{x:0,z:0}})
   assert.ok(m.body.z>1.65,`expected jump to stop against middle bowl/pedestal, got z=${m.body.z.toFixed(3)}`)
   assert.ok(m.body.y<=0.985,`expected rim or basin floor support, got y=${m.body.y.toFixed(3)}`)
 }
 // Flying horizontally into every tier stops outside its circular collider.
 for(const [y,minR] of [[0.5,3.4],[1.8,1.75],[3.2,1.05],[4.4,0.6]]){
   m.place(0,5,0,0)
   m.body.flying=true
   m.body.y=y
   walk(180,0,-1,{run:0})
   assert.ok(m.body.z>minR,`flying at y=${y} passed through fountain to z=${m.body.z.toFixed(3)}`)
 }
 // Flying near a bowl lip steps onto its upper surface instead of passing through the stonework.
 for(const [y,expectedTop,minR] of [[2.3,2.67,1.05],[4.0,4.34,0.6]]){
   m.place(0,5,0,0)
   m.body.flying=true
   m.body.y=y
   walk(180,0,-1,{run:0})
   assert.equal(m.body.y,expectedTop)
   assert.ok(m.body.z>minR,`flying at y=${y} passed through upper tier to z=${m.body.z.toFixed(3)}`)
 }
 // Flying cleanly above the finial passes over the fountain.
 m.place(0,5,0,0)
 m.body.flying=true
 m.body.y=5.2
 walk(120,0,-1,{run:0})
 assert.ok(m.body.z<-5)
})
