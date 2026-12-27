import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { onRealmExit } from '../shared/realm-life.js'

// Tileable, linear data maps. The same pits scatter light and break up the
// specular lobe. Differentiate across the wrap so tiled edges stay invisible.
export function surfaceMaps() {
  const size = 128
  const height = new Float32Array(size * size)
  const normals = new Uint8Array(height.length * 4)
  const rough = new Uint8Array(height.length * 4)
  const index = (x, y) => (y & 127) * size + (x & 127)
  let seed = 901
  for (let i = 0; i < height.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    height[i] = seed / 4294967296
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = index(x, y)
      const dx = height[index(x - 1, y)] - height[index(x + 1, y)]
      const dy = height[index(x, y - 1)] - height[index(x, y + 1)]
      const k = 127 / Math.hypot(dx, dy, 1)
      normals.set([128 + dx * k, 128 + dy * k, 128 + k, 255], i * 4)
      const value = 255 - height[i] * 60
      rough.set([value, value, value, 255], i * 4)
    }
  }
  const tile = (bytes) => {
    const texture = new T.DataTexture(bytes, size, size)
    texture.wrapS = texture.wrapT = T.RepeatWrapping
    texture.magFilter = T.LinearFilter
    texture.minFilter = T.LinearMipmapLinearFilter
    texture.generateMipmaps = true
    texture.needsUpdate = true
    return texture
  }
  return { normalMap: tile(normals), roughnessMap: tile(rough) }
}

// Retain the larger mortar joints, carvings and varying base roughness.
export function detailSurface(m, u = 0.5, v = 0.5) {
  const maps = surfaceMaps()
  Object.assign(m, maps)
  onRealmExit(() => {
    maps.normalMap.dispose()
    maps.roughnessMap.dispose()
  })
  const uv = N.uv().mul(N.vec2(u, v))
  const detail = N.normalMap(N.texture(m.normalMap, uv), N.vec2(0.1))
  m.normalNode = m.normalNode ? m.normalNode.add(detail.sub(N.normalView)).normalize() : detail
  const grain = N.texture(m.roughnessMap, uv).g
  m.roughnessNode = m.roughnessNode.mul(grain.div(0.88)).clamp(0.08, 1)
  return m
}

// The standard BRDF contributes exactly zero beyond a point light's cutoff
// or on a back-facing fragment. Avoid evaluating GGX and distance falloff
// there. Keep Three's original lighting and all the same lamp uniforms.
class LocalLighting extends T.PhysicalLightingModel {
  direct(input, builder) {
    const lamp = input.lightNode
    if (!lamp.light?.isPointLight || lamp.light.isSpotLight) return super.direct(input, builder)
    const delta = lamp.getLightVector(builder).toVar()
    const radius = lamp.cutoffDistanceNode
    const inside = radius.lessThanEqual(0).or(delta.dot(delta).lessThan(radius.mul(radius)))
    N.If(inside.and(delta.dot(N.normalView).greaterThan(0)), () => {
      super.direct(input, builder)
    })
  }
}

export function localLighting(material) {
  material.setupLightingModel = () => new LocalLighting()
  return material
}
