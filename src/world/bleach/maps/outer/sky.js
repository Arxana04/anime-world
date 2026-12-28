import * as N from 'three/tsl'
import {smooth} from '../../../../shared/terrain-math.js'
import {weatherBands} from '../../../weather-bands.js'

// A distant object on the celestial sphere instead of a prop on the far
// wall. The lit sliver stays circular when the camera is tilted or rolled.
function crescent({paint,ray,dark,cloud}){
 const direction=N.vec3(.32,.33,-1).normalize()
 const sunward=N.vec3(.296,.339,-1).normalize()
 const rim=N.smoothstep(.99906,.99923,ray.dot(direction))
 const shadow=N.smoothstep(.99909,.99927,ray.dot(sunward))
 const sliver=rim.mul(shadow.oneMinus())
 const glow=ray.dot(direction).max(0).pow(110).mul(.091)
 const gleam=N.vec3(.81,.91,1).mul(sliver.mul(2.41).add(glow))
 return paint.add(gleam.mul(cloud.mul(-.24).add(1)).mul(dark.mul(.2).add(.83)))
}

export const climateBands=weatherBands([{
 weight:(x,z)=>smooth(-x,65,158)*(1-smooth(z,90,145)),
 sky:0x080d1e,clouds:0x37405b,haze:0x3c4860,density:.0049,
 sun:0xc9d9fc,power:.52,ambient:.71,dimming:.48,paint:crescent
},{
 weight:(x,z)=>smooth(x,87,170)*(1-smooth(z,69,159)),
 sky:0x456baa,clouds:0xeeeffa,haze:0xb5c8e5,density:.0057,
 sun:0xc6e3ff,power:.81,ambient:1.09
}])
