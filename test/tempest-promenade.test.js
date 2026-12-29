import assert from 'node:assert/strict'
import test from 'node:test'
import { Mesh, Raycaster, Vector3 } from 'three/webgpu'
import { roamMotion } from '../src/shared/roam-motion.js'
import { province } from '../src/world/province-plan.js'
import { world } from '../src/world/tensura/maps/index.js'
import { lakeBank, lakeStairs } from '../src/world/tensura/maps/promenade.js'

test('all 35 promenade treads clear the bank and match the rendered stone at both edges', () => {
  const plan = province({
    seed: 73,
    pads: [[0, 0, 4, 148]],
    pools: [[-89, -47, 22, 29]],
    coastline: lakeBank,
  })
  lakeStairs(plan.site(0, 0))
  const steps = Array.from(plan.batches(), ({ k }) => new Mesh(k.build()))
  const ray = new Raycaster(new Vector3(), new Vector3(0, -1, 0))
  for (let i = 0; i < 35; i++) {
    const height = 4.03 - 0.218 * (i + 1)
    for (const z of [-56.49, -55.5, -53, -50, -49.51]) {
      for (const fraction of [0.03, 0.5, 0.97]) {
        const x = -55.55 - (i + fraction) * 0.54
        ray.ray.origin.set(x, 7, z)
        const hit = ray.intersectObjects(steps, false)[0]
        assert.ok(hit, 'Missing stone on step ' + i)
        assert.ok(Math.abs(hit.point.y - height) < 0.001)
        assert.ok(plan.ground(x, z) < hit.point.y, 'Grass covers step ' + i)
        assert.ok(Math.abs(world.floor(x, z) - hit.point.y) < 0.001)
      }
    }
  }
})

test('walk and sprint from the promenade into deep water and back in all three lanes', () => {
  for (const run of [false, true]) {
    for (const z of [-55.8, -53, -50.2]) {
      const motion = roamMotion(world)
      motion.place(-53, z, Math.PI / 2)
      const { body } = motion
      for (const dx of [-1, 1]) {
        const goal = dx < 0 ? -79 : -51
        for (let i = 0; i < 560 && (goal - body.x) * dx > 0; i++) {
          const before = body.x
          motion.move(1 / 60, { dx, dz: 0, run, swing: { x: 0, z: 0, held: false } })
          assert.ok((body.x - before) * dx > 0, 'Blocked at ' + body.x + ', ' + z)
          assert.equal(body.air, 0)
        }
        assert.ok((body.x - goal) * dx >= 0)
        if (dx < 0) assert.ok(body.swim > 0.99)
        else {
          assert.equal(body.swim, 0)
          assert.equal(body.y, 4)
        }
      }
    }
  }
})
