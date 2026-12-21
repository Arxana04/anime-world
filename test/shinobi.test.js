import { roofFraming } from '../src/world/naruto/character/forms.js'
import assert from 'node:assert/strict'
import test from 'node:test'
import * as T from 'three'
import { cast, shinobi } from '../src/world/naruto/character/shinobi.js'
import { transformation, duration } from '../src/world/naruto/character/roster.js'

test('an expired or cancelled form stays off, including after a background tab resumes', () => {
  const t = transformation()
  assert.equal(t.tick(0).mode, 0)
  t.set(2, 500)
  assert.deepEqual(t.tick(501), { mode: 2, remaining: duration - 1 })
  assert.equal(t.tick(499 + duration).mode, 2)
  assert.deepEqual(t.tick(500 + duration), { mode: 0, remaining: 0 })
  assert.equal(t.tick(501).mode, 0)
  t.set(1, 40)
  t.set(0, 42)
  assert.equal(t.tick(43).mode, 0)
  t.set(1, 60)
  assert.equal(t.tick(1000000).mode, 0)
})
test('the playable roster has five persistent ids and eight separate transformations', () => {
  assert.deepEqual(
    cast.map((c) => c.id),
    ['naruto', 'neji', 'kakashi', 'sakura', 'itachi'],
  )
  assert.equal(cast.flatMap((c) => c.forms).length, 8)
})
for (const hero of cast)
  test(hero.name + ' keeps a grounded, animated skeleton across all special forms', () => {
    const model = shinobi(hero)
    const { actor, animate, transform } = model
    const hip = actor.getObjectByName('hip')
    const head = actor.getObjectByName('head')
    const feet = ['foot-l', 'foot-r'].map((n) => actor.getObjectByName(n))
    const ball = actor.getObjectByName('technique')
    const aura = actor.getObjectByName('aura')
    const torso = actor.getObjectByName(hero.name + '_shirt')
    const pigment = torso.geometry.attributes.color
    const before = pigment.array.slice()
    const resources = new Set()
    const released = new Set()
    actor.traverse((o) => {
      if (o.geometry) {
        resources.add(o.geometry)
        resources.add(o.material)
        for (const a of Object.values(o.geometry.attributes))
          assert.ok(a.array.every(Number.isFinite))
      }
    })
    for (const r of resources) r.addEventListener('dispose', () => released.add(r))
    for (let i = 0; i <= hero.forms.length; i++) {
      transform(i)
      animate(1 / 60, 0, false)
      assert.equal(aura.visible, i !== 0)
      const range = feet.map(() => [Infinity, -Infinity])
      for (let f = 0; f < 90; f++) {
        animate(1 / 60, f < 35 ? 2.45 : 8.5, false)
        actor.updateMatrixWorld(true)
        for (const [k, foot] of feet.entries()) {
          const y = foot.matrixWorld.elements[13] / hero.size
          range[k][0] = Math.min(range[k][0], y)
          range[k][1] = Math.max(range[k][1], y)
        }
      }
      for (const [low, high] of range) assert.ok(low > 0.099 && low < 0.105 && high > 0.41)
      for (let f = 0; f < 30; f++) animate(1 / 60, 6, true, -1, { vy: 6 })
      const lifted = feet[0].getWorldPosition(new T.Vector3()).y
      transform(0)
      animate(1 / 60, 6, true, -1, { vy: -6 })
      assert.ok(lifted - feet[0].getWorldPosition(new T.Vector3()).y > 0.16)
      assert.equal(aura.visible, false)
      assert.deepEqual(pigment.array, before)
      animate(1 / 60, 0, false, -1, { land: 0.135 })
      assert.ok(hip.position.y < 0.89)
      for (let f = 0; f < 30; f++) animate(1 / 60, 0, false, 4)
      assert.ok(ball.visible)
      for (let f = 0; f < 30; f++) animate(1 / 60, 0, false)
      assert.ok(!ball.visible)
      actor.updateMatrixWorld(true)
      const y = head.matrixWorld.elements[13]
      assert.ok(y > 1.36 && y < 1.62)
      actor.traverse((o) => assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
    }
    model.dispose()
    assert.equal(released.size, resources.size)
  })

test('close roof cameras lift past the shoulder without changing long views', () => {
  assert.deepEqual(roofFraming(4.2), { lift: 0, pitch: 1 })
  const halfFov = (24 * Math.PI) / 180
  for (const distance of [0.7, 0.84, 1.1, 1.4, 1.7, 2.1, 2.6]) {
    const { lift, pitch } = roofFraming(distance)
    const y = 1.65 + distance * 0.22 + lift
    const centre = Math.max(-1.28, Math.atan2(0.97 - y, distance) - 0.126 * pitch)
    assert.ok(Math.atan2(1.97 - y, distance) < centre + halfFov)
    assert.ok(Math.atan2(-y, distance) > centre - halfFov)
  }
})

test('Sakura uses the complete Morphora skin, with independent animation and grounded shoes', () => {
  const hero = cast.find((h) => h.id === 'sakura')
  const model = shinobi(hero)
  const other = shinobi(hero)
  try {
    const { actor } = model
    const skin = actor.getObjectByName('SakuraBody')
    const meshes = []
    actor.traverse((o) => {
      if (o.isSkinnedMesh && !o.material.isShaderMaterial) meshes.push(o)
    })
    assert.deepEqual(
      meshes.map((o) => o.name),
      [
        'SakuraBody',
        'Sakura_face',
        'Sakura_hair',
        'Sakura_shirt',
        'Sakura_trousers',
        'Sakura_shoes',
        'Sakura_protector',
        'Sakura_shorts',
        'Sakura_sleeve',
        'Sakura_gloves',
        'Sakura_wraps',
        'Sakura_pouch',
      ],
    )
    assert.equal(skin.skeleton.bones.length, 62)
    assert.ok(meshes.every((o) => o.skeleton === skin.skeleton))
    assert.equal(skin.morphTargetInfluences.length, 13)
    assert.notEqual(other.actor.getObjectByName('SakuraBody').skeleton, skin.skeleton)
    const face = actor.getObjectByName('Sakura_face').geometry.attributes.position
    const original = face.array.slice()
    model.face(0, false, 0, { open: 0.8, close: 1 })
    assert.notDeepEqual(face.array, original)
    assert.deepEqual(
      other.actor.getObjectByName('Sakura_face').geometry.attributes.position.array,
      original,
    )
    model.face(0, false, 0)
    assert.deepEqual(face.array, original)
    const foot = actor.getObjectByName('Sakura_shoes')
    const point = new T.Vector3()
    for (let i = 0; i < 40; i++) {
      model.animate(1 / 60, 2.45, false)
      actor.updateMatrixWorld(true)
      let low = Infinity
      for (let j = 0; j < foot.geometry.attributes.position.count; j++) {
        foot.getVertexPosition(j, point).applyMatrix4(foot.matrixWorld)
        low = Math.min(low, point.y)
      }
      assert.ok(Math.abs(low) < 0.01, 'shoe contact at ' + low)
    }
    const arm = actor.getObjectByName('RightUpperArm')
    model.rig.limbs[0].arm.rotation.x -= 0.6
    actor.updateMatrixWorld(true)
    assert.ok(arm.quaternion.equals(model.rig.limbs[0].arm.quaternion))
    assert.equal(actor.getObjectByName('technique').parent, actor.getObjectByName('RightHand'))
  } finally {
    model.dispose()
    other.dispose()
  }
})
