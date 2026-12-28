import {beam,ivory,iron,brass,sides,PI,disc,casement,shop,ring,circle,banner,lantern,pavement,counter,shelves} from '../../province-craft.js'

import {vessel} from '../../harbour.js'
import {townHouse} from '../../streetscape.js'

const snow=0xe7edf3,basalt=0x535968,navy=0x253453
export function briggs(site){
 const pass=site.at(0,-14)
 for(const s of sides){
   const wing=pass.at(42*s,0)
   wing.block('ashlar',0x757f87,0,-.28,0,70,32.3,17)
   wing.block('metal',basalt,0,32,0,72,2.32,19).deck=true
   wing.draw(k=>{
     k.box('plaster',snow,0,33.8,0,72.08,.542,19.09)
     for(let j=-31;j<33;j+=5.8){
       k.box('rubble',basalt,j,0,9,1.04,32,1.5)
       k.box('plaster',snow,j,24,10,1.18,.44,1.06,{base:true})
       for(const y of [12,24.5,28.5])k.box('plain',iron,j+2.5,y,8.51,2.9,.74,.22)
     }
   })
   for(const offset of [15,56]){
     const turret=pass.at(s*offset,7)
     turret.disk(0,0,7.83,41.21)
     turret.draw(k=>{
       k.lathe('ashlar',0x606b78,0,0,0,[[8,0],[7.6,5],[6.2,31],[7.38,32],[7.55,33],[7.55,38],[7.95,39],[7.95,40.5],[0,40.5]],16)
       k.lathe('plaster',snow,0,40.5,0,[[8.1,0],[7.5,.63],[0,.74]],16)
       circle(16,a=>k.at(0,0,0,a,()=>k.box('plain',iron,0,35,7.43,2.27,1.29,.14)))
       k.at(0,35.5,6,0,()=>k.lathe('metal',iron,0,0,0,[[.93,0],[.67,9],[.86,9.2],[.86,10.6],[0,10.6]],12),1.49)
     })
   }
   for(let j=0;j<5;j++){
     site.tree(s*(29+j*4),12+j*8,'pine',1.3)
     lantern(site,s*8,j*12)
   }
   banner(site,s*7,5,8,navy)
 }
 pass.block('metal',basalt,0,12,0,14,21,17)
 pass.draw(k=>{
   for(let i=0;i<6;i++)k.box('metal',iron,0,12+i*1.28,8.64,14,.52,.53)
   k.sign(0,22,8.58,12,2.77,'FORT BRIGGS','NORTHERN DEFENCE • 01',0xe4bd6e)
   for(const d of sides)k.box('metal',0xffb342,d*6.82,0,8.56,.31,12,.4)
 })
 pavement(site,0,0,14,113,0xbec8d3)
}

