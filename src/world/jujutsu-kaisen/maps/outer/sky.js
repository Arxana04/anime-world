import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import {grain} from '../../../black-clover/maps/surface-nodes.js'
import {weatherBands} from '../../../weather-bands.js'
import {smooth} from '../../../../shared/terrain-math.js'

const mask=cx=>(x,z)=>1-smooth(Math.hypot(x-cx,z+168),93,162)
const sample=uv=>N.texture(grain(),uv).r
export const climateBands=weatherBands([
 {weight:(x,z)=>1-smooth(Math.hypot(Math.abs(x)-168,z-168),91,142),
  sky:0x262c47,haze:0x444262,clouds:0x8e86a4,sun:0xffd7af,power:.71,density:.0053},
 {weight:mask(-168),sky:0x1a030f,haze:0x68101b,clouds:0xe5212c,sun:0xff8854,power:1.1,density:.012,dimming:.49,
  paint:({paint,ray,time,cloud})=>{
    const smoke=sample(ray.xz.div(ray.y.abs().add(.25)).mul(.086).add(time.mul(.008)))
    return paint.mul(N.smoothstep(.29,.68,smoke.mul(.48).add(cloud.mul(.52))).mul(1.33).add(.08))
  }},
 {weight:mask(168),sky:0x02041d,haze:0x0b1435,sun:0x85bcff,power:.63,density:.011,dimming:.19,
  paint:({ray,time,cloud})=>{
    const p=ray.xy.add(ray.z.mul(.48)).mul(1.7)
    const dust=sample(p.mul(.064).add(time.mul(.0008)))
    const stars=N.smoothstep(.88,.99,sample(p))
    const nebula=N.smoothstep(.5,.76,dust.mul(.43).add(cloud.mul(.57)))
    return N.color(0x03051a).add(N.color(0x3c4280).mul(nebula)).add(stars.mul(2))
  }}
])
export function curtain(s){
 s.move(group=>{
   const shader=new T.MeshBasicNodeMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,fog:false})
   const time=N.uniform(0)
   const p=N.uv(),fall=p.y.add(time.mul(.018))
   const stream=sample(N.vec2(p.x.mul(1.6),fall.mul(.057)))
   const wisps=sample(N.vec2(p.x.mul(.22),fall.mul(.029)))
   const hem=p.y.sub(wisps.mul(.11)).sub(stream.mul(.04))
   shader.colorNode=N.mix(N.color(0x020416),N.color(0x494068),stream.pow(6))
      .add(N.smoothstep(.001,.017,hem.abs()).oneMinus().mul(N.color(0xbab9f9)))
   shader.opacityNode=N.smoothstep(-.07,.08,hem).mul(.997)
   const mesh=new T.Mesh(new T.CylinderGeometry(118,118,178,96,1,true),shader)
   mesh.position.y=79
   group.add(mesh)
   return (t,dt,body)=>{time.value=t;group.visible=body.z>-44}
 })
}
