import test from 'node:test'
import assert from 'node:assert/strict'
import { roamMotion } from '../src/shared/roam-motion.js'
import { world, terrainGeometry, sheltered } from '../src/world/chainsaw-man/maps/index.js'
import { bridges, landmarks, blocks, ground } from '../src/world/chainsaw-man/maps/streets.js'
import {clearing, vault} from '../src/world/chainsaw-man/maps/door-field.js'
import { district } from '../src/world/chainsaw-man/maps/district.js'
import { emerge } from '../src/shared/emerge.js'

test('Tokyo places all travelers and transfer prompts on clear ground', () => {
  const ids = new Set(world.stops.map(([key]) => key))
  assert.equal(ids.size, 24)
  assert.equal(ids.size, world.stops.length)
  function clear(x, z, id) {
    assert.equal(world.obstacle(x, z), -Infinity, id)
    assert.ok(Number.isFinite(world.floor(x, z)))
    assert.equal(world.water(x, z), -Infinity, id)
  }
  const { x, z } = emerge(world.portal)
  clear(x, z, 'arrival')
  for (const [id, , x, z] of world.stops) clear(x, z, id)
  for (const [name, x, z] of world.people) clear(x, z, name)
  for (const [x, z, label, key] of world.links) {
    clear(x, z, label)
    assert.ok(ids.has(key), key)
  }
})
test('Bureau, apartment, clinic and commercial thresholds admit movement in both directions', () => {
  for (const [x, z, key, , , w, d] of landmarks) {
    assert.equal(world.ceiling(x, z), 4.5, key)
    assert.equal(world.ceiling(x, z + d / 2 + 1), Infinity, key)
    for (let i = -d / 2 + 1; i < d / 2 + 4; i += 0.13)
      assert.equal(world.obstacle(x, z + i), -Infinity, key)
    for (const s of [-1, 1]) assert.ok(world.obstacle(x + s * (w / 2 - 0.18), z) > 3, key)
    assert.ok(world.obstacle(x, z - d / 2) > 3, key)
  }
  assert.deepEqual(blocks(), blocks())
})
test('Three pedestrian crossings have full support, two rails, and an open shore beyond the docks', () => {
  for (const x of bridges)
    for (let z = 110; z < 155; z += 0.25) {
      assert.equal(world.floor(x, z), 0)
      assert.equal(world.water(x, z), -Infinity)
      assert.equal(world.obstacle(x, z), -Infinity)
      if (z >= 114 && z <= 152) for (const s of [-1, 1]) assert.ok(world.obstacle(x + 4 * s, z) > 1)
    }
  for (const x of [-50, 52, 134]) {
    assert.equal(world.water(x, 133), -1.8)
    for (let z = 110; z < 164; z += 0.1)
      assert.ok(Math.abs(world.floor(x, z + 0.1) - world.floor(x, z)) < 0.04)
  }
  for (const [x, z] of [
    [250, 0],
    [-250, 0],
    [0, 276],
    [0, -244],
  ]) {
    assert.equal(world.water(x, z), -1.8)
    assert.equal(world.obstacle(x, z), -Infinity)
  }
})
test('The collision-only district and the render pass produce identical solids', () => {
  const dry = [],
    wet = []
  district((...a) => dry.push(a), false)
  const areas = district((...a) => wet.push(a), true)
  assert.deepEqual(dry, wet)
  assert.ok(areas.size > 35)
  for (const k of areas.values()) {
    assert.ok(k.xyz.every(Number.isFinite))
    assert.ok(k.indices.every((i) => i < k.xyz.length / 3))
  }
})

