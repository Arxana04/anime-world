import {sides,beam,PI,outcrop,pavement} from '../../../province-craft.js'
import {hall,gate,frame,lantern} from './timber.js'
import {jars,teaRoom,wovenRunner} from './rooms.js'
const {cos,sin}=Math

// Use a seeded list, since the mesh callbacks run on every renderer rebuild.
function arbor(a,rand){
 const sprays=Array.from({length:96},()=>[rand()*9-4.5,rand()*5.6-2.8,.67+rand()*1.67,rand()*PI])
 for(const s of sides)a.block('timber',frame,s*4,-.38,0,.21,5.51,.28)
 a.block('timber',frame,0,4.98,0,9.5,.23,.28)
 a.draw(k=>{
  for(const s of sides){
   beam(k,'timber',frame,[s*4,3.74,0],[s*2.7,5,0],.17)
   k.box('timber',frame,s*4,5.18,0,.17,.21,6.06)
  }
  for(let j=-2;j<=2;j++)k.box('timber',0x546546,0,5.23,j*1.23,9.47,.13,.17)
  for(const [x,z,l,angle] of sprays){
   const color=l>1.56?0xb28cef:l>1.04?0x8f69d5:0xcebcf8
   k.at(x,5.32,z,angle,()=>{
    k.lathe('cloth',color,0,0,0,[[.016,-l],[.29,-l*.38],[.22,0]],5)
    k.box('plain',0x527050,0,-.04,0,.66,.12,.74)
   })
  }
 },105)
 a.draw(k=>{
  for(const [x,z,l,angle] of sprays){
   for(let j=1;j<=7;j++){
    const r=angle+j*2.4,v=.29*(1-j/10)
    k.at(x+v*sin(r),5.22-j*l*.124,z+v*cos(r),r,()=>{
      k.box('cloth',j%2?0xe1bdfa:0xa48bdf,0,0,0,.135,.18,.078,{rx:-.51})
    })
   }
  }
 },25)
 a.lamp(0,0,0,0xbb93ff,4.24)
}

function web(a,r){
 a.draw(k=>{
  const point=(i,j)=>{
   const angle=i*PI/7,scale=j*r*(1+.053*sin(i*7))/8
   return [scale*cos(angle),5.9+scale*sin(angle),.14*cos(angle*3)*j]
  }
  for(let i=0;i<14;i++){
   beam(k,'daylight',0xc5deeb,point(i,0),point(i,8),.03)
   for(let j=1;j<8;j++)beam(k,'daylight',0xdbebfc,point(i,j),point(i+1,j),.016)
  }
 },85)
}

function stoneLight(a){
 a.block('rubble',0x656775,0,-.5,0,.39,1.8,.39)
 a.draw(k=>{
  k.box('slate',frame,0,1.27,0,.86,.13,.86)
  k.box('glass',0xffb877,0,1.4,0,.52,.66,.52)
  k.hip('slate',0x50475a,0,2.04,0,.75,.75,.46,{eave:.18})
  for(const s of sides)for(const t of sides)k.box('timber',frame,.27*s,1.37,t*.27,.065,.69,.065)
 })
 a.lamp(0,0,0)
}

