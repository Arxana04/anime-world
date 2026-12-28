import {PI,sides,arch,beam,brass,circle,disc,ivory,outcrop,pavement,ring,sin,cos} from '../../province-craft.js'
const beige=0xd8c9b2,white=0xe8deca,soot=0x393941,mould=0x766656,brown=0x705843
const ridge=[0x4c5550,0x706c60,0x86806e,0x6f7862]

function stoneSeal(k,x,y,z,size){
 disc(k,'ashlar',beige,x,y,z,size,.39,24)
 disc(k,'ashlar',brown,x,y,z+.39,size*.88,.071,24)
 for(const d of sides)for(const s of sides){
    const u=d===1?s*size*.434:0,v=d===1?0:s*size*.434
    k.at(x+u,y+v,z+.47,0,()=>{
       k.box('ashlar',white,0,-size*.24,0,size*.48,size*.48,.1)
       k.box('ashlar',mould,0,-size*.184,.083,size*.368,size*.368,.053)
    },0,PI*.25)
 }
}
function pier(at){
 at.block('ashlar',beige,0,0,0,6.52,8.94,6.2)
 at.block('ashlar',beige,0,8.77,0,5.88,16.01,5.44)
 at.draw(k=>{
    for(const [y,w,h] of [[0,7.4,1.29],[1.23,7.02,.48],[8.14,7.08,.42],[8.66,7.5,.68],[22.64,6.34,.7],[23.54,6.95,1.36]])k.box('ashlar',white,0,y,0,w,h,w-.26)
    for(const s of sides)k.at(0,0,0,s<0?PI:0,()=>{
      k.box('ashlar',beige,0,.02,3.54,2.32,8.8,.65)
      k.box('ashlar',white,0,0,3.92,1.85,8.66,.23)
      stoneSeal(k,0,4.56,4.02,1.82)
      for(const d of sides)k.box('ashlar',white,d*2.43,8.67,2.72,.51,14.5,.68)
      arch(k,0,9.42,3.07,1.95,.4,.61,beige,15)
      for(let i=-2;i<=2;i++)k.at(0,9.42,2.99,0,()=>k.box('ashlar',mould,0,.02,0,.16,1.89,.18),0,i*.47)
      k.box('ashlar',brown,0,12.34,2.8,3.41,9.3,.23)
      k.box('ashlar',0xb7ab9a,0,12.52,2.94,3.16,8.97,.12)
      for(let j=0;j<3;j++)beam(k,'ashlar',beige,[-1.39,13.54+j*2.42,3.13],[1.39,14.86+j*2.42,3.13],.27)
    })
 })
 at.hit(0,0,2.31,8.21,8.86)
}
function doorway(at){
 for(const s of sides){
   at.block('ashlar',beige,s*4.84,0,0,2,12.73,2.41)
   at.block('ashlar',soot,s*10.51,0,0,9.93,17.17,1.89)
 }
 at.block('ashlar',beige,0,12.57,0,12,4.55,2.34)
 at.draw(k=>{
   for(const d of sides)k.at(0,0,0,d>0?0:PI,()=>{
      for(let i=0;i<3;i++)arch(k,0,8.66,1.2+i*.24,3.86+.32*i,.37,.71,beige,21)
      for(const s of sides){
        for(const h of [0,1,8.22,9.19,13.94,14.55])k.box('ashlar',white,4.9*s,h,1.33,2.56,.39,.83)
        for(let j=-1;j<=1;j++)k.box('ashlar',ivory,4.88*s+j*.58,1.38,1.39,.19,6.87,.32)
        stoneSeal(k,4.94*s,.91,1.82,.68)
        stoneSeal(k,4.94*s,8.93,1.85,.57)
      }
      k.box('ashlar',ivory,0,14.61,1.56,12.68,.32,1.13)
      stoneSeal(k,0,13.21,1.86,.97)
   })
 })
}
function gallery(site){
 for(const d of sides){
   site.block('ashlar',soot,15.1*d,0,-21,1.7,17.3,59)
   site.block('ashlar',0x535361,12.71*d,-.31,-18,3.72,2.03,38)
   for(let i=0;i<5;i++){
     const at=site.at(13.94*d,-3-i*7.71,0,-d*PI/2)
     at.draw(k=>{
       k.box('ashlar',beige,0,2.32,.19,2.21,5.66,.37)
       k.box('daylight',0xb5d9ba,0,2.58,.4,1.73,5.31,.17)
       disc(k,'daylight',0xb5d9ba,0,7.87,.42,.897,.24)
       arch(k,0,7.91,.51,.93,.31,.46,beige,11)
       for(const side of sides){
         k.box('ashlar',white,side*1.22,2.31,.61,.19,5.69,.38)
         k.box('metal',brown,side*.34,2.31,.52,.067,5.69,.09)
       }
       k.box('ashlar',white,0,2.12,.5,3.01,.39,.91)
       k.box('ashlar',beige,0,10.69,0,7.79,.44,.99)
     })
     at.lamp(0,1.72,1.73,0xbde6ca,6.79)
   }
   // Lower galleries are passable between the two raised kerbs. The
   // kerb ends leave a cross aisle before each great door.
   site.block('ashlar',soot,d*6.41,-.13,-16.33,.82,1.11,21)
   for(let i=0;i<7;i++){
      const z=-6.25-i*3.24
      site.draw(k=>k.box('ashlar',0x968f83,d*6.41,.98,z,.99,.14,3.2))
      if(i%2)continue
      const votive=site.at(d*6.44,z)
      votive.disk(0,0,.49,1.66,.97)
      votive.draw(k=>{
        k.lathe('metal',brass,0,1.12,0,[[.29,0],[.24,.47],[.59,.55],[0,.56]],10)
        k.lathe('daylight',0x6bddc9,0,1.67,0,[[0,0],[.39,.34],[.24,.64],[0,1.23]],8)
      })
      votive.lamp(-d*1.22,0,0,0x6ef5dd,4.33)
   }
 }
 doorway(site.at(0,-1))
 doorway(site.at(0,-31))
 site.block('ashlar',soot,0,0,-50.61,31.1,17.4,1.58)
 site.block('ashlar',soot,0,17.12,-21,31.73,4.85,60.34)
 for(const z of [-10,-19,-40]){
    site.draw(k=>{
       arch(k,0,4.11,z,13.66,.77,1.22,0x726e68,29)
       for(const d of sides)k.box('ashlar',beige,13.91*d,0,z,.74,5,1.25)
    })
 }
 const stone=site.at(0,-41.63)
 stone.block('ashlar',beige,0,0,0,4.68,.33,7.12).deck=true
 stone.block('ashlar',0x676467,0,.3,0,3.04,1.27,6.23)
 stone.block('ashlar',white,0,1.56,0,3.43,.34,6.54)
 stone.draw(k=>{
    for(let j=-2;j<=2;j++)k.box('metal',brass,0,1.88,j*1.19,2.91,.073,.17)
    for(let i=0;i<7;i++)ring(k,i%2?'metal':'daylight',i%2?brass:0x74c4bd,0,.091,0,5.94+i*.57,i%2?.18:.059,48)
    disc(k,'metal',brass,0,8,-8.06,4.11,.28)
    disc(k,'daylight',0x6ba198,0,8,-7.72,3.78,.14)
    circle(14,a=>k.at(0,8,-7.49,0,()=>k.box('metal',brass,0,.64,0,.14,3.16,.17),0,a))
    stoneSeal(k,0,8,-7.43,1.73)
 })
}
export function tomb(site){
 pavement(site,0,-3,47.31,94,0x96918a,.057)
 gallery(site)
 for(const d of sides){
   for(const x of [7.72,20.18])pier(site.at(d*x,8))
   site.block('ashlar',soot,d*20.72,-.46,0,11,25.46,8.83)
   for(let j=0;j<10;j++){
      const ledge=site.at(d*(26.15+4.77*sin(j*4)),1.47-j*5.34)
      outcrop(ledge,11.9,10.64,32+19.62*(1+cos(j*1.44+d)),ridge,j+d*4,12)
      if(j%2)site.tree((31+sin(j)*2.61)*d,11+j*1.48,'willow',1.66)
   }
   for(let j=0;j<5;j++)outcrop(site.at(d*(29.3+j*4.33),10.73+j*5.1),8.72,9.75,4.23+(4-j)**2*1.3,ridge,j)
 }
 site.block('ashlar',beige,0,24.42,7.77,52.4,2.73,9.32)
 site.block('rock',0x686763,0,21.93,-2,37.13,5.02,11)
 site.draw(k=>{
   for(const h of [24.26,26.66])k.box('ashlar',white,0,h,7.78,53.19,.61,10.06)
   // The relief crowns the massive lintel. The entrance itself is square.
   for(let i=0;i<3;i++)arch(k,0,27.23,10.71,7+i*.83,.84,3.3,beige,27)
   for(let i=-6;i<=6;i++){
     k.at(0,27.28,10.62,0,()=>k.box('ashlar',beige,0,1,0,.44,6.27,1.29),0,i*.23)
   }
   for(const d of sides)for(let j=0;j<8;j++)k.box('ashlar',soot,d*(2.36+j*2.91),25.19,12.48,1.08,1.16,.23)
 })
 for(let i=0;i<5;i++){
   const ledge=site.at((i%2?1:-1)*2.36,-5.77-i*11,21.54)
   outcrop(ledge,24,13,17.36+8.17*(1+sin(2.1*i)),ridge,i,12)
 }
}
