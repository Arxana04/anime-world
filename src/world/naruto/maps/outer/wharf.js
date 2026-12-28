import {beam,iron,sides,brass,disc} from '../../../province-craft.js'
import {vessel} from '../../../harbour.js'

const dark=0x384351, salt=0x8299ab, paint=0x9e513f, hazard=0xeaba55

// The rail terminates at the same two coordinates as the stairs. A bent
// pipe handrail and open treads leave a passage to the street below.
export function span(at,length,stair=false){
 const width=4.8
 at.block('metal',salt,0,-.41,0,length,.43,width).deck=true
 for(const d of sides){
   const z=d*(width/2-.15)
   const lengths=stair && d>0?[[-length/2,6.59],[9.41,length/2]]:[[-length/2,length/2]]
   for(const [a,b] of lengths){
     const w=b-a
     at.hit((a+b)/2,z,w,.18,1.11,-.1)
     at.draw(k=>{
       for(const h of [.51,1.03])k.box('metal',salt,(a+b)/2,h,z,w,.099,.099)
       const n=Math.ceil(w/2)
       for(let j=0;j<=n;j++)k.box('metal',iron,a+j*w/n,0,z,.12,1.16,.12)
     })
   }
   at.draw(k=>{
     k.box('metal',dark,0,-1.19,z,length,.91,.35)
     const n=Math.ceil(length/2)
     for(let j=0;j<n;j++){
       const x=(j/n-.5)*length
       beam(k,'metal',paint,[x,-1.31,z+.22*d],[x+length/n,-.36,z+.22*d],.091)
     }
   })
 }
 if(!stair)return
 const base=at.at(8,2.4,-14.08)
 const run=.68,rise=14.10/43
 for(let j=0;j<43;j++){
    const h=(43-j)*rise
    const step=base.at(0,run*(j+.5),h)
    step.block('metal',dark,0,-.347,0,2.87,.347,run).deck=true
    step.draw(k=>k.box('metal',j%6?salt:hazard,0,-.079,.34,2.84,.078,.051))
    for(const d of sides){
      const x=1.36*d
      step.hit(x,0,.115,run,1.17,-.39)
      if(j%3===0)step.draw(k=>k.box('metal',iron,x,-.33,0,.115,1.53,.11))
      if(j%9===2)step.block('metal',iron,x,-h,0,.22,h-.22,.22)
    }
 }
 base.draw(k=>{
    for(const d of sides){
      const x=d*1.36
      for(const a of [.61,1.12])beam(k,'metal',hazard,[x,14.28+a,0],[x,.17+a,run*43],.09)
      beam(k,'metal',paint,[x,13.89,0],[x,-.22,run*43],.28,.38)
    }
 })
}

function crane(at,d){
 at.block('metal',dark,0,-1,0,4.88,1.44,4.41)
 at.disk(0,0,1.85,8.43,.42)
 at.draw(k=>{
    k.lathe('metal',paint,0,.41,0,[[1.9,0],[1.9,.34],[1.34,.58],[1.19,5.72],[1.57,5.94],[1.57,6.65],[0,6.65]],12)
    k.box('metal',dark,0,6.97,0,3.64,1.45,4.31,{base:true})
    k.box('metal',hazard,0,7.81,-1.25,2.89,2.22,2.05)
    k.box('glass',0x91b7be,0,8.82,-.18,2.47,.82,.14)
    for(const s of sides){
      const x=s*1.07
      const truss=(t,h)=>[x+t*d*5.42,7.91+9.11*t+h,1.36+14.31*t]
      for(const h of [0,1.42]){
        beam(k,'metal',paint,truss(0,h),truss(1,h),.24)
        beam(k,'metal',iron,[x,8,-1],[x,15,-.84],.15)
      }
      beam(k,'metal',iron,[x,15,-.84],truss(1,1.42),.063)
      beam(k,'metal',iron,[x,15,-.84],[x,8.33,-2.2],.111)
      for(let j=0;j<12;j++){
         beam(k,'metal',brass,truss(j/12,j%2*1.42),truss((j+1)/12,(j+1)%2*1.42),.14)
         beam(k,'metal',paint,truss(j/12,0),truss(j/12,1.42),.116)
      }
      beam(k,'metal',iron,truss(1,0),[d*5.42+.13*s,9.84,15.67],.059)
    }
    k.box('metal',hazard,d*5.42,16.74,15.67,2.64,1.86,.9)
    k.box('metal',dark,d*5.42,9.04,15.67,.86,.86,.46)
    disc(k,'metal',brass,d*5.42,9.48,15.9,.27)
    k.box('daylight',0xff5421,d*5.42,18.6,15.67,.26,.43,.26)
 })
 // Narrow climbing jib. Height varies along the span. Keep swimmers clear.
 const dx=d*5.42,dz=14.31,length=Math.hypot(dx,dz)
 const boom=at.hit(dx/2,1.36+dz/2,2.34,length,18.56,7.78,Math.atan2(dx,dz))
 boom.roof=(x,z)=>at.y+9.45+9.11*(.5+z/length)
 boom.soffit=(x,z)=>at.y+7.77+9.11*(.5+z/length)
 at.hit(0,-1.25,2.9,2.1,10.03,8.1)
 at.hit(dx,15.67,2.64,.9,18.6,16.74)
}

