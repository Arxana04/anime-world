/* global document, Image, fetch */
import { chromium } from 'playwright-core'
import { createServer } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import console from 'node:console'
import { env } from 'node:process'
import { URL } from 'node:url'

const game = await createServer({ server: { host: '127.0.0.1', port: 5277 } })
const base = 'docs/captures/morphora'

await game.listen()
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu'] })
try {
  const differences = []
  for (const character of ['Naruto', 'Kakashi', 'Hinata', 'Itachi', 'Neji', 'Sakura', 'Alex']) {
    const out = base + '/' + character
    await mkdir(out, { recursive: true })
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error' && !m.text().includes('404')) errors.push(m.text())
    })
    async function render(url, source, replay) {
      const path = source ? '/src/runtime/anime.ts' : '/src/shared/studio/anime.js'
      await page.goto(new URL(path, url).href)
      return page.evaluate(
        async ({ path, source, replay, character }) => {
          // Use each app's own Vite-resolved Three instance for its material hooks.
          const code = await (await fetch(path)).text()
          const T = await import(code.match(/from ["']([^"']*\/three\.js[^"']*)["']/)[1])
          let mount, root, wind, ink
          if (source) {
            const { getCreatorAssembler } = await import('/src/runtime/runtimeBridge.ts')
            const store = await import('/src/store/useCreatorStore.ts')
            const { illustrate } = await import('/src/runtime/illustrateCharacter.ts')
            const assembler = await getCreatorAssembler()
            const inst = await assembler.loadCharacter(
              character === 'Sakura'
                ? store.studioProject('female', 'cast_female_sakura_body', '0.1.0')
                : character === 'Alex'
                  ? store.studioProject('male', 'body_male_alex_v2', '2.0.0')
                  : store[character.toLowerCase() + 'Project'](),
            )
            wind = inst.hair
            wind.wind = wind.preview
            root = inst.object3D
            mount = new T.Group()
            mount.add(root)
            ink = illustrate(root, mount)
            inst.face.attachMaterials()
            ink.update(640, 800, 0)
          } else {
            if (character === 'Alex') {
              const { prepareModel } = await import('/src/shared/morphora.js')
              await prepareModel('male')
              const { studioModel } = await import('/src/shared/studio/model.js')
              const { alexPreset } = await import('/src/shared/morphora.js')
              ;({ mount, root } = studioModel(alexPreset()))
            } else {
              const { studioCharacter } =
                await import('/src/world/naruto/character/morphora/cast.js')
              ;({ mount, root } = studioCharacter(character))
            }
          }
          const scene = new T.Scene()
          scene.background = new T.Color(0xf0f1f5)
          scene.add(mount, new T.AmbientLight(0xe8eaf4, 0.52))
          for (const [c, p, x, y, z] of [
            [0xfff9f2, 1.65, 2.6, 4.2, 3.2],
            [0xd0dcff, 0.92, -3, 1.8, 2.2],
            [0xfff9f5, 0.22, 0, 0.9, 3.2],
            [0xb5a2f4, 0.95, 0.4, 2.5, -3.2],
          ]) {
            const key = new T.DirectionalLight(c, p)
            key.position.set(x, y, z)
            scene.add(key)
          }
          const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
          r.setSize(640, 800)
          const frames = {}
          for (const [name, angle, h, y] of [
            ['front', 0, 2, 0.91],
            ['portrait', 0, 0.62, character === 'Hinata' || character === 'Sakura' ? 1.49 : 1.56],
            ['profile', Math.PI / 2, 2, 0.91],
            ['rear', Math.PI, 2, 0.91],
          ]) {
            const camera = new T.OrthographicCamera(-h * 0.4, h * 0.4, h / 2, -h / 2, 0.01, 12)
            camera.position.set(4 * Math.sin(angle), y, 4 * Math.cos(angle))
            camera.lookAt(0, y, 0)
            r.render(scene, camera)
            frames[name] = r.domElement.toDataURL()
          }
          // Record the game's joint tracks, then replay those same transforms on
          // the independent Studio assembly, including the original hair solver.
          const poses = []
          let player
          if (!source) {
            scene.remove(mount)
            const { cast, shinobi } = await import('/src/world/naruto/character/shinobi.js')
            if (character === 'Hinata') {
              const { performer } = await import('/src/world/naruto/character/ensemble.js')
              player = performer('Hinata')
            } else if (character === 'Alex') {
              const { wayfarer } = await import('/src/world/naruto/character/wayfarer.js')
              player = wayfarer('male')
            } else player = shinobi(cast.find((h) => h.name === character))
            scene.add(player.actor)
          }
          const joints = (player?.actor ?? root).getObjectByName(
            character === 'Sakura'
              ? 'SakuraBody'
              : character === 'Hinata'
                ? 'AnyaBody'
                : 'AlexBody',
          ).skeleton.bones
          let frame = 0
          for (const [view, speed, jump, n, angle] of [
            ['idle', 0, false, 8, 0],
            ['walk', 2.45, false, 20, 0.48],
            ['sprint', 8.5, false, 27, 1.19],
            ['jump', 6, true, 13, -0.74],
          ]) {
            for (let i = 0; i < n; i++) {
              if (source) {
                const pose = replay[frame++]
                joints.forEach((b, j) => {
                  b.position.fromArray(pose[j])
                  b.quaternion.fromArray(pose[j], 3)
                })
                wind.update(1 / 60)
                ink.update(640, 800, 0)
              } else {
                player.animate(1 / 60, speed, jump, -1, { vy: 4 })
                poses.push(joints.map((b) => [...b.position.toArray(), ...b.quaternion.toArray()]))
              }
            }
            const c = new T.OrthographicCamera(-0.8, 0.8, 1, -1, 0.01, 12)
            c.position.set(4 * Math.sin(angle), 0.84, 4 * Math.cos(angle))
            c.lookAt(0, 0.84, 0)
            r.render(scene, c)
            frames[view] = r.domElement.toDataURL()
          }
          const parts = {}
          root.traverseVisible((o) => {
            if (o.isMesh)
              parts[o.name] = [
                o.geometry.attributes.position.count,
                o.geometry.index.count,
                o.skeleton?.bones.length ?? 0,
              ]
          })
          return { frames, parts, poses }
        },
        { path, source, replay, character },
      )
    }
    const exported = await render(game.resolvedUrls.local[0], false)
    const original = await render(env.MORPHORA_URL || 'http://localhost:5173', true, exported.poses)
    assert.deepEqual(exported.parts, original.parts)
    assert.ok(Object.keys(original.parts).length >= 3)
    const results = {}
    for (const name of Object.keys(original.frames)) {
      const { png, ...metrics } = await page.evaluate(
        async (images) => {
          const canvas = document.createElement('canvas')
          canvas.width = 1280
          canvas.height = 854
          const ctx = canvas.getContext('2d', { willReadFrequently: true })
          ctx.fillStyle = '#232837'
          ctx.fillRect(0, 0, 1280, 54)
          ctx.font = '500 20px sans-serif'
          ctx.fillStyle = 'white'
          ctx.textAlign = 'center'
          const pixels = []
          for (const [i, url] of images.entries()) {
            const img = new Image()
            img.src = url
            await img.decode()
            ctx.fillText(i ? 'Anime World' : 'Morphora Studio', 320 + 640 * i, 34)
            ctx.drawImage(img, 640 * i, 54)
            pixels.push(ctx.getImageData(640 * i, 54, 640, 800).data)
          }
          let changed = 0,
            max = 0,
            foreground = 0
          for (let i = 0; i < pixels[0].length; i += 4) {
            let delta = 0
            for (let k = i; k < i + 4; k++)
              delta = Math.max(delta, Math.abs(pixels[0][k] - pixels[1][k]))
            if (delta) changed++
            if (pixels[0][i] !== pixels[0][0]) foreground++
            max = Math.max(max, delta)
          }
          return { changed, max, foreground, png: canvas.toDataURL().split(',')[1] }
        },
        [original.frames[name], exported.frames[name]],
      )
      results[name] = metrics
      console.log(character, name, metrics)
      if (['front', 'portrait', 'sprint'].includes(name))
        await writeFile(out + '/' + name + '.png', png, 'base64')
      assert.ok(metrics.foreground > 12000)
    }
    await writeFile(
      out + '/comparison.json',
      JSON.stringify(
        { chrome: browser.version(), parts: original.parts, results, errors },
        null,
        2,
      ) + '\n',
    )
    assert.deepEqual(errors, [])
    if (Object.values(results).some((m) => m.changed)) differences.push(character)
    await page.close()
  }
  assert.deepEqual(differences, [])
} finally {
  await browser.close()
  await game.close()
}
