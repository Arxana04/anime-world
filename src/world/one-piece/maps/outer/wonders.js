import {orb} from './port.js'
import {PI,sides,brass,ivory,circle,beam,moving,ring,spire} from '../../../province-craft.js'

function clouds(k,r,y){
 circle(27,(a,i)=>{
   const q=r+3*Math.sin(i*8)
   orb(k,'plain',i%3?0xf6f8ff:0xd8ebfc,q*Math.sin(a),y+2*Math.cos(3*i),q*Math.cos(a),11+2*Math.cos(i),7+2*Math.cos(8*i),9)
 })
}

export function cloudCity(s){
 s.disk(0,0,76,0,-10).deck=true
 s.draw(k=>{
   k.lathe('plain',0xedf5ff,0,0,0,[[0,-15],[58,-11],[76,-6],[76,0],[0,0]],64)
   clouds(k,71,-10)
   clouds(k,49,-15)
   // Keep the central approach clear for arrivals from the ocean.
   circle(51,(a,i)=>{
     if(Math.cos(a)>.98)return
     const q=72+2*Math.cos(i*.97)
     orb(k,'plain',i%3?0xfbfcff:0xe4f3ff,q*Math.sin(a),-2.3+.94*Math.sin(3*i),q*Math.cos(a),8+1.94*Math.sin(5*i),5.2,10)
   })
   for(const d of sides)for(let j=0;j<8;j++){
     orb(k,'plain',j%2?0xdceefa:0xf0fbff,d*(9+Math.sin(j)), -5.7,71+j*6.8,8,5.33+.91*Math.cos(j),10)
   }
   k.lathe('metal',brass,0,8.4,-28,[[11,0],[10,5],[7,10],[3,12],[0,13]],18)
   spire(k,0,21,-28,2,12,0x286cb7)
 })
 for(const d of sides){
   for(const [x,z,h] of [[31,34,16],[43,1,26],[27,-32,33]]){
     const tower=s.at(x*d,z)
     tower.disk(0,0,6,h)
     const cap=tower.disk(0,0,6.4,h+5,h-.1)
     cap.roof=(x,z)=>tower.y+h+Math.max(0,Math.min(5-Math.hypot(x,z)*.5,8-Math.hypot(x,z)*1.25))
     tower.draw(k=>{
       k.lathe('plaster',ivory,0,0,0,[[7,0],[5,h-3],[6,h],[0,h]],12)
       k.lathe('tile',0x539bb9,0,h,0,[[6.4,0],[4,3],[.1,5]],12)
       circle(8,a=>k.at(0,0,0,a,()=>k.box('glass',0x527186,0,h-8,5.51,1.42,3.2,.17)))
     })
     tower.move((parent,mats)=>{
       const wheel=moving(parent,mats,k=>circle(4,a=>k.at(0,0,0,0,()=>{
         k.box('timber',0x765340,0,0,0,.32,10,.3)
         k.box('cloth',0xfff7df,.93,1.31,0,1.77,8.69,.12)
         k.box('cloth',0x3f82ad,.93,8.44,0,1.8,.59,.17)
       },0,a)))
       wheel.position.set(0,h-.45,7)
       return t=>{wheel.rotation.z=t*.37*d}
     })
   }
 }
}

function cake(s,r,h,c){
 s.disk(0,0,r,h)
 s.draw(k=>{
   k.lathe('plaster',c,0,0,0,[[r,0],[r,h],[0,h]],24)
   k.lathe('plain',0xffefd9,0,h,0,[[r,-2.24],[r+.92,-1.82],[r+.86,.24],[r*.84,1],[0,1]],24)
   circle(16,(a,i)=>k.at(0,0,0,a,()=>{
     orb(k,'plain',0xffefd9,0,h-1.41,r,.89,1.25+.7*Math.sin(i*4),6)
     if(i%2===0)orb(k,'plain',0xda2244,0,h+1,r*.78,1.07,1.38,7)
     k.box('plain',0xffc7a6,0,0,r-.1,r*.16,h-2.17,.21)
   }))
 })
}
export function confection(s){
 cake(s.at(0,-28,8.4),14,15,0xc93262)
 cake(s.at(0,-28,24),11,14,0xf18a88)
 cake(s.at(0,-28,38),8,12,0xad3c51)
 s.draw(k=>orb(k,'plain',0xc81945,0,54,-28,4.3,5.85))
 for(const d of sides){
   for(const [x,z,r,h] of [[37,-34,16,26],[58,-15,10,19],[38,4,10,16],[43,38,12,15],[26,61,8,9]]){
     cake(s.at(d*x,z),r,h,d===1?0xe08b56:0xe66c99)
   }
   for(let j=0;j<8;j++){
     const x=d*(8+j*4),z=65-j*.52
     s.disk(x,z,.2,4)
     s.draw(k=>{
       k.box('plain',ivory,x,0,z,.33,4,.33)
       orb(k,'glass',j%2?0xf78fc2:0x5fd9b0,x,4,z,1.34)
     })
   }
 }
}

