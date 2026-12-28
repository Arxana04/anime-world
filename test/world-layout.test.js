import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
test('each README realm has one map and character directory', () => {
  const root = 'src/world'
  const names = [
    ...readFileSync('README.md', 'utf8').matchAll(/<summary><strong>\d+ · ([^<]+)/g),
  ].map((m) => m[1].toLowerCase().replace(' × ', '-x-').replaceAll(' ', '-'))
  names.unshift(
    readFileSync('README.md', 'utf8')
      .match(/^### (Naruto) ·/m)[1]
      .toLowerCase(),
  )
  assert.equal(names.length, 15)
  assert.equal(names[9], 'attack-on-titan')
  assert.equal(names[10], 'tokyo-ghoul')
  assert.equal(names[11], 'fullmetal-alchemist')
  assert.equal(names[12], 'tensura')
  assert.equal(names[13], 'frieren')
  assert.equal(names[14], 'my-hero-academia')
  assert.deepEqual(
    readdirSync(root, { withFileTypes: true })
      .filter((f) => f.isDirectory())
      .map((f) => f.name)
      .sort(),
    names.sort(),
  )
  for (const name of names)
    for (const child of ['maps', 'character'])
      assert.ok(statSync(root + '/' + name + '/' + child).isDirectory())
})
