import {PI,beam,brass,disc,iron,ivory,sides,timber} from '../../../province-craft.js'

function wagon(s,wine){
 s.hit(0,0,4,1.98,1.63)
 s.hit(0,0,4.6,2.37,3.41,2.73).deck=true
 s.draw(k=>{
   k.box('timber',timber,0,.62,0,3.95,.21,1.55,{base:true})
   for(let j=-4;j<=4;j++){
     const tone=j%2?ivory:wine
     for(const d of sides){
       beam(k,'cloth',tone,[j*.51,3.29,0],[j*.51,2.83,d*1.21],.51,.13)
       k.box('cloth',tone,j*.51,2.63,d*1.15,.508,.28,.081)
     }
   }
   for(const d of sides){
     for(const x of [-1.34,1.34]){
       k.at(x,.55,d*.84,d>0?0:PI,()=>{
         disc(k,'metal',brass,0,0,0,.156,.23,10)
         for(let j=0;j<12;j++)k.at(0,0,0,0,()=>{
           k.box('timber',0xaa6742,0,.04,.07,.058,.49,.074)
           k.box('metal',iron,0,.49,.07,.294,.08,.12)
         },0,j*PI/6)
       })
     }
     for(let j=0;j<3;j++)k.box('timber',0x9b6339,0,.85+j*.152,d*.74,3.82,.136,.082)
     for(const t of sides)k.box('timber',timber,d*1.85,.75,t*.71,.128,2.16,.12)
     k.box('timber',0x975839,d*1.85,.85,0,.091,.44,1.44)
   }
   for(let j=-3;j<=3;j++){
     const paint=[0xe39126,0xa52522,0x8caa49][(j+3)%3]
     for(const d of sides){
       k.lathe('timber',0x9b6647,j*.49,1.16,d*.35,[[.17,0],[.242,.225],[0,.225]],8)
       for(let i=-1;i<=1;i++)k.lathe('plain',paint,j*.49+.119*i,1.37,d*.35+.075*i,[[.073,0],[.099,.086],[.061,.152],[0,.181]],7)
     }
   }
 },108)
}

function bunting(at,span,paint){
 at.draw(k=>{
   const point=i=>[span*(i/24-.5),6.13+1.38*((i-12)/12)**2,0]
   for(let i=0;i<24;i++){
     const a=point(i),b=point(i+1)
     beam(k,'timber',timber,a,b,.043)
     const vertices=[a,b,[(a[0]+b[0])*.5,a[1]-.8,.109]]
     k.face('cloth',i%2?paint:ivory,vertices)
     k.face('cloth',i%2?paint:ivory,vertices.reverse())
   }
 })
 for(const d of sides)at.block('timber',timber,d*span*.5,0,0,.16,7.72,.18)
}

export function market(p){
 for(const d of sides){
   for(const z of [-187,-174,-132]){
     wagon(p.site(-220+d*10,z,40,-d*PI/2),z===-187?0x325f55:0x943725)
   }
   wagon(p.site(260+10*d,-76,8,-d*PI/2),0x52667a)
   wagon(p.site(-220+d*11,-183,4,-d*PI/2),0x755136)
 }
 for(const z of [-174,-187,-132])bunting(p.site(-220,z,40),14,0x943725)
 for(const z of [-77,-67])bunting(p.site(260,z,8),17,0x285c68)
 // Flanged wheels, timber sleepers and embedded rails beside the transit sheds.
 for(const z of [209,223]){
   const track=p.site(202,z,.21)
   track.draw(k=>{
     for(const d of sides)k.box('metal',iron,0,.036,d*.72,106,.066,.105)
     for(let j=-53;j<=53;j++)k.box('timber',timber,j,.012,0,.24,.049,2.07)
   })
 }
 for(let i=0;i<3;i++){
   const s=p.site(184+i*9,223,.21)
   s.block('timber',0x86412c,0,.67,0,7.56,2.94,2.69)
   s.hit(0,0,7.56,2.69,.69)
   s.draw(k=>{
     k.box('metal',iron,0,3.61,0,7.87,.24,2.88)
     k.box('metal',iron,0,.59,0,8.94,.22,2.34)
     for(const d of sides){
       k.at(0,0,1.36*d,d>0?0:PI,()=>{
         for(let j=-3;j<=3;j++)k.box('metal',iron,j*1.2,.68,0,.083,2.89,.09)
         for(const a of sides){
           beam(k,'metal',iron,[1.2*a,.84,.06],[3.6*a,3.51,.06],.121)
           disc(k,'metal',iron,a*2.54,.441,-.71,.39,.17,14)
           disc(k,'metal',brass,a*2.54,.441,-.53,.19,.084,12)
         }
         k.sign(0,2.11,.089,2,.68,'M  '+(803+i),'',brass)
       })
     }
   })
 }
}
