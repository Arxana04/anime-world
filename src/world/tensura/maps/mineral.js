import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import {PI,circle,beam,sin,cos,sides,outcrop,ring} from '../../province-craft.js'
const palettes=[
 [0x162851,0x2956ad,0x2586d4,0x70dded,0xe5fbff],
 [0x1b1641,0x39286e,0x7933c4,0xbd7fd5,0xe2c9ff],
 [0x063552,0x0b6072,0x1aa299,0x76f8cc,0xccfffb],
 [0x412558,0x583157,0xb6308e,0xef779f,0xffc2dd]
]
const stone=[0x2c2844,0x243256,0x324665,0x1b284a,0x495978]
function splinter(k,r,h,palette,lean){
 const n=5
 function point(j,height){
   const d=j*PI*2/n
   const y=height?h*(.76+.09*cos(d)):0
   return [r*cos(d)+lean*y,y,r*sin(d)]
 }
 const tip=[lean*h,h,.18*r]
 circle(n,(a,j)=>{
   const p=point(j,true),q=point(j+1,true)
   k.face(j===2?'daylight':'metal',palette[j===2?2:j%3],[point(j,false),p,q,point(j+1,false)])
   k.face(j===1||j===4?'daylight':'metal',palette[2+(j+1)%3],[p,tip,q])
   if(!j||j===3)beam(k,'daylight',palette[3],p,tip,.043)
 })
}
function shimmer(site,tone){
 site.move(group=>{
   const g=new T.OctahedronGeometry(.043)
   const time=N.uniform(0)
   const mat=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false})
   const count=380
   const index=N.instanceIndex.toFloat()
   const phase=index.mul(.817).add(time.mul(.64))
   mat.positionNode=N.positionLocal.add(N.vec3(N.cos(index.mul(4.526)).mul(6.24).add(phase.sin().mul(.42)),phase.mod(9.1).add(.3),index.mul(13.233).mod(47).sub(23.5)))
   mat.colorNode=N.color(tone).mul(2.45)
   mat.opacityNode=phase.mul(.69).sin().mul(.46).add(.48)
   const mesh=new T.InstancedMesh(g,mat,count)
   mesh.frustumCulled=false
   group.add(mesh)
   return (t,dt,body)=>{
     group.visible=Math.abs(body.x-site.x)<48&&Math.abs(body.z-site.z)<61&&body.y<site.y+25
     if(group.visible)time.value=t
   }
 })
}
// The summit sits on top of the rock bridge. The visitor can both fly
// over the outer ledges and walk through the tunnel underneath.
export function geode(hall){
 hall.block('rock',0x1a2847,0,12,0,25.4,4.61,51.6)
 for(let i=0;i<7;i++){
   const cap=hall.at(1.63*sin(i*4),i*6.9-20.8,16)
   outcrop(cap,14.16,9.71,5.41+6.27*(1+cos(i*2.3)),[0x50616b,0x606679,0x516f62],i)
 }
 for(const s of sides){
   hall.block('rock',0x25304e,s*11.76,0,0,4.92,12.2,51.6)
   for(let i=0;i<11;i++){
     const z=i*5.34-26.7
     const edge=hall.at(s*(16.89+1.92*cos(2.8*i)),z)
     outcrop(edge,9.83,7.99,10+11.3*(1+sin(i*1.29+s)),[0x34425e,0x445771,0x67727a],i*s)
     outcrop(hall.at(s*(24.22+1.08*sin(i)),z),8.06,7.65,6+10.14*(1+cos(i+s)),[0x374b5d,0x4d6773,0x657469],i)
   }
   for(let i=0;i<27;i++){
      const z=i*1.89-24.57,edge=hall.at(s*(7.91+.62*sin(i*2)),z)
      const tone=palettes[(s>0?i:26-i)%7%4]
      outcrop(edge,2.86,2.23,3.24+2.67*(1+sin(i*2.2)),stone,i,7)
      const point=hall.at(s*(5.39+1.04*cos(i*1.91)),z+.31)
      const h=1.89+3.12*(1+cos(i*1.69+s))
      point.disk(0,0,.65,h)
      point.draw(k=>{
         splinter(k,.64,h,tone,s*.14)
         k.at(-.46*s,0,.37,s,()=>splinter(k,.34,h*.47,tone,-.32))
         k.at(.85*s,0,-.41,s*PI,()=>splinter(k,.84,h*1.14,tone,-.36))
      })
      if(i%2===1)point.lamp(-.71*s,0,0,tone[3],6.21)
      edge.draw(k=>{
        k.at(-1.89*s,12.32,0,0,()=>splinter(k,.74,2.56+1.92*sin(i),tone,-.36*s),PI)
        k.at(-.54*s,12.37,-.57,0,()=>splinter(k,.81,4.14,tone,-.21*s),PI)
        k.lathe('rock',stone[i%5],-.63*s,0,0,[[3.12,0],[1.28,4.7],[2.77,9.35],[4.66,12.45]],6)
      })
   }
 }
 for(let j=0;j<19;j++){
    const z=-25.8+j*2.71
    hall.draw(k=>{
     for(const s of sides){
        const a=[.11,11.16+cos(j)*.63,z],b=[s*5.54,9.92+sin(j*4),z],c=[s*8.8,5.2+cos(j*3),z]
        const next=[.11,11.16+cos(j+1)*.63,z+2.71],bend=[s*5.54,9.92+sin((j+1)*4),z+2.71],end=[s*8.8,5.2+cos((j+1)*3),z+2.71]
        for(const [l,r,u,v] of [[a,b,next,bend],[b,c,bend,end]]){
          const segments=[[l,r,u],[u,r,v]]
          segments.forEach((f,i)=>k.face('rock',stone[(j+i)%5],s>0?f:f.reverse()))
        }
     }
    })
 }
 hall.draw(k=>{
    k.box('rock',0x254466,0,-.34,0,15.82,.37,51.46)
    for(let j=0;j<6;j++)ring(k,j%2?'daylight':'metal',j%2?0x2db6d3:0x91a8c2,0,.061,0,1.27+j*.63,j%2?.098:.23,56)
    circle(15,(a,j)=>k.at(0,0,0,a,()=>{
       k.box('daylight',j%2?0x9969dd:0x46bfb9,0,.051,3.34,.078,.027,2.28)
    }))
 })
 shimmer(hall,0x70e6ff)
}