export function quay(at){
 for(let j=0;j<36;j++)at.block('ashlar',salt,0,-13,86.47+j*.97,12,13.09-j*.22,.97).deck=true
 for(const d of sides){
    // Level with the seventeenth tread. Shared clearance for the lower
    // jetty leaves three metres of space on the edge of the central flight.
    const pier=at.at(10.41*d,103,-3.73)
    pier.block('metal',dark,-2.21*d,-.37,0,4.44,.37,2.56).deck=true
    pier.block('metal',dark,0,-.48,8.73,3.74,.48,21.66).deck=true
    pier.block('metal',salt,3.42*d,-.18,11.3,3.76,.172,2.54).deck=true
    const ship=at.at(17.46*d,114.34,-6)
    vessel(ship,d===-1?0x237d85:paint,true)
    for(let j=0;j<5;j++){
       const post=pier.at(-d*1.59,2.84+j*4.03)
       post.block('metal',iron,0,-8,0,.23,8.72,.29)
       post.draw(k=>{
          k.box('metal',hazard,0,.31,0,.25,.24,.31)
          k.box('daylight',0xffbd5c,0,.76,0,.22,.14,.26)
       })
       post.lamp(0,.91,0,0xfec575,2.63)
    }
    pier.draw(k=>{
      for(let j=0;j<30;j++)k.box('metal',salt,0,.006,-1+j*.68,3.73,.01,.029)
      for(const s of sides){
         k.box('metal',hazard,s*1.33,.02,8.86,.074,.011,20.83)
         k.box('metal',iron,s*1.53,-.33,8.68,.26,.34,21.74)
      }
    })
    crane(at.at(13.26*d,90,4.19),d)
    for(const j of [2,4,6]){
      const pier=at.at(d*(13.26+11.87*j),90,4.19)
      const h=10.3+j*2.4
      pier.block('metal',dark,0,-.22,0,4,1.24,5.8)
      pier.disk(0,0,1.54,h,1)
      pier.draw(k=>{
         k.lathe('metal',salt,0,1,0,[[1.62,0],[1.44,1.32],[1.28,h-1.63],[1.37,h-1.52],[1.36,h-1.04],[1.01,h-1.04],[1.01,h-2.19],[0,h-2.19]],12)
         for(let i=0;i<5;i++)k.lathe('metal',i===4?paint:dark,0,h-2.64-i*1.87,0,[[1.32,0],[1.59,.13],[1.54,.59],[1.21,.67]],12)
         for(const s of sides){
           k.box('metal',iron,1.67*s,0,.24,.24,h-1.23,.26)
           k.box('daylight',0xfd5a4e,1.67*s,h-1.19,.24,.23,.34,.28)
         }
      })
    }
 }
}
