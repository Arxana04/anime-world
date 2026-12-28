import {vault,dragonCourt} from './sanctuaries.js'
import {geode} from './mineral.js'
import * as T from 'three/webgpu'
import {PI,cos,sin,brass,sides,arch,column,ring,circle,pavement,lantern} from '../../province-craft.js'
const jade=0x317b80,cyan=0x66e2fa
function jewel(site,r,h,tip){
 site.disk(0,0,r*.75,h)
 site.draw(k=>{
   for(const s of [-1,0,1])k.at(s*r*.83,0,s*.42,.12*s,()=>k.lathe('daylight',s?0x44b7de:tip,0,-.34,0,[[r*.45,0],[r*.62,h*(s?.45:.81)],[0,h*(s?.63:1)]],5),0,-s*.35)
 })
 site.lamp(0,0,0,tip,r*4.5)
}
// The hanging focus rotates inside the bearing. Its centre stays above the
// flight path and the player can pass under it in either direction.
function focus(site,height,tint,size=1){
 site.move(group=>{
    const core=new T.Mesh(new T.OctahedronGeometry(size),new T.MeshBasicMaterial({color:new T.Color(tint).multiplyScalar(2.8)}))
    core.scale.y=1.54
    const metal=new T.MeshStandardMaterial({color:0xf5bf55,metalness:.48,roughness:.24})
    for(let j=0;j<2;j++){
      const rim=new T.Mesh(new T.TorusGeometry(size*(1.6+j*.36),.04,7,64),metal)
      rim.rotation.x=j*.91
      group.add(rim)
    }
    group.add(core)
    return t=>{
      group.position.y=site.y+height+Math.sin(t)*.31
      group.rotation.y=t*.56
      core.rotation.y=-1.4*t
    }
 })
}
export function cave(site){
 const hall=site.at(0,-9)
 geode(hall)
 focus(hall,5.64,0x4aeafa,1.72)
}
export function forest(site){
 for(const s of sides)for(let i=0;i<11;i++){
    const z=i*8-40
    site.tree((6.8+4.3*(1+cos(i)))*s,z,i%2?'willow':'oak',1.68+.42*sin(i*2))
    site.tree((24+3*sin(i*3))*s,z,'oak',2.15)
    if(i%3===0)lantern(site,4.03*s,z,2.46)
    for(let j=0;j<3;j++)site.draw(k=>{
       const x=s*(4+j*.71)
       k.lathe('timber',0xe5b98a,x,0,z+j*.42,[[.1,0],[.063,.31]],6)
       k.lathe('plain',i%2?0xb85536:0xdd983a,x,.3,z+j*.42,[[.25,0],[.19,.14],[.03,.23]],8)
    },85)
 }
 const stone=site.at(0,-17)
 stone.draw(k=>{
    for(const d of sides)column(k,3.32*d,0,0,.52,4.51,0x98a496)
    arch(k,0,4.47,0,2.9,.81,.95,0x7e9588)
 })
 for(const d of sides)stone.disk(3.32*d,0,.52,4.51)
 focus(stone,4.53,0x67ffc9,.62)
}
export function labyrinth(site){
 vault(site)
 pavement(site,0,0,56,55,0x65667b)
 const wall=(x,z,w,d)=>{
   site.block('ashlar',0x424960,x,0,z,w,4.16,d)
   site.hit(x,z,w+.18,d+.14,4.38,4.15)
   site.draw(k=>{
     k.box('metal',brass,x,3.65,z,w+.12,.12,d+.11)
     k.box('ashlar',0x55627d,x,4.17,z,w+.18,.21,d+.14)
   })
 }
 for(const s of sides){
   wall(s*25,0,1,51);wall(s*14,25,22,1);wall(s*14,-25,22,1)
   wall(s*10,-14,1,12);wall(s*7,8,1,12)
   wall(s*20,7,9,1);wall(14*s,-7,9,1);wall(17*s,18,16,1)
   wall(17*s,-17,1,8)
   for(let n=0;n<3;n++)jewel(site.at(s*21,-18+18*n),.53,2.52,0xb972ff)
   for(const z of [-25,25])site.disk(s*3.2,z,.56,7)
   for(const z of [-12,12])lantern(site,3.44*s,z)
 }
 wall(-2,16,10.94,1);wall(2,-8,10.94,1)
 for(const z of [-25,25])site.draw(k=>{
   for(const d of sides)column(k,3.2*d,0,z,.62,7,0x7782a7)
   arch(k,0,7,z,2.7,.86,1.04,0x8392b8)
   k.sign(0,6.28,z+.64,5.9,1.04,'RAMIRIS','LABYRINTH  •  ENTRANCE',0xc8a5f2)
 })
 site.draw(k=>{
   for(let j=0;j<7;j++)ring(k,'metal',j%2?brass:jade,0,.037,0,1.82+j*.55,.12)
   circle(9,a=>k.at(0,0,0,a,()=>k.box('daylight',cyan,0,.026,2.1,.14,.024,3.4)))
 })
 focus(site,4.31,0xd2a0ff)
}
export function dragon(site){
 dragonCourt(site)
 pavement(site,0,0,43,47,0x8baca1)
 for(const d of sides)for(let j=0;j<5;j++){
   const post=site.at(d*9,16-8*j)
   post.disk(0,0,1.13,12)
   post.draw(k=>{
     column(k,0,0,0,1,12,0x738d8c)
     for(let i=0;i<7;i++) k.lathe('metal',brass,0,1+i*1.5,0,[[1.04,0],[1.04,.08]],10)
     for(const side of sides)k.at(0,11.3,0,side*PI/2,()=>k.box('metal',brass,0,0,0,2.1,1.08,.14))
   })
   if(j%2)jewel(post.at(-2*d,0),.72,4.16,0x5fdcb1)
 }
 site.draw(k=>{
   for(const z of [-16,16])arch(k,0,12,z,8.2,1.51,2.56,0x748b8e,23)
   for(let i=0;i<9;i++)ring(k,'metal',i%2?brass:jade,0,.03,0,3.1+.48*i,.092)
 })
 focus(site,6.15,0x50edc8,2)
}
