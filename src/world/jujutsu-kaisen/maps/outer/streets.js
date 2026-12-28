import {ink,steel,enamel,gold,red,oak,base} from '../fitout.js'
import {cladding,markings,stalls,breakage} from './district.js'
import {curtain} from './sky.js'
const {PI}=Math
const signs=['MIDNIGHT FM','YORU PRESS','KIRI CAMERA','CINEMA 8','NAGI HOTEL','AOI TICKETS','NOON CAFE','TOWER 33']
const pigments=[0xdd473f,0xf6972b,0x209c9c,0x326cb0,0xe16a94]
const glass=[0x558499,0x8da8b4,0x6581a4,0x506580]

function tower(s,w,d,h,n){
 const roof=s.block('facade',glass[n%4],0,0,0,w,h,d)
 roof.deck=true
 if(d===17||d===19&&Math.abs(s.z-168)<28)cladding(s,w,d,h,n,pigments[n%5])
 s.draw(k=>{
   for(const f of [-1,1]){
     k.box('plain',steel,f*(w/2-.37),0,0,.8,h+.46,d+.18)
     k.box('plain',ink,0,0,f*d/2,w,4,.24)
   }
   for(let y=4;y<h-.5;y+=n%2?3.81:7.62)
     k.box('plain',n%3?ink:steel,0,y,0,w+.15,.27,d+.33,base)
   k.box('metal',ink,0,h-.34,0,w+.32,.35,d+.48)
   const tint=pigments[n%5]
   k.box('plain',tint,0,3.6,d/2+.38,w,.85,.95,base)
   k.box('glass',tint,0,3.67,d/2+.87,w,.12,.04)
   k.sign(0,5.72,d/2+.26,w*.68,2.35,signs[n%8],'',tint)
   k.box('plain',tint,w*.39,7,d/2+.49,2.28,11,.65,base)
   for(let i=0;i<4;i++)k.sign(w*.39,16.5-i*2.42,d/2+.84,2,2,'OPEN'[i],'',tint)
   for(let i=-2;i<=2;i++){
     const x=i*w*.19
     k.box('glass',n%3?0x58463c:0x224757,x,.41,d/2+.14,w*.173,2.7,.14)
     k.box('metal',steel,x,1.1,d/2+.235,w*.173,.06,.05)
   }
 })
 s.at(0,0,h).block('metal',steel,0,0,-1,w*.46,3.1,d*.37)
 s.lamp(0,.09,d/2+1,pigments[n%5],4)
}

function wreck(s){
 breakage(s)
 for(const f of [-1,1])s.block('paving',steel,f*7,0,0,1,17,12)
 s.block('brick',ink,0,0,-5.8,14,16,.6)
 for(let j=1;j<5;j++){
   const w=15-(j%3)*2
   s.block('paving',0x999189,(15-w)/2,4*j,0,w,.57,12).deck=true
   s.draw(k=>{
     for(let i=0;i<13;i++){
       const x=7-i
       k.box('metal',0x723f30,x,4*j+.1,6,.052,1.27,.07,{rx:.58+i*.073})
       if(i%3!==0)k.box('facade',0x416087,x,4*j+.55,5.89,.96,.53+(i*j%5)*.55,.09)
     }
     k.box('plain',ink,3.8,4*j+.57,0,.56,3.43,.5)
   })
   s.hit(3.8,0,.56,.5,4*j+4,4*j)
 }
 for(let i=0;i<30;i++){
   const x=4.6+2*Math.sin(i*11),z=5+3*Math.cos(i*14)
   const r=.4+(i%7)*.13
   s.draw(k=>k.box('rubble',i%2?steel:ink,x,.07,z,r*1.6,r*.64,r,{yaw:i,rx:-.26,rz:.35}))
   s.disk(x,z,r*.69,r*.71)
 }
}

function arcade(s){
 stalls(s)
 s.block('tile',0xf0ddd0,0,-.13,0,22,.23,16).deck=true
 s.block('metal',ink,0,6,0,24,1,18).deck=true
 for(const f of [-1,1]){
   s.block('brick',0x8f4941,10.85*f,0,0,.35,6,16)
   s.block('timber',oak,f*6,0,-1,2,1.1,10)
   s.block('metal',ink,f*3.94,0,7.5,.38,6,.38)
   s.draw(k=>{
     for(let j=-3;j<4;j++){
       k.box('glass',0xb3693b,f*10.62,1,j*2,.13,3.8,1.77)
       k.box('metal',gold,f*6,1.12,j,1.8,.11,.79)
     }
     k.box('metal',gold,f*4,5.7,0,.25,.33,16)
     k.box('glass',0xffdaa1,f*4,5.53,0,.17,.18,16,base)
     k.sign(0,5.4,f*9.02,9,1.7,'NIGHT MARKET','NORTH  /  SOUTH',red,f>0?0:PI)
   })
   s.lamp(f*3,.11,0,0xff993b,5)
 }
}
function avenue(s){
 s.draw(k=>{
   k.box('plain',0x363947,0,-.08,0,20,.12,202)
   for(let z=-99;z<101;z+=5)if(Math.abs(z)>25)
     k.box('plain',enamel,0,.044,z,.13,.012,2.72)
   for(const f of [-1,1]){
     k.box('paving',0xb4ac9f,f*10.8,-.1,0,3.4,.23,202)
     k.box('plain',gold,f*10,.135,0,.31,.013,202)
     k.box('plain',enamel,f*8.3,.044,0,.14,.01,202)
     for(const z of [-54,35,68])for(let i=-6;i<=6;i++)
       k.box('plain',enamel,i*1.32,.05,z+f*.92,.78,.01,1.82)
   }
 })
 for(const f of [-1,1]){
   s.hit(f*10.8,0,3.4,202,.13,-.1).deck=true
   for(let i=-5;i<=5;i++){
     if(Math.abs(i)<2)continue
     const z=i*18,x=f*9.34
     s.disk(x,z,.14,6)
     s.draw(k=>{
       k.box('metal',ink,x,0,z,.16,6,.16)
       k.box('metal',ink,x-f,5.87,z,2.18,.17,.29,base)
       k.box('glass',0xffce7d,x-f*1.6,5.78,z,.91,.09,.27,base)
     })
     s.lamp(x-f*1.6,.08,z,0xffc867,5)
   }
 }
}
export function streets(p,s,sendai){
 markings(s)
 curtain(s)
 avenue(s)
 for(const f of [-1,1]){
   const side=-f*PI/2
   for(const z of [-86,-44,42,65,88]){
     const plot=s.at(f*21,z,0,side)
     if((sendai?f<0:f>0)&&z===42)wreck(plot)
     else tower(plot,19,17,20+Math.floor(p.rand()*9)*4,Math.floor(p.rand()*50))
   }
   for(const z of [-84,-39,-18,3,24,45,66,87]){
     const plot=s.at(f*43,z,0,side)
     tower(plot,18,19,40+Math.floor(p.rand()*11)*4,Math.floor(p.rand()*50))
   }
   for(let i=-3;i<4;i++){
     if(i===-2)continue
     const w=20+p.rand()*6
     tower(s.at(f*72,i*30,0,side),w,21,30+Math.floor(p.rand()*15)*5,Math.floor(p.rand()*40))
   }
 }
 if(!sendai)arcade(s.at(0,-35))
}
