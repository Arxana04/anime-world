import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import {grain} from '../../black-clover/maps/surface-nodes.js'
import {random} from '../../../shared/terrain-math.js'
import {iron,PI,sin,cos,sides,beam,disc,ivory,brass} from '../../province-craft.js'

const ink=0x253951,fern=0x228c69,foam=0xb8f6eb
const {hypot}=Math
export const basin={x:304,z:4,rx:21,rz:15,y:2.34}
export function water(x,z){
 const {x:a,z:b,rx,rz,y}=basin
 return hypot((x-a)/(rx+11),(z-b)/(rz+10))<1?y:-2
}
// A raised pool surrounded by its own beach. The ripples and the bottom
// share the waterline used by the swim controller.
function waterworks(site){
 site.move(group=>{
   const time=N.uniform(0)
   const p=N.positionWorld.xz
   const noise=(uv,scale)=>N.texture(grain(),uv.mul(1/(scale*256))).r
   const crest=noise(p.add(time.mul(.6)),.47)
   const waves=noise(p.mul(N.vec2(1,2.1)).sub(N.vec2(time.mul(.28),time)),.37)
   const slope=crest.sub(waves)
   const foamAt=p.sub(N.vec2(basin.x+5,basin.z+2)).length()
   const rim=N.sin(foamAt.mul(7).sub(time.mul(5)).add(waves)).mul(.5).add(.5)
   const white=N.smoothstep(0,6,foamAt).oneMinus().mul(rim.add(.25))
   const lake=new T.MeshStandardNodeMaterial({roughness:.22,metalness:.13})
   lake.colorNode=N.mix(N.color(0x1078b5),N.color(0x49dcdb),crest.add(waves).mul(.49)).add(white)
   lake.normalNode=N.cameraViewMatrix.mul(N.vec4(N.vec3(slope.mul(.15),1,waves.sub(.5).mul(.17)).normalize(),0)).xyz
   lake.emissiveNode=N.color(0x286f8b).mul(.25).add(N.smoothstep(.55,.68,slope).mul(.46))
   const surface=new T.Mesh(new T.CircleGeometry(1,64).rotateX(-PI/2),lake)
   surface.scale.set(32,1,25)
   surface.position.y=basin.y-site.y
   surface.receiveShadow=true
   group.add(surface)
   const fall=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false,side:T.DoubleSide})
   const ripples=noise(N.uv().mul(N.vec2(13,26)).add(N.vec2(0,time.mul(12))),.82)
   const froth=N.smoothstep(.07,.75,ripples)
   fall.colorNode=N.mix(N.color(0x60cfe2),N.color(0xe6ffff),froth)
   fall.opacityNode=froth.mul(.42).add(.38)
   const sheet=new T.Mesh(new T.CylinderGeometry(.68,1.16,15.4,14,1,true),fall)
   sheet.position.set(5,6.94,2)
   group.add(sheet)
   return (t,dt,body,camera)=>{
     time.value=t
     group.visible=camera.position.distanceToSquared(group.position)<259**2
   }
 })
}
function flume(site){
 const platform=site.at(11,-6)
 for(const s of sides)for(const d of sides){
    platform.block('metal',ink,3.8*s,-10,3.8*d,.27,28,.27)
 }
 platform.draw(k=>{
   for(let layer=0;layer<6;layer++){
     for(let j=0;j<4;j++)k.at(0,0,0,j*PI/2,()=>{
        k.box('metal',ink,0,layer*3,3.8,7.77,.15,.21,{base:true})
        beam(k,'metal',ink,[-3.8,layer*3,3.8],[3.8,layer*3+3,3.8],.17)
     })
   }
   k.box('metal',fern,0,17.99,0,8.72,.35,8.79,{base:true})
   for(let i=0;i<4;i++)k.at(0,0,0,PI/2*i,()=>{
      k.box('metal',fern,0,19.35,4.2,8.54,.1,.14)
      for(let j=0;j<9;j++)k.box('metal',fern,j-4,18.33,4.2,.08,1.1,.09)
   })
 })
 platform.hit(0,0,8.72,8.79,18.34,17.99).deck=true
 const spiral=site.at(10,6)
 const point=f=>[4.9*sin(PI*f*8),15.4-13.72*f,4.9*cos(PI*f*8)]
 for(let j=0;j<88;j++){
   const a=point(j/88),b=point((j+1)/88),yaw=Math.atan2(b[0]-a[0],b[2]-a[2])
   const segment=spiral.at((a[0]+b[0])*.5,(a[2]+b[2])*.5,0,yaw)
   const h=b[1],len=hypot(b[0]-a[0],b[2]-a[2])+.16
   const deck=segment.hit(0,0,1.62,len,h+.21,h-.19)
   deck.roof=(u,v)=>segment.y+h+.095-v*.108
   segment.draw(k=>{
     k.box('metal',fern,0,h-.18,0,1.64,.22,len,{rx:.11,base:true})
     k.box('daylight',0x55ccac,0,h+.045,0,1.41,.04,len,{rx:.11})
     for(const s of sides)k.box('metal',0x82da86,s*.76,h,0,.13,.62,len+.19,{rx:.11,base:true})
   })
 }
 for(let i=0;i<11;i++){
    const [x,,z]=point(i/44)
    spiral.block('metal',ink,x,-10,z,.12,26,.12)
 }
 const channel=site.at(8,-2,0,Math.atan2(-6,8))
 channel.block('metal',fern,0,14.34,0,1.4,.26,10.05)
 channel.draw(k=>{
    for(const s of sides)k.box('metal',0x74dc93,s*.67,14.59,0,.16,.35,10)
    k.box('daylight',foam,0,14.61,0,1.33,.07,10)
 })
 for(let j=0;j<14;j++){
   const h=1.72-j*.094
   const v=site.at(9.8-1.35*j,10.88,0,-PI/2)
   v.block('metal',fern,0,h,0,1.84,.23,1.37)
   if(j%3===0)v.block('metal',ink,0,-9,0,.13,9+h,.11)
   v.draw(k=>{
     k.box('daylight',0x63d4d8,0,h+.24,0,1.68,.07,1.36)
     for(const s of sides)k.box('metal',0x82da86,.83*s,h+.22,0,.17,.47,1.38)
   })
 }
}

