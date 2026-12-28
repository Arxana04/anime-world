import assert from 'node:assert/strict'
import test from 'node:test'
import {roamMotion} from '../src/shared/roam-motion.js'
import {world} from '../src/world/jujutsu-kaisen/maps/journeys.js'

function walk(x,z,y){
 const m=roamMotion(world)
 m.place(x,z,0,y)
 return (dx,dz,metres)=>{
   for(let i=0;i<Math.round(metres/.08);i++)
     m.move(1/60,{dx,dz,run:false,swing:{held:false,x:0,z:0}})
   return {...m.body}
 }
}
test('Every atlas, link and guide position has dry support and headroom',()=>{
 const points=[
   ...world.stops.map(([id,,x,z,,,y])=>[id,x,z,y]),
   ...world.people.map(([id,x,z,,y])=>[id,x,z,y]),
   ...world.links.map(([x,z,label,to,h])=>{
     assert.ok(world.stops.some(([id])=>id===to))
     return [label,x,z,h]
   }),
   ['portal',world.portal.x,world.portal.z]
 ]
 for(const [id,x,z,h] of points){
   const y=world.floor(x,z,h)
   assert.ok(y>world.water(x,z),id)
   assert.ok(world.obstacle(x,z,.32,y)<=y+.01,id)
   assert.ok(world.ceiling(x,z,y)>y+1.78,id)
   assert.equal(walk(x,z,h)(0,0,1).y,h??y,id)
 }
})
test('Both city axes reach the islands and return without a jump or swimming',()=>{
 for(const x of [-168,168]){
   const move=walk(x,254,4)
   for(const dir of [-1,1]){
     for(let i=0;i<21;i++){
       const body=move(0,dir,20)
       assert.equal(body.swim,0)
       assert.ok(Math.abs(body.z-((dir===-1?254:-166)+dir*(i+1)*20))<.05,JSON.stringify(body))
     }
   }
 }
})
test('Sendai stairs and the western pedestrian deck loop over the street in both directions',()=>{
 const move=walk(162,187)
 const route=[[0,-1,19],[-1,0,11],[0,-1,28],[1,0,11],[0,-1,19]]
 for(const dir of [1,-1]){
   for(const [i,[dx,dz,d]] of (dir===1?route:route.toReversed()).entries()){
     const b=move(dx*dir,dz*dir,d)
     assert.ok(Math.abs(b.y-(i===4?4:9))<.01,JSON.stringify(b))
   }
 }
 assert.equal(world.ceiling(168,168,4),8.39)
 assert.equal(world.floor(168,168,4),4)
 assert.equal(world.floor(168,168,9),9)
})
test('North service path links both cities and both shrine and void moats can be swum out of',()=>{
 const link=walk(-168,104)
 assert.ok(link(1,0,336).x>167.9)
 assert.ok(link(-1,0,336).x<-167.9)
 for(const x of [-168,168]){
   const move=walk(x+9,-108)
   assert.ok(move(0,-1,37).swim>.999)
   const dry=move(0,1,44)
   assert.equal(dry.swim,0)
   assert.equal(dry.y,4)
 }
})
test('The belfry roof follows the eaves while the aisle below stays open',()=>{
 assert.equal(world.floor(-168,-168,4),4)
 assert.ok(world.floor(-168,-168)>world.floor(-168,-159)+4)
 assert.equal(world.ceiling(-168,-168,4),6.7)
 assert.equal(world.floor(-168,133),11)
 assert.equal(world.floor(-168,133,4),4.1)
})
test('Six rows of theatre seats are climbable from the stage on either side',()=>{
 for(const dir of [-1,1]){
   const move=walk(-168,168,4)
   const top=move(dir,0,14.4)
   assert.ok(Math.abs(top.y-6.06)<.01)
   const stage=move(-dir,0,14.4)
   assert.ok(Math.abs(stage.x+168)<.01)
   assert.equal(stage.y,4)
 }
})
test('Railings catch a walker on the crossing and approach but leave clear lateral routes',()=>{
 const deck=walk(168,169,9)
 const rail=deck(0,-1,12)
 assert.ok(rail.z>164&&rail.z<164.5)
 assert.equal(rail.y,9)
 const bridge=walk(-168,-130,4)
 const edge=bridge(1,0,8)
 assert.ok(edge.x>-166&&edge.x<-165)
 assert.equal(edge.y,4)
 const shop=walk(-168,135,4.1)
 const counter=shop(1,0,9)
 assert.ok(counter.x<-163&&counter.x>-164)
 assert.ok(shop(-1,0,9).x<-172)
})
test('Flight can descend onto the market, then leave and re-enter underneath',()=>{
 const m=roamMotion(world)
 m.place(-168,133,0,11)
 function step(dx,dz,frames,rise=0,toggle=false){
   for(let i=0;i<frames;i++)m.move(1/60,{dx,dz,run:false,rise,toggle:toggle&&!i,swing:{held:false,x:0,z:0}})
   return {...m.body}
 }
 const air=step(0,0,45,1,true)
 assert.ok(air.y>20&&air.flying)
 const landed=step(0,0,120,-1)
 assert.equal(landed.y,11)
 assert.equal(landed.flying,false)
 assert.equal(step(0,1,180).y,4)
 assert.equal(step(0,-1,180).y,4.1)
})
