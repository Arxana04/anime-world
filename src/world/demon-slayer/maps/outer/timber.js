import {beam,sides,brass,PI} from '../../../province-craft.js'
import {hipRoof} from '../../../streetscape.js'

export const frame=0x43252a, tile=0x38455b, lacquer=0xaf352c, paper=0xffdfa6

export function lantern(k,x,y,z,tint=0xff8239){
 k.lathe('glass',tint,x,y,z,[[.15,-.42],[.29,-.29],[.31,.18],[.25,.32],[.15,.39]],8)
 for(const s of sides)k.box('metal',frame,x,y+s*.411-.055,z,.32,.082,.32)
}
export function roof(a,w,d,y,h,shade=tile){
 hipRoof(a,w,d,y,h,shade,1.26)
 const b=d*.5+1.26,r=(w-d)*.5
 a.draw(k=>{
  k.box('slate',shade,0,y+h-.07,0,r*2+.86,.32,.46)
  for(const s of sides){
   k.box('metal',brass,s*(r+.29),y+h+.16,0,.2,.21,.26)
   k.box('timber',frame,0,y-.28,s*b,w+2.58,.25,.16)
   for(const t of sides)beam(k,'slate',shade,[r*s,y+h+.08,0],[(r+b)*s,y+.08,t*b],.26)
  }
 })
 a.draw(k=>{
  for(const s of sides)for(let x=-w/2;x<w/2+.1;x+=.55){
   k.box('timber',0x794933,x,y-.39,s*(b-.65),.13,.18,1.46)
   k.box('plain',0xd6b278,x,y-.38,s*(b+.09),.11,.14,.04)
  }
 },40)
}
export function gate(a,w,h,name){
 for(const s of sides){
  a.block('timber',lacquer,s*w/2,-.1,0,.51,h+.1,.54)
  a.block('rubble',0x6b6671,s*w/2,-.15,0,.84,.76,.84)
  a.lamp(s*(w/2-1),0,0)
 }
 a.block('timber',frame,0,h-1,0,w+1,.31,.4)
 roof(a,w+1,1.75,h,1.3)
 a.draw(k=>{
  for(const s of sides){
   k.box('timber',lacquer,0,h-.51,s*.19,w+.55,.69,.12)
   for(let j=-1;j<=1;j++){
    const x=s*(w/2-1+j*.67)
    lantern(k,x,h-1.64,.05,j?paper:0xe33829)
    k.box('metal',brass,x,h-1.29,.05,.036,.38,.036)
   }
   k.sign(0,h-.58,s*.29,3.45,.87,name,'',brass,s<0?PI:0)
  }
 })
}

// Shoji face the veranda, above a boarded dado. The door at local +Z
// continues directly into the same physical room seen from the street.
export function hall(a,w,d,{name,tint=0xe4c892,wood=frame,top=tile,levels=1,pass=false,cloth=0x484677}){
 const h=3.8,z=d/2
 a.block('timber',0x985e3b,0,-.22,0,w+.96,.37,d+2).deck=true
 for(const s of sides){
  a.block('timber',wood,s*w/2,0,0,.2,h,d)
  if(s===1||pass){
   for(const t of sides)a.block('timber',wood,t*(w+3)/4,0,s*z,(w-3)/2,h,.21)
   a.block('timber',wood,0,2.95,s*z,3,h-2.95,.21)
  }else a.block('timber',wood,0,0,-z,w,h,.21)
 }
 if(levels>1)a.block('plaster',tint,0,h,0,w,h*(levels-1),d).deck=true
 roof(a,w,d,h*levels,d*.29,top)
 a.draw(k=>{
  for(let i=0;i<levels;i++)for(const s of sides){
   const y=i*h
   k.at(s*w/2,y,0,s*PI/2,()=>{
    k.box('timber',wood,0,3.32,.14,d+.14,.29,.23)
    k.box('rubble',i?wood:0x74625c,0,.015,.12,d,.38,.12)
    for(const t of sides){
     k.box('timber',wood,t*d*.24,.81,.13,d*.43,2.08,.09)
     k.box('glass',i?tint:0xdbac7a,t*d*.24,.96,.18,d*.4,1.76,.061)
     for(let j=0;j<=6;j++)k.box('timber',wood,t*d*(.04+j/15),.91,.225,.083,1.86,.059)
     k.box('timber',wood,t*d*.24,1.78,.231,d*.42,.095,.071)
    }
    for(let j=-1;j<=1;j++)k.box('timber',wood,j*(d*.5-.13),.15,.16,.21,h-.17,.2)
   })
   k.at(0,y,s*z,s===1?0:PI,()=>{
    k.box('timber',wood,0,h-.21,0,w+.65,.28,.68)
    for(const t of sides){
     const span=(w-3)/2,x=t*(span+3)/2
     k.box('glass',tint,x,.94,.121,span-.22,1.88,.06)
     k.box('daylight',0xffe4bc,x,.94,-.128,span-.22,1.88,.05)
     for(let j=0;j<=4;j++)k.box('timber',wood,t*(1.5+j*span/4),.14,0,.16,h-.18,.39)
    }
    if(i){
     k.box('timber',wood,0,.01,.38,w+.7,.2,1.21)
     k.box('timber',lacquer,0,1.1,.89,w+.5,.14,.16)
     for(let j=-w/2;j<=w/2;j+=.7)k.box('timber',wood,j,.11,.89,.08,1,.08)
     k.box('glass',paper,0,.8,.08,2.65,1.9,.09)
    }
   })
  }
  k.sign(0,3.26,z+.37,3.32,.83,name,'',brass)
  for(const s of sides){
   for(let j=0;j<3;j++)k.box('cloth',cloth,s*(1.84+j*.69),2.36,z+.47,.67,.8,.05)
   lantern(k,s*(w/2-.54),2.81,z+.7)
   k.box('metal',frame,s*(w/2-.54),3.17,z+.7,.06,.52,.06)
   k.box('timber',wood,s*w/2,3.53,0,.42,.23,d+.65)
  }
 })
 a.draw(k=>{
  for(const s of sides){
   for(const t of sides){
    for(let j=1;j<5;j++)k.box('timber',wood,t*(w+3)/4,.94+.375*j,s*z,(w-3)/2,.052,.345)
    for(let j=1;j<(w-3);j++)k.box('timber',wood,t*(1.5+j*.5),.94,s*z,.042,1.88,.35)
    k.box('plaster',0xe2d2b2,s*(w/2-.12),.72,t*d*.25,.066,2.43,d/2-.36)
   }
   for(let j=0;j<=d;j+=2)k.box('timber',wood,s*w/2,.11,j-z,.43,h-.11,.2)
   for(let j=0;j<4;j++)k.box('timber',wood,s*w/2,.53+j*.71,0,.27,.09,d)
  }
  for(let j=0;j<d*2;j++){
   const pos=j*.5-z+.25
   k.box('timber',j%3===0?0x8e5337:0x985e3b,0,.151,pos,w-.24,.008,.49)
   k.box('plain',0x5c3731,0,.152,pos+.248,w-.24,.008,.014)
   k.box('plain',0x62392c,((j*13)%9-4),.153,pos,.017,.009,.48)
  }
  for(let x=-w/2+1;x<w/2;x+=2)k.box('timber',wood,x,3.42,0,.19,.24,d)
  k.box('timber',0x674134,0,3.65,0,w,.13,d)
 },45)
 for(const s of sides)a.lamp(s*(w/2-.54),.15,z+.78)
 a.lamp(0,.15,0,0xffd286,5)
}
