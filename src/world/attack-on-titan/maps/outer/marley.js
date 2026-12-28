import {PI,brass,iron,ivory,timber,sides,beam,arch,disc,lantern,casement,pavement,banner,spire} from '../../../province-craft.js'
import {townHouse} from '../../../streetscape.js'
import {vessel} from '../../../harbour.js'
import {cargo,hall} from './craft.js'

function crane(s){
 s.block('metal',iron,0,0,0,3,.86,3)
 for(const d of sides)s.hit(d*1.24,0,.42,3,12)
 s.draw(k=>{
   for(const d of sides){
     const x=d*1.24
     for(const t of sides)beam(k,'metal',0x914737,[x,.71,t*1.28],[x,14,t*.43],.242)
     for(let j=0;j<9;j++){
       const gap=1.27-j*.09,t=j%2?-1:1
       beam(k,'metal',0xc57f4e,[x,.72+1.47*j,t*gap],[x,2.19+1.47*j,-t*(gap-.09)],.14)
     }
     for(const y of [8,9.26])beam(k,'metal',0xa24b35,[x,y,-3.1],[x,y+5,13],.21)
     for(let j=0;j<10;j++){
       const z=-3+j*1.6,y=8+j*.5
       beam(k,'metal',0xc57f4e,[x,y+(j%2)*1.26,z],[x,y+.5+(1-j%2)*1.26,z+1.6],.12)
     }
     beam(k,'metal',iron,[x,9,-3],[x,14,0],.09)
     beam(k,'metal',iron,[x,14,0],[x,14.2,13],.09)
     beam(k,'metal',iron,[x,13,13],[0,6,13],.051)
   }
   k.box('metal',iron,0,7,-2.48,3,1.7,2)
   k.box('metal',brass,0,5.57,13,.77,.64,.79)
   k.box('metal',iron,0,12.98,13,2.71,.24,.22)
 })
}

function dock(p,d,z){
 // The central gangway meets the ship between the two runs of railing.
 const pier=p.site(d*128,z,.21)
 pier.block('timber',0x906849,0,-.65,0,34,.68,8).deck=true
 for(let i=-4;i<=4;i++)for(const t of sides){
   if(i===0&&t===1)continue
   const s=pier.at(i*3.8,t*3.67)
   s.disk(0,0,.27,.56,-9)
   s.draw(k=>{
     k.lathe('timber',timber,0,-9,0,[[.26,0],[.26,9.55],[0,9.55]],10)
     for(let j=0;j<3;j++)k.lathe('metal',brass,0,.12+j*.113,0,[[.27,0],[.31,.056],[.27,.111]],10)
   })
 }
 vessel(p.site(d*128,z+9,-2,PI/2),d>0?0x284553:0x774032,true)
 pier.block('timber',0xb78958,0,-.23,5,2.56,.29,2.41).deck=true
 lantern(pier,12*d,-2.8)
 cargo(pier,7*d,-2.59,2)
}

export function harbour(p){
 dock(p,-1,216)
 dock(p,1,216)
 for(const z of [168,256]){
   const s=p.site(119,z,.21)
   s.block('ashlar',0x9a9184,0,-12,0,52,12.03,12).deck=true
   crane(s.at(0,-3,0,PI))
   for(let j=-3;j<=3;j++)cargo(s,j*3.2,3.8,j%2?2:1)
   vessel(p.site(113,z-11,-2,-PI/2),0x466358,z===256)
 }
 const port=p.site(217,216,.21)
 pavement(port,0,0,145,120,0x988e80)
 for(const d of sides){
   for(let j=0;j<4;j++){
     const x=163+j*24,z=216+d*23
     const s=p.site(x,z,.21,d===1?PI:0)
     if(j===0)hall(s,d>0?'Pilot House':'Packet Office',d>0?'Harbour stores':'Marley Mail',0xc98451,0x536267)
     else townHouse(s,{w:20,d:17,levels:2,brick:true,roof:0x4b5259,wall:j%2?0xb97b56:0xd89b64,sign:['','Coal Exchange','Customs','Transit Depot'][j]})
     for(let i=0;i<3;i++)cargo(s,5+i*1.43,11,i+1)
     lantern(s,-7,11)
   }
   for(let j=0;j<4;j++){
     const x=165+j*26
     const s=p.site(x,216+d*48,.21,d===1?PI:0)
     townHouse(s,{w:22,d:15,levels:3,brick:true,roof:0x804234,wall:0x925d4e,smoke:false})
     if(j%2){
       s.disk(7,0,1.6,27,10)
       s.draw(k=>{
         k.lathe('brick',0x77372b,7,10,0,[[1.6,0],[1,17],[.86,17]],14)
         for(const h of [23,25,26.5])k.lathe('ashlar',ivory,7,h,0,[[1.19,0],[1.19,.38]],14)
       })
     }
   }
 }
 for(const x of [250,270])banner(port,x-217,-23,8,0x32516b)
}