function boat(site){
 // A flared bow, bevelled gunwale and tapered keel. Each transverse
 // section also gives the player a real deck to land on.
 const lines=[[-5,1.65],[-3.45,1.93],[1.7,1.93],[3.5,1.42],[5.7,.13]]
 for(let i=0;i<lines.length-1;i++){
   const [a,p]=lines[i],[b,q]=lines[i+1]
   const d=site.hit(0,(a+b)/2,(p+q),b-a,1.18,-2.1)
   d.deck=true
   site.draw(k=>{
     for(const s of sides){
       const paint=(tint,h,j,w1,w2)=>{
         const pts=[[s*p*w1,h,a],[s*p*w2,j,a],[s*q*w2,j,b],[s*q*w1,h,b]]
         k.face('metal',tint,s>0?pts:pts.reverse())
       }
       paint(0xd44335,-2.1,.15,.63,.8)
       paint(ivory,.15,.79,.8,1)
       paint(ink,.79,.95,1,1.03)
       paint(0xfff5cf,.95,1.18,1.03,1)
       beam(k,'metal',ivory,[s*p,1.68,a],[s*q,1.68,b],.058)
       k.box('metal',iron,p*s,1.18,a,.058,.51,.058)
     }
     k.face('timber',0xc99863,[[-q,1.18,b],[q,1.18,b],[p,1.18,a],[-p,1.18,a]])
   })
 }
 site.block('metal',ivory,0,-.9,-4.95,3.28,2.12,.11)
 site.block('metal',ivory,0,1.18,-.94,2.74,1.89,3.67)
 site.block('metal',ink,0,3.07,-.94,3.12,.19,4.16)
 site.draw(k=>{
    for(const s of sides){
      k.box('glass',0x204768,.62*s,2,.907,1.16,.92,.095)
      for(let i=0;i<3;i++)k.box('glass',0x204868,1.38*s,2.03,-2.06+i*1.12,.09,.92,.94)
      k.at(s*1.51,1.97,-1.58,s*PI/2,()=>{
         disc(k,'plain',0xdc4729,0,0,0,.36,.09)
         disc(k,'plain',ivory,0,0,.092,.21,.1)
      })
    }
    k.box('metal',ink,0,3.21,-1.3,.091,1.48,.1)
    k.lathe('daylight',0xff4f26,0,4.69,-1.3,[[.11,0],[.11,.23],[0,.23]],12)
    for(const [x,y,c] of [[0,3.36,brass],[-1,3.32,0xd43922],[1,3.32,0x259965]])k.box('metal',c,x,y-.1,0,.26,.19,.23)
 })
}
export function flood(site){
 waterworks(site)
 flume(site)
 boat(site.at(-7,2,basin.y-site.y,-.94))
}


