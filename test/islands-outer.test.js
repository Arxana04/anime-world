import assert from 'node:assert/strict'
import test from 'node:test'
import {world,weather} from '../src/world/one-piece/maps/journeys.js'
import {roamMotion} from '../src/shared/roam-motion.js'
import {emerge} from '../src/shared/emerge.js'

const ports=world.stops.filter((_,i)=>i%3===0)
test('outer island arrivals, residents and reciprocal ferry connections',()=>{
 const motion=roamMotion(world)
 assert.equal(ports.length,7)
 assert.equal(new Set(world.stops.map(([id])=>id)).size,21)
 assert.equal(world.links.length,14)
 function dry(x,z,y,id){
   motion.place(x,z,0,y)
   assert.equal(motion.body.swim,0,id)
   assert.ok(motion.canEnter(x,z,motion.body.y),id)
 }
 const gate=emerge(world.portal)
 dry(gate.x,gate.z,undefined,'gate')
 for(const [id,,x,z,,,y] of world.stops)dry(x,z,y,id)
 for(const [id,x,z,,y] of world.people)dry(x,z,y,id)
 for(const [id,,x,z] of ports){
   const route=world.links.filter(([a,b])=>Math.hypot(x-a,z-b)<15)
   assert.equal(route.length,2)
   for(const [a,b,,key,y] of route){
     dry(a,b,y,key)
     const [,,u,v]=ports.find(([name])=>name===key)
     assert.ok(world.links.some(([c,d,,to])=>to===id&&Math.hypot(c-u,d-v)<15))
   }
   assert.ok(world.floor(x+125,z-90)<world.water())
 }
})

test('run from each pier through the public hall and back without flying',()=>{
 for(const [id,,x,z,,,y] of ports){
   const {body,place,move}=roamMotion(world)
   place(x,z+12,0,y)
   for(const dz of [-1,1]){
     const end=dz<0?z-121:z+12
     for(let frame=0;frame<860&&dz*(end-body.z)>0;frame++){
       move(1/60,{dx:0,dz,run:true,swing:{held:false,x:0,z:0}})
       assert.ok(body.swim===0&&Math.abs(body.y-y)<.3,id+' '+body.z)
     }
     assert.ok(Math.abs(body.z-end)<.21,id+' stalled at '+body.z)
     if(dz<0)assert.ok(world.ceiling(body.x,body.z,body.y)<body.y+9,id)
   }
 }
})

test('Wano bridge carries the walk over the canal and Skypiea leaves open sea underneath',()=>{
 const [,,x,z]=ports.find(([id])=>id==='wano')
 const canal=z-73
 assert.ok(world.floor(x+10,canal)<world.water())
 assert.ok(world.floor(x,canal)>0)
 assert.ok(world.floor(x,canal,-3)<world.water())
 const [,,u,v]=ports.find(([id])=>id==='skypiea')
 assert.ok(world.floor(u,v-90,0)<world.water())
 assert.ok(world.floor(u,v-90)>80)
 assert.ok(world.ceiling(u,v-90,0)>60)
})

test('Dressrosa arena can be reached from the cross street and left by the same arch',()=>{
 const [,,x,z]=ports.find(([id])=>id==='dressrosa')
 const {place,body,move}=roamMotion(world)
 place(x,z-73,0)
 for(const dx of [-1,1]){
   const goal=dx<0?x-46:x
   for(let frame=0;frame<340&&dx*(goal-body.x)>0;frame++){
     move(1/60,{dx,dz:0,run:true,swing:{held:false,x:0,z:0}})
   }
   assert.ok(Math.abs(body.x-goal)<.21,'stalled at '+body.x)
 }
})

test('hall arrival has space for the camera and a path back through the doorway',()=>{
 for(const [id,,x,z,yaw,,y] of world.stops.filter(([id])=>id.endsWith('-hall'))){
   const {place,body,canEnter,move}=roamMotion(world)
   place(x,z,yaw,y)
   for(let d=.1;d<=4;d+=.1)assert.ok(canEnter(x+Math.sin(yaw)*d,z+Math.cos(yaw)*d,body.y),id)
   for(const [dx,dz,n] of [[1,0,39],[0,1,106]]){
     for(let i=0;i<n;i++)move(1/60,{dx,dz,run:false,swing:{held:false,x:0,z:0}})
   }
   assert.ok(body.z>z+8,id)
 }
})

test('Island weather changes smoothly through the harbor and stays out of the sea below Skypiea',()=>{
  for(const [id,,x,z,,,level] of ports){
    const local=weather.at(x,z-90,level)
    assert.equal(local.band.id,id)
    assert.equal(local.amount,1)
    assert.equal(weather.at(x,z,level).band.id,id)
    const approach=weather.at(x,z+13,level)
    assert.ok(approach.amount>0 && approach.amount<1)
    assert.ok(Math.abs(weather.at(x,z+13.001,level).amount-approach.amount)<.001)
  }
  assert.equal(weather.at(0,0,-2),undefined)
  assert.equal(weather.at(0,0,84).amount,1)
  assert.ok(Math.abs(weather.at(0,0,56).amount-.5)<.0001)
  assert.equal(weather.at(426,355,.5),undefined)
})

test('Named grove landings support a descent from above but leave open water at the roots',()=>{
 const h=47+.14*36
 const x=296+35,z=160+36
 const y=world.obstacle(x,z,0,100)
 assert.ok(Math.abs(y-(.21+h+13.8))<.002)
 assert.ok(world.obstacle(x,z,.2,1)<=.3)
 assert.ok(world.ceiling(x,z,1)>6)
 for(const side of [-1,1]){
   const u=-296+26*side,v=160+117
   // Test the seabed below the keel and the swim lane beside it. At −4 m
   // this point is within the timber hull, which must support the deck.
   assert.ok(world.floor(u,v,-6)<world.water(u,v))
   assert.equal(world.ceiling(u,v,-6),-4.8)
   assert.ok(world.floor(u+8*side,v)<world.water(u,v))
   assert.equal(world.floor(u,v,-4),world.floor(u,v))
   assert.ok(world.floor(u,v)>world.water(u,v))
 }
})

