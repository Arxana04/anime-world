import {hipRoof} from '../../streetscape.js'
import {citadel} from './sanctuaries.js'
import {streetBed} from './planting.js'
import {basilica,caravan,foundryRoad} from './districts.js'
import {arch,banner,brass,casement,column,disc,iron,ivory,lantern,pavement,shop,sides,spire,PI,ring,circle} from '../../province-craft.js'
const violet=0x544780
function watch(site,h,r,wall,roof){
 const tower=site.disk(0,0,r,h)
 tower.roof=(x,z)=>site.y+h+Math.max(0,r-Math.hypot(x,z))*1.86
 site.draw(k=>{
  k.lathe('ashlar',wall,0,0,0,[[r*1.14,0],[r,2.34],[r,h-6],[r*1.16,h-5.5],[r*1.16,h-1],[r*1.24,h-.77],[r*1.24,h],[0,h]],16)
  circle(8,a=>k.at(0,0,0,a,()=>{
    casement(k,0,h-4.85,1.16*r,.95,2.85,0x697177)
    arch(k,0,h-1.96,1.17*r,.53,.17,.23,ivory,7)
  }))
  spire(k,0,h,0,r*1.23,r*1.86,roof)
 })
}
export function foundry(site){
 const c=0x877364
 foundryRoad(site)
 pavement(site,0,0,57,74,0x817d76)
 for(const s of sides){
  site.block('rubble',c,22*s,0,-10,34,29,13)
  site.block('metal',iron,8*s,0,-4,5.5,27,3.7)
  site.draw(k=>{
    for(let j=0;j<5;j++){
      k.box('metal',brass,8*s,3+j*4.61,-2.06,5.73,.38,.44)
      k.box('metal',brass,(16+j*4)*s,0,-3.38,.52,25,.33)
    }
    for(let j=0;j<3;j++)disc(k,'metal',0x996f47,(16+7.6*j)*s,17,-3.29,3.1,.51,10)
  })
  for(let j=0;j<3;j++){
    const forge=site.at(s*13,7+j*8)
    forge.block('brick',0x8d5943,0,0,0,5.04,2.5,5)
    forge.draw(k=>{
      k.lathe('metal',iron,0,2.43,0,[[2.51,0],[2.26,.64],[.91,2.48],[.88,8.16],[1.01,8.51],[0,8.54]],10)
      k.at(-s*2.51,0,0,-s*PI/2,()=>{
        k.box('glass',0xff7a2b,0,.24,0,2.48,1.84,.1)
        for(const a of [-1,-.5,0,.5,1])k.box('metal',iron,a,.2,.14,.11,1.91,.11)
      })
    })
    forge.lamp(-s*2.67,0,0,0xff7233)
  }
 }
 site.block('metal',iron,0,12,-10,10,17,13)
 site.draw(k=>{
   k.sign(0,14.75,-3.41,9,2.01,'DWARGON','ROYAL FOUNDRY',brass)
   for(let i=0;i<10;i++)k.box('metal',brass,0,13.07+i*1.42,-3.39,.72,.16,.14)
 })
}
export function stronghold(site,holy=false){
 const roof=holy?violet:0x87465b,wall=holy?0xebe0dc:0xeae3d4,bunting=holy?0x8a63a2:0xb12a33
 basilica(site,holy)
 const h=holy?35:19
 for(const s of sides){
   if(!holy){
     const g=site.at(s*10,-13)
     g.block('ashlar',wall,0,0,0,8.07,h,8.31)
     hipRoof(g,8.32,8.66,h,3.17,0xcda050)
     g.draw(k=>{
       for(const v of [2,10.3,18.27])k.box('metal',brass,0,v,0,8.21,.24,8.52)
       for(let j=-1;j<=1;j++)for(const y of [4,12.19])casement(k,2.16*j,y,4.19,.89,4.56,iron)
     })
   }else watch(site.at(s*10,-13),h,4.58,wall,roof)
   watch(site.at(s*34,-17),h*.68,4.32,wall,roof)
   site.block('ashlar',wall,s*22,0,-17,23,11.23,5.35)
   site.block('ashlar',wall,s*5.2,0,-12,3.95,18,7)
   site.draw(k=>{
     k.crenels('ashlar',wall,s*22,11.23,-17,23,5.35)
     for(let j=0;j<6;j++){
       casement(k,s*(14.8+2.81*j),4,-14.3,1.07,4.3,iron)
       arch(k,s*(14.8+2.81*j),8.3,-14.2,.61,.19,.45)
     }
   })
   for(let j=0;j<4;j++){
     banner(site,5*s,2+j*11,6.35,bunting)
     lantern(site,7*s,5+j*11,3.56)
     if(holy){
       const aisle=site.at(s*15,1+j*10)
       aisle.disk(0,0,.8,10)
       aisle.draw(k=>column(k,0,0,0,.78,10))
       aisle.tree(s*6,0,'blush',.95)
     }else shop(site.at(s*18,5+j*11,0,-s*PI/2),{roof,wood:true,wall:0xe6ca9e,w:10.61,levels:2+j%2})
   }
 }
 site.block('ashlar',wall,0,9.32,-12,7,9.62,7)
 site.draw(k=>{
   arch(k,0,6,-8.44,3.33,.84,.79,ivory)
   disc(k,'metal',brass,0,14,-8.47,3.8)
   disc(k,'glass',bunting,0,14,-8.29,3.51,.14,16)
   circle(12,a=>k.at(0,14,-8.07,0,()=>k.box('metal',ivory,0,.14,0,.12,3.31,.09),0,a))

   if(holy)for(const s of sides)k.box('ashlar',ivory,s*15,9.93,16,2.31,.71,34,{base:true})
 })
 hipRoof(site.at(0,-12),15,8,18.89,holy?12:2.1,roof)
 pavement(site,0,6,39,65,holy?0xcac3c3:0xb19c81)
}
export function emporium(site){
 citadel(site)
 const ochre=0xd8984d
 for(const s of sides){
   for(let i=0;i<3;i++){
     const portico=site.at(s*(9+i*3),i*11-10)
     portico.disk(0,0,1.23,13)
     portico.draw(k=>{
       column(k,0,0,0,1.13,13,ochre)
       k.box('ashlar',0x9b5731,0,13,0,4.22,1.4,4.22)
       k.hip('tile',0xb74631,0,14.41,0,4.7,4.7,4)
     })
     // Between the colonnade and the shop fronts at 22.095 m.
     const bed=site.at(s*17.24,[-2,6.5,19.6][i])
     bed.tree(0,0,'amber',.86)
     streetBed(bed,i+1)
   }
   for(let i=0;i<3;i++)site.block('ashlar',i%2?0xb16d43:ochre,s*19,i*4.01,-21,29-5*i,4.11,22-4*i)
 }
 site.block('ashlar',ochre,0,9.25,-21,13,3,14)
 site.draw(k=>{

  disc(k,'metal',brass,0,12.5,-12.53,2.84)
  for(let i=0;i<5;i++)ring(k,'metal',0xe69948,0,.031,4,4+i,.19,8)
 })
 hipRoof(site.at(0,-21),38,16,12.27,9,0x993624,.4,'tile')
 pavement(site,0,0,53,53,0xe0b677)
}
export function trade(site){
 caravan(site)
 for(const d of sides){
   for(let j=0;j<4;j++){
     shop(site.at(d*16,j*12-14,0,-d*PI/2),{w:11.8,wood:true,wall:[0xe6ba8e,0xf6dfac,0xb8c5ca,0xc78258][j],roof:j%2?0x395575:0xbd4a3d,sign:['Caravan Inn','Potions','Grape Press','Trades Guild'][j],awning:j%2?0xa7344d:0x256d71})
     lantern(site,d*9,j*12-12)
   }
   watch(site.at(16*d,-25),13,3,0xcfab85,0x60506b)
 }
 shop(site.at(0,-26),{w:22,d:12,levels:3,roof:0x714450,large:true,wood:true,sign:'Blumund Exchange'})
 pavement(site,0,0,28,61)
}
