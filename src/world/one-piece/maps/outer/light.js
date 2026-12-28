import { Color, MathUtils } from 'three/webgpu'
import { uniform, smoothstep, positionWorld, cameraPosition, mix } from 'three/tsl'
import { smooth } from '../../../../shared/terrain-math.js'

// Horizon, zenith, sun, scattering density. Keep distant islands in sea mist
// while bringing out the upper silhouette when approaching a harbor.
const palette = {
  wano:       [0xc7e8f5, 0x198cde, 0xffe0bf, 0.00312],
  dressrosa:  [0xffefd9, 0x277ddb, 0xffdaa2, 0.00305],
  'whole-cake':[0xffdaec, 0x887bd9, 0xffcbbe, 0.00346],
  egghead:    [0xbfeaf8, 0x3859c6, 0xb6ecff, 0.00308],
  sabaody:    [0xbcf8cd, 0x3cbcb0, 0xd6ffbb, 0.00411],
  marineford: [0xc2d4e5, 0x285890, 0xd6e6ff, 0.00322],
  skypiea:    [0xecfaff, 0x539cfc, 0xffedc8, 0.00282],
}

export function harborWeather(ports) {
  const bounds = ports.map(([id,,x,z]) => {
    const [veil, blue, sunlight, density] = palette[id]
    return { id, x, z, haze: new Color(veil), zenith: new Color(blue), key: new Color(sunlight), density }
  })
  function at(x,z,y) {
    for (const band of bounds) {
      const high = band.id === 'skypiea'
      const radius = Math.hypot(x-band.x,z-band.z)
      const f = 1 - smooth(radius,86,high ? 115 : 140)
      if (!f) continue
      const amount = high ? f * smooth(y,36,76) : f
      if (amount) return { band, amount }
    }
  }

  function climateBands({ sky, fog, sun, hemi }) {
    const sea = fog.density
    const horizon = uniform(new Color())
    const upper = uniform(new Color())
    const light = uniform(0)
    const height = smoothstep(.015,.71,positionWorld.sub(cameraPosition).normalize().y)
    // Tint the original cloud field once. All seven landings share this shader.
    const tint = mix(horizon,upper,height)
    const base = sky.material.colorNode.rgb
    sky.material.colorNode = mix(base, tint, light.mul(base.r.mul(.26).oneMinus().clamp()))
    return ({x,z,y}, {night,glow}) => {
      const local = at(x,z,y)
      fog.density = sea
      light.value = 0
      if (!local) return
      const { band, amount } = local
      const day = amount*(1-night)*(1-.83*glow)
      horizon.value.copy(band.haze)
      upper.value.copy(band.zenith)
      light.value = .59 * day
      fog.density = MathUtils.lerp(sea,band.density,amount)
      fog.color.lerp(band.haze,day*.83)
      sun.color.lerp(band.key,day*.55)
      hemi.color.lerp(band.haze,day*.32)
    }
  }
  return { at, climateBands }
}
