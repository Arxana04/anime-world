import * as T from 'three/webgpu'
import {base,ink} from '../../jujutsu-kaisen/maps/fitout.js'
const cream=0xf5d6ab,brick=0xa24638,oak=0x80452f,brass=0xcf8b43,walnut=0x43242a
const butter=0xffbd68
const bar=(k,c,...dims)=>k.box('timber',c,...dims,base)

function pendant(k,x,z){
 k.lathe('metal',walnut,x,2.5,z,[[.34,0],[.32,.09],[.09,.28],[.028,.3],[.015,1.5]],12)
 k.lathe('daylight',butter,x,2.5,z,[[0,-.1],[.18,-.07],[.29,.01]],12)
 k.lathe('metal',brass,x,2.5,z,[[.35,0],[.35,.04]],12)
}

function coffee(k,x,z,y){
 k.lathe('plain',cream,x,y,z,[[.125,.005],[.14,.027],[.06,.018],[.085,.156],[.069,.156],[.067,.12]],12)
 k.lathe('plain',0x47251e,x,y,z,[[.068,.129],[0,.129]],12)
 k.shape('plain',cream,new T.TorusGeometry(.046,.012,5,10),x+.094,y+.089,z)
}
function counter(k,light){
 const trim=light?0xd89c6b:oak
 bar(k,trim,0,0,-2,7.8,.97,.78)
 bar(k,walnut,0,.97,-2,8.06,.13,.99)
 k.box('daylight',brass,0,.9,-1.6,7.7,.036,.05)
 for(let i=-12;i<=12;i++)bar(k,light?oak:walnut,i*.3,.02,-1.595,.04,.86,.03)
 for(const x of [-3,-1.5,1.5,3]){
  k.lathe('metal',brass,x,0,-.79,[[.26,0],[.21,.05],[.06,.09],[.055,.56],[.25,.6]],12)
  k.lathe('cloth',light?0x28736d:0x852437,x,0,-.79,[[.27,.58],[.29,.69],[.25,.72],[0,.72]],12)
  k.shape('metal',brass,new T.TorusGeometry(.185,.018,5,14),x,.24,-.79,[1,1,1],[Math.PI/2,0,0])
  coffee(k,x,-1.8,1.1)
 }
 for(let j=0;j<4;j++){
  const y=1.14+j*.62
  bar(k,trim,0,y,-5.35,10,.08,.64)
  k.box('daylight',butter,0,y-.05,-5.07,9.9,.04,.045)
  for(let n=-10;n<=10;n++) {
   const x=n*.45
   if(Math.abs(x)<1.69)continue
   const h=.25+((n+12+j)%4)*.048
   k.lathe('metal',[0x88b4ac,0x734535,0x433a38,0xb47841][(n+10+j)%4],x,y+.08,-5.25,[[.147,0],[.147,h],[.12,h+.03],[0,h+.03]],8)
   k.box('plain',cream,x,y+.15,-5.105,.144,.087,.018)
   k.lathe('metal',brass,x,y+.08+h,-5.25,[[.154,0],[.154,.04],[0,.04]],8)
  }
 }
 bar(k,walnut,0,1.51,-4.985,3.64,1.55,.13)
 k.sign(0,2.29,-4.91,3.45,1.33,light?'深 煎 り   •   :re':'あんていく','BLEND  ¥480    /    HAND DRIP  ¥540',brass)
 // Lever machine, copper boiler, steam wands and twin pressure dials.
 k.box('metal',ink,-2.21,1.1,-2.13,1.22,.15,.57)
 k.box('metal',brass,-2.21,1.24,-2.31,1.18,.51,.22)
 k.box('metal',light?0x42776e:0xb1302e,-2.21,1.63,-2.11,1.23,.26,.57,base)
 for(const x of [-2.53,-1.93]){
  k.shape('plain',cream,new T.CylinderGeometry(.089,.089,.05,14),x,1.76,-1.806,[1,1,1],[Math.PI/2,0,0])
  k.box('metal',ink,x,1.47,-2,.17,.17,.17)
  k.box('timber',walnut,x,1.48,-1.805,.055,.056,.36)
 }
 for(const x of [2,2.55,3.1]){
  k.lathe('metal',brass,x,1.1,-2.2,[[.16,0],[.12,.2],[.06,.25],[.18,.48],[.172,.49],[.03,.27]],12)
 }
 for(const x of [-3,0,3])pendant(k,x,-2.17)
}

