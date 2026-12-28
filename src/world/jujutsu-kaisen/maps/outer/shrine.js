import * as T from 'three/webgpu'
import {base} from '../fitout.js'
const {sin,cos,PI,abs}=Math
const lacquer=0x95171c, charcoal=0x240e1c, brass=0xc48d44, ivory=0xffe1b8

function tusk(k,x,y,z,h,side,span){
 // A tapered, twisting horn with an elliptical sweep in profile.
 const point=(t,a)=>{
   const r=(1-t)**.83*h*.075
   return [x+side*span*(2.4*t-1.6*t*t)+cos(a)*r,y+h*(t*.29+t*t*.71),z+sin(t*PI)*span*.22+sin(a)*r]
 }
 for(let j=0;j<12;j++)for(let i=0;i<8;i++){
   const t=j/12,u=(j+1)/12,a=i*PI/4,b=a+PI/4
   k.face('plain',j<2?brass:ivory,[point(t,a),point(u,a),point(u,b),point(t,b)])
 }
}
const rise=(x,z)=>5.8*(1-abs(z)/10)**2+2.93*(abs(x)/15)**4
function roof(s){
 const y=11
 const slab=s.hit(0,0,30,20,20,y)
 slab.roof=(x,z)=>s.y+y+rise(x,z)+.54
 slab.soffit=(x,z)=>s.y+y+rise(x,z)
 slab.deck=true
 s.draw(k=>{
   const point=(x,z,h=0)=>[x,y+rise(x,z)+h,z]
   for(let i=-15;i<15;i++){
     for(let j=-10;j<10;j++){
       const panel=h=>[point(i,j,h),point(i,j+1,h),point(i+1,j+1,h),point(i+1,j,h)]
       k.face('slate',i%2?0x30303b:0x1e1c2c,panel(.54))
       k.face('timber',charcoal,panel(0).reverse())
       if(i===-15||i===14){
         const x=i===14?15:-15
         const rim=[point(x,j),point(x,j,.54),point(x,j+1,.54),point(x,j+1)]
         k.face('metal',brass,i===14?rim:rim.reverse())
       }
     }
     for(const f of [-1,1]){
       const z=f*10
       const edge=h=>[point(i,z,h),point(i+1,z,h),point(i+1,z,h+.27),point(i,z,h+.27)]
       for(const h of [0,.27])k.face('metal',h?brass:lacquer,f===1?edge(h):edge(h).reverse())
       k.box('timber',lacquer,i+.5,y+rise(i+.5,z)-.26,8*f,.23,.35,4.3,base)
     }
   }
   for(const f of [-1,1]){
     for(let i=0;i<4;i++){
       const x=f*(2.4+i*3.1)
       tusk(k,x,y+rise(x,0),0,5.5-i*.57,f,3.1)
     }
     tusk(k,f*14,13,f*8,4.89,f,3)
     tusk(k,-f*14,13,f*8,4.89,-f,3)
   }
 })
}
function belfry(s){
 roof(s)
 for(const f of [-1,1]){
   for(const z of [-6,0,6]){
     const x=8*f
     s.disk(x,z,.82,12)
     s.draw(k=>{
       k.lathe('timber',lacquer,x,0,z,[[.95,0],[.95,.46],[.68,.89],[.58,9.6],[.87,10]],16)
       for(const y of [.5,1,8.6,9.2])k.lathe('metal',brass,x,y,z,[[.75,0],[.75,.24]],16)
       for(let j=0;j<5;j++)k.box('timber',j%2?lacquer:charcoal,x,9.59+j*.4,z,2+j*.8,.42,1+j*.45,base)
     })
   }
   s.block('timber',charcoal,0,9.1,6*f,23,.8,.65)
   s.block('timber',lacquer,0,10.2,6*f,24,.65,.72)
   s.draw(k=>{
     for(let i=-10;i<=10;i++)k.box('metal',brass,i,9.88,6*f,.13,.34,.54)
     for(let i=0;i<4;i++)k.box('timber',i%2?lacquer:charcoal,0,11+i*1.44,f*(5.5-i*1.3),18,1.47,.38,base)
   })
 }
 s.draw(k=>{
   k.lathe('metal',brass,0,0,0,[[3.2,3.8],[3.2,4.1],[2.66,4.5],[2.42,7.9],[2,8.6],[.45,9],[.45,15.9]],40)
   k.lathe('plain',charcoal,0,0,0,[[3.2,3.8],[2.45,5],[.01,8]],40,{inside:true})
   for(let i=0;i<18;i++){
     const a=i*PI/9
     k.box('metal',charcoal,2.58*sin(a),4.4,2.58*cos(a),.11,3.3,.12,{yaw:a,rx:-.075})
   }
   k.lathe('glass',0xff4b18,0,0,0,[[3.23,3.86],[3.23,4.02]],40)
   k.lathe('metal',lacquer,0,0,0,[[.04,2.7],[.51,3.21],[.18,4],[.18,8]],16)
 })
 s.disk(0,0,3.2,9,3.8)
 s.disk(0,0,.5,4,2.7)
 s.lamp(0,.02,0,0xff200d,8)
}
export function shrine(s){
 offerings(s)
 s.block('ashlar',charcoal,0,-11,0,29,11,24).deck=true
 s.block('tile',0x48222a,0,-.52,34,7,.52,44).deck=true
 for(const f of [-1,1]){
   s.block('metal',brass,f*3.4,0,34,.12,.05,44)
   for(let i=0;i<7;i++){
     const z=13+i*6.5,x=3.12*f
     s.block('timber',charcoal,x,-10,z,.43,11.36,.43)
     s.draw(k=>{
       k.box('daylight',0xff5c1e,x,1.34,z,.53,.72,.53)
       k.box('metal',brass,x,2.06,z,.81,.1,.81,base)
       k.lathe('metal',charcoal,x,2.16,z,[[.55,0],[.03,.39]],4)
     })
     s.lamp(x,0,z,0xff4219,4.6)
   }
   for(let i=0;i<8;i++){
     const x=f*(21+i*1.54),z=21-i*6
     s.draw(k=>tusk(k,x,-8,z,17+i*3,-f,6+i))
     s.disk(x-f*1.4,z+1,2,0,-10)
   }
 }
 belfry(s)
 s.move(group=>{
   const motes=new T.InstancedMesh(new T.OctahedronGeometry(.093),new T.MeshBasicMaterial({color:0xff813c}),380)
   const m=new T.Matrix4()
   group.add(motes)
   motes.frustumCulled=false
   return (t,dt,body)=>{
     group.visible=body.z<5&&body.x<0
     if(!group.visible)return
     for(let i=0;i<380;i++){
       const angle=i+t*.057,r=9+i%38
       const y=(i*.73+t*(.64+i%4*.29))%36
       motes.setMatrixAt(i,m.makeScale(.41,1.6,.53).setPosition(r*cos(angle),y-6,12+r*sin(angle)))
     }
     motes.instanceMatrix.needsUpdate=true
   }
 })
}

