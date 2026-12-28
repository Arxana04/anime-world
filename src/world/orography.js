import {noise,smooth} from '../shared/terrain-math.js'
import * as T from 'three/webgpu'
import * as N from 'three/tsl'
const {abs,hypot,max,min}=Math

// Form ridges directly in the terrain lattice. Separate x/z spans and a
// folded crest avoid a string of matching cones. The same triangles are
// used for both landing and the background silhouette.
export function ridges(peaks){
 return (x,z,base)=>{
   const coarse=noise(x*.039,z*.029)
   let h=base
   for(const [a,b,w,d,amplitude] of peaks){
     if(abs(x-a)>w||abs(z-b)>d)continue
     const distance=hypot((x-a)/w,(z-b)/d)
     if(distance>=1)continue
     const ribs=1-abs(coarse)*.32+.17*noise(z*.13,x*.14)
     const level=base+amplitude*(1-distance**1.09)*ribs
     h=max(h,level)
   }
   return h
 }
}
export function mountainStone(snowline,rock=0x736f7a,snow=0xe9effa){
 const clay=new T.Color(rock),caps=new T.Color(snow),shade=new T.Color(0x3e5468)
 return (paint,x,z,y)=>{
   const p=noise(x*.052,z*.043)*.5+.5
   const land=y+11*p
   paint.lerp(clay,smooth(land,snowline-25,snowline-6))
   paint.lerp(shade,min(1,p)*.37*smooth(land,snowline-26,snowline-11))
   paint.lerp(caps,smooth(land,snowline-1,snowline+7))
 }
}
// Snow is anchored to the camera cell and wraps in world coordinates.
// Looking around never makes the flakes pivot with the lens.
export function snowfall(site,radius,seed){
 site.move(group=>{
   const time=N.uniform(0),weight=N.uniform(0)
   const centre=N.uniform(new T.Vector3())
   const m=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false})
   const t=N.attribute('origin','vec3')
   const p=N.positionLocal
   const drift=N.sin(t.z.mul(5).add(time.mul(.9))).mul(.41)
   const wind=N.vec3(time.mul(.53).add(drift),time.mul(t.x.mul(.036).sub(1.54)),drift)
   const delta=N.mod(t.add(wind).sub(centre).add(16),32).sub(16)
   const distance=delta.length()
   m.positionNode=p.add(centre.add(delta))
   m.opacityNode=N.smoothstep(1,3,distance).mul(N.smoothstep(11,16,distance).oneMinus()).mul(weight)
   m.colorNode=N.color(0xeef7ff)
   const n=1800
   const data=new Float32Array(n*3)
   for(let i=0;i<data.length;i++){
     seed=(Math.imul(1664525,seed)+1013904223)>>>0
     data[i]=seed/4294967296*32
   }
   const geometry=new T.OctahedronGeometry(.034)
   geometry.setAttribute('origin',new T.InstancedBufferAttribute(data,3))
   const flakes=new T.InstancedMesh(geometry,m,n)
   flakes.frustumCulled=false
   group.add(flakes)
   return (t,dt,b,camera)=>{
     const v=centre.value.copy(camera.position).sub(group.position)
     const fade=1-smooth(hypot(v.x,v.z),radius*.65,radius)
     group.visible=fade>0&&v.y<180
     if(group.visible){
       weight.value=fade*.82
       time.value=t
     }
   }
 })
}

