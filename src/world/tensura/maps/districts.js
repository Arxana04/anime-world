import {PI,sin,cos,arch,brass,beam,ivory,circle,disc,ring,lantern,sides,iron,timber,counter,pavement,outcrop} from '../../province-craft.js'
import {hipRoof,townHouse,fenceLine} from '../../streetscape.js'
const chalk=0xeee8d9,flint=0x5d5864,slate=0x524357,rose=0x99595f,ash=0x97949e

function tooling(alcove){
 alcove.block('brick',0x7c4433,0,0,-4,9.4,4.7,.41)
 alcove.block('brick',0x64403b,0,0,-1,9.58,.4,6.2).deck=true
 alcove.block('timber',timber,0,4.51,-1,10.13,.36,6.4)
 for(const d of sides){
   alcove.block('timber',timber,d*4.52,0,1.94,.38,4.86,.37)
   alcove.block('brick',0x734833,d*4.52,0,-2.71,.38,4.86,2.77)
 }
 const floor=alcove.at(0,0,.4)
 counter(floor,0,-2.97,6.98)
 floor.draw(k=>{
   k.box('timber',0x592c21,0,2.73,-3.61,7.64,.32,.31)
   for(let i=-3;i<=3;i++){
     const x=i*1.02
     k.box('metal',brass,x,2.86,-3.41,.124,.16,.25)
     k.box('timber',0xad8458,x,1.72,-3.23,.13,1.31,.12)
     if(i%2)k.box('metal',iron,x,1.59,-3.21,.71,.38,.28)
     else{
       k.box('metal',0x939287,x,1.44,-3.19,.37,.91,.09)
       k.box('metal',brass,x,2.21,-3.16,.65,.14,.19)
     }
     k.box('timber',0x775546,x,4,-1.01,.16,.19,6.48,{base:true})
   }
   k.lathe('metal',brass,0,3.39,1.54,[[.44,0],[.27,.33],[.095,.49],[.094,1.02]],9)
   k.lathe('glass',0xff9a3a,0,3.26,1.54,[[0,0],[.37,.14],[0,.27]],10)
 })
 floor.block('timber',0x70462d,1.67,0,.04,1.06,.53,.83)
 floor.draw(k=>{
   k.box('metal',iron,1.67,.5,.04,.63,.51,.63)
   k.box('metal',iron,1.61,.97,.04,1.16,.27,.71)
   k.at(1.03,1.12,.04,0,()=>k.lathe('metal',iron,0,0,0,[[.19,0],[.05,.56]],8),0,PI*.5)
 })
 floor.hit(1.61,.04,1.17,.71,1.24)
 floor.lamp(0,0,1.54,0xff8942,4)
}
export function foundryRoad(site){
 const sand=[0x78644c,0xb39670,0xb3a083,0x75675c]
 for(const s of sides){
   for(let j=0;j<8;j++){
     const v=-35+j*9.28
     outcrop(site.at(s*(38.92+1.2*sin(j*2)),v),11.46,9.39,20+11*(1+cos(j*2+s)),sand,j*s)
   }
   outcrop(site.at(19*s,-11,28.2),19.12,7.41,16.1,sand,s*3)
   for(let i=0;i<3;i++)tooling(site.at(s*23.18,4.56+i*11.18,0,-s*PI/2))
   for(let j=0;j<4;j++){
      const tenement=site.at(s*(8+j*10.32),-34.36)
      townHouse(tenement,{w:9.82,d:8.46,wall:j%2?0xb18a62:0xc1a786,roof:j%2?0x844538:flint,levels:j%3+2,frame:0x412a25,shutters:timber})
      if(j===3)continue
      lantern(site,s*(6+j*7.04),-22.36,3.63)
   }
   site.block('ashlar',0x625145,s*24,-.09,-21.52,5.14,8.06,10)
   site.draw(k=>{
     arch(k,s*17,17,-3.17,4.15,.75,.58,0x8d6e4b,13)
     for(let i=-2;i<=2;i++){
        const x=s*(17+1.47*i)
        k.box('metal',iron,x,4.74,-3.19,.68,10.1,.61)
        k.box('glass',0xe49150,x,4.92,-2.87,.17,9.43,.106)
     }
     for(let j=0;j<6;j++){
        const x=s*(4.72+j*4.2)
        k.box('metal',iron,x,24.9,-3.11,3.98,1.75,.8)
        k.box('glass',0xd37e41,x,25.41,-2.63,3.21,.45,.23)
     }
     if(s>0)for(const z of [-6,-10,-14])k.box('glass',0xfeb46c,0,11.62,z,4.31,.39,.61)
   })
 }
 outcrop(site.at(0,-10,28.6),14,8.43,8.5,sand,2)
 const square=site.at(0,-23.21)
 pavement(square,0,0,41,14,0x756279,.044)
 square.draw(k=>{
    for(const r of [2,2.6,4.47,4.74])ring(k,'metal',brass,0,.077,0,r,.165,8)
    circle(8,a=>k.at(0,0,0,a,()=>k.box('metal',flint,0,.06,3.35,.09,.04,2.5)))
 })
}
export function basilica(site,holy){
 const court=site.at(0,-36)
 const gold=holy?0xb1acbf:0xd7a046
 const tint=holy?0x534f7f:rose
 const wall=holy?chalk:0xf1e5cf
 const tiles=holy?0x554076:0xc2864a
 court.block('paving',holy?0xbab0a0:0xc3a081,0,-.3,0,32,.47,29).deck=true
 for(const d of sides){
   court.block('ashlar',wall,d*11.65,0,0,.77,14.62,26.76)
   court.block('ashlar',wall,d*7.24,0,12.78,8.41,14.47,.74)
   for(let i=0;i<5;i++){
      const z=10-i*5.14
      court.disk(8.63*d,z,.61,14.32)
      court.draw(k=>{
        k.lathe('ashlar',ivory,8.63*d,0,z,[[.89,0],[.86,.69],[.57,.89],[.45,8.33],[.87,8.81],[.87,14.4]],12)
        k.at(11.66*d,0,z,d*PI/2,()=>{
           for(const side of sides)k.at(0,0,side*.46,side>0?0:PI,()=>{
             arch(k,0,9.6,0,1.33,.32,.32,ivory,11)
             k.box('plain',slate,0,3.25,0,2.67,6.34,.16)
             k.box('glass',i%2?0xc28554:0x73949e,0,3.54,.11,2.31,5.93,.08)
             for(let j=-1;j<=1;j++)k.box('ashlar',ivory,j*.66,3.43,.17,.081,6.07,.094)
           })
        })
      })
      if(i<4&&holy)court.block('timber',0x684334,d*5.25,.16,6-i*3.2,4.7,.82,.74)
      if(!holy)court.block('ashlar',ivory,d*5.55,.16,z,1,4.91,.94)
   }
   court.lamp(6*d,.2,-7,0xf5cd74,7.6)
   for(let j=0;j<3;j++){
     const gate=court.at(d*(15.26+j*5.52),10.54)
     gate.block('ashlar',chalk,d*2.83,0,0,.66,9.13,5.82)
     gate.block('ashlar',wall,0,7.6,0,5.67,1.57,6.24)
     gate.draw(k=>{
       for(const s of sides)arch(k,0,5.17,s*2.81,2.46,.38,.58,ash,9)
       for(const s of sides)k.box('ashlar',gold,0,8.44,s*3.17,5.61,.175,.23)
     })
   }
   hipRoof(court.at(d*20.93,10.54),17.61,6.51,9.17,2.54,tint)
   for(let j=0;j<4;j++){
     const plot=site.at(d*32.54,j*12.29+1.51,0,-d*PI/2)
     townHouse(plot,{w:11.44,d:9,wall:j%2?wall:0xe0c09f,levels:2+j%2,roof:tint,frame:holy?null:timber,shutters:slate})
     // Falmuth has a second shop row here. Centre the smaller trees in
     // its 5.54 m alley, leaving the wider sanctuary approach full size.
     plot.tree(4,holy?8.73:7.27,holy?'blush':'oak',holy?.78:.49)
   }
 }
 court.block('ashlar',wall,0,0,-13,24,14.53,.77)
 court.block('ashlar',wall,0,8.66,12.73,6.19,5.55,.85)
 court.block('ashlar',ivory,0,14.31,0,24.61,.7,27.36)
 const dome=court.disk(0,0,11.92,24.44,15)
 dome.roof=(u,v)=>court.y+15+9.44*Math.sqrt(Math.max(0,1-(u*u+v*v)/142.08))
 court.draw(k=>{
   arch(k,0,5.74,13.17,3.04,.77,.91,ivory,15)
   k.lathe('slate',tiles,0,15.01,0,[[11.91,0],[11.66,2],[10.67,4.12],[8.48,6.52],[5.82,8.43],[2.24,9.33],[0,9.46]],36)
   k.lathe('metal',gold,0,24.26,0,[[1.22,0],[.91,.52],[.26,.74],[0,3.72]],12)
   if(holy){
      disc(k,'metal',gold,0,8,-12.54,4.12)
      disc(k,'glass',tint,0,8,-12.32,3.87)
      circle(16,a=>k.at(0,8,-12.15,0,()=>{
        k.box('ashlar',chalk,0,.14,0,.16,3.76,.13)
        disc(k,'glass',a>PI?0x7dabc6:0x9d5c93,.51,2.69,.163,.38)
      },0,a))
      for(const d of sides)for(let i=0;i<4;i++){
        const x=d*(4.87+i*1.58)
        k.lathe('metal',gold,x,.21,-11.96,[[.48,0],[.46,1],[.37,1.07],[.34,10-i*1.16],[0,10.21-i*1.16]],12)
        k.box('metal',iron,x,2.66,-11.61,.42,.23,.07)
      }
      for(let j=-2;j<=2;j++)k.at(0,0,j*4.87,0,()=>arch(k,0,6.04,0,8.14,.49,.61,ivory,21))
   }else{
      for(const s of sides){
        k.box('cloth',0x8e2531,s*5.1,2.67,-12.44,2.43,9.41,.19)
        for(const x of sides)k.box('metal',brass,s*5.1+x,2.66,-12.31,.072,9.27,.065)
        disc(k,'metal',brass,s*5.1,9.3,-12.3,.81,.14,8)
        k.box('timber',0x6d3b36,s*2.05,.27,-11.3,.46,10.76,.61)
      }
      for(let i=0;i<3;i++)k.box('ashlar',ivory,0,.18+.24*i,-10.42,8.82-1.31*i,.26,3.72-.84*i)
      k.box('timber',timber,0,.85,-10.66,2.49,.97,1.28)
      k.box('cloth',0x981934,0,1.68,-11.22,2.62,4.73,.29)
      for(let i=-1;i<=1;i++)k.box('metal',gold,i*.92,1.23,-11.37,.29,5.67+1.12*(1-Math.abs(i)),.52)
      disc(k,'metal',brass,0,8.4,-12.34,1.6,.15,12)
      for(const x of [-6,0,6])for(const z of [-4,4]){
       beam(k,'metal',brass,[x,14,z],[x,9.67,z],.074)
       k.lathe('metal',brass,x,9.46,z,[[1.47,0],[1.64,.22],[1.48,.31],[0,.31]],18)
       circle(8,a=>k.at(x,9.74,z,a,()=>k.lathe('glass',0xfad87a,0,0,1.32,[[.1,0],[.13,.62],[0,.69]],6)))
      }
   }
   k.box('cloth',tint,0,.174,0,3.95,.05,25.87)
   for(const d of sides)k.box('cloth',gold,d*1.74,.215,0,.12,.038,25.81)
   for(let j=-3;j<=3;j++)k.box('timber',flint,j*3.41,13.71,0,.32,.64,26.21,{base:true})
 })
 if(!holy){
   for(let i=0;i<3;i++)court.hit(0,-10.42,8.82-1.31*i,3.72-.84*i,.44+.24*i,.17).deck=true
   court.hit(0,-11.16,2.58,1.77,6.37,.21)
 }
 counter(court.at(0,0,.17),0,-8.1,7.3)
}
export function caravan(site){
 const site2=site.at(0,7.17)
 for(const d of sides){
   for(let i=0;i<3;i++)for(let j=0;j<5;j++){
     if(i===1&&j===3)continue
     const house=site.at(d*(29.63+i*12.34),-25.41+j*13.48,0,i%2?d*PI/2:-d*PI/2)
     if(i===2&&j===0)continue
     townHouse(house,{w:12.64,d:9.12,wall:i===2?0xbaa579:0xdfad72,levels:2+(i+j)%2,roof:i===0?0x4a5668:0x943e23,frame:0x594136,balcony:!(j%2),smoke:!!i})
   }
   const cart=site2.at(6.71*d,4.21,.01,d*.17)
   cart.block('timber',timber,0,.62,0,2.62,.57,4)
   cart.draw(k=>{
     for(const s of sides){
       for(const a of sides)k.at(1.37*s,.73,1.2*a,s*PI/2,()=>{
         disc(k,'timber',0x543122,0,0,0,.73,.14,16)
         disc(k,'metal',brass,0,0,.16,.22,.1)
         circle(8,r=>k.at(0,0,.141,0,()=>k.box('timber',0xa17852,0,.02,0,.14,.58,.08),0,r))
       })
       beam(k,'timber',timber,[1.2*s,.73,1.94],[1.1*s,1.21,4.48],.14)
     }
     for(let j=-1;j<=1;j++)k.at(0,0,j*1.7,0,()=>arch(k,0,1.23,0,1.33,.14,.16,0xb18a64,11))
     k.at(0,1.2,0,0,()=>k.lathe('cloth',ivory,0,-1.71,0,[[1.43,0],[1.43,3.42]],14,{from:PI/2,to:PI*1.5}),PI/2)
   })
   const farm=site.at(27*d,43)
   fenceLine(farm.at(0,6),11,2.05)
   for(let j=0;j<7;j++)farm.tree(j*3.3-9.83,j%2?1:-3.6,'amber',.81)
 }
 site2.disk(0,0,3.12,.56)
 site2.draw(k=>{
   k.lathe('ashlar',ash,0,0,0,[[3.33,0],[3.26,.59],[2.95,.61],[2.92,.32],[0,.32]],28)
   k.lathe('glass',0x4e9899,0,.52,0,[[2.94,0],[0,0]],32)
   k.lathe('ashlar',ivory,0,.32,0,[[.86,0],[.42,1.84],[1.73,2.05],[1.78,2.34],[0,2.35]],20)
 })
 site2.disk(0,0,.78,2.68)
}