test('The cinema aisle permits a complete walk in and out between solid booths and chairs', () => {
  const { body, move, place } = roamMotion(world)
  place(88, -74, 0)
  for (const dz of [-1, 1]) {
    for (let step = 0; step < 260; step++) move(1 / 120, { dx: 0, dz, swing: { x: 0, z: 0 } })
    assert.ok(Math.abs(body.z - (dz < 0 ? -84.4 : -74)) < 0.001)
    assert.equal(body.y, 0)
  }
  for (const s of [-1, 1]) {
    assert.ok(world.obstacle(88 + s * 4.53, -76.66) >= 3.2)
    assert.ok(world.obstacle(88 + s * 2, -91.51) >= 1)
    assert.ok(world.obstacle(88 + s * 1.54, -79.21) >= 3)
    assert.equal(world.obstacle(88 + s * 0.95, -79.21), -Infinity)
  }
})
test('Indoor lintels, rain shelter, grave markers, shrine posts and loading bollards match their sites', () => {
  for (const [x, z, id, , , , d] of landmarks) {
    const front = z + d / 2
    assert.equal(world.ceiling(x, front - 0.2), 3.21, id)
    assert.ok(sheltered(x, front + 1.5), id)
    assert.ok(!sheltered(x, front + 3.5), id)
  }
  for (const x of bridges) assert.ok(sheltered(x, 133))
  assert.ok(!sheltered(0, 128))
  for (const s of [-1, 1]) {
    assert.ok(world.obstacle(-132 + s * 3.3, -88) >= 1.8)
    assert.ok(world.obstacle(-88 + s * 6, 178) >= 4)
    assert.ok(world.obstacle(s * 4.54, 162.47) >= 1.2)
  }
})
test('The compact terrain keeps grade changes and upward faces across the river and coasts', () => {
  const mesh = terrainGeometry()
  const pos = mesh.attributes.position
  assert.ok(mesh.index.count / 3 < 6000)
  let flat = 0
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i)
    assert.ok(Math.abs(pos.getY(i) - ground(x, z)) < 1e-5)
    assert.ok(mesh.attributes.normal.getY(i) > 0.8)
    if (x === 0 && [114, 152, -150, 233].includes(z)) flat++
  }
  assert.equal(flat, 4)
  for (let i = 0; i < mesh.index.count; i += 3) {
    let x = 0,
      y = 0,
      z = 0
    for (let j = 0; j < 3; j++) {
      const v = mesh.index.getX(i + j)
      x += pos.getX(v) / 3
      y += pos.getY(v) / 3
      z += pos.getZ(v) / 3
    }
    // Where the coast and river gradients intersect, a triangular
    // approximation is used just as on the original two-metre grid.
    if (Math.abs(x) <= 192 || (z >= -150 && z <= 233 && (z <= 114 || z >= 152))) {
      assert.ok(Math.abs(y - ground(x, z)) < 0.001, 'grade drift at ' + x + ',' + z)
    }
  }
  mesh.dispose()
})

function traveler() {
  const motion = roamMotion(world)
  const step = (dx, dz, jump = false) =>
    motion.move(1 / 60, { dx, dz, jump, swing: { x: 0, z: 0 } })
  return { ...motion, step }
}

test('Deck traffic and camera see railings while swimmers see the underside, water and real piers', () => {
  const { place, step, body, sea, top, canEnter } = traveler()
  for (const x of bridges) {
    place(x, 111, 0)
    for (const dz of [1, -1]) {
      for (let j = 0; j < 550; j++) {
        step(0, dz)
        assert.equal(body.y, 0)
        assert.equal(body.swim, 0)
        assert.equal(sea(body.x, body.z), -Infinity)
      }
      assert.ok(Math.abs(body.z - (dz === 1 ? 155 : 111)) < 1e-5)
    }
    for (const side of [-1, 1]) {
      const rail = x + 4 * side
      assert.ok(top(rail, 133, 0, 0.1) > 1)
      assert.ok(!canEnter(rail, 133, 0))
      assert.equal(world.ceiling(rail, 133, 0), Infinity)
      assert.equal(top(rail, 133, -2.93, 0.1), -Infinity)
      assert.ok(canEnter(rail, 133, -2.93))
      assert.ok(!canEnter(x + side * 11, 133, -2.93))
      assert.ok(!canEnter(rail, 118, -1.4))
    }
    place(x, 133, 0, -3)
    assert.equal(body.swim, 1)
    const cameraMin = sea(x, 133) + 0.36
    const cameraMax = world.ceiling(x, 133, body.y) - 0.25
    assert.ok(cameraMin > -1.8 && cameraMin < cameraMax && cameraMax < -0.51)
    assert.ok(sheltered(x, 126, body.y))
    assert.ok(!sheltered(x, 126, 0))
    for (let j = 0; j < 60; j++) {
      step(0, 0, j === 0)
      assert.ok(body.y + 1.78 <= -0.51 + 1e-6)
    }
    assert.ok(Math.abs(body.y + 2.93) < 1e-6)
  }
})

