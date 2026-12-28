import * as T from 'three/webgpu'
import {base,ink,steel,enamel,red} from '../../jujutsu-kaisen/maps/fitout.js'
const ice=0x8be8ff,ember=0xff542c,amber=0xffb551,stone=0x737989
const metal=(k,c,...dims)=>k.box('metal',c,...dims,base)
const strip=(k,c,...dims)=>k.box('daylight',c,...dims,base)

function lift(k,name,number){
 k.box('ashlar',stone,0,0,0,4.36,4.59,1.7)
 for(const s of [-1,1]){
  metal(k,ink,s*.64,0,.87,1.27,3.33,.09)
  metal(k,steel,s*.64,.08,.93,1.2,3.22,.047)
  strip(k,ice,s*1.38,.03,.93,.093,3.52,.11)
  metal(k,ink,s*1.72,1.12,.93,.31,.56,.09)
  strip(k,ice,s*1.72,1.38,.99,.11,.12,.043)
 }
 k.sign(0,3.92,.88,3.86,.93,name,number,ice)
 for(let i=-3;i<=3;i++)metal(k,ink,i*.47,.005,1.31,.42,.027,.27)
}
export function office({box,draw}){
 box(0,0,32,24,28,6)
 box(0,-10,19,3.3,6)
 box(0,-1,9,.98,1.17)
 for(const s of [-1,1]){
  for(const z of [-9,-3,3,9])box(s*13,z,1.18,1.18,6)
  box(s*9.05,0,.29,18,6)
  box(s*5.76,8.9,6.56,.32,6)
  for(const z of [-5,3])box(s*6,z,2.88,.77,.61)
 }
 box(0,8.9,5,.55,6,3.55)
 draw(k=>{
  k.box('paving',0xa7b3bf,0,-.14,0,31.5,.164,23.5)
  k.box('ashlar',0x415066,0,0,-10,19,6,3.3)
  k.sign(0,3.6,-8.32,7.7,1.82,'公 共 記 録','PUBLIC RECORDS   /   01',ice)
  k.box('ashlar',enamel,0,0,-1,8.94,1.1,.92)
  metal(k,ink,0,1.1,-1,9,.07,.99)
  strip(k,ice,0,.15,-.53,8.68,.077,.045)
  for(const x of [-3,0,3]){
   metal(k,ink,x,1.17,-.97,.19,.42,.11)
   metal(k,ink,x,1.39,-.99,.74,.45,.1)
   strip(k,ice,x,1.44,-.932,.67,.36,.023)
  }
  for(const s of [-1,1]){
   for(const z of [-9,-3,3,9]){
    k.box('ashlar',enamel,s*13,0,z,1.18,6,1.18)
    strip(k,ice,s*13,.72,z,1.21,.15,1.21)
   }
   k.box('plaster',0x8495a3,s*9.05,0,0,.29,6,18)
   metal(k,ink,s*5.76,0,8.9,6.56,6,.32)
   for(let j=0;j<4;j++)strip(k,0x629aa9,s*(3.29+j*1.59),.22,9.08,1.48,4.9,.051)
   for(const z of [-5,3]){
    for(const dx of [-1,1])metal(k,ink,s*6+dx,0,z,.12,.5,.74)
    k.box('timber',0xaa7349,s*6,.5,z,2.88,.11,.77,base)
   }
  }
  metal(k,ink,0,3.55,8.9,5,2.45,.55)
  k.sign(0,4.4,9.2,4.91,1.1,'受 付','RECEPTION',ice)
  for(let x=-10;x<=10;x+=4)strip(k,ice,x,5.84,0,.15,.14,20)
  k.box('metal',0x436078,0,6,0,31.78,22,23.79,base)
  for(let i=0;i<4;i++)k.at(0,0,0,i*Math.PI/2,()=>{
   const w=i%2?24:32,z=i%2?16:12
   for(let y=6;y<28;y+=3.1){
    k.box('plaster',enamel,0,y,z,w,.96,.34,base)
    for(let j=0;j<w/2;j++){
      if((Math.round(y)+j+i*7)%5===1)strip(k,ice,j*2-w/2+1,y+.96,z-.078,1.82,2.13,.09)
    }
   }
   for(let x=-w/2;x<=w/2;x+=2)metal(k,enamel,x,6,z,.17,22,.42)
  })
  metal(k,0x233141,0,17,12.35,9.4,3.61,.44)
  k.sign(0,18.81,12.61,9.21,3.39,'C C G','HEADQUARTERS',ice)
  for(const x of [-14,14])strip(k,ember,x,28.67,11.9,.28,.41,.24)
 })
}

