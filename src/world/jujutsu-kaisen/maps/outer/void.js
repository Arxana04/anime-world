import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import {grain} from '../../../black-clover/maps/surface-nodes.js'

const {PI,cos,sin}=Math
const ice=0x98ddff,deep=0x11132a
function lens(group){
 const time=N.uniform(0)
 const core=new T.Mesh(new T.SphereGeometry(13.2,64,32),new T.MeshBasicMaterial({color:0x000008,fog:false}))
 group.add(core)
 // Vary the angular texture scale with radius to bend the accretion lanes
 // and erase the polar seam by sampling the unit vector around the hole.
 const corona=new T.MeshBasicNodeMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,fog:false,blending:T.AdditiveBlending})
 const p=N.uv().sub(.5).mul(2),r=p.length().max(.001)
 const theta=r.mul(9).sub(time.mul(.16))
 const u=p.x.mul(theta.cos()).sub(p.y.mul(theta.sin())).div(r)
 const v=p.x.mul(theta.sin()).add(p.y.mul(theta.cos())).div(r)
 const uv=N.vec2(u,v).mul(.08)
 const dust=N.texture(grain(),uv.add(r.mul(.4))).r
 const swirl=N.texture(grain(),uv.mul(.33).add(r.mul(.95))).r
 const d=r.sub(.3).abs()
 const ridge=d.mul(-54).exp()
 const haze=d.mul(-4.8).exp().mul(swirl.mul(dust).mul(4.3))
 const glint=p.y.abs().mul(-119).exp().mul(1.9)
 corona.colorNode=N.color(0x619bff).mul(haze).add(N.color(0xc1fbff).mul(ridge.mul(3).add(glint)))
 corona.opacityNode=N.smoothstep(.273,.304,r).mul(N.smoothstep(.72,1,r).oneMinus())
 const disc=new T.Mesh(new T.PlaneGeometry(88,88),corona)
 group.add(disc)
 const belt=new T.Group()
 belt.rotation.z=.24
 group.add(belt)
 for(let i=0;i<7;i++){
   const ring=new T.Mesh(new T.TorusGeometry(17+i*2,i===1?.16:.041,5,168,3.44+i*.28),new T.MeshBasicMaterial({color:i%2?0x87d8ff:0x615ce2,fog:false}))
   ring.rotation.set(1.23+i*.05,.11*i,i)
   belt.add(ring)
 }
 const shards=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({color:0x334277,metalness:.39,roughness:.24,emissive:0x201356}),390)
 const m=new T.Matrix4()
 for(let i=0;i<390;i++){
   const r=18+(i%46),h=(i%13)**2*.009+.05
   m.makeRotationFromEuler(new T.Euler(i,i*.62,0)).scale(new T.Vector3(h,h*1.73,h*.49))
   shards.setMatrixAt(i,m.setPosition(cos(i*7)*r,sin(i*7)*r,12*sin(i*19)))
 }
 group.add(shards)
 return (t,dt,body,camera)=>{
   group.visible=body.z<3&&body.x>0
   if(!group.visible)return
   time.value=t
   disc.lookAt(camera.position)
   shards.rotation.z=t*.036
   belt.rotation.y=sin(t*.21)*.36
 }
}
export function observatory(s){
 s.at(0,-37,25).move(lens)
 s.disk(0,0,19,0,-1).deck=true
 s.block('slate',deep,0,-.75,37,8,.75,38).deck=true
 s.draw(k=>{
   k.lathe('metal',deep,0,0,0,[[0,-1],[19,-1],[19,0],[0,0]],96)
   for(const r of [3,6,6.32,11,16,18.87]){
     k.lathe('glass',ice,0,.018,0,[[r,0],[r-.12,0]],96)
   }
   for(let i=0;i<96;i++)k.at(0,0,0,PI*i/48,()=>{
     k.box('glass',i%4?0x746fc1:ice,0,0,13.8,.047,.012,i%4?2.6:4.2)
   })
   for(const f of [-1,1]){
     k.box('glass',ice,f*3.74,.01,37,.1,.022,38)
     for(let j=0;j<12;j++)k.box('metal',0x5265a4,f*2.35,.012,20+j*3,2.3,.012,.29)
   }
 })
 for(const f of [-1,1]){
   for(let i=0;i<6;i++){
     const x=f*(13+2.82*i),z=13-i*6,h=2+i*2.16
     s.disk(x,z,1,h,-10)
     s.draw(k=>{
       k.lathe('metal',deep,x,0,z,[[1.2,-10],[.89,h-1],[0,h]],6)
       k.lathe('glass',ice,x,0,z,[[.99,h-2],[.99,h-1.6]],6)
       k.shape('glass',ice,new T.OctahedronGeometry(.51),x,h+1.3,z,[.65,2,.65])
     })
   }
   s.lamp(6*f,0,1,ice,6)
 }
}
