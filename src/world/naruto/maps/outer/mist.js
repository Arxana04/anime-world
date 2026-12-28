import {PI,sin,cos,circle,brass,iron,ivory,arch,beam,sides,column,casement,lantern,pavement} from '../../../province-craft.js'
import {vessel} from '../../../harbour.js'
import {smooth,lerp,noise} from '../../../../shared/terrain-math.js'

const ash=0xaaa59a,plaster=0xd6c9b2,rail=0x555e62,tile=0x3c6668,treetop=0x537441
const {abs,max}=Math
export function shore(x,z,bed){
 const distance=max(abs(x-220)-88,-z-307,z+57)
 const town=1-smooth(distance,0,25)
 if(town===0)return bed
 const quay=-146+smooth(abs(x-220),32,86)*(31+noise(x*.08,z*.13)*12)
 return lerp(bed,lerp(3,-7.5,smooth(z-quay,0,18)),town)
}
function shrubs(k,r,y,count){
 circle(count,(a,i)=>{
   const h=1.76+.69*sin(i*3.889)
   const width=r*PI/count*1.51
   k.lathe('rock',i%2?0x49693e:0x6c8c46,r*sin(a),y-.27,r*cos(a),[[width*.72,0],[width,h*.56],[width*.66,h],[0,h+.22]],8)
 })
}
function tower(at,r,h){
 const floors=Math.max(2,Math.floor(h/3.92))
 at.disk(0,0,r,h+.61)
 at.draw(k=>{
   k.lathe('rubble',ash,0,-.51,0,[[r*1.08,0],[r*1.08,2.21],[r,2.62],[r,h-.46],[r+.44,h-.22],[r+.44,h+.61],[0,h+.61]],18)
   k.lathe('plaster',treetop,0,h+.61,0,[[r-.28,0],[0,0]],19)
   for(let i=1;i<floors;i++){
     const y=h*i/floors+.19
     k.lathe('ashlar',plaster,0,y-.72,0,[[r,.01],[r+.13,.05],[r+.13,.33],[r,.49]],18)
     circle(6,a=>k.at(0,y,0,a,()=>{
       k.box('plain',rail,0,0,r-.18,r*.72,1.68,.29)
       for(let j=-1;j<=1;j++)k.box('glass',0x4c6470,j*r*.222,.15,r-.014,r*.181,1.36,.08)
     }))
   }
   shrubs(k,r*.61,h+.79,11)
 })
}
function stacked(at,d){
 for(let j=0;j<4;j++){
   if(j!==3)tower(at.at(d*(39+3.74*sin(j*1.41)),34-j*20.38),6.5,24+13*sin(j*.98+d*.67))
   tower(at.at(d*(61.5+2*sin(j)),38-j*25.3),8.3,33+14*cos(j*1.82-d))
 }
 for(let i=0;i<5;i++){
   const x=d*(6.7+i*13.49)
   tower(at.at(x,-69),5.04,28+9.94*cos(i*1.93))
 }
 for(let j=0;j<3;j++){
   const lane=at.at(d*24.11,43-j*18.24)
   tower(lane,4.76,11.86+3.95*j)
   lane.tree(d*6.19,-5.3,'willow',1.13)
   lane.tree(0,6.1,'oak',.76)
 }
}
function assembly(at){
 const width=19.68
 const grey=0xa7a393
 // The first eighteen metres are open. The drum rests on two stone
 // shoulders, with a second vaulted passage through to the northern portico.
 for(const d of sides){
   at.block('ashlar',grey,d*13.54,-.16,0,11.08,18.56,26)
   at.block('rubble',ash,d*12.6,-.21,13.29,9.64,19.14,1.74)
   at.block('ashlar',plaster,d*7.89,0,12.91,.94,10.12,2.98)
   at.block('ashlar',plaster,d*7.89,0,-12.91,.94,10.12,2.98)
   for(let j=0;j<4;j++){
     const z=10.3-j*6.91
     at.disk(d*6.82,z,.72,12.67)
     at.draw(k=>column(k,d*6.82,0,z,.61,12.81,plaster,12))
   }
   const path=at.at(d*18.34,-7,0,d*PI/2)
   for(let j=0;j<49;j++){
      path.block('paving',ash,0,-.23,30.39-j*.63,6.13,.56+j*.366,.63).deck=true
      for(const s of sides)path.block('ashlar',grey,3.21*s,-.21,30.39-j*.63,.48,1.51+j*.366,.63)
   }
 }
 at.block('ashlar',plaster,0,17.08,0,16.32,2.26,25.82)
 at.disk(0,0,width,27.33,18.16)
 const roof=at.disk(0,0,width+.87,34.59,27.04)
 roof.deck=true
 roof.roof=(u,v)=>{
   const r=Math.hypot(u,v)
   return at.y+34.42+.045*(1-smooth(r,14,14.2))-.24*smooth(r,15.09,16.6)-3.91*Math.max(0,Math.min(1,(r-16.6)/3.91))
 }
 at.draw(k=>{
   for(const s of sides)k.at(0,0,13.67*s,s===1?0:PI,()=>{
     arch(k,0,9.51,0,7.56,.98,1.64,plaster,31)
     arch(k,0,9.51,.79,7.64,.34,.56,ivory,31)
   })
   for(const z of [-10.311,-3.44,3.46,10.31])arch(k,0,12.31,z,6.28,.48,1.83,plaster,19)
   k.lathe('ashlar',plaster,0,18.27,0,[[0,0],[width+.98,0],[width+.98,.87],[width,1.41],[width,7.43],[width+.54,7.64],[width+.54,8.31],[0,8.31]],32)
   k.lathe('timber',rail,0,26.54,0,[[18.77,0],[18.77,3.49],[0,3.49]],32)
   circle(32,(a,j)=>k.at(0,0,0,a,()=>{
     for(const y of [21.4,23.66])k.box('plain',0x3e514f,0,y,19.63,.59,.57,.15)
     k.box('glass',0x33515a,0,26.74,18.74,3.43,2.86,.164)
     for(const d of sides)k.box('timber',0x654936,d*1.67,26.63,18.89,.16,3.21,.22)
     if(j%2===0)k.box('metal',brass,0,19.56,19.64,.73,.21,.22)
   }))
   k.lathe('slate',tile,0,29.71,0,[[0,0],[20.51,0],[20.51,.56],[16.6,4.47],[15.09,4.71],[0,4.71]],36)
   circle(36,a=>k.at(0,0,0,a,()=>beam(k,'slate',0x314853,[0,30.19,20.49],[0,34.26,16.68],.26)))
   // Leave the centre and north/south sight line clear for a rooftop walk.
   k.lathe('paving',0xb0aaa0,0,34.41,0,[[14.2,0],[14,.055],[0,.055]],36)
   for(const d of sides){
     for(let i=0;i<5;i++){
       const a=.7+i*.426, x=11*d*sin(a), z=11*cos(a)
       k.lathe('ashlar',plaster,x,34.445,z,[[1.62,0],[1.9,.28],[1.81,.56],[0,.56]],14)
       k.at(x,35.04,z,0,()=>shrubs(k,.83,0,6))
     }
     for(const v of sides){
       const x=d*4.39,z=v*6.66
       k.box('timber',0x714f43,x,34.86,z,3.54,.18,.83,{base:true})
       for(const s of sides)k.box('ashlar',ash,x+s*1.39,34.44,z,.3,.49,.69)
     }
   }
   for(const s of sides){
     for(let j=0;j<4;j++)k.at(7.81*s,0,9-j*6.11,-s*PI/2,()=>{
       casement(k,0,2.29,0,2.82,5.63,rail,true)
       k.box('metal',brass,0,1.19,.16,3.11,.09,.54)
       k.box('daylight',0x95d5cf,0,8.34,.18,2.64,.43,.28)
     })
   }
 })
 for(const d of sides){
   for(let i=0;i<5;i++){
      const a=.7+i*.426
      at.disk(11*d*sin(a),11*cos(a),1.83,35.005,34.46)
   }
   for(const v of sides)at.hit(d*4.39,v*6.66,3.56,.83,35.04,34.45)
   at.hit(0,d*13.68,16,1.68,18.8,9.51).soffit=(u)=>at.y+9.51+Math.sqrt(max(0,7.56**2-u**2))
   at.hit(0,10.3*d,13.64,1.83,18.7,12.31).soffit=(u)=>at.y+12.31+Math.sqrt(max(0,6.28**2-u**2))
   for(let j=0;j<3;j++)at.lamp(d*6.08,.02,j*8-8,0x83bccc,5.77)
 }
}
function harbour(p){
 const quay=p.site(220,-149,3)
 quay.block('paving',ash,0,-2.31,0,76,2.45,6).deck=true
 for(let j=0;j<31;j++)quay.block('paving',0xafaca2,0,-10,3.36+j*.71,14.51,10.14-.22*j,.71).deck=true
 for(const d of sides){
   const wharf=quay.at(d*19.82,0)
   for(let j=0;j<12;j++){
      wharf.block('ashlar',ash,0,-6.17,3.37+j*.75,4.86,6.31-.262*j,.75).deck=true
   }
   wharf.block('timber',0x784931,0,-3.24,22.65,4.86,.492,21.41).deck=true
   for(let i=0;i<4;i++){
     wharf.block('timber',0x5d4229,1.93*d,-12,14.62+i*5.31,.44,9.87,.44)
     lantern(wharf.at(-d*1.91,14.62+i*5.31,-2.75),0,0,2.19)
   }
   wharf.block('timber',0x875836,3.48*d,-2.95,22.31,3.52,.214,2.73).deck=true
   vessel(wharf.at(7.12*d,25,-5),d<0?0x30736c:0x884343)
 }
}
export function mist(p){
 const town=p.site(220,-206,3)
 pavement(town,0,-2,26,110,0xb3b1a7)
 assembly(town.at(0,-18))
 for(const d of sides){
    stacked(town,d)
    for(let j=0;j<6;j++){
      const z=3.32+j*8.73
      lantern(town,d*8.21,z,3.86)
      if(j%2===0)town.tree(14.64*d,z,'willow',1.17)
      town.draw(k=>{
        const x=d*11.05
        k.lathe('rubble',ash,x,0,z,[[1.08,0],[.71,.58],[.72,1.64],[1.28,1.97],[.91,2.27],[0,2.32]],9)
        k.lathe('metal',iron,x,2.36,z,[[.72,0],[.58,.56],[0,.59]],10)
        k.lathe('glass',0xc4edf6,x,2.93,z,[[.61,0],[.56,.83],[0,.83]],10)
        k.lathe('slate',tile,x,3.72,z,[[1.14,0],[.55,.52],[0,.59]],9)
      })
      town.disk(11.05*d,z,.86,4.24)
    }
 }
 harbour(p)
}
