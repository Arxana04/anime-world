/* global FileReader, Blob */
import { chromium } from 'playwright-core'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Buffer } from 'node:buffer'
import { writeFile, mkdir } from 'node:fs/promises'
import { env, argv } from 'node:process'
import { URL } from 'node:url'
import assert from 'node:assert/strict'

// Run against the local creator in development mode, which registers native cast assets.
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  await page.goto(
    new URL('/assets/registry.json', env.MORPHORA_URL || 'http://localhost:5173').href,
  )
  for (const character of ['Naruto', 'Kakashi', 'Hinata', 'Itachi', 'Neji', 'Alex', 'Sakura']) {
    const { base64, bind, meshes } = await page.evaluate(async (name) => {
      const bridge = await import('/src/runtime/runtimeBridge.ts')
      const store = await import('/src/store/useCreatorStore.ts')
      const { build } = await import('/src/animeModels/source/models.js')
      const { meshes: parts } = await import('/src/animeModels/edits.ts')
      const assembler = await bridge.getCreatorAssembler()
      const config =
        name === 'Sakura'
          ? store.studioProject('female', 'cast_female_sakura_body', '0.1.0')
          : name === 'Alex'
            ? store.studioProject('male', 'body_male_alex_v2', '2.0.0')
            : store[name.toLowerCase() + 'Project']()
      const { object3D: root, face, hair } = await assembler.loadCharacter(config)
      root.updateMatrixWorld(true)
      // The live painter needs the pristine source atlas for blinks and transformations.
      face.disposeAtlas?.()
      const body = root.getObjectByProperty('isSkinnedMesh', true)
      const { skeleton } = body
      const bind = {
        config,
        body: body.name,
        // Studio binds the solver before fitting the mesh to the character.
        locks: Object.fromEntries(
          hair.surfaces
            .filter((s) => s.mesh.visible)
            .map(({ mesh, locks }) => [
              mesh.name,
              locks.map((lock) => ({
                exposure: lock.exposure,
                points: lock.points.map((p) => [p.sample, ...p.center.toArray()]),
              })),
            ]),
        ),
        bones: skeleton.bones.map((b) => [
          b.name,
          b.position.toArray(),
          b.quaternion.toArray(),
          b.scale.toArray(),
        ]),
        inverses: skeleton.boneInverses.map((b) => b.toArray()),
        attributes: [],
        face:
          name === 'Sakura' &&
          parts(build('Sakura', true))
            .filter((m) => m.userData.layer === 'face')
            .map((m) => [m.userData.partId, m.geometry.attributes.position.count]),
      }
      const meshes = {}
      root.traverseVisible((o) => {
        if (!o.isSkinnedMesh) return
        meshes[o.name] = {
          attributes: Object.fromEntries(
            Object.entries(o.geometry.attributes).map(([k, a]) => [k, Array.from(a.array)]),
          ),
          indices: Array.from(o.geometry.index.array),
          weights: o.morphTargetInfluences,
        }
      })
      const { buffer } = await bridge.exportCurrentCharacterGlb()
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result.split(',')[1])
        reader.onerror = () => reject(reader.error)
        reader.readAsDataURL(new Blob([buffer]))
      })
      return { base64, bind, meshes }
    }, character)
    const bytes = Buffer.from(base64, 'base64')
    const { scene } = await new GLTFLoader()
      .register((parser) => ({
        name: 'metadataOnly',
        beforeRoot() {
          parser.loadTexture = async () => null
        },
      }))
      .parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), '')
    assert.ok(Object.keys(meshes).length >= 3)
    assert.equal(bind.bones.length, 62)
    for (const [name, source] of Object.entries(meshes)) {
      const mesh = scene.getObjectByName(name)
      assert.deepEqual(Array.from(mesh.geometry.index.array), source.indices)
      assert.deepEqual(mesh.morphTargetInfluences, source.weights)
      assert.deepEqual(
        mesh.skeleton.bones.map((b) => b.name),
        bind.bones.map((b) => b[0]),
      )
      for (const [key, values] of Object.entries(source.attributes)) {
        const array = mesh.geometry.attributes[key].array
        assert.equal(array.length, values.length)
        values.forEach((value, i) => {
          if (value === array[i]) return
          assert.ok(key === 'skinWeight' || key === 'normal', name + ' changed ' + key)
          bind.attributes.push([name, key, i, value])
        })
      }
    }
    const dir =
      argv[2] ??
      (character === 'Alex' ? 'src/shared/studio' : 'src/world/naruto/character/morphora')
    await mkdir(dir, { recursive: true })
    await writeFile(dir + '/' + character + '.glb', bytes)
    await writeFile(dir + '/' + character + '.json', JSON.stringify(bind) + '\n')
  }
} finally {
  await browser.close()
}
