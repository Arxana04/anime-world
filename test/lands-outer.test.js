import assert from 'node:assert/strict'
import test from 'node:test'
import {roamMotion} from '../src/shared/roam-motion.js'
import {world} from '../src/world/naruto/maps/journeys.js'

function path(x,z,y){
 const m=roamMotion(world)
 m.place(x,z,0,y)
 return (dx,dz,time,rise=0,toggle=false)=>{
   for(let j=0;j<Math.round(time*60);j++){
     m.move(1/60,{dx,dz,rise,toggle:toggle&&!j,run:false,swing:{x:0,z:0,held:false}})
   }
   return {...m.body}
 }
}
test('The gorge is swimmable below the bridge all the way behind the water',()=>{
 const move=path(-220,283)
 assert.ok(move(0,-1,13).swim>.99)
 const back=move(0,-1,19)
 assert.ok(back.z<164&&back.y>2)
 const dry=move(0,1,32)
 assert.ok(dry.z>280&&dry.swim===0)
 const cross=path(-220,243)
 assert.ok(cross(1,0,7).x>-188)
 assert.equal(cross(-1,0,7).y,2.3)
})
test('The upper river has its own water surface and a route down the falls',()=>{
 const move=path(-220,101)
 const crest=move(0,1,12)
 assert.ok(crest.swim>.99)
 assert.ok(Math.abs(crest.y-52.97)<.01)
 const base=move(0,1,9)
 assert.ok(base.z>179&&base.swim>.99)
 assert.ok(Math.abs(base.y+3.13)<.01)
})
test('The Rain pump hall and Mist assembly have full interior clearance',()=>{
 const rain=path(220,292)
 assert.ok(rain(0,-1,28).z<159)
 assert.ok(rain(0,1,28).z>291)
 const mist=path(220,-206)
 assert.ok(mist(0,-1,10).z<-253)
 assert.equal(mist(0,1,10).y,3)
})
test('The lowest steps in each port work for swimming back to dry land',()=>{
 for(const [z,seconds] of [[-154,8],[299,9]]){
   const route=path(220,z)
   assert.ok(route(0,1,seconds).swim>.99)
   const dry=route(0,-1,seconds+.5)
   assert.ok(dry.z<z+1&&dry.swim===0)
 }
 for(const d of [-1,1]){
   const pier=path(220+d*19.82,-156)
   assert.ok(Math.abs(pier(0,1,6).y-.252)<.001)
   const ship=pier(d,0,1.27)
   assert.ok((ship.x-220)*d>25&&ship.swim===0)
   assert.ok(Math.abs(pier(-d,0,1.27).x-220)<20)
   assert.ok(pier(0,-1,6).z<-155)
 }
})
test('Both banks of the golden pool lead to the sage hall',()=>{
 for(const d of [-1,1]){
   const walk=path(-220,-191)
   assert.ok(walk(0,-1,9).swim>.99)
   assert.equal(walk(d,0,4).swim,0)
   assert.ok(walk(0,-1,5.6).z<-258)
   assert.ok(Math.abs(walk(-d,0,3.3).x+220)<.3)
   assert.ok(walk(0,-1,4.2).z<-274)
   assert.ok(walk(0,1,4.2).z>-260)
 }
})

test('Both ferries connect to the wet stair and return to street level',()=>{
 for(const d of [-1,1]){
   const walk=path(220,299)
   assert.ok(Math.abs(walk(0,1,5).y-.35)<.01)
   walk(d,0,2.17)
   walk(0,1,2.38)
   const deck=walk(d,0,1)
   assert.ok((deck.x-220)*d>15 && deck.swim===0)
   assert.ok(Math.abs(deck.y-.262)<.01)
   walk(-d,0,1)
   walk(0,-1,2.38)
   walk(-d,0,2.17)
   const back=walk(0,-1,5)
   assert.ok(Math.hypot(back.x-220,back.z-299)<.01&&back.y>4)
 }
})
test('Rain has a ground route to the skywalk and a gap to come back down',()=>{
 const walk=path(228,267)
 assert.ok(Math.abs(walk(0,-1,6.8).y-18.1)<1e-6)
 assert.ok(walk(-1,0,3.3).x<213)
 assert.ok(walk(1,0,3.3).x>227)
 assert.ok(Math.abs(walk(0,1,7).y-4.03)<.01)
})
test('The Mist garden and council hall share a location but not a floor',()=>{
 const [,,,z,,,level]=world.stops.find(([key])=>key==='garden')
 assert.equal(world.floor(220,z,level),37.465)
 assert.equal(world.floor(220,z,3),3)
 const resident=world.people.find(([name])=>name==='Kinu')
 assert.equal(world.floor(resident[1],resident[2],resident[4]),3)
 const walk=path(220,z,level)
 assert.equal(walk(0,1,1).y,37.465)
})
test('Three banks hide the straight edges of the upper river surface',()=>{
 for(let i=0;i<=80;i++){
   for(const d of [-1,1]) assert.ok(world.floor(-220+34*d,74+78*i/80,-100)>54.1)
   assert.ok(world.floor(-254+68*i/80,74,-100)>54.1)
 }
})
