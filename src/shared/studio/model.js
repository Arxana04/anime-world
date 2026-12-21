import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { clone } from 'three/addons/utils/SkeletonUtils.js'
import { HairAnimation } from './hair.js'
import { illustrate } from './illustrateCharacter.js'
import { FacialAnimation } from './blink.js'

// Metadata-only Node tests have no DOM or image decoder.
export async function loadStudio(url, bind) {
  const loader = new GLTFLoader()
  if (url.protocol === 'file:')
    loader.register((parser) => ({
      name: 'headless',
      beforeRoot() {
        parser.loadTexture = async () => null
      },
    }))
  const { scene } = await loader.parseAsync(await load(url), '')
  return restoreStudio(scene, bind)
}
export function restoreStudio(scene, bind) {
  const template = scene.children[0]
  // glTF normalizes weights and normals and rounds inverse matrices to float32.
  for (const [name, attr, i, value] of bind.attributes)
    template.getObjectByName(name).geometry.attributes[attr].array[i] = value
  for (const [name, position, rotation, scale] of bind.bones) {
    const bone = template.getObjectByName(name)
    bone.position.fromArray(position)
    bone.quaternion.fromArray(rotation)
    bone.scale.fromArray(scale)
  }

  return { template, bind }
}

async function load(url) {
  if (url.protocol === 'file:') {
    const fs = globalThis.process.getBuiltinModule('fs/promises')
    const bytes = await fs.readFile(url)
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)
  }
  const response = await fetch(url)
  if (!response.ok) throw new Error('Studio export unavailable (' + response.status + ')')
  return response.arrayBuffer()
}
// Morphora merges the eye and brow batches into the face. Use the original
// batch boundaries for blinks so the open pose retains every source vertex.
function expressions(mesh, bind) {
  const p = mesh.geometry.attributes.position
  const rest = p.array.slice()
  const eyes = []
  let start = 0
  for (const [path, count] of bind.face) {
    if (path.includes('/eye/')) eyes.push([start, start + count])
    start += count
  }
  if (start !== p.count) throw new Error('Sakura face layout changed')
  const lips = []
  for (let i = 0; i < p.count; i++) {
    if (
      Math.abs(p.getX(i)) < 0.023 &&
      Math.abs(p.getY(i) - 1.295) < 0.004 &&
      p.getZ(i) > 0.073 &&
      mesh.geometry.attributes.color.getX(i) < 0.45
    )
      lips.push(i)
  }
  let previous = 0,
    lastOpen = 0
  return (time, active, speed, { open = 0, close = 0 } = {}) => {
    const phase = (time % 4.38) - 3.93
    const blink = Math.max(close, Math.abs(phase) < 0.15 ? Math.exp((-phase * phase) / 0.0026) : 0)
    if (blink === previous && open === lastOpen) return
    previous = blink
    lastOpen = open
    for (const [a, b] of eyes)
      for (let i = a; i < b; i++) {
        const y = rest[3 * i + 1]
        p.setY(i, y + (1.34925 - y) * blink * 0.94)
      }
    for (const i of lips) {
      const y = rest[3 * i + 1]
      p.setY(i, y + open * ((y - 1.295) * 3 - 0.002))
    }
    p.needsUpdate = true
  }
}

function wetMaterial(mat, moisture, chakra) {
  mat.userData.moisture = moisture
  const paint = mat.onBeforeCompile
  mat.onBeforeCompile = (shader, renderer) => {
    paint.call(mat, shader, renderer)
    shader.uniforms.moisture = moisture
    shader.uniforms.chakra = chakra
    shader.vertexShader =
      'varying float altitude;\n' +
      shader.vertexShader.replace(
        '#include <project_vertex>',
        '#include <project_vertex>\naltitude=(modelMatrix*vec4(transformed,1.)).y;',
      )
    shader.fragmentShader =
      'uniform float chakra; uniform vec3 moisture; varying float altitude;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        'if(chakra>.0) outgoingLight=mix(outgoingLight,vec3(1.,.54,.04)*(outgoingLight+.56),chakra);outgoingLight*=1.-.26*moisture.y*(1.-smoothstep(moisture.x,moisture.x+.16,altitude));\n#include <opaque_fragment>',
      )
  }
}