export function mountains(p){
 const west=p.site(-156,-156),east=p.site(156,-156)
 gate(west.at(0,12),8,5.9,'藤 • Fujikasane')
 pavement(west,0,12,6,69,0xbeb197)
 pavement(west,0,0,41,4,0xb6aa95,.025)
 const inn=west.at(0,-27)
 hall(inn,16,12,{name:'Wisteria Refuge',cloth:0x8967a4})
 teaRoom(inn,16,12,0)
 for(const s of sides){
  for(let j=0;j<7;j++){
   west.tree(s*(9+j%2*3),16+j*6,'blush',1.13+p.rand()*.55)
   west.tree(s*(20+j*1.7),-7-j*4,'willow',1.46)
   if(!(j%2))stoneLight(west.at(s*3.2,18+j*6))
  }
  p.meadow(-156+s*11,-134,11,41,830,[0xb48be6,0xd3a1eb,0xe6ccff])
  west.tree(s*9,-11,'blush',1.35)
 }
 for(let i=0;i<7;i++)arbor(west.at(0,17+6*i),p.rand)
 for(const s of sides)for(let i=0;i<4;i++)arbor(west.at(15*s,4+6*i),p.rand)
 for(let i=0;i<5;i++){
  const step=west.block('ashlar',0xb0a592,0,-.13,-10-i*1.1,7,.13+.041*(i+1),1.1)
  step.deck=true
 }
 const hut=east.at(0,-24)
 hall(hut,14,10,{name:'The Empty Lodge',tint:0x728492,cloth:0x3d4658})
 wovenRunner(hut,0x364348,6)
 hut.draw(k=>{
  for(let i=0;i<12;i++){
   const end=[6.63,2.82-i*.16,-4.74],start=[1.04+i*.37,3.4,-4.28]
   beam(k,'daylight',0xa7c1bd,start,end,.019)
   beam(k,'daylight',0xa7c1bd,[-start[0],start[1],start[2]],[-end[0],end[1],end[2]],.019)
  }
  for(const s of sides){
   for(let j=0;j<4;j++){
    const y=1.46+j*.47
    beam(k,'daylight',0xc6d0db,[6.85*s,y,-4.55],[s*(2.47+j*.64),3.42,-4.34],.018)
   }
  }
 },34)
 for(const s of sides){
  jars(hut.at(s*3.32,-4.42),0x4e6159)
  for(let j=0;j<4;j++){
   hut.block('timber',frame,s*4,.15,j*1.41-2,1.7,.68,1.21)
   hut.draw(k=>{
    for(let i=0;i<3;i++)k.lathe('cloth',0xbfbebe,s*(3.45+i*.55),.83,j*1.41-2,[[.15,0],[.19,.3],[.08,.46],[0,.48]],7)
   },35)
  }
  for(let j=0;j<4;j++)lanternThread(hut,s*5.9,j*.5+1)
  for(let j=0;j<9;j++){
   const z=j*8-10
   east.tree(s*(6.8+p.rand()*1.3),z,'pine',1.42+p.rand()*.39)
   if(j%2===0)web(east.at(s*5.83,z+3.9,0,PI/2+.24*sin(j)),4.7)
   if(j%3===1)stoneLight(east.at(s*3.85,z))
  }
  for(let j=0;j<28;j++){
   const x=s*(15+p.rand()*34),z=p.rand()*84-35
   if(Math.abs(z)>6)east.tree(x,z,'pine',1.6+p.rand()*1.3)
  }
  p.meadow(156+s*10,-135,10,51,920,null,1.06)
 }
 for(let j=0;j<4;j++){
  const a=east.at(0,6+16*j,1.88,.08*j)
  web(a,5.9)
  a.draw(k=>{
   for(const s of sides)beam(k,'daylight',0xbadce7,[s*3,4,0],[s*6,1.91,0],.033)
  })
 }
}

function lanternThread(a,x,z){
 a.draw(k=>{
  beam(k,'daylight',0xdadbea,[x,3.6,z],[x,2.8,z],.027)
  lantern(k,x,2.4,z,0x99888a)
 })
}

export function verges(p){
 for(const s of sides){
  p.meadow(156*s-7,0,4.5,171,1040,null,1.14)
  p.meadow(156*s+7,0,4.5,171,1040,null,1.14)
  p.meadow(0,s*8-156,192,4,1010,null,1.24)
  p.meadow(0,s*7+168,153,5,850,[0xf7b769,0xd76434],1.13)
  for(let j=-92;j<87;j+=8){
   for(const side of sides){
    const x=s*156+side*(9+p.rand()*5)
    p.plant(x,j,s===1?'pine':'willow',1.46+p.rand())
    if(j%24===-4||j%24===20)stoneLight(p.site(156*s+side*4.5,j))
    if(j%16===4||j%16===-12){
     const a=p.site(x+side*5,j)
     outcrop(a,3.8,4.3,2+p.rand()*6,[0x383b48,0x5f6474,0x637566],j)
    }
   }
  }
  for(let x=-105;x<110;x+=10){
   p.plant(x,-156+s*(8+p.rand()*10),'pine',1.46+p.rand())
   if(x%30===15||x%30===-15)stoneLight(p.site(x,-156+s*4))
  }
 }
}