function garden(k,x,z){
 k.lathe('ashlar',0x5e5262,x,0,z,[[.72,0],[.84,.68],[.94,.79],[.94,.88],[0,.88]],10)
 k.lathe('ashlar',0xb3926a,x,.72,z,[[.91,0],[.98,.055],[.95,.111]],18)
 k.lathe('plain',0x422519,x,.892,z,[[.85,0],[0,0]],18)
}
export function cafe({draw,box},light){
 const tint=light?0xe4dac5:brick
 const skin=light?'plaster':'brick'
 const wood=light?0xb8804f:walnut
 const roof=box(0,0,14.5,12.6,light?8.5:10.96,4)
 if(!light){
   roof.roof=(x,z)=>10.88-Math.abs(z)*2.56/6 + (Math.abs(z)<.13?.08:0)
   box(0,3.1,2.9,2.61,11.2,9.21).roof=(x)=>11.12-Math.abs(x)*.7/1.23
   for(const s of [-1,1])box(s*5.5,0,1.1,1.1,11.77,9)
 }
 box(0,-5.87,14,.26,4)
 box(0,-2,8,.99,1.1)
 box(0,-5.38,10,.73,3.1)
 box(0,6.54,4.6,1.66,4.04,3)
 for(const x of [-3,-1.5,1.5,3])box(x,-.79,.55,.55,.72)
 for(const s of [-1,1]){
  box(6.87*s,0,.26,12,4)
  box(4.18*s,5.87,5.64,.26,4)
  box(10*s,7,1.72,1.72,4.5)
  for(const v of [-.42,3.15]){
   box(5.24*s,v,1.28,1.28,.8)
   box(6.15*s,v,.79,2.19,1.17)
  }
 }
 draw(k=>{
  k.box('paving',light?0xb79880:0x724335,0,-.09,0,14,.109,12)
  k.box(skin,tint,0,0,-5.87,14,4,.26)
  k.box(skin,tint,0,4,0,14,4.2,12,base)
  for(const y of [3.93,7.89])k.box('ashlar',cream,0,y,0,14.41,.2,12.42,base)
  for(const x of [-5.2,-2.7,0,2.7,5.2]){
   bar(k,wood,x,4.84,6.03,1.86,2.47,.12)
   k.box('daylight',x===0?butter:0xab8b70,x,5,6.1,1.54,2.16,.045)
   bar(k,wood,x,5,6.15,.068,2.16,.063)
   bar(k,wood,x,6.55,6.15,1.58,.072,.061)
   k.box('ashlar',cream,x,4.76,6.11,1.99,.13,.34,base)
  }
  for(const s of [-1,1]){
   k.box(skin,tint,s*6.87,0,0,.26,4,11.48)
   k.box(skin,tint,s*4.18,0,5.87,5.64,.8,.26)
   k.box(skin,tint,s*4.18,3.49,5.87,5.64,.51,.26,base)
   for(const x of [1.48,2.77,4.1,5.43,6.84])bar(k,wood,s*x,.79,5.87,.145,2.74,.28)
   for(const y of [.76,2.96,3.43])bar(k,wood,s*4.18,y,5.87,5.64,.13,.34)
   bar(k,wood,s*1.43,0,5.87,.2,3.16,.38)
   bar(k,wood,s*6.6,0,0,.26,1.46,11.51)
   for(const z of [-4.32,-.42,3.15]){
    bar(k,wood,s*6.53,0,z,.25,3.96,.17)
    if(s===1)bar(k,wood,0,3.76,z,13.3,.17,.16)
   }
   for(const z of [-.42,3.15]){
    k.box('cloth',light?0x358a7e:0x842b39,6.15*s,0,z,.8,.53,2.19)
    k.box('cloth',light?0x216e67:0x602732,6.48*s,.52,z,.19,.67,2.19)
    k.lathe('metal',ink,5.24*s,0,z,[[.36,0],[.29,.061],[.075,.09],[.075,.73]],12)
    k.lathe('timber',light?0xbd8054:oak,5.24*s,.73,z,[[.64,0],[.64,.07],[0,.07]],24)
    coffee(k,5.24*s,z,.8)
    pendant(k,5.24*s,z)
   }
   garden(k,s*10,7)
   k.box('ashlar',cream,s*6.75,0,6.02,.37,8.06,.29)
   k.box('metal',brass,s*1.95,1.79,6.13,.35,.65,.32,base)
   k.box('glass',butter,s*1.95,1.88,6.22,.29,.46,.21)
  }
  k.box('cloth',light?0x245450:0x661e26,0,3.02,6.58,4.59,.29,1.71,base)
  k.sign(0,3.81,6.28,4.27,.84,light?':re':'あ ん て い く',light?'COFFEE  &  ROASTERY':'ANTEIKU   •   COFFEE',brass)
  if(light){
   k.box('ashlar',0xc9b192,0,8.16,0,14.5,.34,12.6)
   for(let i=-13;i<=13;i++)bar(k,wood,i*.49,4.17,6.28,.074,3.64,.11)
  }else{
   k.gable('slate',0x383340,0,8.2,0,14,12,2.56,{wall:brick,wallSkin:'brick',trim:cream})
   k.box('brick',brick,0,8.48,3.1,2.46,1.82,2.2)
   k.gable('slate',ink,0,10.3,3.1,2.21,2.46,.7,{yaw:Math.PI/2,wall:cream})
   k.box('daylight',butter,0,8.92,4.21,1.51,1.21,.04)
   bar(k,wood,0,8.92,4.25,.08,1.21,.08)
   for(const s of [-1,1]){
    k.box('brick',brick,s*5.5,9,0,.89,2.55,.89)
    k.box('ashlar',cream,s*5.5,11.55,0,1.1,.22,1.1)
   }
  }
  for(let j=-12;j<=12;j++){
   bar(k,wood,j*.545,3.94,0,.51,.056,11.68)
   if(j%4===0)bar(k,wood,j*.545,3.88,0,.11,.067,11.62)
  }
  // Recessed oak panels, front rails and arched panes.
  for(const s of [-1,1]){
    for(let j=0;j<4;j++){
     const x=s*(2.13+j*1.31)
     bar(k,wood,x,.14,6.021,1.24,.58,.093)
     bar(k,light?walnut:oak,x,.19,6.074,1.087,.44,.045)
     for(let i=0;i<3;i++)bar(k,wood,x+s*(i-1)*.34,3.02,5.99,.029,.41,.037)
    }
    for(let i=0;i<3;i++){
     const z=-3.82+i*3.83
     bar(k,wood,6.69*s,1.61,z,.21,1.42,2.28)
     k.box('plain',cream,6.555*s,1.68,z,.04,1.28,2.08)
     for(let j=0;j<5;j++)bar(k,light?0x214e51:0x7b3039,6.52*s,1.83,z+(j-2)*.305,.037,.12+(j%3)*.14,.165)
    }
  }
  counter(k,light)
 })
}
