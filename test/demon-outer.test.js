import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from '../src/world/demon-slayer/maps/journeys.js'
import {roamMotion} from '../src/shared/roam-motion.js'

function outAndBack(points){
 const {place,move,body}=roamMotion(world)
 place(...points[0],0)
 for(const [x,z] of [...points.slice(1),...points.slice(0,-1).reverse()]){
  const max=Math.ceil(Math.hypot(x-body.x,z-body.z)*14)+20
  for(let i=0;i<max;i++){
   const dx=x-body.x,dz=z-body.z
   if(Math.hypot(dx,dz)<.13)break
   move(1/60,{dx,dz,run:true,swing:{x:0,z:0}})
  }
  assert.ok(Math.hypot(x-body.x,z-body.z)<.13,
   'Blocked at '+[body.x,body.y,body.z]+' on the way to '+[x,z])
  assert.equal(body.swim,0)
  assert.equal(body.flying,false)
 }
}

test('Lantern Roads • the loop runs both ways over the two passes',()=>{
 outAndBack([[156,259],[156,168],[156,-156],[-156,-156],[-156,91],[-173,119],
  [-173,155],[-156,155],[-156,168],[156,168]])
})

test('Lantern Roads • all twelve salons, the ward, both wings and both lodges have usable doors',()=>{
 for(const side of [-1,1])for(const z of [110,130,150,186,206,226])outAndBack([[156,z],[156+side*15,z]])
 outAndBack([[-156,211],[-156,138]])
 outAndBack([[-156,168],[-124,168]])
 outAndBack([[-156,168],[-188,168]])
 outAndBack([[-156,-156],[-156,-183]])
 outAndBack([[156,-156],[156,-180]])
})

test('Lantern Roads • travel and interactions land on the intended storey',()=>{
 const {place,body,canEnter}=roamMotion(world)
 const stops=new Set(world.stops.map(([id])=>id))
 assert.equal(stops.size,world.stops.length)
 function clear(x,z,level){
  place(x,z,0,level)
  assert.ok(canEnter(x,z,body.y),'Blocked at '+[x,z])
  if(level!==undefined)assert.ok(Math.abs(body.y-level)<.01)
 }
 for(const [,,x,z,,,level] of world.stops)clear(x,z,level)
 for(const [,x,z,,level] of world.people)clear(x,z,level)
 for(const [x,z,,to,level] of world.links){
  assert.ok(stops.has(to))
  clear(x,z,level)
 }
 assert.ok(world.floor(156,-326)>170)
 assert.ok(world.floor(156,-156)-world.floor(156,168)>50)
 assert.ok(!canEnter(-162.35,138,6.15))
 assert.ok(!canEnter(-146,138,6.15))
})
