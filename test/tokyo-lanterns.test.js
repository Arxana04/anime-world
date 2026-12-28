import test from 'node:test'
import assert from 'node:assert/strict'
import { roamMotion } from '../src/shared/roam-motion.js'
import { world } from '../src/world/tokyo-ghoul/maps/index.js'
import { layout } from '../src/world/tokyo-ghoul/maps/plan.js'
import { lanternAlley } from '../src/world/tokyo-ghoul/maps/lanterns.js'

// Stop at every turn, so sliding along an obstruction cannot hide a blocked
// entrance. Walk in both directions at low and high simulation rates.
for (const fps of [30, 120]) test('Anteiku, both hidden interiors and the north courtyard at '+fps+' Hz', () => {
  const motion = roamMotion(world)
  const { body } = motion
  const route = [
    [-2.2,19], [-44,19], [-44,7],
    [-57.1,7], [-56,7], [-56,3.72], [-56,10.28], [-56,7], [-44,7],
    [-34.7,7], [-34.7,2.16], [-31.2,2.16], [-31.2,7], [-31.2,11.84],
    [-34.7,11.84], [-34.7,7], [-44,7],
    [-44,-1], [-61,-1], [-28,-1], [-44,-1], [-44,-22],
  ]
  motion.place(...route[0],0)
  for(const [x,z] of [...route,...route.toReversed()]){
    const distance=Math.hypot(x-body.x,z-body.z)
    const steps=Math.max(1,Math.ceil(distance*fps/4.8))
    const dx=(x-body.x)*fps/(4.8*steps),dz=(z-body.z)*fps/(4.8*steps)
    for(let i=0;i<steps;i++){
      motion.move(1/fps,{dx,dz,run:false,rise:0,swing:{x:0,z:0,held:false}})
      assert.equal(Math.abs(body.y),0)
    }
    assert.ok(Math.hypot(x-body.x,z-body.z)<.001,'blocked on way to '+x+', '+z)
  }
})

test('the workshop, listening bar and courtyard have solid fittings and landable roofs',()=>{
  const motion = roamMotion(world)
  for(const [x,z] of [[-53.62,3.72],[-58.4,7],[-32.54,7],[-34,7.94],[-37.4,12.2],[-50,-3.52],[-44+2.83,15.07]]){
    assert.equal(motion.canEnter(x,z,0),false,'unexpected gap at '+x+', '+z)
  }
  for(const [x,h] of [[-53,8.32],[-35,11.54]]){
    assert.equal(world.ceiling(x,7,0),4.28)
    assert.equal(world.obstacle(x,7,.32,h),h)
    assert.equal(motion.canEnter(x,7,h),true)
  }
  assert.ok(world.obstacle(-52.95,-12)>world.obstacle(-52.95,-9))
  assert.ok(world.ceiling(-44,15.07,0)>3.5)
  assert.equal(world.ceiling(-44,11.92,0),3.29)
  assert.equal(world.ceiling(-42.14,9.42,0),2.69)
  assert.equal(world.ceiling(-44,7,0),Infinity)
})

test('the lane offers two facing shop signs inside the street entrance',()=>{
  const plan=layout()
  lanternAlley(plan)
  const signs=Array.from(plan.batches()).flatMap(batch=>batch.signs)
  for(const [text,side] of [['ARTMASK',1],['HELTER SKELTER',-1]]){
    const {m}=signs.find(s=>s.small.includes(text))
    assert.ok((m.elements[12]+44)*side<0)
    assert.ok(m.elements[8]*side>.99)
    assert.equal(m.elements[14],7)
  }
  assert.ok(signs.some(s=>s.small==='LANTERN ALLEY'&&s.m.elements[14]>13))
})
