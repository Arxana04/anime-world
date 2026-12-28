import {sideStreet,pavement} from './shopfronts.js'
import {random} from '../../../shared/terrain-math.js'
import {base,ink} from '../../jujutsu-kaisen/maps/fitout.js'
import {cafe} from './cafes.js'
import {office,ruin,prison,tunnel,station} from './landmarks.js'
import {harbor} from './harbor.js'
import {layout} from './plan.js'
const shops=[
 ['古 書  夜 行','SECONDHAND BOOKS',0xff8755],
 ['傘','UMBRELLAS',0xe72d64],
 ['真 夜 中 食 堂','NIGHT DINER',0xff483f],
 ['月 光 写 真','PHOTO LAB',0x25dacf],
 ['焼 鳥','GRILL',0xff9554],
 ['ラ ジ オ','RADIO REPAIR',0x2eafff],
 ['緑 区 病 院','CLINIC',0x69c4ac],
 ['夜 の 花','FLORIST',0xf65785],
 ['パ ン 屋','BAKERY',0xffbb64],
 ['文 具','STATIONERY',0x6f88f0],
 ['薬 局','PHARMACY',0x54dbad],
 ['赤 い 傘','RED PARASOL',0xfa3943]
]
const plaster=[0x646677,0x716572,0x484e61,0x625e62,0x505366,0x7b8388]
const lamp=[0xf5a65d,0x8ad2f3,0x7f7bad,0xe1cf97]
function shop({box,draw},rand,side,levels,edge){
 const w=13+rand()*2.4,d=13.2+rand()*2.05
 const h=4.2+levels*3.18
 const paint=plaster[Math.floor(rand()*plaster.length)]
 const [brand,tag,color]=shops[Math.floor(rand()*shops.length)]
 const seed=Math.floor(rand()*100000)
 const neon=rand()<.46,chimney=rand()>.48
 box(0,0,w,d,h)
 box(edge*(w/2+.55),0,1.1,12.7,3.6,2.92)
 box(0,side*(d/2+.62),w-.33,1.38,3.47,3.14)
 if(chimney)box(w*.18,0,3.8,4.98,h+2.21,h)
 draw(k=>k.at(0,0,0,side>0?0:Math.PI,()=>{
  const r=random(seed)
  k.box(levels>6?'metal':'plaster',paint,0,0,0,w,h,d)
  const z=d/2
  const half=w/2
  sideStreet(k,half,edge*side,seed,color,h,brand)
  // Flush window panels share a single façade plane. Mullions run the
  // height of each floor stack instead of repeating geometry per storey.
  for(let j=0;j<4;j++){
   const a=j%2?z:half, b=j%2?half:z
   k.at(0,0,0,j*Math.PI/2,()=>{
    for(let i=0;i<levels;i++){
     const y=i*3.18+4.64
     const lit=Math.floor(r()*lamp.length)
     const bright=r()>.5
     k.face('metal',0x172235,[[-a+.67,y,b+.027],[a-.67,y,b+.027],[a-.67,y+1.92,b+.027],[-a+.67,y+1.92,b+.027]])
     if(bright){
      const x=(Math.floor(r()*3)-1)*(a-.67)*2/3
      const dx=(a-.67)/3
      k.face('daylight',lamp[lit],[[x-dx,y,b+.05],[x+dx,y,b+.05],[x+dx,y+1.92,b+.05],[x-dx,y+1.92,b+.05]])
     }
    }
    for(let i=-2;i<=2;i++)k.box('metal',i%2?0x33374b:paint,i*(a-.67)/3,4.2,b+.066,i%2?.14:.25,h-4.18,.098)
   })
  }
  k.box('metal',ink,0,.07,z+.07,w-.7,3.32,.16)
  k.box('daylight',lamp[seed%4],0,.61,z+.158,w-1.69,2.14,.038)
  for(let i=-4;i<=4;i++)k.box('metal',ink,i*(w-1.69)/8,.45,z+.191,.084,2.46,.05)
  k.box('metal',ink,-2,0,z+.19,1.75,2.94,.12)
  k.box('metal',0x745452,-2,.23,z+.26,1.51,2.56,.05)
  k.box('cloth',color,0,3.14,z+.62,w-.33,.33,1.38,base)
  k.box('daylight',color,0,3.2,z+1.325,w-.42,.12,.071)
  k.sign(0,3.85,z+.11,5.55,1.23,brand,tag,color)
  if(neon){
   k.box('metal',ink,half-.93,4.83,z+.76,1.46,6.88,1.64,base)
   k.box('daylight',color,half-.93,4.89,z+1.615,1.37,6.74,.077)
   const letters=brand.replaceAll(' ','').slice(0,4)
   for(let j=0;j<letters.length;j++)k.sign(half-.93,10.64-1.53*j,z+1.68,1.22,1.42,letters[j],'',color)
  }
  k.box('metal',ink,0,h-.39,0,w+.36,.49,d+.31,base)
  if(chimney){
   k.box('plaster',paint,w*.18*side,h,0,3.8,2.21,4.98)
   k.box('daylight',0xfe3e35,w*.18*side,h+2.21,0,.21,.37,.21)
  }
 }))
}
function light({draw,box},s){
 box(0,0,.28,.28,6)
 draw(k=>{
  k.lathe('metal',ink,0,0,0,[[.21,0],[.21,.42],[.109,.49],[.072,5.99]],8)
  k.box('metal',ink,s*.65,5.83,0,1.5,.16,.24,base)
  k.box('daylight',0xffdda6,s*1.03,5.72,0,.87,.16,.31,base)
  k.box('metal',ink,0,2.32,0,.39,1.18,.38,base)
  for(const j of [-1,0,1])k.box('daylight',j===-1?0x54f8bc:0x5b3a3e,0,2.8+j*.34,0,.21,.21,.41)
 })
}
const landmarks=[
 [0,0,p=>cafe(p,false)],[-88,88,p=>cafe(p,true)],
 [88,0,office],[88,-88,ruin],[-88,-88,prison]
]
export function district(){
 const plan=layout()
 harbor(plan)
 for(const [x,z,build] of landmarks)build(plan.site(x,z))
 station(plan.site(22,-56))
 tunnel(plan.site(22,-95.5,-14))
 for(let x=-176;x<=176;x+=44)for(let z=-176;z<=176;z+=44){
  const rand=random(7121+(x+176)*401+z)
  for(const side of [-1,1])light(plan.site(x+side*17.3,z+side*15.9),side)
  if(landmarks.some(([u,v])=>x===u&&z===v))continue
  const downtown=Math.max(Math.abs(x),Math.abs(z))<140
  for(const side of [-1,1])for(const u of [-8.58,8.58]) {
   const count=1+Math.floor(rand()**1.6*(downtown?12:5))
   shop(plan.site(x+u,z+side*8.6),rand,side,count,Math.sign(u))
  }
 }
 pavement(plan)
 return plan
}
