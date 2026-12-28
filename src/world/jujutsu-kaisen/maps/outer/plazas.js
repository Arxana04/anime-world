import {ink,steel,enamel,gold,blue,oak,base} from '../fitout.js'
const {PI,sin,cos}=Math
const brass=0xba8843
export function theatre(s){
 marquee(s)
 s.draw(k=>{
   k.lathe('tile',0xd3c8b8,0,.061,0,[[22,0],[0,0]],96)
   for(const r of [3,5,8.4,11,16,20])
     k.lathe('plain',ink,0,.067,0,[[r,.012],[r-.19,.012]],96)
   for(let i=0;i<5;i++){
     const r=14+i*1.31,y=9.33+.22*i
     k.lathe('metal',brass,0,y,0,[[r,0],[r,.74],[r-.78,.74],[r-.78,0],[r,0]],96)
     k.lathe('glass',0xffcf77,0,y-.02,0,[[r-.66,0],[r-.13,0]],96)
   }
   for(let i=0;i<32;i++)k.at(0,0,0,i*PI/16,()=>{
     k.box('metal',ink,0,9.07,16.8,.19,.28,7.75,{rx:-.169,base:true})
     k.box('plain',ink,0,.07,8.2,.052,.014,10)
   })
 })
 for(let i=0;i<12;i++){
   const t=(i+.5)*PI/6,x=sin(t)*17,z=cos(t)*17
   s.disk(x,z,.29,10)
   s.draw(k=>{
     k.lathe('metal',ink,x,0,z,[[.51,0],[.51,.34],[.27,.52],[.23,8.2],[.5,9.7]],10)
     k.lathe('glass',gold,x,0,z,[[.28,1.47],[.28,1.72]],10)
   })
   s.lamp(x,.1,z,0xffb65e)
 }
 for(const f of [-1,1])for(let j=-5;j<=5;j++){
   const angle=f*PI/2+j*.185
   for(let i=0;i<6;i++){
     const r=9+i*1.22,h=.36+i*.34
     const row=s.at(sin(angle)*r,cos(angle)*r,0,angle)
     row.block('paving',0x686477,0,0,0,r*.186,h,1.225).deck=true
     row.draw(k=>{
       k.box('timber',oak,0,h,.04,r*.179,.032,.81)
       k.box('metal',brass,0,h,-.55,r*.183,.035,.067)
     },90)
   }
 }
 for(let i=0;i<32;i++){
   const a=(i+.5)*PI/16
   s.hit(sin(a)*16.8,cos(a)*16.8,3.33,7.5,11,9,a)
 }
 for(const f of [-1,1])for(const z of [-16,0,16])s.tree(f*26,z,'blush',1.17)
}

function stair(s){
 for(let i=0;i<25;i++){
   const h=5-i*.2
   s.block('paving',0xcabeb3,0,0,i*.48+.24,4.5,h,.48).deck=true
   s.draw(k=>k.box('plain',gold,0,h,i*.48+.4,4.5,.013,.07))
 }
 for(const f of [-1,1]){
   s.draw(k=>{
     k.box('metal',ink,2.21*f,6,0,.1,.1,13,{rx:Math.atan(5/12),base:true})
     for(let i=0;i<13;i++)k.box('metal',steel,2.21*f,4.93-i*.4,i*.96,.075,1.12,.075)
   })
   const rail=s.hit(f*2.2,6,.13,12,6)
   rail.roof=(u,v)=>s.y+6-(v+6)*5/12
 }
}
function rail(s,w){
 s.hit(0,0,w,.14,1.12)
 s.draw(k=>{
   for(const y of [.13,.54,1.06])k.box('metal',steel,0,y,0,w,.086,.095,base)
   const n=Math.ceil(w/1.65)
   for(let i=0;i<=n;i++)k.box('metal',ink,-w/2+i*w/n,0,0,.085,1.11,.11)
 })
}
export function crossing(s){
 station(s)
 const floor=(x,z,w,d)=>{s.block('paving',0xc8ab91,x,4.39,z,w,.61,d).deck=true}
 floor(0,0,60,8)
 floor(0,-28,54,8)
 for(const f of [-1,1]){
   floor(f*17,-14,7,20)
   stair(s.at(f*6,4))
   stair(s.at(f*6,-32,0,PI))
   rail(s.at(f*19.25,3.93,5),21.5)
   rail(s.at(f*17.56,-31.93,5),18.7)
   rail(s.at(f*13.56,-14,5,PI/2),20)
   rail(s.at(f*20.44,-14,5,PI/2),20)
   rail(s.at(f*29.95,0,5,PI/2),8)
   rail(s.at(f*26.95,-28,5,PI/2),8)
   for(const z of [0,-14,-28]){
     const x=f*16
     s.disk(x,z,.65,4.39)
     s.draw(k=>k.lathe('paving',steel,x,0,z,[[.86,0],[.58,.54],[.55,3.6],[1.45,4.4]],12))
   }
   for(const z of [-20,-8,8,20])s.tree(f*24,z,'oak',1.32)
   for(const x of [11,24]){
     s.block('timber',oak,f*x,5,2.54,3,.48,.71)
     s.block('metal',ink,f*x,5.48,2.84,3,.46,.09)
   }
   for(const z of [-27,0])s.lamp(f*6,.05,z,0x9addff,6)
 }
 rail(s.at(0,3.93,5),7.4)
 rail(s.at(0,-31.93,5),7.4)
 for(const z of [-23.95,-4.05])rail(s.at(0,z,5),27)
 for(const f of [-1,1]){
   for(const z of [-31,-25])s.block('metal',ink,10*f,0,z,.55,12,.55)
   s.block('metal',steel,f*4,0,-28,.56,4.4,.56)
   s.block('metal',steel,f*4,0,0,.56,4.4,.56)
 }
 s.block('metal',ink,0,11,-28,24,.81,11).deck=true
 s.draw(k=>{
   k.sign(0,10.79,-22.45,12,2.68,'SENDAI','WEST CONCOURSE',blue)
   k.sign(0,3.66,4.07,8,1.31,'A O B A','',gold)
   for(let i=-5;i<=5;i++)k.box('glass',enamel,i*2,10.84,-28,.21,.16,9,base)
   for(const z of [0,-28]){
     k.box('plain',gold,0,5.01,z,50,.012,.39)
     k.box('metal',brass,0,4.42,z+4,54,.31,.09)
   }
   for(const f of [-1,1])k.box('plain',gold,17*f,5.014,-14,.39,.014,28)
 })
}

