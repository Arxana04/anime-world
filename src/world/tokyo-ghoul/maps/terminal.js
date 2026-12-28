import { base, ink, steel } from '../../jujutsu-kaisen/maps/fitout.js'
import { platform, quay, wharf } from './ferry.js'
import { random } from '../../../shared/terrain-math.js'

const pearl=0xbad6dd, amber=0xffb354, ice=0x76e9f0
const metal=(k,c,...dims)=>k.box('metal',c,...dims,base)
const glow=(k,c,...dims)=>k.box('daylight',c,...dims,base)

export function pierSurface(x,z){
  if(Math.abs(x-22)<=3.25 && ((z>=202&&z<=230)||(z>=300&&z<=322)))return platform
  if(x>=25.25&&x<=25.82&&Math.min(Math.abs(z-quay),Math.abs(z-wharf))<1.3)return platform
  if(Math.abs(x-22)<=104 && z>=322 && z<=344)return platform
  return -Infinity
}

function dock({box,draw},far){
 if(far)for(const s of [-1,1])for(const z of [-7,-3,4,10])box(s*3,z,.42,.42,1.25,-5)
 draw(k=>{
  if(far){
    for(let i=0;i<66;i++)k.box('timber',i%3?0x9d7250:0x815744,0,-.15,-8+(i+.5)/3,6.5,.31,.328,base)
    for(const s of [-1,1]){
      metal(k,ink,2.91*s,-.47,3,.32,.35,22)
      for(const z of [-7,-3,4,10]){
        k.lathe('timber',0x413333,s*3,-5,z,[[.224,0],[.19,6.25],[0,6.25]],12)
        glow(k,amber,s*3,1.19,z,.298,.066,.304)
        metal(k,ink,s*3,1.256,z,.45,.064,.45)
      }
    }
  }
  metal(k,ink,3.513,-.13,0,.605,.29,2.6)
  for(let i=-5;i<=5;i++){
    metal(k,steel,3.511,.158,.224*i,.61,.018,.184)
    glow(k,amber,3.12,.16,i*.216,.072,.025,.14)
  }
  for(const z of [-1.25,1.25]){
    metal(k,steel,3.36,.16,z,.071,.91,.073)
    metal(k,pearl,3.513,1.07,z,.51,.064,.069)
  }
  metal(k,ink,-2.89,.15,0,.099,3.78,.12)
  metal(k,ink,-2.89,3.39,0,.23,.92,2.76)
  for(const s of [-1,1])k.sign(-2.89+s*.129,3.86,0,2.7,.89,'水 上 バ ス',far?'LANTERN   /   02':'HARBOR   /   01',amber,s*Math.PI/2)
  glow(k,ice,-2.89,3.27,0,.25,.076,2.63)
 })
 box(-2.89,0,.12,.12,4.31,platform)
 box(-2.89,0,.25,2.76,4.31,3.32)
}
function pavilion({box,draw}){
 box(0,0,34,13,5.78,5.23)
 for(const s of [-1,1]){
   box(s*8.83,1,8.6,6.1,5.26,.16)
   for(const side of [-1,1])for(const dx of [3.7,14.9])box(s*dx,side*4.8,.34,.34,5.3,.16)
   box(s*9,-5.2,5.71,.72,.77,.16)
 }
 draw(k=>{
   metal(k,0x1d3545,0,5.23,0,34,.55,13)
   for(const side of [-1,1]){
     metal(k,steel,0,5.73,side*6.47,34.05,.164,.135)
     glow(k,amber,0,5.37,side*6.54,34.11,.134,.12)
     for(let i=-16;i<=16;i+=2)metal(k,pearl,i,4.99,side*3,.13,.28,6.99)
   }
   for(let i=-5;i<=5;i++)glow(k,0xffdfaa,i*3,4.96,0,.082,.08,12)
   for(const s of [-1,1]){
     for(const side of [-1,1])for(const dx of [3.7,14.9]){
        const x=s*dx,z=side*4.8
        metal(k,pearl,x,.16,z,.31,5.1,.31)
        metal(k,ink,x,.16,z,.52,.59,.52)
        for(const sign of [-1,1])k.box('metal',pearl,x+sign*.42,4.57,z,.14,1.39,.16,{rz:-sign*.77})
     }
     const x=s*8.83
     k.box('timber',0x8c5635,x,.16,1,8.57,5.07,6.1,base)
     for(const end of [-1,1]){
        const z=1+end*3.08
        metal(k,ink,x,1.19,z,8.61,2.59,.162)
        for(let j=-2;j<=2;j++){
           glow(k,end<0?0xffb472:0xffd3a0,x+j*1.59,1.44,z+end*.1,1.5,1.98,.088)
           metal(k,ink,x+j*1.59,2.98,z+end*.157,1.52,.06,.067)
        }
        metal(k,0x285061,x,3.76,z+end*.044,8.65,1.08,.15)
        k.sign(x,4.29,z+end*.14,7.6,1,s<0?'乗 船 券':'案 内 所',s<0?'TICKETS    /    07':'INFORMATION',ice,end<0?Math.PI:0)
        metal(k,steel,x,1.16,z+end*.17,8.6,.102,.47)
     }
     for(const j of [-1,1])metal(k,ink,9*s+j*2,.15,-5.2,.19,.48,.69)
     for(let i=-2;i<=2;i++)k.box('timber',0xa67241,9*s,.63,-5.2+i*.145,5.69,.12,.129,base)
   }
   metal(k,ink,0,3.74,0,6.92,1.02,.26)
   for(const s of [-1,1])k.sign(0,4.25,s*.149,6.87,.99,'海 浜 公 園','SEASIDE     /     TERMINAL',amber,s===1?0:Math.PI)
 })
}

