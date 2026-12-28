import { pierSurface, terminal } from './terminal.js'
import { base, ink, steel } from '../../jujutsu-kaisen/maps/fitout.js'
import { random } from '../../../shared/terrain-math.js'
const ivory=0xbfcdd7, yellow=0xffba56, ruby=0xfa3865, cyan=0x89ddff
const beam=(k,c,x,y,z,w,h,d,opts)=>k.box('metal',c,x,y,z,w,h,d,{...base,...opts})
const lit=(k,c,x,y,z,w,h,d,opts)=>k.box('daylight',c,x,y,z,w,h,d,{...base,...opts})

// A continuous cross-bay walkway with two approaches. These samples define
// both the underside seen from a swim and the surface used on foot.
export const deck={x:154, z:266, half:6, start:196, height:10}
const slope=deck.height / (deck.z-deck.half-deck.start)
export function span(x,z){
  if(Math.abs(x)<=160 && Math.abs(z-deck.z)<=deck.half) return deck.height
  if(Math.abs(Math.abs(x)-deck.x)<=deck.half && z>=deck.start && z<260) return (z-deck.start)*slope
  return pierSurface(x,z)
}
export function harborFloor(x,z,y,ground){
 const top=span(x,z)
 return y>=top-.44?Math.max(ground,top):ground
}
export function harborCeiling(x,z,y){
 const top=span(x,z)
 if (y>=top-.44)return Infinity
 return top-(top===.16?.31:.84)
}
const cableHeight=x=>{
 const u=Math.abs(x)
 return u<=83?16+24*(u/83)**2:14+26*((154-u)/71)**1.76
}
function deckRoad({draw,box}){
 // Local z=0 is the centreline, with open ramp mouths along the north edge.
 box(0,5.8,320,.23,11.18,10)
 box(0,-5.8,296,.23,11.18,10)
 draw(k=>{
  k.box('paving',0x555661,0,9.16,0,320,.84,12,base)
  for(const side of [-1,1]){
    const length=side>0?320:296
    for(const y of [10.32,11.09])beam(k,ivory,0,y,side*5.8,length,.088,.09)
    beam(k,ink,0,9.1,side*5.96,320,.43,.31)
    lit(k,side===-1?yellow:cyan,0,9.4,side*6.17,320,.087,.13)
    for(let x=-length/2;x<=length/2;x+=2)beam(k,steel,x,10,side*5.8,.073,1.17,.09)
    beam(k,steel,0,10,side*3.73,320,.031,.106)
    for(let x=-152;x<152;x+=4){
      const a=cableHeight(x), b=cableHeight(x+4)
      const distance=Math.hypot(4,b-a)
      beam(k,ivory,x+2,(a+b)/2-.092,side*5.71,distance+.08,.184,.162,{rz:Math.atan2(b-a,4)})
      beam(k,steel,x,10,side*5.71,.067,a-10,.067)
      lit(k,x%12?cyan:ruby,x,a,side*5.71,.19,.22,.22)
      if(x%8===0){
        beam(k,steel,x,8.53,0,.43,.64,11.8)
        beam(k,ink,x+2,8.65,side*5.82,4.12,.125,.19,{rz:.225})
        beam(k,ink,x-2,8.65,side*5.82,4.12,.125,.19,{rz:-.225})
      }
    }
  }
  // Seat the end hangers on a pair of deck anchors.
  for (const x of [-152,152])for(const side of [-1,1]){
     const z=side*5.71
     beam(k,ivory,x,10,z,.31,cableHeight(x)-9.82,.34)
     beam(k,steel,x,10,z,.69,1.84,.65)
     lit(k,ruby,x,cableHeight(x),z,.42,.28,.38)
  }
  for(let x=-155;x<=155;x+=5)beam(k,ivory,x,10,0,2.9,.018,.1)
 })
 for(const x of [-154,-83,83,154]){
   const tower=Math.abs(x)===83
   box(x,0,5.8,11.6,9.16,-5)
   draw(k=>{
     k.box('ashlar',0x6e7680,x,-5,0,5.8,12.77,11.6)
     beam(k,steel,x,7.74,0,7.4,1.42,12)
     for(const side of [-1,1])lit(k,ruby,x,6.77,side*5.83,2.9,.21,.18)
   })
   if(!tower)continue
   for(const s of [-1,1])box(x,5.45*s,3,1.64,41,10)
   for(const y of [26,36])box(x,0,2.52,10.5,y+2.23,y)
   draw(k=>{
     for(const s of [-1,1]){
       const z=5.45*s
       k.box('plaster',ivory,x,10,z,3,31,1.64)
       for(const dx of [-1,1]){
         beam(k,steel,x+dx,10,z,.26,31,1.94)
         lit(k,cyan,x+dx*.57,10,z+s*.862,.13,30,.09)
       }
       for(let i=0;i<4;i++)beam(k,steel,x,10+i*7.7,z,3.19,.45,2.04)
       lit(k,ruby,x,41,z,.42,.64,.42)
     }
     for(const y of [26,36]){
       k.box('plaster',ivory,x,y,0,2.52,2.23,10.5,base)
       for(const s of [-1,1]){
         beam(k,steel,x,y+.15,s*2.3,2.57,.13,4.58)
         beam(k,ivory,x,y-1.03,s*3.9,2.41,.63,3.62,{rx:s*.65})
       }
     }
   })
 }
}
function ramp({draw,box},sign){
 // Each rail stands on the same slope. Three-metre posts leave the junction open.
 for(const side of [-1,1]){
   for(let i=0;i<32;i++){
     const h=(2*i+1)*slope
     box(side*5.8,2*i+1,.19,2,h+1.14,h-.39)
   }
   if(side===sign)box(side*5.8,70,.21,12,11.16,10)
 }
 box(0,5,12,10,0,-5)
 for(const z of [17,43])box(0,z,10,1.61,slope*z-.7,-5)
 draw(k=>{
   // Rotate the deck around its upper surface, not its centre.
   const pitch=-Math.atan(slope), len=64/Math.cos(pitch)
   k.at(0,0,0,0,()=>{
     k.box('paving',0x535463,0,-.83,len/2,12,.83,len,base)
     for(const s of [-1,1]){
       beam(k,ink,5.82*s,-.92,len/2,.42,.36,len)
       for(const y of [.32,1.08])beam(k,ivory,s*5.8,y,len/2,.074,.078,len)
       lit(k,cyan,5.8*s,.12,len/2,.087,.06,len)
       beam(k,steel,3.71*s,0,len/2,.106,.025,len)
     }
     for(let z=2;z<len-1;z+=5)beam(k,ivory,0,.006,z,.105,.018,2.87)
   },pitch)
   for(const s of [-1,1])for(let z=0;z<=64;z+=2)beam(k,steel,5.8*s,z*slope,z,.081,1.13,.092)
   for(let z=66;z<=76;z+=2)beam(k,steel,sign*5.8,10,z,.081,1.13,.092)
   for(const y of [10.32,11.08])beam(k,ivory,sign*5.8,y,70,.079,.081,12)
   for(const z of [17,43])k.box('ashlar',0x78848c,0,-5,z,10,4.31+slope*z,1.61)
   k.box('ashlar',0x667080,0,-5,5,12,5,10)
 })
}
function jetty({draw,box}){
 for(const s of [-1,1]){
   for(const z of [2,8,14,20,26])box(s*2.93,z,.39,.39,1.17,-5)
   for(const z of [7,20])box(3*s,z,.25,.25,4.76,-5)
 }
 draw(k=>{
   for(let i=0;i<84;i++)k.box('timber',i%3?0x8a624c:0x6a4541,0,-.15,(i+.5)/3,6.5,.31,.327,base)
   for(const s of [-1,1]){
     beam(k,ink,s*2.7,-.43,14,.32,.28,28)
     for(const z of [2,8,14,20,26]){
       k.lathe('timber',0x412c2c,s*2.93,-5,z,[[.215,0],[.18,6.12],[0,6.12]],12)
       for(const y of [.44,.51,1.09])k.lathe('metal',steel,s*2.93,y,z,[[.207,0],[.207,.073],[0,.073]],12)
     }
     for(const z of [7,20]){
       beam(k,ink,s*3,-5,z,.17,9.65,.17)
       beam(k,ink,s*2.75,4.55,z,1.01,.12,.16)
       lit(k,yellow,s*2.5,4.01,z,.32,.55,.31)
       beam(k,ink,s*2.5,3.95,z,.45,.08,.46)
     }
   }
 })
}
export function harbor(plan){
 deckRoad(plan.site(0,266))
 for(const s of [-1,1])ramp(plan.site(154*s,196),s)
 jetty(plan.site(22,202))
 terminal(plan)
 const r=random(274)
 for(let i=-9;i<=9;i++){
  const x=i*20
  if(Math.abs(x-22)<13 || Math.abs(Math.abs(x)-154)<16)continue
  const {draw,box}=plan.site(x,202)
  const tint=r()>.65?cyan:yellow
  box(0,0,.33,.33,5.3)
  box(-3.5,0,3,.63,.74)
  draw(k=>{
    k.lathe('metal',ink,0,0,0,[[.24,0],[.23,.5],[.11,.66],[.088,5]],10)
    lit(k,tint,0,4.12,0,.36,.8,.38)
    beam(k,ink,0,4.92,0,.55,.17,.55)
    for(const s of [-1,1])beam(k,ink,s*.94-3.5,0,0,.15,.56,.67)
    for(let n=-2;n<=2;n++)k.box('timber',0x945840,-3.5,.56,n*.135,3,.12,.124,base)
  })
 }
}