export function studioModel({ template, bind }) {
  const root = clone(template)
  const mount = new T.Group()
  mount.add(root)
  const skin = root.getObjectByName(bind.body)
  const skeleton = skin.skeleton
  const bones = Object.fromEntries(skeleton.bones.map((b) => [b.name, b]))
  skeleton.boneInverses = bind.inverses.map((m) => new T.Matrix4().fromArray(m))
  root.traverse((o) => {
    if (!o.isMesh) return
    if (o.isSkinnedMesh) o.skeleton = skeleton
    o.geometry = o.geometry.clone()
    o.material = o.material.clone()
    o.castShadow = true
    o.receiveShadow = false
    o.frustumCulled = false
  })
  root.updateMatrixWorld(true)
  const hair = new HairAnimation(root)
  // The GLB stores fitted hair, while Studio simulates from the original control points.
  for (const { mesh, locks } of hair.surfaces) {
    const saved = bind.locks[mesh.name]
    if (saved?.length !== locks.length) throw new Error('Hair layout changed for ' + mesh.name)
    locks.forEach((lock, i) => {
      lock.exposure = saved[i].exposure
      lock.points.forEach((p, j) => {
        const point = saved[i].points[j]
        p.sample = point[0]
        p.center.fromArray(point, 1)
      })
    })
  }
  hair.wind = hair.preview
  const config = structuredClone(bind.config)
  const facial = new FacialAnimation(root, config.body.assetId, Math.random, config)
  const ink = illustrate(root, mount)
  facial.attachMaterials()
  ink.update(128, 128, 0)
  const size = new T.Vector2()
  const chakra = { value: 0 }
  const moisture = { value: new T.Vector3() }
  root.traverse((o) => {
    if (!o.isMesh) return
    wetMaterial(o.material, moisture, chakra)
    // Studio's Anya-based outfits correct shoulder folds from local arm elevation.
    const drivers =
      bind.body === 'AnyaBody'
        ? ['Left', 'Right'].flatMap((side) => {
            const index = o.morphTargetDictionary?.['raise' + side]
            return index === undefined
              ? []
              : [{ index, arm: bones[side + 'UpperArm'], shoulder: bones[side + 'Shoulder'] }]
          })
        : []
    const axis = new T.Vector3()
    o.onBeforeRender = (renderer) => {
      for (const { index, arm, shoulder } of drivers) {
        axis.set(0, -1, 0).applyQuaternion(arm.quaternion).applyQuaternion(shoulder.quaternion)
        o.morphTargetInfluences[index] = T.MathUtils.smoothstep(axis.y, -0.56, 0.65)
      }
      const target = renderer.getRenderTarget()
      if (target) size.set(target.width, target.height)
      else renderer.getSize(size)
      ink.resize(size.x, size.y)
    }
  })
  const sakura = root.getObjectByName('Sakura_face')
  const state = { open: 0, byakugan: false }
  const face = sakura
    ? expressions(sakura, bind)
    : (time, mode, speed, expression = {}) => {
        const phase = (time % 4.38) - 3.93
        const close = Math.max(
          expression.close ?? 0,
          Math.abs(phase) < 0.15 ? Math.exp((-phase * phase) / 0.0026) : 0,
        )
        state.open = expression.open ?? 0
        state.byakugan = !!expression.byakugan
        const eyes = config.slots.eyes
        if (eyes) {
          eyes.open = state.open
          eyes.power = state.byakugan ? 2 : Number(mode)
        }
        facial.manual.left = facial.manual.right = close
        facial.apply()
      }
  return {
    root,
    mount,
    bones,
    hair,
    face,
    state,
    chakra,
    facial,
    ink,
    moisture,
    dispose() {
      facial.dispose()
      ink.dispose()
      hair.dispose()
      skeleton.dispose()
      const resources = new Set()
      root.traverse((o) => {
        if (o.geometry && o.material) {
          resources.add(o.geometry)
          resources.add(o.material)
        }
      })
      for (const item of resources) item.dispose()
      mount.removeFromParent()
    },
  }
}

// Keep the gameplay joints as controls for stride, cutscenes and attacks.
// Apply them after any story overrides and before Three updates the skin.
export function driveStudio(rig, model, standingHeight = 0.957) {
  const { actor, hip, body, head, limbs } = rig

  const { mount, bones, hair } = model
  mount.scale.setScalar(1 / actor.scale.x)
  actor.add(mount)
  // Ground the imported sole in the game stance without scaling the limbs.
  const rest = bones.Hips.position.y
  let hipY = rest
  const links = [
    [hip, bones.Hips],
    [body, bones.Spine],
    [head, bones.Head],
  ]
  for (const limb of limbs) {
    const { s, arm, elbow, thigh, shin, foot } = limb
    const side = s > 0 ? 'Left' : 'Right'
    limb.hand = bones[side + 'Hand']
    links.push(
      [arm, bones[side + 'UpperArm']],
      [elbow, bones[side + 'LowerArm']],
      [thigh, bones[side + 'UpperLeg']],
      [shin, bones[side + 'LowerLeg']],
      [foot, bones[side + 'Foot']],
    )
  }
  function sync() {
    for (const [control, bone] of links) bone.quaternion.copy(control.quaternion)
    bones.Hips.position.set(hip.position.x, hipY + hip.position.y - standingHeight, hip.position.z)
  }
  sync()
  if (standingHeight === 0.957) {
    const bend = Math.acos((standingHeight - 0.103) / 0.887)
    for (const side of ['Left', 'Right']) {
      bones[side + 'UpperLeg'].rotation.x = -bend
      bones[side + 'LowerLeg'].rotation.x = 2 * bend
      bones[side + 'Foot'].rotation.x = -bend
    }
  }
  model.root.updateMatrixWorld(true)
  const point = new T.Vector3()
  let sole = Infinity
  model.root.traverse((o) => {
    if (!o.isSkinnedMesh || !(/_shoes$/.test(o.name) || o.name === 'AlexBody')) return
    const p = o.geometry.attributes.position
    for (let i = 0; i < p.count; i++)
      if (p.getY(i) < 0.16) {
        o.getVertexPosition(i, point).applyMatrix4(o.matrixWorld)
        sole = Math.min(sole, point.y)
      }
  })
  if (Number.isFinite(sole)) hipY -= sole / (model.root.scale.y * bones.Root.scale.y)
  const update = actor.updateMatrixWorld
  actor.updateMatrixWorld = function (force) {
    sync()
    if (bones.Head.getObjectByName('AlexBody_Hair')) model.ink.update(128, 128, 0)
    update.call(this, force)
  }
  return {
    ...model,
    dispose() {
      actor.updateMatrixWorld = update
      model.dispose()
    },
    step(dt) {
      sync()
      hair.update(dt)
    },
  }
}
