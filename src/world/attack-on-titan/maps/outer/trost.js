import {PI,iron,ivory,timber,brass,lantern,sides,banner,arch,disc,beam} from '../../../province-craft.js'
import {townHouse} from '../../../streetscape.js'
import {channel} from '../../../province.js'
import {hall,steps,cargo} from './craft.js'

function curtain(s,length,gate=false){
 const end=length/2
 if(gate){
   for(const d of sides)s.block('ashlar',0xc6b7a2,d*(end+7)/2,-1,0,end-7+.01,51,10.01).deck=true
   const crown=s.block('ashlar',0xc6b7a2,0,17,0,14,33,10.01)
   crown.deck=true
   crown.soffit=u=>s.y+10+Math.sqrt(Math.max(0,49-u*u))
   s.draw(k=>{
     for(const d of sides){
       k.at(0,0,5.08*d,d===1?0:PI,()=>{
         for(let i=0;i<20;i++){
           const a=-7+i*.7,b=a+.7
           const corner=u=>[u,10+Math.sqrt(Math.max(0,49-u*u)),0]
           k.face('ashlar',0x958574,[corner(a),corner(b),[b,17.03,0],[a,17.03,0]])
         }
         arch(k,0,10,0,7,1.28,1.16,0xd3c1a1,23)
         k.box('timber',0x775040,0,18.5,0,14,11,.33)
         for(let i=-6;i<=6;i++)k.box('metal',iron,i,18.5,.22,.12,11,.12)
         for(let i=0;i<4;i++)k.box('metal',iron,0,18.5+i*3.57,.28,14,.26,.22)
         for(const side of sides){
           k.box('rubble',0x79685b,side*8,0,0,2,45,2.26)
           k.box('ashlar',0xd4c5ac,side*8,0,0,2.65,2.7,2.9)
           k.box('metal',iron,side*6.5,29,0,.28,16,.56)
           disc(k,'metal',iron,side*6.5,43,.29,1.19,.68)
           disc(k,'metal',brass,side*6.5,43,.99,.49,.25)
         }
         k.box('ashlar',0xa2917a,0,44,0,19,2.4,2.62,{base:true})
         k.box('ashlar',ivory,0,29.5,0,17,.68,1.54)
         k.sign(0,19.94,.61,8,1.63,'T R O S T','Wall Rose',brass)
       })
     }
     arch(k,0,10,0,7,.74,10,0x907863,23)
   })
   for(const d of sides)for(const t of sides)s.hit(d*8,t*5,2.4,2.36,45)
 }else s.block('ashlar',0xbba991,0,-1,0,length+.01,51,10).deck=true
 for(const d of sides){
   for(let i=-end+10;i<end;i+=20){
     if(gate&&(Math.abs(i)<12||Math.abs(i)===85))continue
     s.block('ashlar',0x9c8e80,i,-.39,d*5.58,3.1,49.5,1.36)
     s.draw(k=>{
       k.box('rubble',0x897664,i,0,d*5.62,3.87,4.2,2.09)
       for(const y of [4,28,46])k.box('ashlar',0xe1cdb0,i,y,d*5.68,3.58,.45,1.95)
     })
   }
   for(const y of [47,49.32])s.draw(k=>k.box('ashlar',0xe1d4bd,0,y,d*5,length,.63,.93))
 }
 // Low outer lip leaves the inner side accessible from the service stair.
 s.block('ashlar',0x968979,0,50,4.63,length,.88,.73)
 s.draw(k=>{
   for(let i=-end+2;i<end;i+=4)k.box('ashlar',0xb9a688,i,50.88,4.63,1.92,.42,.69)
 })
}

