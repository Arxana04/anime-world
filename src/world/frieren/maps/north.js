import {PI,sides,iron,ivory,brass,timber,arch,disc,lantern,beam,banner,casement} from '../../province-craft.js'
import {hipRoof} from '../../streetscape.js'
import {chalet} from './lodge.js'
const stone=0xbeb3a2,snow=0xf0f6ff
function curtain(site,w){
 site.block('ashlar',stone,0,-.48,0,w,8.3,2.85)
 site.block('ashlar',snow,0,7.82,0,w,.2,3.02).deck=true
 for(const s of sides)site.hit(0,s*1.31,w,.41,9.13,7.86)
 site.draw(k=>{
   k.box('rubble',0x83776e,0,-.53,0,w,2.23,3)
   for(const s of sides){
     k.box('ashlar',stone,0,7.88,s*1.31,w,.73,.42)
     const n=Math.round(w/2.1)
     for(let j=0;j<n;j++){
       const x=(j-(n-1)/2)*w/n
       k.box('ashlar',stone,x,8.61,s*1.31,.89,.78,.47)
       k.box('plaster',snow,x,9.37,s*1.31,.94,.093,.54)
     }
   }
 })
}
function square(at){
 at.block('ashlar',stone,0,-.4,0,7.8,12.55,7.8)
 at.block('timber',timber,0,12.09,0,8.78,4.63,8.78)
 hipRoof(at,9.5,9.5,16.72,6.83,snow,.37,'plaster')
 at.draw(k=>{
   for(let j=0;j<4;j++)k.at(0,0,0,j*PI/2,()=>{
     for(let i=-1;i<=1;i++){
       k.box('timber',0x563529,2.61*i,12.12,4.41,.35,4.54,.33)
       casement(k,2.61*i,13.23,4.48,1.48,2.14,0xaf8459)
       beam(k,'timber',timber,[i*2.6,10.73,3.84],[i*2.6,12.26,4.57],.31)
     }
     k.box('timber',0x724b34,0,16.18,4.4,9.1,.42,.4)
     k.box('plain',iron,0,6.29,3.91,.38,2,.12)
   })
 })
}
function gate(at){
 for(const s of sides){
   at.block('ashlar',stone,6.94*s,-.39,0,5.88,12.86,6.76)
   at.block('rubble',0x8a8072,6.94*s,-.49,0,6.19,2.58,7.01)
   lantern(at,s*5.86,4.35,3.87)
   banner(at,s*7.46,7.34,4.06,0x46547b)
 }
 at.block('ashlar',stone,0,7.69,0,8.11,4.78,6.76)
 at.block('timber',0x865330,0,12.46,0,20.76,4.21,7.83)
 hipRoof(at,21.83,8.94,16.67,4.53,snow,.49,'plaster')
 at.draw(k=>{
   for(const s of sides)k.at(0,0,3.4*s,s===1?0:PI,()=>{
      arch(k,0,3.74,.03,4.01,.55,.72,ivory,19)
      disc(k,'metal',brass,0,10.43,.04,1.03)
      disc(k,'timber',timber,0,10.43,.19,.79)
      k.at(0,10.43,.33,0,()=>k.box('metal',brass,0,-.32,0,.64,.64,.093),0,PI/4)
      for(let j=-4;j<=4;j++){
        casement(k,j*2.21,13.56,.57,1.01,1.58,0x43332e)
        beam(k,'timber',timber,[j*2.2,11.77,0],[j*2.2,12.71,.86],.22)
      }
      for(const d of sides){
         k.box('plain',iron,d*6.87,8.32,.027,.41,2.05,.079)
         k.box('ashlar',ivory,d*6.99,3.53,.06,6.36,.23,.28)
      }
   })
 })
 // Leave the path under the lintel open to the river on both sides.
 at.hit(0,0,8.15,6.82,7.79,3.74).soffit=(u)=>at.y+3.74+Math.sqrt(Math.max(0,16-u*u))
}

export function north(p,bridge,belfry){
 const town=p.site(-256,-256,2)
 bridge(town.at(0,38),6,true)
 gate(town.at(0,5))
 for(const s of sides){
   curtain(town.at(s*30,5),41.45)
   curtain(town.at(s*50,-19,0,PI/2),48)
   square(town.at(50*s,5))
   belfry(town.at(50*s,-39.8),4.57,19.75,snow)
   belfry(town.at(22.58*s,5),3.76,14.21,0x665146)
   for(const i of [0,1]){
      const x=s*(10.51+1.35*i),z=-6.18-i*14.48
      chalet(town.at(x,z,0,-s*PI/2),{shade:i?0x734c34:0x89603d,label:i?undefined:s>0?'Healer':'Bread'})
      lantern(town,s*3.56,z+4.91)
      for(let j=0;j<2;j++){
         const u=s*(25.61+14.62*j)
         chalet(town.at(u,z,0,i?0:PI),{shade:j?0x975f3e:0x654635})
         town.tree(u-6.62*s,z+6.57,'fir',1.03)
      }
   }
   for(let i=0;i<4;i++)town.tree(s*(10.31+8.74*i),-34.91,'fir',1.34+i*.31)
   for(let i=0;i<7;i++){
     const x=s*(15+7.61*i)
     const bank=p.site(town.x+x,-242.48)
     bank.tree(0,0,'fir',.94+.61*p.rand())
   }
 }
 chalet(town.at(0,-24),{door:true,label:'Northern Inn'})
 for(const s of sides)lantern(town,3.85*s,-16,2.63)
 curtain(town.at(0,-41),100)
}
