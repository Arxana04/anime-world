// A bridge of natural rock with a true hollow underneath it. Collision uses
// the diagonal of each visible cell on both sides of the same stone slab.
import {sin,cos} from './province-craft.js'
import {noise} from '../shared/terrain-math.js'
const {min,max,floor,abs,sqrt,ceil}=Math

export function naturalArch(at,{width=12,depth=16,clear=7,height=13,rock=0x535765,wall=0x757a84,cap=0xf3f7fd,seed=5}={}){
 const radius=width/2,half=radius+width*.43
 const nx=2*ceil(half*.94),nz=ceil(depth*.89)
 const dx=2*half/nx,dz=depth/nz
 const top=[],base=[]
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
    const x=i*dx-half,z=j*dz-depth/2,q=noise(x*.61+seed,z*.72)
    const side=abs(x+sin(j*.34+seed)*.51)/radius
    const arch=side>=1.14?-.5:clear*sqrt(max(0,1-side*side*.86))+.36*q+.21*cos(i*4.3+j*5.12)
    top.push([x,height+q*.94+.86*sin(i*.49+seed)*cos(j*.32)-1.36*(z/depth)**2,z])
    base.push([x,arch,z])
 }
 const stride=nx+1
 function heightAt(points,x,z){
    const a=max(0,min(nx,(x+half)/dx)),b=max(0,min(nz,(z+depth/2)/dz))
    const i=min(floor(a),nx-1),j=min(floor(b),nz-1)
    const u=a-i,v=b-j,start=i+j*stride
    const nw=points[start][1],ne=points[start+1][1],sw=points[start+stride][1],se=points[start+stride+1][1]
    return at.y+(u+v<=1?nw+(ne-nw)*u+(sw-nw)*v:se+(sw-se)*(1-u)+(ne-se)*(1-v))
 }
 const slab=at.hit(0,0,half*2,depth,height+2,-.51)
 slab.soffit=(u,v)=>heightAt(base,u,v)
 slab.roof=(u,v)=>heightAt(top,u,v)
 slab.deck=true
 at.draw(k=>{
   for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
     const a=i+j*stride,b=a+1,c=a+stride,d=c+1
     k.face('rock',cap,[top[a],top[c],top[b]])
     k.face('rock',cap,[top[b],top[c],top[d]])
     if(base[a][1]<0&&base[b][1]<0&&base[c][1]<0&&base[d][1]<0)continue
     k.face('rock',rock,[base[a],base[b],base[c]])
     k.face('rock',rock,[base[b],base[d],base[c]])
   }
   function seam(a,b){
     const layers=[0,.32,.65,.86,1]
     const ledge=(i,t)=>{
       const [x,h,z]=top[i],y=base[i][1],v=t*(1-t)
       return [x+v*.89*sin(i*5.17+t),y+(h-y)*t+v*.67*sin(i*2.57),z+v*1.54*cos(i*.86+t*13)]
     }
     for(let i=1;i<layers.length;i++){
       const l=layers[i-1],u=layers[i]
       const p=ledge(a,l),q=ledge(b,l),r=ledge(a,u),s=ledge(b,u)
       const paint=i===4?cap:i===1?rock:wall
       k.face('rock',paint,[p,q,r]);k.face('rock',paint,[r,q,s])
     }
   }
   for(let i=0;i<nx;i++){
      seam(i+1,i)
      seam(nz*stride+i,nz*stride+i+1)
   }
   for(let j=0;j<nz;j++){
      seam(j*stride,(j+1)*stride)
      seam((j+1)*stride+nx,j*stride+nx)
   }
 })
 return slab
}