function orbit(k,r,paint){
 k.lathe('metal',paint,0,0,0,[[r-1,0],[r,0],[r,.85],[r-1,.85],[r-1,0]],44)
 k.lathe('daylight',0x61dcff,0,0,0,[[r+.02,.23],[r+.02,.55]],44)
}

export function laboratory(s){
 const shell=s.at(0,-30)
 shell.disk(0,0,21,68,36)
 shell.draw(k=>{
   k.lathe('metal',0x96baca,0,8.45,0,[[10,0],[8,11],[7.5,29],[18,32]],20)
   for(let j=0;j<5;j++)orbitAt(k,11+j*.72,10+j*5)
   clouds(k,21,34)
   k.lathe('plain',0xf07295,0,38,0,[[19,0],[21,8],[20,16],[15,24],[9,29],[0,31]],32)
   k.lathe('facade',0x36496c,0,46,0,[[21.1,0],[20.6,6]],32)
   k.at(0,55,0,0,()=>orbit(k,29,0x1a446c),.35,-.32)
   circle(16,(a,i)=>k.at(0,0,0,a,()=>k.box('metal',i%2?0x1b3150:ivory,0,51,20,.86,5,.81)))
 })
 for(const d of sides){
   for(const [x,z,h] of [[34,-19,23],[37,6,17],[37,34,13],[61,3,11]]){
     const pod=s.at(d*x,z)
     pod.disk(0,0,8,h)
     pod.draw(k=>{
       k.lathe('metal',ivory,0,0,0,[[6,0],[6,h-7],[9,h-6],[9,h-2],[6,h],[0,h]],18)
       k.lathe('facade',0x174876,0,h-6,0,[[9.1,0],[9.1,3]],18)
       orbitAt(k,9.33,h-3)
     })
   }
   for(let i=0;i<15;i++)s.tree(d*(25+2.8*i),56-i*6,'willow',1.5+.4*Math.sin(i))
 }
}
function orbitAt(k,r,y){k.at(0,y,0,0,()=>orbit(k,r,0x31496d))}

