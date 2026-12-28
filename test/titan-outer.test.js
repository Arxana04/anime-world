import test from 'node:test'
import assert from 'node:assert/strict'
import {world} from '../src/world/attack-on-titan/maps/journeys.js'
import {roamMotion} from '../src/shared/roam-motion.js'

function roundTrip(points){
 const {place,move,body}=roamMotion(world)
 const [a,b,y]=points[0]
 place(a,b,0,y)
 for(const [x,z,h] of [...points.slice(1),...points.slice(0,-1).reverse()]){
   const limit=Math.ceil(Math.hypot(x-body.x,z-body.z)*14)+50
   for(let i=0;i<limit;i++){
     const dx=x-body.x,dz=z-body.z
     if(Math.hypot(dx,dz)<.12)break
     move(1/60,{dx,dz,run:true,swing:{x:0,z:0}})
   }
   assert.ok(Math.hypot(x-body.x,z-body.z)<.12,'blocked at '+[body.x,body.y,body.z]+' to '+[x,z])
   assert.equal(body.swim,0)
   assert.equal(body.flying,false)
   if(h!==undefined)assert.ok(Math.abs(h-body.y)<.22,'level '+body.y+' at '+[x,z]+' expected '+h)
 }
}

test('Wall Rose • gates to the seaside and along the pier to the steamer',()=>{
 roundTrip([[-220,-310],[-220,-180,40],[-220,88,18],[-220,216],[-128,216],[-128,222],[-124,222],[-124,225,.21]])
 roundTrip([[-220,216],[-220,292]])
})
test('Wall Rose • the canal bridges, high walk, reading room and granary',()=>{
 roundTrip([[-220,-180,40],[-269,-180,40.11],[-300,-180],[-300,-161],[-306,-161],[-306,-272,90],[-220,-272,90]])
 for(const z of [-235,-125])roundTrip([[-220,z,40],[-269,z,40.11],[-299,z,40]])
 roundTrip([[-220,-204,40],[-233,-204,40.12]])
 roundTrip([[-220,-156,40],[-207,-156,40.12]])
})
test('Underground City • down from daylight and back through the lamp market',()=>{
 roundTrip([[-188,-132,40],[-188,-213,4.03],[-220,-213,4.03],[-220,-191],[-238,-191,4.12]])
 roundTrip([[-220,-124,4.03],[-220,-239,4.03]])
})
test('Marley • cargo pier, mail and coach road through both gates',()=>{
 roundTrip([[128,216],[260,216],[260,37],[260,-74],[260,-180]])
 roundTrip([[163,193],[163,216],[163,239]])
 roundTrip([[128,216],[128,222],[132,222],[132,225,.21]])
 roundTrip([[260,-42],[239,-42],[281,-42]])
 roundTrip([[-220,88],[-193,88]])
})
test('Wall Rose • repeat travel uses the intended level for every stop and resident',()=>{
 const {place,body,canEnter}=roamMotion(world)
 const ids=new Set(world.stops.map(([id])=>id))
 assert.equal(ids.size,world.stops.length)
 function land(x,z,y){
   place(x,z,0,y)
   assert.ok(canEnter(x,z,body.y),'blocked '+[x,body.y,z])
   if(y!==undefined)assert.ok(Math.abs(body.y-y)<.01,'wrong floor '+[x,body.y,z]+' expected '+y)
 }
 for(let i=0;i<2;i++)for(const [,,x,z,,,y] of world.stops)land(x,z,y)
 for(const [,x,z,,y] of world.people)land(x,z,y)
 for(const [x,z,,id,y] of world.links){
   assert.ok(ids.has(id))
   land(x,z,y)
 }
 assert.ok(world.ceiling(-220,-124,4)<40)
 assert.equal(world.water(-269,-153,39),38.93)
 assert.equal(world.water(-269,-153,4),-2)
 assert.ok(world.floor(0,216)<-4)
})

test('Trost • swim below all three bridge decks and climb either quay',()=>{
 for(const d of [-1,1]){
   const {place,move,body}=roamMotion(world)
   place(-269,-180+d*61,0)
   const input=(dx,dz,jump=false)=>move(1/60,{dx,dz,run:true,jump,swing:{x:0,z:0}})
   for(let i=0;i<1110;i++)input(0,-d)
   assert.ok((-180-body.z)*d>58,'bridge blocked at '+body.z)
   assert.equal(body.swim,1)
   place(-269+4*d,-155,0)
   for(let i=0;i<160;i++)input(d,0,i===10)
   assert.equal(body.y,40)
   assert.equal(body.swim,0)
 }
})
test('Trost • flight returns to the pitched roof or the wall instead of the cavern',()=>{
 for(const [x,z,level] of [[-233,-204,49.26],[-230,-272,90]]){
   const {place,move,body}=roamMotion(world)
   place(x,z,0)
   const input=(rise,toggle=false)=>move(1/60,{dx:0,dz:0,rise,toggle,swing:{x:0,z:0}})
   for(let i=0;i<60;i++)input(1,i===0)
   assert.ok(body.y>level+10)
   for(let i=0;i<130;i++)input(-1)
   assert.ok(Math.abs(body.y-level)<.01)
   assert.equal(body.flying,false)
 }
})
