import assert from 'node:assert/strict'
import test from 'node:test'
import {roamMotion} from '../src/shared/roam-motion.js'
import {world as frieren} from '../src/world/frieren/maps/index.js'
import {world as academy} from '../src/world/my-hero-academia/maps/index.js'
import {shellHeight} from '../src/world/my-hero-academia/maps/rescue.js'
import {world as alchemy} from '../src/world/fullmetal-alchemist/maps/index.js'
import {world as tempest} from '../src/world/tensura/maps/index.js'

function travel(world,x,z,y){
 const motion=roamMotion(world)
 motion.place(x,z,0,y)
 return (dx,dz,seconds,rise=0,toggle=false)=>{
   for(let frame=0;frame<Math.round(seconds*60);frame++){
     motion.move(1/60,{dx,dz,rise,toggle:!frame&&toggle,run:false,swing:{x:0,z:0,held:false}})
   }
   return {...motion.body}
 }
}
test('Academy lift, classroom and roof keep their own floors',()=>{
 for(const [x,z,h] of [[0,5,3],[0,5.52,25],[18,4,61.65]]){
   assert.equal(travel(academy,x,z,h)(0,0,1).y,h)
 }
})
test('Both short ends of the school pool have a walkable swim exit',()=>{
 for(const direction of [-1,1]){
   const lane=travel(academy,-88,-76)
   assert.equal(lane(0,0,1).swim,1)
   const deck=lane(0,direction,9)
   assert.ok(direction*(deck.z+76)>27)
   assert.equal(deck.swim,0)
   assert.ok(deck.y>=3)
 }
})
test('The USJ approach crosses the entrance and the stairs both ways',()=>{
 const walk=travel(academy,256,113)
 const base=walk(0,-1,24)
 assert.ok(base.z<5)
 assert.equal(base.y,3)
 assert.ok(walk(0,1,23).z>113)
 assert.ok(travel(academy,275,5)(1,0,5).swim>.95)
 assert.ok(travel(academy,272,-14)(.707,-.707,7).z<-36)
 assert.ok(travel(academy,267,23)(.675,.737,6).z>43)
})
test('The USJ roof has a flight surface outside and headroom below',()=>{
 for(const [x,z] of [[256,0],[289,-19],[230,37]]){
   const h=shellHeight(x,z)
   assert.ok(h>25)
   assert.equal(academy.obstacle(x,z,.24,h+4),h)
   assert.ok(academy.ceiling(x,z,h-2)<h)
 }
})
test('The central canal is swimmable below the bridges and both stairs reach land',()=>{
 const walk=travel(alchemy,0,68)
 const water=walk(0,1,11)
 assert.ok(water.swim>.99 && water.z>104)
 const south=walk(0,1,11)
 assert.ok(south.y>=3 && south.z>151)
 const north=walk(0,-1,24)
 assert.ok(north.z<70 && north.swim===0)
})
test('Dublith has an unbroken route to the lake and the ferry',()=>{
 assert.ok(travel(alchemy,-256,260)(0,1,13).swim>.9)
 const ferry=travel(alchemy,-256,302.26)(1,0,1.2)
 assert.ok(ferry.x>-252 && ferry.swim===0)
 assert.ok(travel(alchemy,-256,310)(0,-1,16).z<235)
})
test('The gate of Xerxes stays clear and the Liore aisle leads indoors',()=>{
 const ruin=travel(alchemy,256,28)
 assert.equal(ruin(0,-1,5).y,7)
 assert.ok(ruin(0,-1,7).z<-27)
 const altar=travel(alchemy,256,280)(0,-1,10)
 assert.ok(altar.z<233)
 assert.equal(altar.y,4.91)
})
test('The south road reaches the council chamber through the gardens',()=>{
 const route=travel(tempest,0,119)
 const chamber=route(0,-1,41)
 assert.ok(chamber.z<-62 && chamber.y===5.11)
 assert.ok(route(0,1,39).z>118)
})
test('The pond stairs, arena aisles and the rose door are physically accessible',()=>{
 const swim=travel(tempest,-55,-53,4)
 assert.ok(swim(-1,0,6).swim>.95)
 assert.ok(swim(1,0,8).x>-50)
 assert.ok(travel(tempest,40,54)(1,0,17).x>119)
 const door=travel(tempest,82,94)(0,-1,15)
 assert.ok(door.z>42 && door.z<44)
 const maze=travel(tempest,256,5,5)
 assert.equal(maze(0,-1,1).y,5)
 assert.ok(tempest.ceiling(256,5,5)>14)
})
test('Jura mountain roads connect to the forge, cave and inner shrines',()=>{
 assert.ok(travel(tempest,-256,-217)(0,-1,17).z<-298)
 assert.ok(travel(tempest,0,-223)(0,-1,15).z<-293)
 assert.ok(travel(tempest,18,-241.2)(1,0,3).x>25)
 assert.ok(travel(tempest,0,290)(0,-1,17).z<215)
 assert.ok(travel(tempest,256,-215)(0,-1,20).z<-298)
})
test('Atlas arrivals and residents under roof stay on the intended storey',()=>{
 for(const [w,id,y] of [[frieren,'chapel',4],[frieren,'library',6.1],[frieren,'stacks',8.68],[frieren,'corridor',18],[frieren,'crypt',18],[tempest,'hall',5.11],[tempest,'centre',5],[academy,'class',25],[alchemy,'nave',4.91]]){
   const [,,x,z,,,level]=w.stops.find(s=>s[0]===id)
   assert.equal(travel(w,x,z,level)(0,0,1).y,y,id)
 }
 for(const w of [frieren,tempest,alchemy,academy]){
   for(const [name,x,z,,level] of w.people){
     if(level!==undefined)continue
     const height=w.floor(x,z)
     const street=w.floor(x,z,-Infinity)
     const overhead=w.ceiling(x,z,street)
     // A bridge deck over water is intended. A habitable storey with a
     // high roof must be explicitly assigned so a new roof cannot lift NPCs.
     if(street>(w.water(x,z)??-Infinity)&&overhead>street+2)assert.ok(height-street<4,name)
   }
 }
})
test('From the bridge one can walk the entire academy then reach both reading galleries',()=>{
 const path=travel(frieren,0,95)
 assert.ok(path(0,-1,28).z<-35)
 assert.ok(path(0,1,27).z>92)
 for(const s of [-1,1]){
   const aisle=travel(frieren,0,-23.27,6.1)
   assert.ok(aisle(s,0,1.4).x*s>6.6)
   assert.equal(aisle(0,-1,2.6).y,8.68)
   assert.equal(aisle(0,1,2.6).y,6.1)
   assert.ok(Math.abs(aisle(-s,0,1.4).x)<.1)
 }
})
test('The chapel, fair and tomb stay connected in both directions',()=>{
 const fair=travel(frieren,-67,265)
 assert.ok(fair(0,-1,13).z<206)
 assert.ok(fair(0,1,12).z>261)
 const crypt=travel(frieren,256,-213)
 assert.ok(crypt(0,-1,19).z<-293)
 assert.ok(crypt(0,1,19).z>-214)
})
test('Across Granat and the Schwer ravine, neither deck drops through its supports',()=>{
 const town=travel(frieren,-256,333)
 assert.ok(town(0,-1,28).z<203)
 assert.ok(town(0,1,28).z>330)
 const pass=travel(frieren,-256,53)
 assert.ok(pass(0,-1,23).z<-55)
 const back=pass(0,1,23)
 assert.ok(back.z>52)
 assert.equal(back.y,40)
})
test('Both Warm piers lead to ships and the open water leads back to shore',()=>{
 for(const d of [-1,1]){
  const dock=travel(frieren,219+d*19.72,356)
  const end=dock(0,1,4.6)
  assert.ok(end.swim===0 && end.z>377)
  const ship=dock(d,0,1.1)
  assert.ok(ship.swim===0 && (ship.x-219)*d>24)
 }
 const water=travel(frieren,219,339)
 const deep=water(0,1,12)
 assert.ok(deep.z>390 && deep.swim>.99)
 const ashore=water(0,-1,14)
 assert.ok(ashore.z<332 && ashore.swim===0)
})
test('All four provinces have clear arrival points for residents, gates and travel',()=>{
 for(const w of [alchemy,academy,tempest,frieren]){
   function check(label,x,z,h){
     const y=Math.max(w.floor(x,z,h),w.water(x,z,h)-1.13)
     const place=w.id+' '+label+' at '+x+','+z
     assert.ok(Number.isFinite(y),place)
     assert.ok(w.obstacle(x,z,.32,y)<=y+.44,place+' wall')
     assert.ok(w.ceiling(x,z,y)>=y+1.78,place+' ceiling')
     if(h!==undefined)assert.ok(Math.abs(h-y)<.34,place+' height')
     else{
       const ground=w.floor(x,z,-Infinity)
       if(ground>w.water(x,z,h))assert.ok(y-ground<3,place+' on a roof')
     }
   }
   for(const [id,,x,z,,,h] of w.stops)check(id,x,z,h)
   for(const [id,x,z,,h] of w.people)check(id,x,z,h)
   for(const [x,z,label,,h] of w.links)check(label,x,z,h)
   check('portal',w.portal.x,w.portal.z,w.portal.y)
 }
})
test('The shaded grotto has a continuous floor, real headroom and a separate landing surface',()=>{
 const path=travel(frieren,256,279)
 const cave=path(0,-1,18)
 assert.equal(cave.y,10)
 assert.ok(cave.z<194)
 assert.ok(path(0,1,18).z>278)
 for(const x of [253.8,255.66,258]){
   const bottom=frieren.ceiling(x,189,10)
   const roof=frieren.floor(x,189)
   assert.ok(bottom>16 && bottom<20)
   assert.ok(roof>bottom+1 && roof<25)
   assert.equal(frieren.floor(x,189,bottom-1.78),10)
 }
 const forge=travel(frieren,253,248.24)
 const inside=forge(-1,0,2)
 assert.ok(inside.x<244 && inside.y===10)
 assert.ok(forge(1,0,2).x>252)
})
test('The two northern doors, exam lake and the staircase at Ende work on return trips',()=>{
 const inn=travel(frieren,-256,-176)
 assert.equal(inn(0,-1,22).y,2.06)
 assert.ok(inn(0,1,22).z>-177)
 const refuge=travel(frieren,-14,-256)
 assert.equal(refuge(0,-1,3.5).y,44.06)
 assert.ok(refuge(0,1,3.5).z>-257)
 const lake=travel(frieren,256,25)
 assert.ok(lake(0,-1,8).swim>.99)
 assert.ok(lake(0,-1,9).z<-39)
 assert.ok(lake(0,1,17).z>23)
 const keep=travel(frieren,134,-322)
 assert.equal(keep(0,-1,16).y,15)
 const back=keep(0,1,16)
 assert.ok(back.z>-323&&back.y===9)
})