export function prison({box,draw}){
 const n=24
 for(let i=1;i<n;i++){
  const a=i*2*Math.PI/n
  box(Math.sin(a)*14,Math.cos(a)*14,3.85,3.82,19,0,a)
 }
 box(0,14,4.38,3.8,19,4.26)
 for(const s of [-1,1])box(s*3.43,15.95,2.88,2.63,6.96)
 box(0,16.25,4.24,2.3,7.21,4.15)
 box(0,-11.58,4.36,1.7,4.59)
 draw(k=>{
  k.lathe('paving',0x465364,0,0,0,[[16,.014],[0,.014]],48)
  for(const r of [3,6,9,11.5])k.lathe('daylight',r===9?ember:amber,0,0,0,[[r,.022],[r-.067,.022]],64)
  for(let i=0;i<n;i++)k.at(0,0,0,i*2*Math.PI/n,()=>{
   const bottom=i===0?4.26:0
   k.box('ashlar',i%3?0x66728a:0x424553,0,bottom,14,3.81,19-bottom,3.8,base)
   for(let j=i===0?1:0;j<4;j++){
    const y=4.5*j
    metal(k,ink,0,y+.19,12.04,2.47,3.4,.18)
    for(let bar=-4;bar<=4;bar++)metal(k,steel,bar*.25,y+.24,11.89,.081,3.25,.09)
    strip(k,j%2?ice:ember,0,y+3.65,11.95,1.87,.12,.17)
    metal(k,ink,0,y+1.46,15.92,3.45,.99,.16)
    strip(k,j%2?0xd5514a:0x9d8f89,0,y+1.82,16.03,3.29,.23,.061)
   }
   if(i!==0 && i%3===0)metal(k,0x414756,1.78,bottom,15.9,.52,20-bottom,.78)
   strip(k,ember,0,18.42,15.98,4.25,.19,.21)
   metal(k,ink,0,18.83,14.13,4.34,.71,4.55)
  })
  for(let j=1;j<=4;j++){
   const y=j*4.5
   k.lathe('metal',ink,0,y,0,[[12.32,-.18],[10.97,-.18],[10.97,.11],[12.32,.11]],48)
   k.lathe('daylight',ice,0,y,0,[[10.95,.054],[10.95,-.018]],48)
  }
  for(const s of [-1,1]){
    k.box('ashlar',0x718298,3.43*s,0,15.95,2.71,6.88,2.3,base)
    for(const y of [0,4.15,6.68])metal(k,ink,3.43*s,y,15.94,2.88,.28,2.63)
    strip(k,ember,2.47*s,.79,17.12,.1,3.32,.14)
    for(let j=0;j<4;j++)metal(k,ink,s*(2.88+j*.39),1.17,17.12,.19,2.65,.21)
  }
  for(let i=0;i<17;i++){
    const a=(i+.5)*Math.PI/17
    k.box('ashlar',i%2?steel:0xaac2ce,Math.cos(a)*2.43,2.43+Math.sin(a)*2.3,16.33,.72,.47,1.53,{rz:a,base:true})
  }
  metal(k,ink,0,5.11,16.22,8,.2,2.33)
  metal(k,ink,0,5.2,16.96,8,1.94,.58)
  k.sign(0,6.15,17.29,7.7,1.81,'コ ク リ ア','COCHLEA   /   VISITOR GATE',ember)
  k.at(0,0,-11.58,0,()=>lift(k,'第 24 区','FLOOD CONTROL   •   B4'))
 })
}
export function ruin({box,draw}){
 // The upper freight catwalk remains open. Its ceiling covers the arena,
 // with a full-height gap to walk in or retreat to the yard.
 box(0,-1,14.3,20.7,14.4,14)
 for(const side of [-1,1]){
   box(side*7.1,-2,.26,20,4.31)
 }
 draw(k=>{
   metal(k,ink,0,14,-1,14.3,.4,20.7)
   for(const d of [-1,1]){
     k.box('brick',0x5a4049,d*7.1,0,-2,.26,4.31,20,base)
     for(let i=-3;i<3;i++){
       const z=i*3.5
       metal(k,stone,d*6.94,0,z,.22,4.28,.18)
       metal(k,ink,d*6.84,2.3,z,.14,.74,2.3)
       strip(k,ember,d*6.747,2.56,z,.04,.14,1.93)
     }
     metal(k,ink,d*5.84,6.85,-1,.37,.48,21)
     strip(k,amber,d*5.84,6.81,-1,.25,.08,20.43)
     for(let i=-2;i<=2;i++){
       const z=i*3.66
       metal(k,steel,d*4.71,10.15,z,.11,3.92,.12)
       metal(k,ink,0,13.51,z,14,.38,.32)
     }
   }
   for(const [r,w,tint] of [[6,.089,0xe09749],[5.79,.034,0xd7a967],[1.83,.058,0xc88a56]]){
     k.lathe('plain',tint,0,.037,-1,[[r,0],[r-w,0]],72)
   }
   for(let i=0;i<24;i++)k.at(0,0,-1,i*Math.PI/12,()=>{
     metal(k,amber,0,.03,5.35,.21,.016,.49)
   })
   k.sign(0,3.52,-11.46,5.31,.95,'NIGHT SHIFT','LOADING HALL  •  11',amber)
 })
 for(const s of [-1,1]) {
  box(s*11,-2,8,23,19,4.31)
  for(const z of [-12,-5,2,9])for(const dx of [7.36,14.64])box(s*dx,z,.72,.72,20)
  box(s*10,-6,3.27,6.21,3.12)
 }
 box(0,-13,14,2,17.6)
 box(0,-3.5,15,2.3,10,9.44)
 draw(k=>{
  k.box('ashlar',0x393943,0,0,-13,14,17.6,2)
  metal(k,ink,0,0,-11.88,8.9,6,.32)
  for(let y=.1;y<6;y+=.23)metal(k,stone,0,y,-11.68,8.8,.045,.08)
  k.sign(0,7.34,-11.92,8.6,1.9,'第 十 一 区','WARD 11   /   FREIGHT',ember)
  for(const s of [-1,1]){
   for(const z of [-12,-5,2,9])for(const dx of [7.36,14.64]){
    k.box('ashlar',stone,s*dx,0,z,.72,20,.72)
    for(let i=0;i<5;i++)metal(k,i%2?ink:amber,s*dx,.37+i*.25,z,.74,.24,.74)
    for(let i=0;i<3;i++)metal(k,0x844639,s*dx+i*.17-.17,20,z,.066,.53+i*.22,.062)
   }
   for(let i=1;i<=4;i++){
    const y=i*4.31
    k.box('rubble',0x696572,s*11,y,-2,8.04,.55,23,base)
    for(let j=0;j<8;j++)metal(k,ink,s*(7.5+j),y+.55,9.36,.064,1.14,.064)
    metal(k,0x85403b,s*11,y+1.64,9.36,7.89,.075,.075)
    for(let j=-3;j<3;j++)metal(k,0x813634,s*14.95,y-4.18,j*3.5,.12,4.18,.14)
    strip(k,ember,s*11,y-.13,9.35,6.53,.12,.15)
   }
   metal(k,s>0?0x88342b:0x326075,s*10,0,-6,3.27,3.12,6.21)
   for(let i=-7;i<=7;i++)metal(k,ink,s*10+i*.204,.1,-2.87,.038,2.88,.055)
   k.box('cloth',0x7d1330,s*8,7.4,9.71,1.79,9.92,.09,base)
   for(let j=0;j<4;j++)k.box('cloth',red,s*8,8.7+j*1.87,9.78,1.16,.59,.06,{rz:s*.41,base:true})
  }
  metal(k,ink,0,9.44,-3.5,15,.56,2.3)
  for(const z of [-2.41,-4.59]){
   metal(k,stone,0,11.21,z,15,.09,.088)
   for(let i=-7;i<=7;i++)metal(k,steel,i,10,z,.066,1.21,.061)
  }
 })
}