test('A continuous swim crosses below every span in both directions and returns to the bank', () => {
  const { place, step, body, sea } = traveler()
  place(-95, 111, 0)
  for (let i = 0; i < 260 && body.z < 126.5; i++) step(0, 1)
  assert.ok(body.z >= 126.5 && body.z < 127)
  for (const dx of [1, -1]) {
    for (let i = 0; i < 3200; i++) {
      step(dx, 0)
      assert.ok(body.swim > 0.99)
      assert.equal(sea(body.x, body.z), -1.8)
      assert.ok(Math.abs(body.y + 2.93) < 1e-6)
    }
    assert.ok(Math.abs(body.x - (dx === 1 ? 97 : -95)) < 1e-5)
  }
  for (let i = 0; i < 260; i++) step(0, -1)
  assert.ok(body.z < 114)
  assert.equal(body.y, 0)
  assert.equal(body.swim, 0)
})

test('The five shrine gates and cemetery leave the middle and both sides of each paved route open', () => {
  const { place, body, step } = traveler()
  for (const [cx, start, frames] of [
    [-88, 202, 270],
    [-132, -71, 400],
  ]) {
    for (const offset of [-1.4, 0, 1.4]) {
      place(cx + offset, start, 0)
      for (const direction of [-1, 1]) {
        for (let i = 0; i < frames; i++) {
          step(0, direction)
          assert.equal(body.y, 0.042)
          assert.ok(world.ceiling(body.x, body.z, body.y) > body.y + 1.78)
          assert.equal(body.swim, 0)
        }
        const target = direction === 1 ? start : start - frames * 0.08
        assert.ok(Math.abs(body.z - target) < 0.001)
      }
    }
  }
})
test('Shrine lanterns, the offering box and cemetery fittings block contact while the eaves provide shelter', () => {
  for (const s of [-1, 1]) {
    for (const z of [181.9, 189.84, 196.96]) assert.ok(world.obstacle(-88 + s * 3.71, z) > 2)
    for (const z of [-101.87, -74.13]) assert.ok(world.obstacle(-132 + s * 2.16, z) > 2)
    assert.ok(world.obstacle(-132 + s * 3.3, -88.85) > 2)
    assert.ok(world.obstacle(-132 + s * 3.93, -87.47, 0.02) > 0.5)
    assert.equal(world.ceiling(-88 + s * 1.98, 183), 2.83)
  }
  assert.ok(world.obstacle(-88, 179) > 1)
  assert.equal(world.ceiling(-88, 183), 3.7)
  assert.ok(sheltered(-82, 178.8))
  assert.ok(!sheltered(-88, 183))
})

test('The Door Field overhead gallery leaves the return route clear and never changes the city climate',()=>{
  const roof=vault()
  assert.ok(roof.isInstancedMesh && roof.count>1000)
  assert.ok(Number.isFinite(roof.boundingSphere.radius))
  for (const key of ['shrine','warehouse','ocean','river','bureau','cinema']){
    const [,,x,z]=world.stops.find(([id])=>id===key)
    assert.equal(clearing(x,z),0)
  }
  const {place,move,body}=roamMotion(world)
  const [,,x,z]=world.stops.find(([id])=>id==='doors')
  place(x,z,0)
  for(let f=0;f<360&&body.z>175;f++){
    move(1/60,{dx:0,dz:-1,run:true,swing:{held:false,x:0,z:0}})
    assert.equal(clearing(x,body.z),1)
    assert.equal(body.swim,0)
  }
  assert.ok(Math.abs(body.z-175)<.2)
  assert.ok(clearing(88,218)>0 && clearing(88,218)<1)
  roof.geometry.dispose()
  roof.material.dispose()
  roof.dispose()
})

