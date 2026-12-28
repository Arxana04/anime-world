import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { worldTime } from '../shared/clock.js'
import { preferences } from '../entry/settings.js'
import { bindWorldClock } from '../entry/world-clock.ts'
import { grain } from '../world/black-clover/maps/surface-nodes.js'

const lunar = new T.Color(0x9bbdff)
const high = new T.Color(0x90b6fa)
const reflected = new T.Color(0x686493)
const twilight = new T.Color(0xf5917c)
const fogNight = new T.Color(0x394666)
const fogDay = new T.Color(0xafc6db)
const golden = new T.Color(0xffb16a)
const rose = new T.Color(0xffcca1)
const noon = new T.Color(0xfff4df)

export function environmentClock(initial,syncLocal){
 const url=new URLSearchParams(location.search)
 const clock=worldTime(preferences,initial,url.get('time'),syncLocal)
 bindWorldClock(clock)
 return clock
}

// Keep each realm's cloud fields and sunlit colours. For night scenes the
// original palette is the dark end of the curve. Shade on the actual dome,
// so interiors, silhouettes, portals and UI keep their own materials.
export function skyCycle(mat,night,warm,sun,afterDark=false){
 const d=N.positionWorld.sub(N.cameraPosition).normalize()
 const top=N.smoothstep(.01,.68,d.y)
 const uv=d.xz.div(d.y.abs().add(.17))
 const p=uv.mul(104).toVar()
 const lattice=p.floor()
 const hash=lattice.dot(N.vec2(49.13,23.21)).sin().mul(1146.312).fract()
 const star=p.fract().sub(.5).length().mul(11).oneMinus().max(0)
    .mul(N.smoothstep(.926,.986,hash)).mul(top)
 const s=d.dot(N.uniform(sun)).max(0)
 const cloud=N.texture(grain(),uv.mul(.023)).r
 const scatter=N.smoothstep(.36,.77,cloud)
 const dusk=N.mix(N.color(0xff9373),N.color(0x484587),top)
 const base=mat.colorNode.rgb
 const bright=afterDark ? N.mix(N.mix(N.color(0xe0dcce),N.color(0x558fd1),top),N.color(0xf5f5ef),scatter.mul(.55)) : base
 const dark=afterDark ? base : N.mix(N.color(0x485878),N.color(0x0c1639),top)
     .add(N.min(base,N.vec3(1)).mul(.036))
 const tint=N.mix(N.mix(bright,dark,night),dusk, warm.mul(.54))
 const disk=s.pow(32).mul(.22).add(N.smoothstep(.9994,.99977,s).mul(2.1))
 const light=N.mix(N.color(0xffda9e),N.color(0xd2e5ff),night)
 mat.colorNode=tint.add(light.mul(disk).mul(scatter.mul(.48).oneMinus())).add(star.mul(night))
}

export function lights(scene,renderer,sun,hemi,direction,{initial=11,night={value:0},afterDark=false,sky,baseFog=scene.fog}={}){
 const clock=environmentClock(initial)
 const sunPower=sun.intensity, bounce=hemi.intensity
 const skyColor=hemi.color.clone(), ground=hemi.groundColor.clone(), light=sun.color.clone()
 const fog=baseFog?.color.clone()
 const temp=new T.Color()
 const next=new T.Vector3()
 const fill=scene.children.find(m=>m.isDirectionalLight&&m!==sun)
 const fillPower=fill?.intensity
 const glow={value:0}
 const n=N.reference('value','float',night)
 const warmth=N.reference('value','float',glow)
 const power=Math.max(1,sun.position.distanceTo(sun.target.position))
 if(sky)skyCycle(sky.material,n,warmth,direction,afterDark)
 function tick(dt,indoors=false){
   const state=clock.step(dt)
   const {hour,night:dark,glow:g,morning}=state
   const day=1-dark
   night.value=dark
   glow.value=g
   const mode=state.name
   if(renderer.domElement.dataset.light!==mode)renderer.domElement.dataset.light=mode
   const phase=(hour-12)*Math.PI/12
   next.set(Math.sin(phase)*.65-.46,.72-.49*g,.52-.29*dark).normalize()
   // Avoid expensive static redraws on sub-texel direction changes.
   if(next.distanceToSquared(direction)>.00004){
     direction.copy(next)
     sun.position.copy(sun.target.position).addScaledVector(direction,power)
     sun.shadow.needsUpdate=renderer.shadowMap.needsUpdate=true
   }
   if(!indoors){
    if(baseFog&&fog){
      temp.copy(fog)
      if(afterDark) temp.lerp(fogDay,day*.67)
      else temp.lerp(fogNight,dark*.97)
      baseFog.color.copy(temp).lerp(twilight,g*.33)
    }
    sun.intensity=sunPower*(day+dark*(afterDark?.65:.24))*(1-g*.17)
    hemi.intensity=bounce*(day+dark*(afterDark?.88:.66))
   }
   sun.color.copy(afterDark?noon:light).lerp(morning?rose:golden,g*.77).lerp(lunar,dark)
   hemi.color.copy(skyColor).lerp(high,dark*.9)
   hemi.groundColor.copy(ground).lerp(reflected,dark*.93)
   if(fill)fill.intensity=fillPower*(1-dark*.61)
   return state
 }
 tick(0)
 return {tick,night,glow,clock}
}