function arcade({box,draw},rng){
 const h = 15+Math.floor(rng()*11)*3, floors=Math.floor((h-5)/3)
 box(0,1,15,11,h,-5)
 box(0,-5.25,16,1.5,4.9,4.51)
 const facade = Array.from({length:floors*7},()=>rng())
 draw(k=>{
   k.box('ashlar',0x1d2639,0,-5,1,15,h+5,11,base)
   metal(k,ink,0,4.5,-5.25,16,.4,1.56)
   glow(k,0xffc276,0,4.64,-6.04,15.88,.08,.076)
   for(let j=-3;j<=3;j++){
     glow(k,j%2?0xeca661:0xfeba76,j*2,.46,-4.52,1.76,3.31,.094)
     metal(k,ink,j*2,.47,-4.591,.074,3.55,.064)
     metal(k,steel,j*2+1,.16,-4.69,.113,4.39,.22)
   }
   for(let i=0;i<floors;i++){
     const y=5+i*3
     metal(k,0x3d5266,0,y,-4.56,15,.31,.21)
     for(let j=0;j<7;j++){
       const f=facade[i*7+j],x=(j-3)*2
       if(f<.35)metal(k,0x112337,x,y+.54,-4.54,1.78,1.91,.133)
       else glow(k,f<.65?0x87b4c9:0xe3b98c,x,y+.54,-4.54,1.78,1.91,.132)
       metal(k,ink,x,y+.54,-4.63,.064,1.92,.041)
     }
   }
   metal(k,steel,0,h,0,15.5,.44,14)
   for(const s of [-1,1]){
     metal(k,0x405064,s*3,h,0,4.71,2.5,4)
     glow(k,0xff4053,s*6.98,h+.45,-4.84,.124,.367,.14)
   }
 })
}

export function terminal(plan){
 dock(plan.site(22,quay),false)
 dock(plan.site(22,wharf),true)
 pavilion(plan.site(22,333))
 // One continuous landing, supported over swimmable water by concrete piles.
 for(let station=-6;station<=6;station++){
   const site=plan.site(22+station*16,333)
   for(const s of [-1,1])for(const end of [-1,1])site.box(s*6.9,end*9,1,1,-.14,-5)
   site.draw(k=>{
     k.box('paving',0x77798b,0,-.15,0,16,.31,22,base)
     for(const s of [-1,1]){
       metal(k,ink,0,-.57,s*10.78,16,.45,.41)
       glow(k,station%2?amber:ice,0,-.39,s*11.018,15.99,.101,.089)
       for(const j of [-1,1])k.box('ashlar',0x4d5462,j*6.9,-5,s*9,1,4.86,1)
     }
   })
   if(!station)continue
   site.box(0,-9,.29,.29,5.11,.16)
   site.draw(k=>{
     metal(k,ink,0,.16,-9,.27,4.95,.27)
     metal(k,ink,0,4.99,-9,2.24,.17,.39)
     for(const s of [-1,1])glow(k,amber,s*.76,4.82,-9,.68,.17,.34)
   })
 }
 const rng=random(705)
 for(const s of [-1,1])for(let i=0;i<4;i++)arcade(plan.site(22+s*(32+i*18),336),rng)
}