export function tunnel({draw,box}){
 box(0,0,24,73,10.37,10)
 for(const s of [-1,1]){
  box(s*11.77,0,.46,73,10)
  box(0,s*36.27,23.11,.46,10)
  box(0,s*35.18,4.36,1.7,4.59)
  for(let z=-30;z<=30;z+=6)box(s*4.53,z,1.91,2.56,10)
 }
 draw(k=>{
  k.box('paving',0x344251,0,-.3,0,24,.3,73)
  k.box('ashlar',0x314550,0,10,0,24,.37,73,base)
  for(const s of [-1,1]){
   k.box('ashlar',0x354853,s*11.77,0,0,.46,10,73)
   k.box('rubble',0x304351,0,0,s*36.27,23.11,10,.46)
   k.at(0,0,s*35.18,s>0?Math.PI:0,()=>lift(k,s>0?'第 20 区':'コ ク リ ア',s>0?'TWENTIETH AVENUE':'COCHLEA'))
   strip(k,ice,s*3,.011,0,.062,.015,68)
   for(let z=-30;z<=30;z+=6){
    const x=s*4.53
    k.box('ashlar',0x617583,x,0,z,1.91,10,2.56)
    for(const y of [.05,8.93])k.box('ashlar',0x425767,x,y,z,2.31,.88,2.86,base)
    strip(k,z%12?ice:ember,x,1.38,z,1.95,.16,2.61)
    metal(k,ink,x,7.21,z,2.37,.21,2.61)
    if(s===1) {
     metal(k,0x55616d,0,8.32,z,9.08,.5,.54)
     strip(k,ice,0,8.22,z,5.2,.13,.46)
    }
   }
   for(let i=0;i<3;i++)k.shape('metal',i===1?0x944032:steel,new T.CylinderGeometry(.29,.29,72,10),s*11.15,3+i*.87,0,[1,1,1],[Math.PI/2,0,0])
  }
 })
}
export function station({box,draw}){
 box(0,0,4.36,1.7,4.59)
 draw(k=>lift(k,'第 24 区','UNDERGROUND   /   B4'))
}
