import {hipRoof} from '../../streetscape.js'
import {wards} from './capital.js'
import {PI,sides,iron,brass,timber,ivory,casement,arch,shop,spire,column,circle,lantern,pavement,disc,banner} from '../../province-craft.js'
const ash=0xbbb6a7,tile=0xb64f31,slate=0x3a5672,violet=0x5d5176
export function belfry(site,r,h,roof=tile,wall=ash){
 site.disk(0,0,r,h)
 site.disk(0,0,r*1.14,h,h-6.54)
 const cap=site.disk(0,0,1.37*r,h+r*2.57,h-.19)
 cap.roof=(u,v)=>{
   const d=Math.hypot(u,v)/(1.21*r)
   // Interpolate along the same three spans used by the slate spire.
   const stem=2.57*r
   if(d<.37)return site.y+h+stem*(1-.43*d/.37)
   if(d<.8)return site.y+h+stem*(.57-.39*(d-.37)/.43)
   return site.y+h+.29+(.18*stem-.29)*Math.max(0,(1.13-d)/.33)
 }
 site.draw(k=>{
   k.lathe('rubble',wall,0,-.2,0,[[r*1.16,0],[r,1.21],[r,h-7],[r*1.12,h-6.45],[r*1.12,h-1.08],[r*1.24,h-.85],[r*1.24,h],[0,h]],16)
   circle(8,a=>k.at(0,0,0,a,()=>{
     k.box('plain',iron,0,h-5.74,1.095*r,r*.31,3.71,.13)
     k.box('timber',timber,0,h-5.74,1.095*r+.09,.09,3.71,.12)
     for(let i=0;i<4;i++)k.box('timber',timber,0,h-5.2+.87*i,1.095*r+.086,r*.31,.11,.19)
     arch(k,0,h-2.08,1.11*r,r*.16,.18,.19,ivory,7)
   }))
   spire(k,0,h,0,r*1.21,2.57*r,roof)
 })
}

export function bridge(site,segments,snow=false){
 const span=segments*10,white=snow?0xf2f7fd:0xcfc7b4
 const road=site.block('paving',white,0,-.63,0,10,.67,span)
 road.deck=true
 for(const d of sides){
   const parapet=site.block('rubble',ash,d*4.89,0,0,.56,1.09,span)
   parapet.top+=.14
   site.draw(k=>k.box('ashlar',white,4.89*d,1.07,0,.73,.16,span+.04))
 }
 for(let j=0;j<=segments;j++){
   const z=-span/2+j*10
   site.block('rubble',ash,0,-11,z,9.75,10.4,1.9)
   for(const d of sides){
    const pier=site.at(d*4.78,z)
    pier.draw(k=>{
     k.box('ashlar',white,0,.02,0,.97,1.43,.97)
     k.lathe('ashlar',white,0,1.44,0,[[.54,0],[.54,.16],[.1,.35],[0,.43]],8)
     if(j!==segments)k.at(d*.03,-4.63,5,d*PI/2,()=>arch(k,0,0,0,3.6,.63,.54,ivory,15))
    })
    if(j%2===1)lantern(site,d*4.02,z,3.89)
   }
 }
}

function district(centre,rows,palette,depth=3){
 for(const s of sides)for(let j=0;j<rows;j++)for(let i=0;i<depth;i++){
   const x=s*(17+14*i+Math.cos(j+.73*i)),z=1.45+j*11.44+(i%2)*4
   const age=(j*3+(s>0?1:0)+i*2)%5
   shop(centre.at(x,z,0,-s*PI/2),{w:10.87,d:10.22,levels:2+(age%2)+(i>1?1:0),wood:true,wall:[ivory,0xd9a978,0xd4b696,0xdfccb2,0xdeb49e][age],
       roof:palette[age%palette.length],sign:i?null:['Bellmaker','Pilgrim Inn','Alchemy','Flower Press','Blue Fir'][age],large:i===0,
       awning:i?0:age%2?0x648647:0xae3642})
 }
}
export function royal(p){
 const town=p.site(0,256)
 const court=town.at(0,-34)
 const keep=town.at(0,-60)
 bridge(town.at(0,43),8)
 pavement(court,0,12,86,64,0xc6b49d)
 district(court,3,[tile,0x8d483b,0xd4764a],2)
 wards(town,belfry)
 for(const d of sides){
    belfry(town.at(d*9,1),4.5,17.84,slate)
    town.block('ashlar',ash,d*30,0,1,36,7.27,3.7)
    town.draw(k=>k.crenels('ashlar',ash,d*30,7.24,1,36,3.7))
    banner(town,d*4.24,4,5.91,0x5a2849)
    for(let i=0;i<3;i++)lantern(town,d*7.58,-8-i*9,3.49)
    for(let i=0;i<3;i++)belfry(keep.at(d*(6+i*9),-i*5),3.5+i*.44,30+i*5,slate,0xd3ccbd)
    hipRoof(keep.at(15*d,0),22,12,19.44,9.81,slate)
    keep.block('ashlar',ivory,d*15,-.12,0,22,19.44,12)
    keep.draw(k=>{
 
      for(let col=0;col<6;col++)for(let i=0;i<3;i++)casement(k,d*(6.11+3.39*col),2+i*5.32,6,1.69,3,ash)
    })
 }
 town.block('ashlar',ash,0,7.1,1,10,3.06,4.13)
 town.draw(k=>{
    k.crenels('ashlar',ash,0,10.16,1,10,4.13)
    arch(k,0,3.12,3.23,4.12,.67,.56)
    disc(k,'metal',brass,0,9.13,3.13,.73)
 })
 keep.block('ashlar',ivory,0,8,0,8,22,12)
 hipRoof(keep,9,14,30,10.5,slate)
 keep.draw(k=>{
   arch(k,0,4,6.12,4,.69,.83)
  
   disc(k,'metal',brass,0,18,6,3.9)
   disc(k,'glass',violet,0,18,6.16,3.61)
   circle(16,a=>k.at(0,18,6.34,0,()=>k.box('metal',ivory,0,.17,0,.119,3.39,.12),0,a))
 })
 const well=court.at(0,-2)
 well.disk(0,0,3.07,1.08)
 well.draw(k=>{
   k.lathe('ashlar',ash,0,.05,0,[[3.2,0],[3.1,.21],[2.97,.71],[3.14,.87],[2.72,.87],[2.72,.6],[0,.6]],20)
   k.lathe('daylight',0x4bb6ce,0,.75,0,[[2.75,0],[0,0]],20)
   column(k,0,.59,0,.46,3)
   k.lathe('metal',0x6b8f82,0,3.29,0,[[.37,0],[1.76,.45],[1.87,.61],[0,.61]],18)
 })
 for(const s of sides)for(let j=0;j<3;j++)town.tree(s*(14+j*12),9.7,'blush',1.19)
}
