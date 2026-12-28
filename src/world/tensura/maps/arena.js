import {PI,cos,arch,brass,ivory,circle,disc,beam,ring,lantern,sides} from '../../province-craft.js'

const buff=0xe4c28a,rust=0x9e5835,honey=0xc2874c,ochre=0x88532b,scarlet=0xac293d
const segment=2*PI/40,half=segment/2
const width=r=>2*r*Math.tan(half)
const profile=[[19,0],[19,1.24],[19.5,1.54]]
for(let row=0;row<13;row++){
 const radius=19.5+row*.8,h=1.54+row*.42
 profile.push([radius+.8,h],[radius+.8,h+.42])
}
profile.push([31.14,7],[31.14,0])

function gallery(spoke,storey,entry=false){
 const y=7+6.47*storey
 for(const r of [29.67,34.8]){
   const w=width(r),x=(w-.82)/2
   const at=spoke.at(0,r)
   at.block('ashlar',ivory,w/2,y,0,.82,6.47,1)
   at.draw(k=>{
     arch(k,0,y+3.27,0,x,.44,1.05,ivory,9)
     k.box('ashlar',honey,w/2,y+3.03,0,1.06,.34,1.24)
     k.box('ashlar',buff,w/2,y+.04,0,1.02,.39,1.18)
     for(const h of [y+5.63,y+6.22])k.box('ashlar',ivory,0,h,0,w+.19,.26,1.26)
     if(entry&&storey===0)k.box('cloth',scarlet,w/2,y+1.13,r>32?.58:-.58,.77,3.99,.06)
   })
 }
 const landing=spoke.hit(0,32.21,width(35.13)+.036,6.89,y+6.47,y+5.81)
 landing.deck=true
 spoke.draw(k=>k.box('ashlar',honey,0,y+5.81,32.21,width(35.4),.66,6.92))
}

