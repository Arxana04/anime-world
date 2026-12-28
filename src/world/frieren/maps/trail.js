import * as T from 'three/webgpu'
import {PI,sides,iron,brass,ivory,timber,column,arch,lantern,sin,cos,outcrop,beam} from '../../province-craft.js'
import {castle} from './ende.js'
import {chalet} from './lodge.js'

export function lake(p){
 const centre=p.site(256,-9,-2)
 const rock=[0x656c65,0x778276,0xa2ae83]
 // Keep a sandy beach to the south and overlapping crowns to the north.
 for(let j=0;j<236;j++){
    const a=(j*.618034%1)*PI*2,r=35.48+p.rand()*33
    const x=r*sin(a),z=(r-8.12)*cos(a)
    if(cos(a)>.37&&Math.abs(x)<32||z<0&&Math.abs(x)<3.69)continue
    centre.tree(x,z,p.rand()<.18?'willow':'oak',1.28+p.rand()*1.17)
 }
 for(const d of sides){
    for(let i=0;i<9;i++)p.meadow(256+d*(8+i*3.9),-38+i*.94,7.48,7.33,92,null,1.41)
    p.meadow(256+d*21,23,19,10,251,[0xf6edf6,0xbda2ee,0xeebd6d])
    for(let i=0;i<13;i++){
       const a=.17+i*.21,s=sin(a),c=cos(a)
       const bank=p.site(256+35.1*d*s,-9-25.9*c)
       outcrop(bank,1.23+1.09*p.rand(),1.47,.65+p.rand()*.84,rock,i*d)
       if(i%3===1)outcrop(bank.at(d*s,-1.33*c,-.41),2.35,1.78,2.65+p.rand()*2.03,rock,i+d)
    }
 }
 // Ground every reed on its triangle, even in the shallows.
 const plants=[]
 for(let j=0;j<330;j++){
    const a=(.28+p.rand()*2.39)*(j%2?1:-1),radius=31.44+p.rand()*3
    const x=radius*sin(a),z=-(radius-8.46)*cos(a)
    const y=p.ground(256+x,z-9)
    if(y< -3.01||y>-.31)continue
    plants.push([x,y+2,z,.82+p.rand()*.99])
 }
 centre.draw(k=>{
   for(const [x,y,z,h] of plants){
     const lean=sin(z*21.3)*.27
     for(const d of sides){
       k.face('cloth',d===1?0x729138:0x6d8b45,[[x-.057,y-.045,z],[x+.057,y-.045,z],[x+d*.42+lean,y+h*.69,z+.26*d]])
       k.face('cloth',0x96ac50,[[x+.057,y-.045,z],[x-.057,y-.045,z],[x+d*.29,y+h*.71,z-.26*d]])
     }
     if(z%1<.3)continue
     beam(k,'timber',0x839f43,[x,y-.024,z],[x+lean,y+h,z],.026)
     beam(k,'timber',0x936d38,[x+lean,y+h,z],[x+lean*1.08,y+h+.25,z],.072)
   }
 },123)
}

export function plateau(site){
 const hut=site.at(-14,-13)
 chalet(hut,{door:true,label:'Mountain refuge'})
 for(const d of sides){
   for(let j=0;j<4;j++){
     const at=site.at(d*(6+j*1.28),-23+j*16)
     if(j===1&&d<0)continue
     const h=[4.8,2.46,6.85,3.14][j]+(d>0?1.91:0)
     at.disk(0,0,.98,h+.32)
     at.draw(k=>{
       column(k,0,0,0,.77,h,0x7c858e)
       k.box('plaster',0xe5f2ff,0,h,0,2.24,.29,2.27)
       k.box('metal',brass,0,h-1.27,.69,.39,.46,.067)
       k.box('metal',iron,0,h-1.59,.73,.15,1,.068)
     })
     at.tree(d*6.95,1.54,'fir',1.79)
   }
   for(let i=0;i<20;i++){
     const x=d*(20.7+2.43*sin(i*.41)),z=34-i*3.73
     if(d<0&&z<-2.32&&z>-22.44)continue
     const bank=site.at(x,z)
     outcrop(bank,4.42,4.2,2.55+4.21*sin(i*.91)**2,[0x7c7e87,0xb5bfc9,0xeff7ff],i*.77)
     if(i%2)bank.tree(d*4.8,0,'fir',1.67+.87*cos(i*.46))
   }
   lantern(site,d*4,1)
   lantern(site,d*5,-24.5)
   firewood(hut.at(d*4.58,7.52))
 }
 const stage=site.at(11,8)
 stage.block('rubble',0x84828c,0,-.3,0,5.8,1.53,3.45)
 stage.draw(k=>{
    k.box('plaster',ivory,0,1.21,0,5.97,.31,3.48)
    for(const i of [-1,0,1]){
      beam(k,'timber',timber,[1.57*i,.73,1.44],[1.57*i,3.77,1.55],.155)
      k.box('timber',0x845533,0,2.51+.44*i,1.71,5.02,.39,.17)
    }
    k.sign(0,2.71,1.87,4.48,.96,'Schwer Pass','Mountain refuge',brass)
 })
}

function firewood(wood){
 wood.hit(0,0,2.29,1.29,1.31)
 wood.draw(k=>{
   for(let j=0;j<3;j++)for(let i=0;i<5-j;i++){
     const x=(i-2+j*.5)*.43
     k.at(x,.211+j*.364,-.63,0,()=>k.lathe('timber',timber,0,0,0,[[.207,0],[.207,1.29],[0,1.29]],9),PI/2)
     k.at(x,.211+j*.364,.664,0,()=>k.lathe('timber',0xc88a4c,0,0,0,[[.177,0],[0,0]],9),PI/2)
   }
   k.box('plaster',0xf5faff,0,1.129,0,1.5,.158,1.32)
 })
}

export function end(p){
 const site=p.site(134,-344)
 castle(p)
 for(const d of sides){
   for(let i=0;i<3;i++){
     const post=site.at(d*6,-14+i*9)
     const h=i===1&&d===1?3:10
     post.disk(0,0,.72,h)
     post.draw(k=>column(k,0,0,0,.66,h,0xaaa596))
   }
   site.tree(d*21,-12,'blush',1.63)
   p.meadow(134+d*14,-344,24,59,1550,[0xb1c7ff,0x7ab1f9,0xf0e0ff,0x8f9fe8],1.23)
 }
 site.draw(k=>{
   for(const z of [-14,4])arch(k,0,10,z,5.53,.94,1.24,0x9f9c93,19)
   k.box('ashlar',ivory,-6,9.95,-5,1.48,.71,20,{base:true})
 })
 site.move(group=>{
   const mat=new T.MeshBasicMaterial({color:new T.Color(0xe9f8ff).multiplyScalar(3.8)})
   const glints=new T.InstancedMesh(new T.IcosahedronGeometry(.04),mat,135)
   const m=new T.Matrix4()
   group.add(glints)
   return (t,dt,body,camera)=>{
    group.visible=camera.position.distanceToSquared(group.position)<145**2
    if(!group.visible)return
    for(let j=0;j<135;j++){
      m.makeTranslation(19*Math.sin(j*1.59)+Math.sin(t*.34+j),.75+(j*.81+t*.23)%4.7,19*Math.sin(j*8.11))
      glints.setMatrixAt(j,m)
    }
    glints.instanceMatrix.needsUpdate=true
   }
 })
}
