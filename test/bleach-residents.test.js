import assert from 'node:assert/strict'
import test from 'node:test'
import { Scene } from 'three/webgpu'
import { bystanders, rules } from '../src/shared/combat/bystanders.js'
import { blocked, districts, footing } from '../src/world/bleach/maps/plan.js'
import { locals, greetings } from '../src/world/bleach/character/community.js'
import { souls } from '../src/world/bleach/character/souls.js'

test('every Rukongai yard has two residents and all routes clear walls and wells', () => {
  assert.equal(new Set(locals.map((s) => s.id)).size, locals.length)
  for (const d of districts)
    assert.equal(locals.filter((s) => Math.hypot(d.x - s.x, d.z - s.z) < 12).length, 2, d.id)
  for (const s of locals) {
    assert.ok(greetings[s.role])
    const steps = Math.max(1, Math.ceil(Math.hypot(s.dx, s.dz) * 10))
    for (let i = 0; i <= steps; i++) {
      const x = s.x + s.dx * ((2 * i) / steps - 1),
        z = s.z + s.dz * ((2 * i) / steps - 1)
      assert.equal(blocked(x, z, 0.6), false, s.id)
      assert.equal(footing(x, z), s.y, s.id)
    }
  }
})

test('residents greet, fall at their post, disappear, return and release shared costumes', () => {
  const scene = new Scene(),
    folk = bystanders(),
    town = souls(scene, folk)
  let t = 0
  function visit(p, dt = 0.05) {
    folk.begin(dt, p)
    town.update((t += dt), dt, p)
  }
  const gate = town.at('soul0'),
    player = { x: 0, y: 0, z: -398 }
  visit(player)
  assert.equal(town.near.id, gate.id)
  visit(player)
  assert.equal(folk.strike(gate, 1, 3, player).downs, 1)
  visit(player, 0.85)
  assert.equal(town.near, null)
  const root = gate.rig.one.bones.root
  assert.ok(Math.abs(root.position.z + 400) < 2)
  assert.ok(root.position.y > 0.1)
  visit(player, rules.down)
  assert.equal(gate.rig.one.actor.visible, false)
  visit({ x: 0, y: 0, z: -390 }, rules.away + 1)
  visit(player, 0.5)
  assert.equal(town.near.id, gate.id)
  const roles = new Set()
  for (const s of locals) {
    visit(s)
    assert.ok(town.count.bodies <= 16)
    assert.ok(s.id && town.at(s.id).rig)
    if (roles.has(s.role)) continue
    roles.add(s.role)
    const [near, far] = town.at(s.id).rig.meshes
    assert.ok(near.geometry.index.count > far.geometry.index.count)
    for (const { geometry } of [near, far]) {
      assert.ok(geometry.attributes.position.array.every(Number.isFinite))
      assert.equal(geometry.attributes.skinWeight.count, geometry.attributes.position.count)
    }
  }
  assert.deepEqual(roles, new Set(Object.keys(greetings)))
  town.dispose()
  assert.equal(scene.children.length, 0)
})
