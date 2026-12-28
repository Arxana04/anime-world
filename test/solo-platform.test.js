import assert from 'node:assert/strict'
import test from 'node:test'
import { Mesh, PerspectiveCamera, Raycaster, Vector3, WebGLCoordinateSystem, WebGPUCoordinateSystem } from 'three/webgpu'
import { roamMotion } from '../src/shared/roam-motion.js'
import { Builder } from '../src/world/jujutsu-kaisen/maps/fitout.js'
import { world } from '../src/world/solo-leveling/maps/index.js'
import { platformLevel, vaultLevel, tunnelLevel, inSubway } from '../src/world/solo-leveling/maps/plan.js'
import { hapjeong, stationRoof, streetOcclusion } from '../src/world/solo-leveling/maps/subway.js'
import { platformZero, sundial } from '../src/world/solo-leveling/maps/platform-zero.js'

function move(motion,axis,goal,run=false){
  const b=motion.body
  const sign=Math.sign(goal-b[axis])
  for(let i=0;i<1600&&(goal-b[axis])*sign>.005;i++){
    const before=b[axis]
    motion.move(1/60,{dx:0,dz:0,[axis==='x'?'dx':'dz']:sign,run,swing:{held:false,x:0,z:0}})
    assert.equal(b.flying,false)
    assert.equal(b.swim,0)
    assert.ok(b.y+1.78<=world.ceiling(b.x,b.z,b.y)+1e-5)
    assert.ok((b[axis]-before)*sign>0,'blocked near '+b.x+', '+b.z)
  }
  assert.ok(Math.abs(b[axis]-goal)<.2)
}

test('Hapjeong to Platform Zero and the signal room are continuous two-way walking and running routes',()=>{
  for(const run of [false,true]){
    const m=roamMotion(world)
    m.place(22,-89,0)
    for(let i=0;i<2;i++){
      move(m,'z',-114,run)
      assert.equal(m.body.y,platformLevel)
      assert.equal(world.areaName(m.body),'Hapjeong · Line 2')
      move(m,'x',46,run)
      assert.ok(Math.abs(m.body.y+7)<.055)
      move(m,'x',71.6,run)
      assert.equal(world.areaName(m.body),'Platform Zero')
      assert.equal(m.body.y,vaultLevel)
      move(m,'z',-123.7,run)
      assert.equal(world.areaName(m.body),'Signal Room')
      move(m,'z',-114,run)
      move(m,'x',22,run)
      move(m,'z',-89,run)
      assert.equal(m.body.y,0)
      assert.equal(world.areaName(m.body),undefined)
    }
  }
})

test('underground floor retains the street, upper walls, platform edge, handrails and separate ceiling',()=>{
  const m=roamMotion(world)
  for(let x=22;x<77;x+=.1){
    const h=tunnelLevel(x)
    assert.equal(world.floor(x,-114,h),h)
    assert.equal(world.floor(x,-114),0)
    assert.equal(world.water(x,-114),-Infinity)
    assert.ok(inSubway(x,-114))
    assert.ok(world.ceiling(x,-114,h)<=-.44)
    assert.ok(m.canEnter(x,-114,h))
  }
  assert.ok(world.obstacle(66,-114,.1,0)>10)
  assert.ok(!m.canEnter(22,-117.69,platformLevel))
  assert.ok(!m.canEnter(44,-116.65,tunnelLevel(44)))
  assert.ok(!m.canEnter(82,-114,vaultLevel))
  assert.ok(!m.canEnter(69.1,-118.78,vaultLevel))
  assert.ok(!m.canEnter(71.6,-121,vaultLevel+2.4))
  assert.ok(!m.canEnter(77.9,-121,vaultLevel))
  assert.ok(!m.canEnter(74,-125.7,vaultLevel))
  assert.ok(m.canEnter(71.6,-121,vaultLevel))
  assert.equal(world.ceiling(22,-115.24,-5.4),-2.148)
})

test('the deck sits strictly below the street and both flights carry a continuous tread underfoot',()=>{
  const kit=new Builder()
  kit.at(22,0,-96,0,()=>hapjeong(kit))
  platformZero(kit)
  assert.ok(kit.xyz.every(Number.isFinite))
  assert.ok(kit.skin.every(Number.isFinite))
  const mesh=new Mesh(kit.build())
  const cast=(x,z,y,dir)=>new Raycaster(new Vector3(x,y,z),new Vector3(0,dir,0)).intersectObject(mesh,false)[0]?.point.y
  for(const [x,z] of [[12,-112],[19,-120],[30,-117],[37,-114],[45,-114],[64,-114],[73,-116]]){
    const cap=cast(x,z,1,-1)
    assert.ok(cap<-.03&&cap>-.4,'roof must never compete with terrain at '+[x,z,cap])
    // Probe inside the gap above the station baffles, then independently
    // verify their visible undersides against the flying head limit.
    assert.ok(Math.abs(cast(x,z,-.5,1)+.44)<1e-4)
    if(x===30)assert.ok(Math.abs(cast(x,z,-1,1)-world.ceiling(x,z,platformLevel))<1e-4)
  }
  for(let x=38.068;x<54;x+=.24){
    const h=tunnelLevel(x)
    assert.ok(Math.abs(cast(x,-114,h+.35,-1)-h)<.17)
  }
  const roof=stationRoof()
  assert.ok(roof.material.transparent&&roof.material.opacity<.9)
  const setHour=sundial(mesh)
  setHour(12)
  assert.equal(mesh.children[0].rotation.z,0)
  setHour(18)
  assert.equal(mesh.children[0].rotation.z,-Math.PI/2)
  roof.geometry.dispose()
  roof.material.dispose()
  mesh.children[0].geometry.dispose()
  mesh.geometry.dispose()
  mesh.material.dispose()
})

test('the station cut keeps the skyline on a reverse look and restores street draws on ascent', () => {
 const hidden = streetOcclusion()
 for(const system of [WebGPUCoordinateSystem,WebGLCoordinateSystem]) {
  const camera=new PerspectiveCamera(60,16/9,.06,1600)
  camera.coordinateSystem=system
  camera.updateProjectionMatrix()
  const facing=(eye,target)=>{
    camera.position.set(...eye)
    camera.lookAt(...target)
    camera.updateMatrixWorld()
    return hidden(camera)
  }
  assert.equal(facing([22,1.6,-95],[22,-2,-102]),false)
  assert.equal(facing([22,-1.1,-102],[22,-4,-117]),false)
  assert.equal(facing([22,-3.74,-113],[22,-3.6,-117]),true)
  assert.equal(facing([61,-6.9,-114],[80,-5,-114]),true)
  assert.equal(facing([61,-6.9,-114],[22,2,-97]),false)
  assert.equal(facing([22,-3.74,-113],[22,2,-96]),false)
  assert.equal(facing([22,-.41,-111],[22,-1,-119]),false)
  assert.equal(facing([22,1.7,-109],[22,0,-120]),false)
  assert.equal(facing([87,-2,-110],[22,-2,-115]),false)
 }
})