export function laboratory(site){
 const bunker=site.at(0,-8)
 pavement(bunker,0,8,52,48,0x817f83)
 bunker.block('brick',0x865852,0,0,-13,35,12,.91)
 bunker.block('metal',basalt,0,10,0,36,.61,27)
 for(const d of sides){
   bunker.block('brick',0x845b56,d*17,0,0,1,10,26)
   bunker.block('brick',0x825753,d*10.2,0,13,14.6,10,.91)
   for(let i=0;i<4;i++){
     const x=d*(7+2.66*i)
     bunker.draw(k=>casement(k,x,5.55,13.51,1.49,2.77,basalt))
   }
   for(const v of [-8,-2,4,10]){
     const vial=bunker.at(d*11.6,v)
     vial.disk(0,0,1.87,7.6)
     vial.draw(k=>{
       k.lathe('metal',iron,0,0,0,[[2.1,0],[2.1,.4],[1.8,.61],[1.65,6.9],[1.94,7.2],[1.94,7.6],[0,7.6]],16)
       k.lathe('glass',0x57a8ac,0,.61,0,[[1.83,0],[1.83,6.36]],16)
       for(const h of [1.3,3.8,5.4])k.lathe('metal',brass,0,h,0,[[1.87,0],[1.87,.13]],16)
       k.lathe('metal',iron,0,7.48,0,[[.41,0],[.41,2.55]],8)
     })
     vial.draw(k=>{
        circle(6,a=>k.at(0,0,0,a,()=>{
          k.box('metal',iron,0,.37,1.84,.11,6.82,.18)
          k.box('metal',brass,0,.85,1.953,.065,.27,.067)
        }))
        k.at(0,0,0,-d*PI/2,()=>{
          disc(k,'metal',iron,0,2.02,1.83,.36,.21)
          disc(k,'plain',ivory,0,2.02,2.04,.29,.017)
          beam(k,'metal',0x982b27,[0,2.02,2.08],[.12*d,2.2,2.08],.029)
          for(let i=0;i<6;i++)k.box('metal',brass,.48,2.68+.21*i,1.8,i%2?.09:.2,.046,.054)
        })
     },68)
     vial.lamp(-d*1.93,0,0,0x4eeeff,4.8)
   }
   for(let i=0;i<3;i++)bunker.draw(k=>k.box('metal',iron,d*(4+i*.43),9.3,0,.23,.22,26,{base:true}))
   const stack=bunker.at(22*d,-9)
   stack.disk(0,0,2,24)
   stack.draw(k=>{
     k.lathe('brick',0x8b5142,0,0,0,[[2.35,0],[1.45,22],[1.65,22.25],[1.65,24],[0,24]],16)
     for(const h of [4,11,17]) k.lathe('metal',basalt,0,h,0,[[2.43-h*.04,0],[2.43-h*.04,.31]],16)
   })
   counter(bunker,d*4,-6,4)
   bunker.draw(k=>shelves(k,7*d,-12.25,4,3.62))
   lantern(site,d*5,9)
 }
 bunker.block('metal',iron,0,5,13,5.8,5,.91)
 bunker.draw(k=>{
   k.box('metal',iron,0,6.79,13.5,2,.91,.17)
   k.sign(0,7.23,13.62,1.85,.91,'V','',0xe26a58)
   for(let i=0;i<6;i++)ring(k,'metal',i%2?0xae3236:brass,0,.04,1,2+i*.61,.09,64)
   circle(7,a=>k.at(0,0,1,a,()=>k.box('metal',0x972921,0,.022,3.35,.09,.024,3.84)))
   k.box('metal',iron,0,1,-12.41,8.45,4,.21)
   k.sign(0,3.18,-12.26,7.93,1.32,'RESONANCE CHAMBER','INSTRUMENT BANK   •   V',0x95dfe3)
 })
}
export function gate(site){
 const stone=0x665e64
 for(const s of sides){
    site.block('ashlar',stone,6*s,0,0,1.78,16,3.42)
    site.block('ashlar',0x35323d,2.5*s,0,0,4.92,14.33,2.61)
 }
 site.block('ashlar',stone,0,14.33,0,15.5,2.36,3.82)
 site.draw(k=>{
    for(const s of sides)for(let i=0;i<8;i++){
      k.box('metal',brass,s*6,i*2,1.71,1.81,.063,.23)
      disc(k,'metal',ivory,s*6,i*2+.96,1.72,.3)
    }
    for(let j=0;j<4;j++)k.at(0,8,1.34+j*.025,0,()=>ring(k,'metal',brass,0,0,0,4.52-.76*j,.079,72),PI/2)
    circle(12,a=>k.at(0,8,1.48,0,()=>{k.box('metal',0xa19a92,0,1.33,0,.1,3.01,.065);disc(k,'metal',brass,0,3.88,.063,.24)},0,a))
    disc(k,'daylight',ivory,0,8,1.58,.94)
    for(let r=3;r<16;r+=2)ring(k,'metal',0x938780,0,.041,4,r,.082,72)
 })
 pavement(site,0,0,90,90,0xe3e1dc)
}
export function waterfront(p){
 const site=p.site(-256,256,0)
 for(let j=0;j<5;j++)for(const s of sides){
    shop(site.at(18*s,-38+12*j,0,-s*PI/2),{w:11.6,skin:'brick',wall:j%2?0xb15943:0xac7054,levels:2+j%3,sign:['Tackle','Bakery','Clock repair','The Anchor','Boat club'][j],awning:j%2?0x264466:0x953a31})
    lantern(site,8*s,-36+12*j)
 }
 pavement(site,0,-6,27,55)
 for(const d of sides){
    for(let i=0;i<5;i++){
      const z=-38+12*i
      townHouse(site.at(d*34,z,0,d*PI/2),{w:11.48,d:12.1,wall:i%2?0xa07462:0xc47754,levels:3+i%2,brick:true,roof:basalt,balcony:i%2===0,shutters:navy})
      if(i>2)continue
      townHouse(site.at(d*53,z+8,0,-d*PI/2),{w:11.41,d:11.5,wall:i%2?0xc27863:0xd79162,levels:2+i,brick:true,roof:0x775846,smoke:false})
    }
    for(let j=0;j<4;j++){
      const quay=site.at(d*(16+11.6*j),20)
      quay.block('ashlar',0x736f62,0,-7.1,0,11.61,7.09,7.51).deck=true
      quay.block('ashlar',ivory,0,-.06,3.46,11.6,.28,.51)
      quay.draw(k=>{
        k.box('paving',0xccb799,0,-.11,0,11.59,.146,6.49)
        for(let i=-2;i<3;i++)k.box('metal',iron,i*2.31,.2,3.47,.1,.91,.1)
        k.box('metal',iron,0,1.08,3.47,11.63,.072,.1)
      })
      if(j!==0)lantern(quay,-4*d,1.85)
    }
    const slip=site.at(27*d,36)
    slip.block('timber',0x906244,0,-.41,0,2.8,.46,25).deck=true
    for(let j=0;j<5;j++)for(const a of sides)slip.block('timber',0x655346,1.36*a,-7.25,-12+6*j,.31,8.04,.31)
    vessel(slip.at(d*4.98,5.15,-2),d>0?0x8e3931:0x325f66,d===1)
 }
 site.block('ashlar',ivory,0,-3,17.23,7.3,3.089,3.75).deck=true
 const jetty=site.at(0,37)
 vessel(jetty.at(6.81,9.51,-2),0x24586c,true)
 jetty.block('timber',0x845639,3.29,-.041,9.26,1,.3,2.23).deck=true
 jetty.draw(k=>{
   for(const d of sides){
     beam(k,'timber',0x72533c,[2.89,1,9.26+d*2.91],[5.12,.83,9.51+d*7.45],.055)
     k.lathe('timber',0xa87a44,-2.13,.24,9+d*.63,[[.51,0],[.61,.57],[.52,1.2],[0,1.2]],14)
     for(const j of [.27,.88])k.lathe('metal',iron,-2.13,.24+j,9+d*.63,[[.59,0],[.603,.094]],14)
   }
 })

 jetty.block('timber',0x885b40,0,-.33,0,6,.52,36).deck=true
 for(let i=0;i<7;i++)for(const d of sides){
   jetty.block('timber',0x5b453f,d*2.9,-7,-17+5.8*i,.36,8,.36)
 }
 jetty.draw(k=>{
   for(let i=0;i<36;i++)k.box('timber',0xb58e65,0,.19,-17.5+i,6.08,.065,.976)
 })
}
