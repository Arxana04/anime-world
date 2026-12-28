import test from 'node:test'
import assert from 'node:assert/strict'
import { world } from '../src/world/black-clover/maps/journeys.js'
import { roamMotion } from '../src/shared/roam-motion.js'

function roundTrip(points){
  const {place,body,move}=roamMotion(world)
  place(...points[0],0)
  for(const [x,z] of [...points.slice(1),...points.slice(0,-1).reverse()]){
    const limit=Math.ceil(Math.hypot(body.x-x,body.z-z)*10)+20
    for(let i=0;i<limit;i++){
      const dx=x-body.x,dz=z-body.z
      if(Math.hypot(dx,dz)<.1)break
      move(1/60,{dx,dz,run:true,swing:{x:0,z:0}})
      assert.equal(body.swim,0)
      assert.equal(body.flying,false)
    }
    assert.ok(Math.hypot(x-body.x,z-body.z)<.1,
      'Blocked at '+[body.x,body.y,body.z]+' heading to '+[x,z])
  }
}

test('Clover • all four borders in both directions through the river, pass and quarry',()=>{
  roundTrip([[-176,280],[-176,176],[-176,-176],[176,-176],[176,176],[-176,176]])
})

test('Clover • both sides of the forest stairs and both apothecaries',()=>{
  for(const s of [-1,1]){
    const stair=-176+s*15, door=-176+s*29
    roundTrip([[-176,-123],[stair,-123],[stair,-156],[door,-156],[door,-166]])
  }
  assert.equal(world.floor(-176,-156,22),22)
  assert.equal(world.floor(-176,-156),31.6)
  assert.ok(world.ceiling(-176,-156,22)>27)
})

test('Clover • cross each palace and visit each workshop',()=>{
  for(const x of [-176,176])for(const z of [-176,176])roundTrip([[x,z],[x,z-58]])
  for(const [x,z,s] of [[-176,176,-1],[176,-176,1],[176,176,1]])roundTrip([[x,z],[x+31*s,z]])
  roundTrip([[176,249],[176,176]])
})

test('Clover • repeated travel preserves each intended storey',()=>{
  const ids=new Set(world.stops.map(([id])=>id))
  assert.equal(ids.size,world.stops.length)
  const {place,canEnter,body}=roamMotion(world)
  function check(x,z,y){
    place(x,z,0,y)
    assert.ok(canEnter(x,z,body.y),'Blocked at '+[x,z])
    assert.equal(body.swim,0)
    if(y!==undefined)assert.ok(Math.abs(body.y-y)<.001)
  }
  for(let visit=0;visit<2;visit++){
    for(const [,,x,z,,,level] of world.stops)check(x,z,level)
    for(const [,x,z,,level] of world.people)check(x,z,level)
    for(const [x,z,,id,level] of world.links){
      assert.ok(ids.has(id))
      check(x,z,level)
    }
  }
  assert.ok(world.floor(176,-336)>180)
  assert.ok(world.floor(-161,240)<world.water())
  assert.ok(world.floor(-176,240)>world.water())
  assert.ok(!canEnter(186.75,-212,62.12))
})

test('Clover • swim under the southern span and climb back onto the river bank',()=>{
  const {place,body,move}=roamMotion(world)
  function travel(n,dx,dz,jump=false){
    for(let i=0;i<n;i++)move(1/60,{dx,dz,run:true,jump:jump&&i===0,swing:{x:0,z:0}})
  }
  place(-166,248.5,Math.PI/2)
  travel(190,-1,0)
  assert.ok(body.x<-184)
  assert.equal(body.swim,1)
  travel(190,1,0)
  assert.ok(body.x>-168)
  assert.equal(body.swim,1)
  place(-154,220,Math.PI)
  travel(1,0,1,true)
  assert.ok(body.plunge)
  travel(120,0,0)
  assert.ok(body.swim>.999)
  travel(1,0,-1,true)
  assert.ok(body.mantle)
  travel(145,0,0)
  assert.equal(body.swim,0)
  travel(42,0,-1)
  assert.ok(body.y>world.water())
})