// Fire and rain are confined to their own exercise halls. All fire uses
// one instanced draw that displaces and shades real tapered surfaces.
function elements(site,fire){
 site.move(group=>{
   const t=N.uniform(0)
   const seed=random(fire?460:890)
   const n=fire?99:1730
   const geo=fire?new T.ConeGeometry(.51,2,7,4).translate(0,1,0):new T.BoxGeometry(.016,.43,.016)
   const mat=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false})
   const particles=new T.InstancedMesh(geo,mat,n)
   const obj=new T.Object3D()
   const phase=new Float32Array(n)
   for(let i=0;i<n;i++){
     phase[i]=seed()
     if(fire){
       const d=i%2?1:-1
       const h=seed()<.64?0:1.53+Math.floor(3*seed())*3.06
       obj.position.set(d*(3.9-seed()*.91),h,(seed()-.5)*19)
       obj.scale.set(.48+seed()*.83,.41+seed()*1.27,seed()+.54)
     }else{
       obj.position.set((seed()-.5)*22,.22,(seed()-.5)*24)
     }
     obj.updateMatrix()
     particles.setMatrixAt(i,obj.matrix)
   }
   geo.setAttribute('phase',new T.InstancedBufferAttribute(phase,1))
   const jitter=N.attribute('phase','float')
   const q=N.positionLocal
   if(fire){
     const beat=t.mul(7).add(jitter.mul(60))
     const f=q.y.mul(.5)
     const shake=N.sin(beat.add(q.y.mul(2.4)))
     const peak=q.y.mul(N.sin(beat).mul(.18).add(1))
     mat.positionNode=N.vec3(q.x.add(f.mul(shake).mul(.35)),peak,q.z.add(f.mul(N.cos(beat)).mul(.325)))
     const glow=N.uv().y
     mat.colorNode=N.mix(N.vec3(2.7,1.17,.16),N.vec3(1.63,.029,.001),N.smoothstep(0,.86,glow))
     mat.opacityNode=N.smoothstep(.21,1,glow).oneMinus().mul(.81)
   }else{
     const fall=N.fract(jitter.add(t.mul(.94))).oneMinus().mul(12.5)
     mat.positionNode=q.add(N.vec3(fall.mul(.21),fall,0))
     mat.colorNode=N.vec3(.62,.84,1.27)
     mat.opacityNode=N.float(.51)
   }
   particles.frustumCulled=false
   group.add(particles)
   return (time,dt,b,camera)=>{
     t.value=time
     group.visible=camera.position.distanceToSquared(group.position)<36**2
   }
 })
}
function streets(site,fire){
 const shade=fire?0x704539:0x424964
 for(const s of sides){
   for(let i=0;i<3;i++){
     const at=site.at(s*8.13,(i-1)*7.4,0,-s*PI/2)
     const levels=i===1?4:3
     at.block('brick',shade,0,0,0,7.16,levels*3.06,8)
     at.draw(k=>{
       for(let j=0;j<levels;j++){
         k.box('metal',ink,0,j*3.06,4,7.3,.3,.62)
         for(let l=-1;l<=1;l++){
           k.box('metal',iron,l*2.26,.84+j*3.06,4.084,1.82,1.85,.21)
           const lit=fire&&(l+7*j+i)%4!==0
           k.box(lit?'daylight':'glass',lit?0xff5811:0x2d4657,l*2.26,.95+j*3.06,4.23,1.59,1.62,.13)
           k.box('metal',iron,l*2.26,.9+j*3.06,4.31,.13,1.7,.13)
         }
       }
       k.box('metal',iron,0,0,4.57,.18,levels*3.06,.18)
     })
   }
   for(let j=-2;j<=2;j++)site.lamp(s*2,.045,j*4,fire?0xff5107:0x5564fd,4.4)
 }
 site.draw(k=>{
    k.box('plain',fire?0x563033:0x343852,0,.034,0,12,.02,29)
    for(let i=-4;i<=4;i++)k.box('plain',ivory,0,.057,i*3,.14,.018,1.62)
    for(const d of sides)k.box('plain',0xe1a355,3*d,.057,0,.16,.018,29)
 })
 elements(site,fire)
}
export function fireDrill(site){streets(site,true)}
export function stormDrill(site){streets(site,false)}