function seats(spoke,i){
 const aisle=i%10===0
 if(!aisle){
   // Tread and riser contours are continuous across sectors, even on the
   // diagonal. In the radial collider v is measured from the middle seat.
   const seat=spoke.hit(0,25.07,width(31.14),12.14,7)
   seat.roof=(u,v)=>{
      const r=v+25.07
      if(Math.abs(u)>r*Math.tan(half)+.04)return -Infinity
      return spoke.y+(r<19.5?1.24:Math.min(7,1.54+.42*Math.floor((r-19.5)/.8)))
   }
   spoke.draw(k=>{
     // Reverse order for the inward-facing, upward-facing bowl.
     k.lathe('ashlar',buff,0,0,0,profile.map(([r,h])=>[r/cos(half),h]),1,{from:-half,to:half,inside:true})
     for(const d of sides){
       if((i+d)%10===0){
         const side=profile.map(([r,h])=>[d*r*Math.tan(half),h,r])
         for(let j=0;j+1<side.length;j++){
           const a=side[j],b=side[j+1]
           if(a[2]===b[2])continue
           const points=[[a[0],0,a[2]],[b[0],0,b[2]],b,a]
           k.face('ashlar',rust,d<0?points:points.reverse())
         }
       }
     }
   })
   spoke.draw(k=>{
     for(let j=0;j<13;j++){
        const r=19.89+.8*j,h=1.54+j*.42
        k.box('timber',j%3?rust:ochre,0,h+.017,r,width(r)-.12,.081,.39)
        if(i%4===0)continue
        for(let b=-1;b<=1;b++)k.box('timber',j%3?rust:ochre,b*width(r)*.32,h+.086,r+.151,width(r)*.295,.279,.107)
     }
     k.box('ashlar',ivory,0,1.16,18.99,width(19),.259,.364)
     k.box('metal',brass,0,.31,18.996,width(19),.075,.137)
   },130)
 }else{
   spoke.block('ashlar',buff,0,5.99,25,width(31.14),1.01,12.33).deck=true
   spoke.draw(k=>{
     for(const z of [19.72,30.16])arch(k,0,4.39,z,width(z)*.47,.34,.68,ivory,9)
     for(const z of [21,26])k.box('glass',0xffbe67,0,5.81,z,.67,.2,1.76)
   })
 }
 spoke.block('ashlar',buff,0,6.34,32.21,width(35.13)+.026,.66,6.81).deck=true
 spoke.block('ashlar',buff,width(34.8)/2,-.14,34.8,.88,6.54,1.33)
 spoke.draw(k=>{
    arch(k,0,3.51,34.8,(width(34.8)-.86)*.5,.51,1.06,ivory,9)
    k.box('ashlar',honey,0,6.12,34.9,width(35.41),.41,1.32)
    k.box('ashlar',ivory,width(34.8)/2,.07,34.8,1.28,.54,1.54)
 })
 for(let n=0;n<2;n++)gallery(spoke,n,aisle)
}
function roseGate(at){
 at.hit(0,0,4.98,.68,6.02)
 at.draw(k=>{
    k.box('timber',scarlet,0,0,0,4.81,3.65,.46)
    for(const d of sides)k.at(0,0,.28*d,d>0?0:PI,()=>{
       disc(k,'timber',scarlet,0,3.59,0,2.41,.069,36)
       arch(k,0,3.55,0,2.41,.47,.59,0xe5a29a,21)
       arch(k,0,3.55,.18,2.27,.11,.25,brass,21)
       for(const s of sides){
         k.box('ashlar',0xf3ae9b,s*2.62,0,0,.48,3.59,.58)
         k.box('metal',brass,s*2.34,0,.27,.14,3.61,.11)
         for(let j=0;j<4;j++){
           const y=.26+1.07*j
           beam(k,'metal',brass,[s*.09,y,.15],[s*(2.15-.26*j),y+1.13,.158],.102)
         }
         k.box('metal',brass,.076*s,.05,.183,.086,5.74,.081)
         disc(k,'daylight',0xffaddd,s*.31,1.24,.172,.128,.124)
       }
    })
    for(const s of sides)k.box('daylight',0xff79c9,s*2.87,.014,0,.09,3.67,.27)
    disc(k,'daylight',0x72f2bd,0,6.32,-.47,.39,.94,6)
    for(const r of [3.4,3.8,4.14])ring(k,'daylight',0xc76bcb,0,.071,0,r,.073)
 })
 at.lamp(0,.05,0,0xff86d6,7.81)
}
export function arena(at){
 at.draw(k=>{
   k.lathe('paving',0xeac890,0,.035,0,[[38,0],[0,0]],80)
   for(const r of [4,4.27,16.4,17.27])ring(k,'paving',honey,0,.053,0,r,.127,80)
   circle(16,a=>k.at(0,0,0,a,()=>k.box('paving',honey,0,.036,13.5,.094,.02,6.22)))
 })
 circle(40,(a,i)=>seats(at.at(0,0,0,a),i))
 roseGate(at.at(0,-12))
 for(const d of sides)for(const t of sides)lantern(at,d*37.26,t*4.96,4.11)
 at.block('ashlar',ivory,0,5.42,-18.74,9.35,.74,3.37).deck=true
 at.draw(k=>{
   k.box('cloth',scarlet,0,6.32,-18.76,9.76,.91,.27)
   for(const d of sides){
     k.box('metal',brass,d*4.21,6.12,-17.63,.14,3.49,.13)
     k.box('cloth',scarlet,d*4.23,6.71,-17.58,.66,2.87,.08)
     k.box('metal',brass,d*4.21,9.42,-17.57,.79,.11,.13)
   }
   k.box('cloth',scarlet,0,9.58,-18.73,9.51,.29,2.67,{rx:.19,base:true})
   disc(k,'metal',brass,0,6.87,-17.368,.61,.072,8)
 })
}
