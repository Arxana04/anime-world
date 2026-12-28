import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import {grain} from './black-clover/maps/surface-nodes.js'

// Local climates are applied after the time-of-day light has been rebuilt.
// Interpolate from those live colours, never from yesterday's fog. A zone
// chooses its own blend curve and can paint its own sky on the shared dome.
export function weatherBands(presets){
 return ({sky,fog,night,sun,hemi,clock})=>{
    const density=fog.density
    const ray=N.positionWorld.sub(N.cameraPosition).normalize()
    const dark=N.reference('value','float',night)
    const time=N.reference('value','float',clock)
    const coord=ray.xz.div(ray.y.abs().add(.12))
    const wind=coord.mul(.032).add(N.vec2(time.mul(.0007),time.mul(.00031)))
    const cloud=N.texture(grain(),wind).r.mul(.71).add(N.texture(grain(),wind.mul(2.2)).r.mul(.29))
    const height=N.smoothstep(.01,.56,ray.y)
    const zones=presets.map(preset=>{
       const blend=N.uniform(0)
       const air=new T.Color(preset.haze)
       const sunColor=new T.Color(preset.sun??0xe6efff)
       const cloudColor=N.mix(N.color(preset.haze),N.color(preset.sky),height)
       const movement=N.mix(cloudColor,N.color(preset.clouds??preset.haze),N.smoothstep(.49,.74,cloud).mul(height))
       const paint=movement.mul(dark.mul(-(preset.dimming??.8)).add(1))
       const skyColor=preset.paint?.({paint,ray,dark,cloud,time})??paint
       sky.material.colorNode=N.mix(sky.material.colorNode.rgb,skyColor,blend)
       return {blend,preset,sunColor,air}
    })
    const local=new T.Color()
    return (body,state)=>{
       fog.density=density
       for(const {blend,preset,sunColor,air} of zones){
          const factor=T.MathUtils.clamp(preset.weight(body.x,body.z,body.y),0,1)
          blend.value=factor
          if(!factor)continue
          const amount=1-(preset.dimming??.8)*state.night
          local.copy(air).multiplyScalar(amount)
          fog.color.lerp(local,factor)
          fog.density=T.MathUtils.lerp(fog.density,preset.density??density,factor)
          sun.intensity*=T.MathUtils.lerp(1,preset.power??1,factor)
          sun.color.lerp(sunColor,factor*.74)
          hemi.intensity*=T.MathUtils.lerp(1,preset.ambient??1,factor)
          hemi.color.lerp(sunColor,factor*.38)
       }
    }
 }
}

