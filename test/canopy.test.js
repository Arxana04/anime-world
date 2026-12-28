import test from 'node:test'
import assert from 'node:assert/strict'
import { RepeatWrapping, LinearMipmapLinearFilter, Vector3 } from 'three/webgpu'
import { untilAborted } from '../src/shared/realm-life.js'
import { random } from '../src/shared/terrain-math.js'
import { Kit } from '../src/world/black-clover/maps/kit.js'
import { skins } from '../src/world/black-clover/maps/surface-nodes.js'
import { leafRelief } from '../src/world/canopy.js'
import { foliage, streetTree } from '../src/world/street-trees.js'
import { streetMesh } from '../src/world/roam-batches.js'

test('the canopy reuses one mipmapped relief until a realm leaves, then rebuilds identically', () => {
  const visit = new globalThis.AbortController()
  const first = untilAborted(visit.signal, leafRelief)
  assert.equal(first, leafRelief())
  assert.equal(first.wrapS, RepeatWrapping)
  assert.equal(first.wrapT, RepeatWrapping)
  assert.ok(first.generateMipmaps)
  assert.equal(first.minFilter, LinearMipmapLinearFilter)
  const pixels = first.image.data
  for (let c = 0; c < 3; c++) {
    const levels = new Set()
    for (let i = c; i < pixels.length; i += 4) levels.add(pixels[i])
    // The blue height field spans 84 steps from midrib to edge.
    assert.ok(levels.size >= [190, 225, 84][c])
    assert.ok(Math.max(...levels) - Math.min(...levels) > 150)
  }
  let disposed = 0
  first.addEventListener('dispose', () => disposed++)
  visit.abort()
  assert.equal(disposed, 1)
  const next = new globalThis.AbortController()
  const second = untilAborted(next.signal, leafRelief)
  assert.notEqual(first, second)
  assert.deepEqual(second.image.data, pixels)
  next.abort()
})

test('rotated trees have continuous rim normals and grouped canopy draws preserve every triangle', () => {
  const k = new Kit({ indexed: true })
  const rng = random(647)
  k.at(-8, 1.4, 6, 0.965, () => {
    foliage(k, rng, 0, 4, 0, 1.55, 1.5)
    streetTree(k, rng, 2, 0, 1, 6)
    k.box('plain', 0xffffff, 1, 0, 1, 2, 0.3, 0.9)
    k.box('rock', 0xa29cac, 0, 0, 1, 0.5, 0.6, 0.7)
    k.box('facade', 0x6186a3, 0, 0, 3, 0.5, 5, 0.7)
  })
  assert.ok(k.normal.every(Number.isFinite))
  const a = new Vector3(),
    b = new Vector3(),
    c = new Vector3()
  for (let i = 0; i < k.indices.length; i += 3) {
    const j = k.indices[i]
    if (k.skin[j] !== skins.canopy) continue
    a.fromArray(k.xyz, j * 3)
    b.fromArray(k.xyz, k.indices[i + 1] * 3).sub(a)
    c.fromArray(k.xyz, k.indices[i + 2] * 3).sub(a)
    assert.ok(b.cross(c).lengthSq() > 1e-12)
    assert.ok(Math.abs(a.fromArray(k.normal, j * 3).lengthSq() - 1) < 1e-6)
  }
  assert.deepEqual(k.normal.slice(3, 6), k.normal.slice(9, 12))
  assert.deepEqual(k.rgb.slice(3, 6), k.rgb.slice(9, 12))
  const mat = { smooth: {}, detailed: {}, leaves: {}, rock: {}, glass: {} }
  const { geometry: g, material } = streetMesh(k, mat)
  assert.equal(g.groups.length, 5)
  assert.deepEqual(
    Array.from(g.index.array).sort((a, b) => a - b),
    [...k.indices].sort((a, b) => a - b),
  )
  const labels = new Map([
    [skins.canopy, mat.leaves],
    [skins.timber, mat.detailed],
    [skins.rock, mat.rock],
    [skins.facade, mat.glass],
    [skins.plain, mat.smooth],
  ])
  for (const { start, count, materialIndex } of g.groups) {
    assert.equal(count % 3, 0)
    for (let i = start; i < start + count; i++)
      assert.equal(labels.get(k.skin[g.index.array[i]]), material[materialIndex])
  }
  g.dispose()
})
