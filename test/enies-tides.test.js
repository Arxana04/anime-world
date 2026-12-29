import assert from 'node:assert/strict'
import test from 'node:test'
import {tides,depths} from '../src/world/one-piece/maps/enies/tides.js'
import {footing,cellar} from '../src/world/one-piece/maps/enies/basement.js'
import {levels} from '../src/world/one-piece/maps/enies/levels.js'
import {aground,berths,steer} from '../src/world/one-piece/maps/merry-plan.js'
import {walkable} from '../src/world/one-piece/maps/route.js'
import {stroke,dive,swimmable} from '../src/world/one-piece/maps/swim.js'
const shore={x:760,z:-380}
test('the same strokes cross B1 and climb the submerged flight at both swimming depths',()=>{
  const index=levels()
  footing(null,index)
  const channel=tides(index)
  for(const level of [1,2,3,0]) {
    channel.toggle('sluice')
    channel.tick(10,shore)
    assert.equal(channel.state.depth,depths[level])
    if(level<2) continue
    const p={x:751,z:-255,yaw:0}
    const swimmer=dive(p,null,p)
    swimmer.allowed=(x,z)=>channel.wet(x,z)!==null
    stroke(p,swimmer,5.34,0,1,[])
    assert.equal(channel.wet(p.x,p.z),cellar)
    stroke(p,swimmer,0,-16,1,[])
    assert.ok(channel.water()-channel.wet(p.x,p.z)<0.94)
    assert.ok(p.z< -262)
  }
})
test('water, hull, current and gate interlocks share the opening',()=>{
  const channel=tides()
  assert.ok(swimmable(760,-460))
  assert.ok(!channel.sea(760,-460))
  const hull={x:760,z:-440,yaw:0,speed:13,rudder:0}
  for(let i=0;i<150;i++) steer(hull,{throttle:1,turn:0},1/30,channel)
  assert.ok(hull.z> -460)
  channel.toggle('gates')
  channel.tick(10,shore,hull)
  assert.ok(channel.sea(760,-460))
  assert.ok(channel.flow(shore,1).z===0 && channel.flow(hull,1).z<0)
  channel.toggle('gates')
  channel.tick(10,shore,{x:760,z:-460})
  assert.equal(channel.state.gap,25)
  for(let i=0;i<150;i++) steer(hull,{throttle:1,turn:0},1/30,channel)
  assert.ok(hull.z< -480)
  channel.tick(10,shore,hull)
  assert.equal(channel.state.gap,0)
})
test('transfer pier has a dry landing and a clear berth, span stops for occupied deck',()=>{
  const b=berths.at(-1)
  assert.equal(aground(b),0)
  for(let z=-375;z>=-400;z--) assert.ok(walkable(b.shore.x,z))
  const channel=tides()
  channel.toggle('span')
  channel.tick(5,{x:760,z:-295})
  assert.equal(channel.state.span,0)
  channel.tick(5,shore)
  assert.ok(!channel.pass(760,-295))
  channel.toggle('span')
  channel.tick(5,shore)
  assert.ok(channel.pass(760,-295))
})