function station(s){
 // Clock and suspended canopy occupy the rear half of the western deck.
 s.draw(k=>{
   k.at(0,15,-27,0,()=>{
     k.lathe('metal',ink,0,0,0,[[0,-.49],[3.23,-.49],[3.23,.42],[2.84,.42]],48)
     k.lathe('daylight',enamel,0,0,0,[[2.84,.32],[0,.32]],48)
     for(let j=0;j<12;j++)k.at(0,0,0,j*PI/6,()=>k.box('metal',ink,0,.34,2.41,.18,.07,.57))
     k.box('plain',ink,0,.37,-1.01,.12,.08,2.12,{yaw:.12})
     k.box('plain',ink,.64,.42,.39,.19,.07,1.63,{yaw:1.03})
   },PI/2)
   for(const f of [-1,1]){
     k.box('metal',ink,f*3.58,11.7,-27,.45,7.42,.43)
     k.box('metal',brass,f*3.58,18.9,-27,.27,1.28,.27)
     k.box('metal',ink,f*6.8,11.7,-27,5.84,.27,.44,{rz:f*.5})
     k.box('metal',ink,f*4.39,14.4,-27,1.94,.21,.36)
     for(let j=-5;j<=5;j++){
       const x=j*1.84
       k.box('metal',steel,x,11.73,-28+f*3,.1,1.12,.1)
     }
     k.box('metal',steel,0,12.82,-28+3*f,18.62,.1,.1)
     k.box('daylight',0x86e9fe,0,11.12,-28+5.51*f,23.89,.09,.06)
     for(let i=0;i<4;i++)k.box('metal',ink,f*10.24,6+i,-28,.18,.12,6)
   }
 })
 for(const f of [-1,1]){
   for(let i=0;i<2;i++){
     const a=s.at(f*(10.2+i*10.42),0,5)
     a.block('metal',navyBlue,0,0,-2.57,3.82,.58,1.29)
     a.draw(k=>{
       for(let j=0;j<15;j++){
         const x=1.56*sin(j*8),z=-2.56+.38*cos(j*16)
         k.box('plain',j%2?0x3e7638:0x688735,x,.56,z,.42,.39+.16*sin(j*4),.39,{yaw:j})
         k.box('plain',[gold,0xffada5,enamel][j%3],x,.92+.16*sin(j*4),z,.18,.16,.18,{yaw:j})
       }
     })
   }
 }
}
const navyBlue=0x1d4057

function marquee(s){
 s.draw(k=>{
   for(let i=0;i<16;i++){
     const a=(i+.5)*PI/8
     k.at(0,0,0,a,()=>{
       k.box('plain',brass,0,.088,5.41,.25,.011,4.61,{yaw:.41})
       k.box('plain',ink,0,.087,5.41,.14,.011,4.61,{yaw:-.41})
       k.box('metal',ink,0,8.47,14,.39,.9,.39,base)
       k.box('daylight',0xffb13e,0,8.39,14,.38,.09,.38,base)
     })
   }
   for(let i=0;i<5;i++){
     const r=14+i*1.31,y=9.29+.22*i
     k.lathe('daylight',0xffc87c,0,y,0,[[r-.48,0],[r-.28,0]],96)
   }
 })
}
