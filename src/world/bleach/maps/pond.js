import * as T from 'three/webgpu'
import { mirrorLens } from '../../../render/mirror.js'
import { waterView } from '../../../render/water-view.ts'
import { garden } from './plan.js'

// Reflect only the estate, trees, lights and sky. The city beyond the walls,
// traveler and water stay on layer zero. The main view owns the shadow pass.
export function gardenReflection() {
  const target = new T.RenderTarget(512, 288, { type: T.HalfFloatType })
  const cadence = waterView(target, 1 / 15)
  const camera = new T.PerspectiveCamera()
  const project = mirrorLens(camera)
  const frustum = new T.Frustum()
  const clip = new T.Matrix4()
  const transform = { value: new T.Matrix4() }
  const strength = { value: 0 }
  let enabled = true
  return {
    texture: target.texture,
    transform,
    strength,
    dispose: () => target.dispose(),
    configure(q, active) {
      enabled = active
      cadence.configure(q)
    },
    draw(renderer, scene, view, pond, sun, t) {
      const distance = view.position.distanceTo(pond.position)
      if (!enabled || distance >= 56 || view.position.y <= garden.level + 0.03) {
        strength.value = 0
        return
      }
      view.updateWorldMatrix(true, false)
      pond.updateWorldMatrix(true, false)
      clip.multiplyMatrices(view.projectionMatrix, view.matrixWorldInverse)
      frustum.setFromProjectionMatrix(clip, view.coordinateSystem)
      if (!frustum.intersectsObject(pond)) {
        strength.value = 0
        return
      }
      if (!cadence.due(view, t, !strength.value)) return
      project(renderer, view, garden.level, transform.value)
      camera.layers.set(1)
      const prior = renderer.getRenderTarget()
      const { autoUpdate, needsUpdate } = sun.shadow
      try {
        sun.shadow.autoUpdate = sun.shadow.needsUpdate = false
        renderer.setRenderTarget(target)
        renderer.render(scene, camera)
        strength.value = 1 - T.MathUtils.smoothstep(distance, 36, 56)
      } finally {
        sun.shadow.autoUpdate = autoUpdate
        sun.shadow.needsUpdate = needsUpdate
        renderer.setRenderTarget(prior)
      }
    },
  }
}
