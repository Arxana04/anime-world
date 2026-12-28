import { beam } from '../../province-craft.js'
import { base, sides, bronze, iron, ink, white, fan, sash, standard, planting } from './street-detail.js'

const limestone=0xb6a28c, sand=0x8f8070, granite=0x655e57
const {PI,cos,sin,hypot}=Math

// Six office levels above a tall fanlight. Rather than a rectangular
// extruded sign, the two wings turn away from a narrow central pavilion.
export function publicSafety(k,block,w,f,h) {
 const cheek=3.78, shoulder=w/2
 const depth=2.17
 const run=shoulder-cheek, width=hypot(run,depth), yaw=Math.atan2(depth,run)
 for(const s of sides) {
   block(s*2.76,f+1.06,2.24,2.35,h)
   block(s*5.94,f+4.38,.48,.48,4.92)
   block(s*10.85,f+4.98,7.23,1.81,1.1)
   for(let j=0;j<8;j++){
     const dz=depth*(1-j/8)+.32
     block(s*(cheek+(j+.5)*run/8),f+dz*.5,run/8,dz,h)
   }
 }
 block(0,f+1.17,7.62,2.34,h,3.66)
 block(2.9,-1.9,7.1,5.8,h+2.24,h)
 if(!k)return
 k.box('ashlar',limestone,0,4.5,0,w,h-4.5,2*f,base)
 k.box('plain',limestone,0,3.65,f+1.04,cheek*2,h-3.65,2.26,base)
 k.box('paving',0x928983,0,.017,f+2.19,8.41,.061,4.5,base)
 // Recessed bronze-and-glass screen under a shallow vaulted canopy.
 for(const s of sides){
   k.box('ashlar',limestone,s*2.775,0,f+1,2.23,4.52,2.3,base)
   k.box('metal',ink,s*2.26,.08,f+2.18,1.14,3.38,.079)
   for(let i=0;i<2;i++){
     const x=s*(1.985+i*.565)
     k.box('metal',0x304248,x,.23,f+2.236,.5,2.34,.056)
     k.box('daylight',0xdeab62,x,2.66,f+2.237,.5,.447,.061)
     k.box('metal',bronze,x,.24,f+2.284,.044,2.85,.056)
   }
   k.box('ashlar',sand,s*3.292,0,f+2.137,.96,h,.45)
   for(let j=-1;j<=1;j++)k.box('plaster',limestone,s*3.292+j*.266,.18,f+2.364,.206,h-.27,.074)
   k.box('ashlar',granite,s*3.292,0,f+2.29,1.06,.5,.44)
   k.box('metal',0x6b5840,s*3.31,1.33,f+2.437,.54,.899,.082)
   for(let j=0;j<5;j++)k.sign(s*3.31,2.077-j*.151,f+2.486,.183,.153,(s===1?'特異第四課':'公安本部庁')[j],'',bronze,0,'bronze')
   standard(k,s*5.94,f+4.38)
   planting(k,s*10.85,f+4.98,7.23,1.81,899+s,6.8)
   k.box('metal',iron,s*10.85,.123,f+6.012,7.5,.086,.104)
   for(let j=-3;j<=3;j++)k.box('metal',ink,s*10.85+j*1.192,0,f+6.012,.057,.43,.079)
   k.box('metal',iron,s*10.85,.34,f+6.012,7.5,.057,.061)
   k.at(s*(cheek+run*.5),0,f+depth*.5+.026,s*yaw,()=>{
     // A wedge of masonry closes both returns from street to parapet.
     k.box('ashlar',limestone,0,0,-.76,width,h,1.49,base)
     k.box('ashlar',granite,0,0,.041,width,.68,.182)
     for(let i=0;i<6;i++){
       const x=(i-2.5)*width/6
       k.box('plaster',sand,x,0,.036,1.437,h-.6,.08)
       sash(k,x,.86,.13,1.248,2.25,iron,i===0||i===4?0xc3b293:0)
       sash(k,x,4.31,.13,1.248,1.91,iron,0)
       for(let j=0;j<6;j++)sash(k,x,7.61+j*3.13,.13,1.225,2.23,granite,(i+7*j+(s<0?4:0))%11===0?0xbcb399:0)
     }
     for(const y of [3.66,6.78,h-.39])k.box('ashlar',sand,0,y,.09,width,.253,.486,base)
   })
 }
 // Caps cover the diagonal return right up to the roof edge.
 const slab=(x,z)=>[x,h+.027,z]
 for(const s of sides){
   const points=[slab(0,f-.1),slab(0,f+depth+.05),slab(s*cheek,f+depth+.05),slab(s*shoulder,f+.05),slab(s*shoulder,f-.1)]
   if(s<0)points.reverse()
   k.face('paving',sand,points)
 }
 for(let j=0;j<6;j++)for(let i=-2;i<=2;i++){
   const x=i*1.16, y=7.61+j*3.13
   k.box('plain',ink,x,y-.05,f+2.201,1.052,2.18,.169)
   k.box((i+2*j)%9===1?'daylight':'metal',(i+2*j)%9===1?0xc7b68a:0x434e55,x,y,f+2.293,.929,2.048,.066)
   k.box('metal',sand,x,y+1.54,f+2.34,.94,.079,.063)
   k.box('metal',granite,x,y+.008,f+2.35,.051,2.02,.059)
   k.box('plaster',sand,x,y-.11,f+2.305,1.06,.129,.225,base)
 }
 for(let j=0;j<=5;j++)k.box('plaster',limestone,(j-2.5)*1.16,7.16,f+2.352,.126,h-7.21,.245,base)
 for(const y of [3.59,6.91,h-.33])k.box('plaster',limestone,0,y,f+2.21,7.8,.19,.59,base)
 fan(k,0,3.937,f+2.257,2.654,0x304144,bronze,28)
 for(let j=-8;j<=8;j++){
   const x=j*.273
   k.box('metal',0x79725b,x,3.97,f+2.42,.044,Math.sqrt(6.77-x*x)-.117,.042)
 }
 k.box('metal',0x64512e,0,3.24,f+2.336,6.39,.462,.377)
 k.sign(0,3.462,f+2.534,5.161,.368,'公　安　対　魔　特　異　課','',bronze,0,'bronze')
 for(let i=-3;i<=3;i++)k.box('daylight',0xffde88,i*.66,3.162,f+1.92,.28,.052,.24,base)
 // Watch the rear stair stacks and side windows when circling in flight.
 for (const s of sides)k.at(s*w*.5,0,0,s*PI/2,()=>{
   for(let i=-5;i<=5;i++){
     k.box('ashlar',sand,i*1.764,.14,.088,1.61,h-.28,.23)
     for(let j=0;j<8;j++){
        const y=j<2?.94+3.42*j:7.61+3.13*(j-2)
        k.box('metal',0x414952,i*1.764,y,.212,1.237,2.036,.061)
        k.box('plaster',limestone,i*1.764,y+1.51,.25,1.237,.073,.076)
     }
   }
   for(const y of [3.65,6.78,h-.36])k.box('ashlar',granite,0,y,.17,2*f,.154,.306,base)
 })
 k.at(0,0,-f,PI,()=>{
   for(let j=0;j<8;j++) {
     const y=j<2?.94+3.42*j:7.61+3.13*(j-2)
     k.box('metal',iron,0,y,.12,w-.62,2.091,.12)
     for(let i=-7;i<=7;i++)k.box('metal',0x43566a,i*1.77,y+.063,.22,1.57,1.88,.14)
   }
   for(let i=-8;i<=8;i++)k.box('ashlar',limestone,i*1.67,.1,.34,.235,h-.1,.16)
 })
 k.box('plaster',granite,2.9,h,-1.9,7.1,2.24,5.8)
 for(let i=-4;i<=4;i++)k.box('metal',ink,2.9+i*.627,h+.36,1.013,.451,1.28,.123)
 for(let i=0;i<6;i++){
   const a=i*PI/3
   beam(k,'metal',iron,[.93,h+2.24,-1],[.93+cos(a)*.34,h+3.98,-1+sin(a)*.34],.039)
 }
 k.box('metal',iron,.93,h+2.24,-1,.096,4.31,.096)
 k.box('daylight',0xfd4034,.93,h+6.55,-1,.12,.192,.12)
 k.box('plain',white,.93,h+5.69,-1,1.97,.053,.065)
}