function clock(s){
 const brick=0x9c5f46
 s.block('brick',brick,0,0,0,10,35,10).deck=true
 s.block('ashlar',ivory,0,35,0,11,1,11).deck=true
 s.draw(k=>{
   for(let i=0;i<4;i++)k.at(0,0,0,i*PI/2,()=>{
     for(const d of sides){
       k.box('ashlar',ivory,4.58*d,0,5,.68,35,.57)
       for(let j=0;j<4;j++)casement(k,d*1.63,2+j*4.6,5.06,1.44,3.16,ivory,true)
     }
     for(let j=-1;j<=1;j++){
       const x=j*2.58
       k.box('plain',iron,x,28,5.03,1.81,5.87,.08)
       arch(k,x,33.24,5.18,.93,.28,.36,ivory)
       for(const d of sides)k.box('ashlar',ivory,x+d*1.05,28,5.19,.25,5.25,.37)
     }
     disc(k,'metal',iron,0,23,5,3.32,.29,40)
     disc(k,'daylight',0xffdfa8,0,23,5.32,3.02,.06,40)
     for(let j=0;j<12;j++)k.at(0,23,5.47,0,()=>k.box('metal',iron,0,2.36,0,.16,.47,.12),0,j*PI/6)
     for(const [angle,length] of [[.74,1.36],[-1.35,2.32]])k.at(0,23,5.51,0,()=>k.box('metal',iron,0,-.25,0,.16,length+.25,.12),0,angle)
   })
   for(const y of [1,19,27,34.42])k.box('ashlar',0xe5c9a8,0,y,0,10.86,.5,10.86)
   spire(k,0,36,0,4.88,12,0x38716b)
 })
 const cap=s.disk(0,0,5.5,49,36)
 cap.roof=(x,z)=>s.y+48-12*Math.hypot(x,z)/5.5
}

export function liberio(p){
 const centre=p.site(260,-74,8)
 pavement(centre,0,0,196,202,0xc0ae97)
 clock(p.site(238,-86,8))
 // Low brick enclosure with a pair of iron leaves swung clear of the street.
 for(const d of sides){
   for(const t of sides){
     const s=centre.at(50*t,92*d)
     s.block('brick',0x996653,0,0,0,84,11,3.85).deck=true
     s.draw(k=>{
       k.box('rubble',0x665654,0,0,0,84,1.61,4.12)
       k.box('ashlar',ivory,0,10.81,0,84,.31,4.31)
       for(let i=-3;i<=3;i++)k.box('brick',0x84513e,i*12,0,0,1.41,11,4.49)
     })
   }
   centre.block('brick',0x9f644b,d*92,0,0,4,11,188).deck=true
   centre.block('ashlar',0xc8b599,d*9,0,92,4,14,6).deck=true
   centre.hit(d*7,87,.25,9,8)
   centre.draw(k=>{
     for(let j=0;j<22;j++)k.box('metal',iron,d*7,0,83+j*.39,.09,8,.073)
     for(const y of [.5,2,7.5])k.box('metal',iron,d*7,y,87,.19,.18,8.8)
   })
   for(const z of [-78,-48,-16,16,48,78])lantern(centre,d*6,z)
   banner(centre,d*6,89,8,0x853539)
   for(let j=0;j<8;j++){
     const z=-147+21*j
     for(let row=0;row<3;row++){
       const x=260+d*(21+25*row)
       if(!row&&(j===3||j===4))continue
       const s=p.site(x,z,8,-d*PI/2)
       if(!row&&j===5)hall(s,d>0?'Telegraph Office':'Cobalt Café',d>0?'Mail & dispatches':'Coffee merchant',0xe7c58c,0x3c646b)
       else townHouse(s,{w:17.72,d:14.53,levels:3+(j+row)%3,wall:[0xd1ac78,0xead7c3,0xc89169,0xc5aa8f][(j+row)%4],
         roof:[0x784035,0x5b5958,0x9c503c][(j+row)%3],brick:row===1,awning:j%2?0x344759:null,balcony:j%3!==1,shutters:row===0?0x584e47:null})
     }
   }
 }
 centre.draw(k=>k.sign(0,10.68,95.22,9,1.72,'L I B E R I O','South Gate',brass))
 centre.block('metal',iron,0,9.66,95,15,.28,.32)
 centre.block('metal',iron,0,11.54,95,15,.28,.32)
 for(const z of [-63,-87])for(const x of [244,276]){
   const s=p.site(x,z,8)
   if(x===244&&z===-87)continue
   s.block('ashlar',0x95694e,0,0,0,4.2,.69,4.2)
   s.draw(k=>k.box('plain',0x534132,0,.69,0,4,.09,4))
   p.plant(x,z,'willow',1.68)
 }
}
