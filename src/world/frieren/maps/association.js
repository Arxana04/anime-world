import {PI,sides,arch,beam,brass,casement,counter,column,circle,disc,ivory,lantern,pavement,ring,shelves,timber} from '../../province-craft.js'
import {panel,townHouse} from '../../streetscape.js'
const chalk=0xefe3c8,sand=0xbfad94,bronze=0x986f3d,gun=0x64506d,green=0x4f988d,lead=0x3c5456
const {abs,sin,cos,max,min}=Math

function lancet(k,x,y,z,w,h){
 panel(k,'plain',lead,x,y,z,w,h)
 panel(k,'glass',0x4e767d,x,y+.12,z+.044,w-.23,h-.28)
 const branch=y+h*.54
 for(const s of sides){
   k.box('ashlar',chalk,x+w*.51*s,y,z+.12,.18,h+.09,.26)
   beam(k,'metal',bronze,[x,branch,z+.095],[x+w*.33*s,y+h-.13,z+.095],.133)
   beam(k,'metal',bronze,[x,y+.58,z+.09],[x+w*.32*s,y+h*.4,z+.09],.086)
 }
 k.box('metal',brass,x,y,z+.106,.084,h,.079)
 k.box('ashlar',sand,x,y-.24,z+.16,w+.52,.32,.47)
}
function barrel(k,start,r,d,x,y,z,col){
 // A pointed arch drawn between stations on two arcs, open underneath.
 for(const s of sides){
   let last
   for(let i=0;i<=12;i++){
     const f=i/12
     const p=[x+s*r*(1-f*f),y+r*1.23*(1-(1-f)**2),z]
     if(last)beam(k,'ashlar',col,last,p,start,d)
     last=p
   }
 }
}
function wings(at){
 for(const s of sides){
    const wing=at.at(24.15*s,-.18)
    wing.block('ashlar',chalk,0,.01,0,23.5,14.11,26.57)
    wing.block('slate',lead,0,14.11,0,24.19,.4,27.19).deck=true
    wing.draw(k=>{
      for(const d of sides)for(const side of [true,false]){
        const w=side?26.66:23.5
        k.at(side?11.75*d:0,0,side?0:13.29*d,side?PI*.5*d:d===1?0:PI,()=>{
          k.box('ashlar',sand,0,.39,.12,w,.63,.48)
          k.box('ashlar',chalk,0,13.57,.14,w,.47,.54)
          for(let j=0;j<6;j++){
             const x=(j-2.5)*w/6
             lancet(k,x,3.11,.083,2.36,7.38)
             for(const h of [1.43,11.13])k.box('ashlar',ivory,x,h,.21,2.87,1.33,.14)
          }
          for(let j=-3;j<=3;j++){
            k.box('ashlar',chalk,j*w/6,0,.25,.61,13.86,.72)
            for(const h of [1.23,12.9])k.box('ashlar',sand,j*w/6,h,.28,.94,.36,.96)
          }
        })
      }
    })
    const forward=at.at(13.82*s,1.25)
    forward.block('ashlar',ivory,0,0,0,7.96,16.47,28.27)
    forward.draw(k=>{

         for(const d of sides)k.at(0,0,14.14*d,d>0?0:PI,()=>{
           for(const j of [-1,0,1])lancet(k,j*2.16,3.37,.067,1.79,8.61)
           for(const j of sides)k.box('ashlar',sand,j*3.69,0,.23,.48,16.4,.71)
           k.box('ashlar',chalk,0,15.49,.21,8.49,.72,.78)
         })

    })
    forward.block('slate',lead,0,16.41,0,8.36,.41,28.69).deck=true
 }
}
function portico(at){
 for(const d of sides){
   for(let j=0;j<3;j++){
     at.block('ashlar',j===0?ivory:chalk,d*(6.12+.54*j),0,16.42-j*1.24,1.17,17.66,1.58)
     at.draw(k=>{
       const x=d*(6.12+.54*j)
       for(const h of [.61,11.14,11.69])k.box('ashlar',sand,x,h,16.42-j*1.24,1.46,.48,2.1)
       k.box('metal',bronze,x,2.07,17.237-j*1.24,.15,8.4,.09)
     })
   }
   at.draw(k=>{
     const gate=d*4.59
     k.box('metal',lead,gate,0,13.73,2.81,11.72,.33)
     for(let i=0;i<3;i++){
       const y=1.53+i*3.02
       for(const side of sides)beam(k,'metal',brass,[gate,y,13.94],[gate+1.23*side,y+2.94,13.94],.109)
     }
     k.box('metal',brass,gate,0,13.95,.115,11.65,.131)
   })
 }
 at.hit(0,13.95,5.06,.2,11.11,6.57)
 at.hit(0,16,13.71,3.39,20.16,11.71)
 at.block('ashlar',chalk,0,18.1,13.21,18.11,2.27,9.41)
 at.draw(k=>{
   for(let i=0;i<4;i++)barrel(k,.54,5.51+i*.42,3.64,0,11.41+i*.24,15.95,i%2?chalk:sand)
   for(let i=-1;i<=1;i++){
     k.box('plain',i===0?0x5c614c:0x486068,i*1.7,6.57,13.92,1.69,4.51,.18)
     for(const d of sides)beam(k,'metal',brass,[i*1.7,6.78,14.08],[i*1.7+.76*d,10.87,14.08],.128)
   }
   k.box('ashlar',sand,0,19.73,13.41,19.46,.26,9.65)
   k.box('metal',brass,0,20.03,13.4,19.61,.16,9.82)
 })
 const hood=at.disk(0,10.79,7.76,28.14,20.19)
 hood.roof=(u,v)=>at.y+20.28+7.82*Math.sqrt(max(0,1-(u*u+v*v)/60.21))
 at.draw(k=>{
   k.lathe('metal',green,0,20.31,10.79,[[7.78,0],[7.43,2.240],[6.26,4.55],[4.41,6.43],[2.36,7.56],[0,7.81]],32)
   circle(12,a=>k.at(0,20.31,10.79,a,()=>{
     let last
     for(let j=0;j<=10;j++){
       const angle=j*PI*.05
       const end=[0,7.82*sin(angle),7.8*cos(angle)]
       if(last)beam(k,'metal',brass,last,end,.106)
       last=end
     }
   }))
   k.lathe('metal',brass,0,28,10.79,[[.71,0],[.61,.31],[.16,.43],[0,2.67]],12)
 })
}
// Four tapered fins lean into the central needle. The broad fold is
// continuous from each projecting cheek of the atrium to the crown.
function spire(at){
 at.block('ashlar',chalk,0,18,-2,4.48,36.14,4.48)
 const top=at.hit(0,-2,18.92,18.92,55,18)
 top.roof=(u,v)=>at.y+18+37*max(0,min(1,(9.46-max(abs(u),abs(v)))/7.38))
 at.draw(k=>{
   for(let i=0;i<4;i++)k.at(0,18,-2,i*PI/2,()=>{
      const a=[-9.46,0,9.46],b=[0,0,6.52],c=[9.46,0,9.46]
      const u=[-2.08,37,2.08],v=[0,31,2.07],w=[2.08,37,2.08]
      k.face('ashlar',0xf6f1ea,[a,b,v,u])
      k.face('ashlar',0xd5d6e1,[b,c,w,v])
      for(const d of sides){
        const side=d>0?c:a,tip=d>0?w:u
        beam(k,'ashlar',chalk,side,tip,.68)
        if(d===1)beam(k,'metal',brass,[0,0,6.72],[0,31,2.28],.16)
        for(let j=0;j<5;j++){
           const p=j*.163+.081
           const edge=side.map((n,q)=>n+(tip[q]-n)*(p+.114))
           beam(k,'ashlar',sand,[0,31*p,6.64-4.52*p],edge,.27)
        }
      }
      beam(k,'metal',brass,[0,31,2.26],[2.12,37,2.27],.24)
   })
   k.lathe('ashlar',ivory,0,53.6,-2,[[2.56,0],[1.52,2.68],[.43,6.94],[0,7.87]],8)
   k.lathe('metal',brass,0,58.17,-2,[[.67,0],[.44,2.57],[0,5.08]],8)
 })
}
function interior(at){
 at.block('ashlar',chalk,0,0,-14.44,20.71,18.61,.73)
 at.block('plaster',ivory,0,17.73,-.19,20.2,.52,29.41)
 at.block('ashlar',chalk,0,11.2,13.09,19.94,7.47,1.44)
 for(const s of sides){
   at.block('ashlar',ivory,s*7.09,0,13.09,5.84,11.4,1.21)
   at.block('plaster',0xe2c59d,s*9.65,0,0,.39,17.89,28.67)
   at.block('timber',timber,s*6.89,0,4.86,1.41,3.62,10.57)
   counter(at,s*4.87,2.22,2.48)
   for(let j=0;j<12;j++){
     at.block('ashlar',j%2?sand:ivory,s*6.71,0,-3.7-j*.66,4.27,.22+.21*j,.674).deck=true
   }
   at.block('paving',sand,s*6.67,0,-12.25,4.84,2.58,3.88).deck=true
   at.draw(k=>{
     for(const y of [.28,4.16,12.5,14.27,17.1])k.box('ashlar',chalk,9.41*s,y,0,.5,.24,28.25)
     for(let j=0;j<4;j++){
        k.at(s*9.32,0,8.87-j*6,-s*PI/2,()=>lancet(k,0,5.68,.05,2.77,6.35))
        k.at(s*6.19,0,8.82-j*2.64,-s*PI/2,()=>shelves(k,0,.019,2.53,3.62))
     }
     // The faceted stair jamb narrows to a bright edge near the lanterns.
     k.at(s*4.19,0,-3.49,0,()=>{
       k.box('metal',gun,0,0,0,.62,16.9,1.74)
       for(const d of sides){
         const p=[d*1.66,0,1],q=[d*.09,5.33,1.06],u=[d*.09,16.94,1.1]
         k.face('plaster',d===1?0xe0dce6:0xb0abbf,d===1?[p,u,q]:[q,u,p])
         beam(k,'ashlar',chalk,p,u,.19)
         beam(k,'metal',bronze,q,u,.14)
       }
     })
     k.at(s*6.56,2.58,-13.94,0,()=>casement(k,0,1.14,0,2.27,5.32,ivory,true))
     for(let j=0;j<3;j++){
       const z=8-j*8.11
       column(k,9.1*s,0,z,.33,17.69)
       k.lathe('metal',brass,8.62*s,4.64,z,[[.37,0],[.29,.26],[0,.29]],9)
       k.lathe('glass',0xe1e9ff,8.62*s,4.85,z,[[.26,0],[.34,.38],[.05,.67],[0,.68]],9)
     }
   })
   at.hit(s*6.02,4.86,.32,10.56,3.63)
   at.hit(s*4.19,-3.49,.83,1.99,17.2)
   for(const z of [6,-4,-12])at.lamp(s*3.16,.03,z,0xffecbc,6.8)
 }
 at.draw(k=>{
   for(let i=0;i<14;i++)for(let j=0;j<20;j++){
      const x=(i-6.5)*1.368,z=(j-9.5)*1.418
      k.box('plain',(i+j)%2?0xded4b5:0x826d5c,x,.017,z,1.354,.026,1.402)
   }
   for(const y of [4.16,12.5,14.27,17.1])k.box('ashlar',chalk,0,y,-13.99,19.36,.24,.47)
   k.box('ashlar',sand,0,5.49,-13.97,6.65,6.82,.31)
   k.box('ashlar',chalk,0,5.86,-13.79,6.2,6.06,.27)
   disc(k,'metal',bronze,0,8.92,-13.54,2.71)
   disc(k,'metal',green,0,8.92,-13.38,2.46)
   circle(8,a=>k.at(0,8.92,-13.21,0,()=>k.box('metal',brass,0,.28,0,.1,2.04,.11),0,a))
   for(let i=0;i<3;i++)k.at(0,8.92,-13.16,0,()=>ring(k,'metal',brass,0,0,0,2.12-i*.65,.062),PI/2)
   k.sign(0,3.31,-13.85,5.62,1.09,'EXAMINATION HALL','CONTINENTAL MAGIC ASSOCIATION',0xfee098)
   arch(k,0,6.38,-13.16,3.71,.43,.89,chalk,21)
   for(let i=0;i<5;i++)k.box('ashlar',chalk,0,17.24,i*5.7-11.2,18.87,.51,.71,{base:true})
 })
}
export function association(p,bridge){
 const land=p.site(0,0)
 bridge(land.at(0,50),8)
 const terrace=land.at(0,-22)
 terrace.block('rubble',sand,0,-.43,0,76,2.53,37.3).deck=true
 for(let i=0;i<11;i++){
   terrace.block('ashlar',chalk,0,-.15,18.97+.64*i,19.5,2.07-i*.176,.657).deck=true
 }
 const at=terrace.at(0,0,2.1)
 wings(at)
 portico(at)
 spire(at)
 interior(at)
 pavement(land,0,3.87,108,17.92,0xdac6aa,.018)
 for(const d of sides){
   for(let j=0;j<4;j++){
     const gate=land.at(d*(11.44+j*7.65),1.27)
     gate.disk(0,0,.48,7.22)
     gate.draw(k=>{
       column(k,0,0,0,.49,7.21,sand)
       k.lathe('metal',brass,0,7.17,0,[[.7,0],[.72,.31],[.22,.52],[0,.91]],8)
     })
   }
   lantern(land,6.44*d,7.83)
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){
     const x=d*(47.61+j*14.13),z=-1.91-14.33*i
     const block=land.at(x,z,0,d*(j===1?PI/2:-PI/2))
     townHouse(block,{w:13.37,d:10.42,levels:2+i%2,wall:i%2?0xe8c99c:0xe9daca,frame:j===2?timber:null,roof:[0x64818a,0x546986,0xa17d61,0x436472,0xa94b38][i],shutters:i%2?lead:false,balcony:i===2})
   }
   for(let j=0;j<8;j++){
     const x=d*(10+j*9.6)
     land.tree(x,12,j%2?'oak':'willow',1.13)
     p.meadow(x,11,7.71,5.4,155,[0xcad4f1,0xfbedce],1.13)
   }
 }
}
