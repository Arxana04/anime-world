import assert from 'node:assert/strict'
import test from 'node:test'
import {emerge} from '../src/shared/emerge.js'
import {roamMotion} from '../src/shared/roam-motion.js'
import {province} from '../src/world/province-plan.js'
import {world} from '../src/world/tensura/maps/index.js'
import {emporium} from '../src/world/tensura/maps/neighbours.js'

test('Tempest arrival leaves the camera, traveler and full portal width clear',()=>{
  const {portal}=world
  const {x,z,yaw}=emerge(portal)
  const y=world.floor(x,z)
  assert.deepEqual([x,y,z],[4.2,4,79])
  // Include poles just off the centre ray. A post 32 cm off-axis used to
  // hide a strip of the screen even though the lens itself cleared it.
  for(let d=-13;d<6.8;d+=.1){
    const u=x+d*Math.sin(yaw),v=z+d*Math.cos(yaw)
    assert.ok(world.obstacle(u,v,.62,y)<y+.44,`arrival obstructed at ${u}, ${v}`)
  }
  for(let dz=-3;dz<=3;dz+=.1){
    assert.ok(world.obstacle(portal.x,portal.z+dz,.6,y)<y+.44,`portal edge at ${dz}`)
  }
})

test('Festival Street tree beds have a low walkable edge and a solid trunk',()=>{
  for(const side of [-1,1])for(let i=0;i<5;i++){
    const z=side>0&&i===4?68.3:14.92+i*13.92
    const street=world.floor(7*side,z)
    const lip=world.floor(8.9*side,z)
    assert.ok(lip>street&&lip<street+.44)
    assert.equal(world.obstacle(8.9*side,z,.32,street),lip)
    assert.ok(world.obstacle(10*side,z,.32,street)>street+2)
  }
})

test('The Jura path stays open through the arch and back to the crossroads',()=>{
  const [,,x,z]=world.stops.find(([id])=>id==='forest')
  const motion=roamMotion(world)
  motion.place(x,z,0)
  for(const dz of [-1,1]){
    for(let i=0;i<650;i++){
      motion.move(1/60,{dx:0,dz,run:false,swing:{x:0,z:0,held:false}})
    }
    assert.equal(motion.body.y,4)
    if(dz<0)assert.ok(motion.body.z<-24)
    else assert.ok(Math.abs(motion.body.z-z)<.01)
  }
})

test('Eurazania keeps all six amber trees out of the adjoining houses',()=>{
  const plan=province({seed:73,pads:[[256,256,5,64]]})
  emporium(plan.site(256,256))
  assert.equal(plan.trees.length,6)
  for(const {x,y,z} of plan.trees){
    for(const d of [-.8,.8]){
      assert.ok(plan.obstacle(x+d,z,.3,y)<y+.44)
      assert.ok(plan.obstacle(x,z+d,.3,y)<y+.44)
    }
  }
})