function guardian(k,x,y,z,size){
 k.at(x,y,z,0,()=>{
   const piece=(c,u,h,v,a,b,d,rz=0)=>k.shape('plain',c,new T.SphereGeometry(1,10,6),u*size,h*size,v*size,[a*size,b*size,d*size],[0,0,rz])
   piece(ivory,0,0,0,.84,.8,.61)
   piece(ivory,0,-.61,.17,.46,.66,.42)
   piece(charcoal,0,-.83,.55,.18,.25,.09)
   for(const f of [-1,1]){
     piece(charcoal,.36*f,-.18,.55,.26,.19,.092,.52*f)
     piece(0x8b0e13,.39*f,-.18,.625,.097,.078,.052)
     piece(0xffba55,.385*f,-.18,.66,.036,.052,.029)
     tusk(k,.5*f*size,.36*size,0,1.45*size,f,1.02*size)
     k.box('plain',ivory,f*.23*size,-1.42*size,.42*size,.17*size,.42*size,.2*size,{rz:-f*.12})
   }
 })
}

function offerings(s){
 s.draw(k=>{
   for(const f of [-1,1]){
     for(let j=0;j<6;j++){
       const x=f*(5.3+1.54*j)
       guardian(k,x,.95+(j%2)*.28,10.7+sin(j)*.78,j%2?.86:.7)
     }
     guardian(k,f*8,7.85,6.78,1.48)
     for(let j=0;j<7;j++){
       const z=13+j*6.5
       k.box('glass',0xe48943,3.12*f,1.61,z,.54,.24,.54)
       for(let h=0;h<4;h++)k.box('metal',charcoal,3.12*f,1.43+h*.15,z,.56,.027,.56)
       k.box('timber',charcoal,f*3.06,.33,z-3.22,.18,.17,6.5,base)
       k.box('metal',brass,f*3.06,.83,z-3.22,.21,.12,6.5,base)
       k.box('metal',charcoal,f*2.68,.006,z,.31,.012,6.42)
       k.box('metal',brass,f*2.68,.02,z,.042,.011,6.39)
     }
     for(let i=0;i<21;i++){
       const z=12.92+i*1.95
       k.box('metal',brass,f*2.23,.014,z,.54,.024,.063,{yaw:f*.69})
       if(f===1)k.box('plain',charcoal,0,.005,z,5.52,.003,.047)
     }
   }
   for(let i=0;i<4;i++){
     const r=3.18-i*.19,y=3.91+i*.39
     k.lathe('metal',i%2?brass:charcoal,0,0,0,[[r,y],[r+.041,y+.081],[r-.13,y+.19]],48)
   }
   for(let i=0;i<20;i++)k.at(0,0,0,i*PI/10,()=>{
     for(let j=0;j<3;j++){
       k.box('metal',brass,0,5.81+j*.48,2.55-j*.032,.24,.24,.32,{rz:PI/4,base:true})
     }
   })
   for(let j=0;j<32;j++){
     const x=(j-15.5)*.46,y=7.17+.031*x*x
     k.box('timber',brass,x,y,7.18,.53,.19,.23,{rz:.062*x,base:true})
     if(j%2===0){
       k.box('cloth',ivory,x,y-.62,7.17,.22,.67,.063,{rz:.19,base:true})
       k.box('cloth',lacquer,x+.11,y-.93,7.18,.18,.37,.068,{rz:-.48,base:true})
     }
   }
 },135)
 for(const f of [-1,1]){
   s.hit(9.1*f,10.7,9.54,2.42,2.17)
   s.hit(3.06*f,32.5,.18,45,.95)
 }
}