function bridge(s){
 s.block('paving',0xb59b7e,0,-.29,0,12.2,.4,5).deck=true
 for(const d of sides){
   s.block('ashlar',0x8b7c6f,0,.11,d*2.37,11.97,.78,.33)
   s.draw(k=>{
     k.box('ashlar',0xe1ccb0,0,.89,d*2.37,12,.15,.43)
     for(const t of sides){
       k.box('rubble',0x80746b,t*5.5,-2.4,d*2.37,.82,3.58,.81)
       beam(k,'timber',timber,[5.74*t,-2.21,d*2.3],[2.84*t,-.4,d*2.3],.37)
     }
   })
 }
}

export function trost(p){
 for(const d of sides){
   curtain(p.site(-220,-180+92*d,40,d>0?0:PI),210,true)
   curtain(p.site(-220+100*d,-180,40,d*PI/2),174)
 }
 steps(p.site(-306,-167,40),250)
 const canal=p.site(-269,-180,37.6)
 channel(canal,12.02,128,38.93,0x244856,0x729f96)
 for(const d of sides){
   canal.draw(k=>k.box('rubble',0x716153,6*d,-.2,0,.36,2.6,128))
   canal.draw(k=>k.box('ashlar',0xcfb795,6.02*d,2.4,0,.59,.18,128))
 }
 for(const z of [-235,-180,-125])bridge(p.site(-269,z,40))
 // Leave two cross streets unobstructed around the stair opening.
 for(const [x,face] of [[-290,1],[-251,-1],[-233,1],[-207,-1],[-174,-1],[-153,1],[-135,-1]]){
   for(let i=0;i<10;i++){
     const z=-252+i*16
     if(Math.abs(z+180)<11||Math.abs(z+235)<6||Math.abs(z+125)<6)continue
     const s=p.site(x,z,40,face*PI/2)
     if(x===-233&&z===-204)hall(s,'The Survey Room','Archive of wall repairs')
     else if(x===-207&&z===-156)hall(s,'Hearth & Grain','Flour store')
     else{
       const frame=p.rand()>.2?timber:0x825140
       townHouse(s,{w:12+p.rand()*2,d:10+p.rand()*1.5,levels:2+(i+Math.abs(x))%3,frame,
         wall:[0xdcb895,0xf3dfbf,0xc09b7a,0xccb595][i%4],roof:[0xb15332,0x9f4127,0x85372c][i%3],
         shutters:i%2?0x526853:null,balcony:i%4===0,awning:i%3===1?0x813b37:null})
     }
   }
 }
 // Narrow plots flank the cross streets. Protect the three bridge
 // alignments, traders' canvas roofs and the open shaft on the east side.
 for(const [x,face] of [[-290,1],[-251,-1],[-174,-1],[-153,1],[-135,-1]]){
   for(const z of [-191,-169]){
     townHouse(p.site(x,z,40,face*PI/2),{w:9.1,d:10.6,levels:x===-251?4:3,
       frame:0x4f342c,wall:0xdac0a1,roof:z===-191?0x89382a:0xad4e39,shutters:0x45594e})
   }
 }
 for(const d of sides)for(const z of [-243,-227,-133,-117]){
   const s=p.site(d<0?-279:-260,z,40,d<0?PI/2:-PI/2)
   townHouse(s,{w:8,d:5.5,levels:2,wall:0xdebe89,roof:0xa3422c,frame:timber,smoke:false})
 }
 for(const z of [-255,-238,-211,-192,-165,-141,-113])for(const d of sides){
   const s=p.site(-220,z,40)
   lantern(s,4.92*d,0)
   if(z===-255||z===-113)banner(s,5*d,3,7,0x3b695d)
   if(z===-211||z===-141)cargo(s,5*d,2,2)
 }
 for(const z of [-250,-212,-149,-110])lantern(p.site(-259,z,40),0,0)
 for(const [x,z] of [[-306,-164],[-188,-131]]){
   const s=p.site(x,z,40)
   s.draw(k=>k.sign(0,3.46,0,4.86,.99,x===-306?'West Stair':'Underground',x===-306?'Wall Rose':'Oil market',brass))
   for(const d of sides)s.block('timber',timber,d*2.3,0,0,.16,3.89,.18)
 }
}
