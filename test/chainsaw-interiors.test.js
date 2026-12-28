import test from 'node:test'
import assert from 'node:assert/strict'
import { interiorDetails } from '../src/world/chainsaw-man/maps/interior-details.js'
import { landmarks, links, people, stops } from '../src/world/chainsaw-man/maps/streets.js'

function collect(type, w, d) {
  const calls = []
  const kit = Object.fromEntries(
    ['box', 'wall', 'lamp', 'sign', 'pillar'].map((key) => [
      key,
      (...args) => calls.push([key, ...args]),
    ]),
  )
  interiorDetails(kit, type, 0.43 - d / 2, w, d)
  return calls
}
test('Interior fixtures fit each floor and produce identical geometry on rebuild', () => {
  for (const [, , type, , , w, d] of landmarks) {
    const calls = collect(type, w, d)
    assert.deepEqual(calls, collect(type, w, d))
    assert.ok(
      calls.some(([kind]) => kind === 'box'),
      type,
    )
    for (const [kind, x, y, z, width, height, depth, , , opts] of calls) {
      const { rz = 0, yaw = 0 } = kind === 'sign' ? { yaw: opts } : (opts ?? {})
      const extent = kind === 'pillar' ? width : width / 2
      const extra = kind === 'pillar' || kind === 'sign' ? 0 : depth / 2
      const halfX = Math.abs(Math.cos(rz)) * extent + Math.abs(Math.sin(rz)) * height * 0.5
      const centered = kind === 'sign' || (kind === 'box' && opts && !opts.base)
      const halfY = Math.abs(Math.sin(rz)) * extent + Math.abs(Math.cos(rz)) * height * 0.5
      const centerY = centered ? y : y + height / 2
      const tag = [type, kind, x, y, z].join(' ')
      assert.ok(extent > 0 && height > 0 && extra >= 0, tag)
      assert.ok(
        Math.abs(x) + halfX * Math.abs(Math.cos(yaw)) + extra * Math.abs(Math.sin(yaw)) <= w / 2,
        tag,
      )
      assert.ok(
        Math.abs(z) + extra * Math.abs(Math.cos(yaw)) + halfX * Math.abs(Math.sin(yaw)) <= d / 2,
        tag,
      )
      assert.ok(centerY - halfY >= 0 && centerY + halfY <= 4.501, tag)
    }
  }
})
test('Every added floor-standing fixture leaves the centre aisle, travelers and transfers accessible', () => {
  const sites = [
    ...links,
    ...stops.map(([, , x, z]) => [x, z]),
    ...people.map(([, x, z]) => [x, z]),
  ]
  for (const [cx, cz, type, , , w, d] of landmarks) {
    const solids = collect(type, w, d).filter(([key]) => key === 'wall')
    for (const [, x, y, z, width, , depth] of solids) {
      assert.equal(y, 0, type)
      assert.ok(Math.abs(x) - width / 2 > 1.24, type)
      for (const [u, v] of sites)
        assert.ok(
          Math.abs(cx + x - u) > width / 2 + 0.42 || Math.abs(cz + z - v) > depth / 2 + 0.42,
          type,
        )
    }
  }
})
