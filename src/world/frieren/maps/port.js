import {vessel} from '../../harbour.js'
import {townHouse} from '../../streetscape.js'
import {PI,arch,beam,brass,disc,iron,ivory,lantern,pavement,sides,timber} from '../../province-craft.js'
const flint=0xafab9e,lead=0x3b5061,ochre=0xb2774a

function breakwater(start,n){
 const width=4.31
 for(let i=0;i<n;i++){
   const at=start.at(0,i*8.41)
   at.block('ashlar',flint,0,-11,0,width,11.24,8.44).deck=true
   at.draw(k=>{
     k.box('paving',ivory,0,.23,0,width+.093,.089,8.36)
     for(const d of sides){
       k.box('ashlar',ivory,d*2.04,.24,0,.31,.81,8.41)
       k.box('ashlar',flint,d*2.03,.3,4.03,.74,1.27,.74)
       k.box('ashlar',ivory,d*2.03,1.57,4.03,.81,.18,.81)
     }
   })
   for(const d of sides)at.hit(d*2.04,0,.31,8.41,1.05,.24)
 }
 const light=start.at(0,(n-1)*8.41+2)
 light.disk(0,0,3.27,.39,-10)
 light.disk(0,0,1.47,10,.39)
 light.draw(k=>{
    k.lathe('ashlar',flint,0,-10,0,[[4.1,0],[3.36,9.68],[3.69,9.93],[3.69,10.39],[0,10.39]],16)
    k.lathe('ashlar',ivory,0,.37,0,[[1.53,0],[1.12,6.64],[1.81,6.91],[1.81,7.43],[0,7.43]],12)
    k.lathe('glass',0xffc663,0,7.82,0,[[1.04,0],[1.04,1.51],[0,1.54]],12)
    k.lathe('metal',lead,0,9.32,0,[[1.53,0],[1.51,.17],[.11,1.62],[0,2.14]],12)
    for(let i=0;i<8;i++)k.at(0,0,0,i*PI*.25,()=>k.box('metal',iron,0,7.8,1,.092,1.62,.083))
 })
}
function cranes(at){
 at.block('timber',timber,0,.06,0,.67,6.18,.62)
 at.draw(k=>{
   beam(k,'timber',timber,[0,5.82,-1],[0,7.02,4.67],.43)
   beam(k,'timber',timber,[0,2.72,.01],[0,6.37,3.04],.27)
   for(const z of [1.54,3.7,4.39])k.box('metal',iron,0,5.81+z*.21,z,.47,.49,.14)
   for(const x of sides){
     k.at(x*.39,5.19,0,x*PI/2,()=>{
       disc(k,'timber',ochre,0,0,0,.76)
       disc(k,'metal',brass,0,0,.11,.23)
     })
     beam(k,'timber',ochre,[x*.15,6.97,4.37],[x*.15,2.81,4.34],.043)
     beam(k,'timber',timber,[0,3.58,0],[x*1.46,.26,0],.21)
   }
   k.box('metal',iron,0,2.62,4.34,.39,.36,.51)
   k.at(0,2.43,4.31,0,()=>arch(k,0,0,0,.16,.082,.093,iron,9),0,PI)
 })
}
export function harbour(p,belfry){
 const town=p.site(219,345,.55)
 pavement(town,0,2,104,31,0xcab592)
 for(const d of sides){
    for(let j=0;j<3;j++){
      const strip=town.at(d*(16+j*17),16.37)
      strip.block('ashlar',flint,0,-7.1,0,17.18,7.13,9.71).deck=true
      strip.draw(k=>{
        k.box('paving',ivory,0,.028,0,17.01,.063,9.64)
        k.box('ashlar',flint,0,-1.14,4.83,16.97,.75,.31)
        for(let i=-2;i<=2;i++){
          k.lathe('metal',iron,i*3.41,.06,4.24,[[.21,0],[.23,.11],[.12,.21],[.14,.56],[.27,.61],[.27,.72],[0,.72]],10)
        }
      })
      lantern(strip,-d*3.78,1.64)
    }
    for(let row=0;row<2;row++)for(let j=0;j<4;j++){
      const x=d*(12.42+j*12.47)
      const store=town.at(x,2.24-row*14.75)
      townHouse(store,{w:11.89,d:10.67,levels:2+row+(j%3===0?1:0),wall:[0xe1c5a2,0xd5baa1,0xc98d6f,0xe7d0ad][j],roof:(d*j)%2?lead:0xa05440,frame:timber,shutters:row?false:0x367e85,sign:row?null:['Herring','Navigation','Charts','Anchorage'][j],awning:row?null:(j%2?0xc29058:0x406575)})
    }
    const jetty=town.at(d*19.72,33.32,-.34)
    jetty.block('timber',0xa88264,0,-.51,0,4.17,.51,25.46).deck=true
    for(let i=0;i<6;i++)for(const s of sides)jetty.block('timber',timber,s*2,-10,-11.95+i*4.77,.26,10.67,.26)
    jetty.draw(k=>{
       for(let i=-15;i<=15;i++)k.box('timber',0xad8467,0,.001,i*.81,4.16,.055,.792)
    })
    jetty.block('timber',ochre,d*2.18,-.113,0,.69,.23,2.06).deck=true
    vessel(jetty.at(d*5.62,0,-2.21),d===1?0x9e483a:0x307079)
    cranes(town.at(31.41*d,19.3,.08))
    const arm=town.at(48*d,24.84)
    breakwater(arm,6)
    belfry(town.at(d*57.41,14),4.61,22.33,lead)
    for(let j=0;j<4;j++)town.block('ashlar',flint,d*58.34,-.54,5.12-7.48*j,2.11,7.62,7.53)
 }
 // Deepest stone tread starts below a swimmer's feet.
 for(let i=0;i<10;i++)town.block('ashlar',ivory,0,-8,20.96+.81*i,8.37,8.04-i*.407,.832).deck=true
 town.block('paving',ivory,0,-5,17,15.32,5.11,7.21).deck=true
}
