import test from 'node:test'
import assert from 'node:assert/strict'
import { daylightWeight, soffit } from '../src/world/one-piece/maps/enies/layout.js'
import { points, trainX, rideSeconds, move } from '../src/world/one-piece/maps/route.js'
import { swimView, passable } from '../src/world/one-piece/maps/swim.js'

test('the railway crosses a continuous daylight boundary in both directions', () => {
  for (const {x,z} of points) assert.equal(daylightWeight(x,z), Number(x > 600))
  assert.equal(daylightWeight(760, 900), 0)
  for (const stop of [0,1]) {
    let last = stop
    for (let frame = 0; frame <= rideSeconds * 60; frame++) {
      const weight = daylightWeight(trainX(stop, frame / 60), 96)
      assert.ok(Math.abs(weight - last) < 0.01)
      assert.ok(stop ? weight <= last : weight >= last)
      last = weight
    }
    assert.equal(last, 1 - stop)
  }
})

test('a walker crosses above the swimmer while the boom clears the deck in both directions', () => {
  const walker = { x:760, z:-261 }
  move(walker,0,-56)
  assert.ok(Math.abs(walker.z + 317) < 0.01)
  for (const yaw of [0, Math.PI, Math.PI/2]) {
    const p = {x:760,z:-295,yaw}
    assert.ok(passable(p.x,p.z))
    const state = {from:{...p,y:2.54},heading:yaw}
    let level
    const camera = {position:{set(x,y){level=y}},rotation:{set(){}}}
    for(let frame=0;frame<600;frame++){
      swimView(camera,p,state,1,-1,[],frame/60)
      assert.ok(level < soffit - 0.13 && level > 0)
    }
  }
})