export function grove(s){
 circle(8,(a,i)=>{
   const b=a+PI/8
   mangrove(s.at(88*Math.sin(b),88*Math.cos(b)),52+12*Math.sin(i),20,21+i)
 })
 for(const d of sides)for(const z of [-30,0,36])mangrove(s.at(35*d,z),47+z*.14,15,(d<0?41:44)+[-30,0,36].indexOf(z))
 const wheel=s.at(-45,14)
 wheel.draw(k=>{
   for(const d of sides)beam(k,'metal',brass,[9*d,0,0],[0,21,0],.64)
 })
 wheel.move((group,mats)=>{
   const rim=moving(group,mats,k=>{
     k.at(0,0,0,0,()=>ring(k,'metal',brass,0,0,0,15,.4),PI/2)
     circle(14,(a,i)=>{
       const x=15*Math.sin(a),y=15*Math.cos(a)
       beam(k,'metal',0x426861,[0,0,0],[x,y,0],.15)
       orb(k,'glass',i%2?0xa9ebeb:0xffb77c,x,y,0,1.53)
     })
   })
   rim.position.set(0,21,2)
   return t=>{rim.rotation.z=t*.077}
 })
 s.draw(k=>{
   k.lathe('tile',0x387773,0,8.44,-28,[[13,0],[9,6],[0,10]],18)
   orb(k,'glass',0xbceee6,0,20,-28,4)
 })
 s.move((parent,mats)=>{
   const drift=moving(parent,mats,k=>circle(43,(a,i)=>{
     const r=17+14*Math.cos(i),y=4+(i*11)%39
     k.at(r*Math.sin(a),y,r*Math.cos(a),0,()=>{
       const q=.43+i%5*.32
       k.lathe('daylight',0xacf6ee,0,0,0,[[q,0],[q-.06,0]],14)
       orb(k,'daylight',ivory,-q*.58,-.54*q,0,.11)
     },PI/2)
   }))
   return t=>{drift.position.y=2*Math.sin(.57*t);drift.rotation.y=.035*t}
 })
}
// The roots remain separate piers with open channels. A solid cylinder
// down to the ground would catch swimmers between the visible props.
function mangrove(s,h,r,id){
 const bark=0x4f8764, shade=0x306b5b
 const outer=r>16
 s.disk(0,0,3.12,h-5,7)
 const phase=id*1.771
 const crowns=[0x45985c,0x75c65c,0x43b975,0x74c852,0x389568]
 s.draw(k=>{
   k.lathe('timber',bark,0,0,0,[[0,7],[4,9],[3.54,13],[2.41,h-12],[6,h]],14)
   circle(10,(a,j)=>{
     const x=Math.sin(a),z=Math.cos(a)
     const q=1+.15*Math.sin(j*3.73+phase)
     const limb=[x*6.8,7.7*q,z*6.8]
     beam(k,'timber',j%2?bark:shade,[0,12,0],limb,2.48)
     beam(k,'timber',bark,limb,[11*x,-1,11*z],2.17)
     beam(k,'timber',0x669759,[3.5*x,11,3.5*z],[2.38*x,h-10,2.38*z],.37,.56)
     const y=h+4*Math.sin(j*3.8+phase)
     const u=r*.62*x, v=r*.62*z
     beam(k,'timber',shade,[0,h-9,0],[u,y,v],1.59)
     orb(k,'plain',crowns[j%5],u,y,v,r*.59,6.54,9)
     orb(k,'plain',crowns[(j+1)%5],u*1.52,y+3*q,v*1.52,r*.36,4.8,7)
     if(j%3===1)orb(k,'plain',crowns[(j+2)%5],u*1.85,y-2.1,v*1.85,r*.24,3.6,7)
   })
   orb(k,'plain',0x8dcd64,0,h+7,0,r*.84,6.8,11)
   for(const d of sides){
     const angle=Math.atan2(296-s.x,160-s.z)+(d<0?PI:0)
     k.at(0,16.8,0,angle,()=>{
       k.box('timber',shade,0,-.19,3.34,4.68,1.83,.5,{base:true})
       k.sign(0,.72,3.61,4.49,1.65,'GROVE '+id,'',0xbffa91)
     })
   }
 })
 circle(10,(a,j)=>{
   const x=Math.sin(a),z=Math.cos(a)
   const y=7.7*(1+.15*Math.sin(j*3.73+phase))
   for(let n=0;n<4;n++){
     const d=10.56-1.1*n
     s.disk(d*x,d*z,1.18,(n+1)*y*.25,Math.max(-.95,n*y*.25-1.12))
   }
   s.disk(5.4*x,5.4*z,1.9,10.7,y-1.35)
   const cy=h+4*Math.sin(j*3.8+phase)
   const u=r*.62*x,v=r*.62*z
   canopy(s,u,cy,v,r*.59,6.54,9)
   canopy(s,u*1.52,cy+3*(1+.15*Math.sin(j*3.73+phase)),v*1.52,r*.36,4.8,7)
   if(j%3===1)canopy(s,u*1.85,cy-2.1,v*1.85,r*.24,3.6,7)
 })
 canopy(s,0,h+7,0,r*.84,6.8,11)
 s.draw(k=>{
   // Irregular spray breaks up the silhouette without alpha billboards.
   circle(35,(a,j)=>{
     const q=.66+.3*Math.sin(j*8.3+phase)
     const d=r*(1.11+.31*Math.sin(phase+j))
     const x=d*Math.sin(a), z=d*Math.cos(a)
     const y=h+3.77*Math.sin(a*4+phase)
     orb(k,'plain',crowns[(j+2)%5],x,y,z,q*4,q*3.1,6)
     if(j%3===0)beam(k,'plain',shade,[x*.71,y+1,z*.71],[x*.79,y-6*q,z*.79],.135)
   })
 },outer?117:135)
}

// These two linear segments match the orb profile in port.js. Project
// onto the nearest facet, so a descent lands on a leaf and a flight
// between crowns can pass under the sloping lip.
function canopy(s,x,y,z,r,h,n) {
 const shell=s.disk(x,z,r,y+h,y-h)
 shell.overhead=true
 const half=PI/n, span=2*half, edge=r*Math.cos(half)
 function rise(u,v) {
   const angle=Math.atan2(u,v)
   const a=Math.floor(angle/span)*span + half
   const t=(u*Math.sin(a)+v*Math.cos(a))/edge
   if(t>1)return -Infinity
   return h*(t<.76 ? 1-.32*t/.76 : .68*(1-t)/.24)
 }
 shell.roof=(u,v)=>s.y+y+rise(u,v)
 shell.soffit=(u,v)=>s.y+y-rise(u,v)
}

