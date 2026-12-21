import { bindCharacter } from './morphora/cast.js'
import { aura } from './aura.js'
import * as T from 'three'
import { joint, sides } from './sculpt.js'
import { clips, strideDriver } from './stride.js'

export const cast = [
  {
    id: 'naruto',
    name: 'Naruto',
    skin: 0xffbf91,
    hair: 0xffca20,
    iris: 0x268ad8,
    size: 0.963,
    color: 0xffad27,
    forms: ['Sage Mode', 'Kurama Chakra Mode'],
  },
  {
    id: 'neji',
    name: 'Neji',
    skin: 0xffd2b3,
    hair: 0x382939,
    iris: 0xcdbadc,
    size: 0.988,
    color: 0xad7fff,
    forms: ['Byakugan', 'Eight Trigrams Rotation'],
  },
  {
    id: 'kakashi',
    name: 'Kakashi',
    skin: 0xf6c39e,
    hair: 0xd8e1ec,
    iris: 0x383441,
    size: 1.034,
    color: 0x64dcff,
    forms: ['Dual Mangekyō Sharingan'],
  },
  {
    id: 'sakura',
    name: 'Sakura',
    skin: 0xffd1b1,
    hair: 0xff94ad,
    iris: 0x418266,
    size: 0.931,
    color: 0x62ffd4,
    forms: ['Strength of a Hundred'],
  },
  {
    id: 'itachi',
    name: 'Itachi',
    skin: 0xf7c8aa,
    hair: 0x232130,
    iris: 0xc11a29,
    size: 1.01,
    color: 0xff5136,
    forms: ['Mangekyō Sharingan', 'Susanoo'],
  },
]

export function skeleton(hero) {
  const actor = new T.Group()
  actor.name = hero.id
  actor.scale.setScalar(hero.size)
  const hip = joint(actor, 0, 0.957, 0, 'hip')
  const body = joint(hip, 0, 0, 0, 'body')
  const head = joint(body, 0, 0.557, 0, 'head')
  const limbs = sides.map((s) => {
    const thigh = joint(hip, s * 0.101)
    const shin = joint(thigh, 0, -0.443)
    const foot = joint(shin, 0, -0.444, 0, s === 1 ? 'foot-l' : 'foot-r')
    const arm = joint(body, s * (hero.id === 'sakura' ? 0.178 : 0.21), 0.434)
    const elbow = joint(arm, 0, -0.288)
    return { s, thigh, shin, foot, arm, elbow, tail: [] }
  })
  return { actor, hip, body, head, limbs }
}

export function shinobi(hero) {
  const rig = skeleton(hero)
  const { actor, hip, body, limbs } = rig
  const native = bindCharacter(rig, hero.name)
  const { face, moisture } = native
  const effects = aura(hero, rig, native.chakra)
  let mode = 0
  const poseRig = strideDriver({
    ...rig,
    update(pose) {
      face(pose.time, mode, pose.sprint * pose.stride)
      const idle = (1 - pose.moving) * (1 - pose.air) * (1 - pose.gesture)
      hip.rotation.y += idle * (hero.id === 'kakashi' ? 0.16 : -0.089)
      body.rotation.y += 0.062 * idle
      for (const { arm, elbow, s } of limbs) {
        arm.rotation.x += idle * (0.053 * s + 0.031 * pose.breath)
        elbow.rotation.x -= idle * (0.064 + 0.076 * s)
      }
      effects(pose, mode)
    },
  })
  let clock = 0
  function animate(dt, speed, jump, clip = -1, motion) {
    const water = motion?.water
    clock += dt
    moisture.value.set(actor.position.y + (water?.line ?? 0), water?.damp ?? 0, clock * 2.4)
    poseRig(dt, speed, jump, clip, motion)
    native.step(dt)
  }
  const transform = (i) => {
    mode = i
  }
  function dispose() {
    actor.removeFromParent()
    native.dispose()
    const resources = new Set()
    actor.traverse((o) => {
      if (o.geometry) {
        resources.add(o.material)
        resources.add(o.geometry)
      }
    })
    for (const resource of resources) resource.dispose()
  }
  animate(0, 0, false)
  return { ...hero, rig, face, actor, animate, clips, transform, dispose }
}
