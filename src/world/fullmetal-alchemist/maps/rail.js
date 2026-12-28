import {iron,brass,ivory,sides,PI,moving,shop,lantern,disc,casement} from '../../province-craft.js'
const timber=0x694233
function engine(house){
 house.hit(0,0,12,3,3.8)
 house.draw(k=>{
   k.box('metal',0x92332e,0,.78,0,12,.41,3.07,{base:true})
   k.box('metal',iron,4.31,1.14,0,3.15,2.67,3.15)
   k.box('metal',0x23384a,4.36,3.81,0,3.63,.21,3.59,{base:true})
   k.at(-5.28,2.36,0,0,()=>k.lathe('metal',iron,0,0,0,[[0,0],[1.09,0],[1.09,8.17],[0,8.17]],18),0,-PI/2)
   for(let n=0;n<5;n++)
     k.at(-5.1+n*1.67,2.36,0,0,()=>k.lathe('metal',brass,0,0,0,[[1.11,0],[1.11,.14]],20),0,-PI/2)
   k.lathe('metal',iron,-4.28,3.2,0,[[.51,0],[.29,.53],[.28,1.24],[.61,1.71],[.63,1.93],[0,1.93]],12)
   for(const s of sides)k.at(0,0,1.54*s,s<0?PI:0,()=>{
      casement(k,4.36*s,2.05,.04,1.59,1.27,brass)
      for(let j=0;j<6;j++){
        const a=(-4.65+j*1.86)*s
        disc(k,'metal',iron,a,.84,-.25,.75,.27,16)
        disc(k,'metal',0x9a3f38,a,.84,.025,.57,.036,16)
        disc(k,'metal',brass,a,.84,.08,.18,.12,12)
      }
      k.box('metal',0xcdc4ae,0,.62,.19,9.45,.14,.11)
   })
 })
}
export function railway(p){
 const line=p.site(-128,50,3)
 line.draw(k=>{
    k.box('rubble',0x675548,0,-.32,0,344,.39,4.3)
    for(let i=-171;i<=171;i++)k.box('timber',timber,i,.068,0,.31,.09,3.45)
    for(const s of sides)k.box('metal',0x555562,0,.16,s*1.12,343,.12,.12)
 })
 for(const end of [-256,0]){
   const depot=p.site(end,43,3)
   depot.draw(k=>{
     k.box('paving',ivory,0,-.15,0,43,.29,8.92)
     k.box('plain',0xc59d46,0,.14,3.95,43,.02,.18)
     for(let j=-18;j<=18;j+=6)k.box('metal',iron,j,0,1,.17,4.23,.17)
     k.box('metal',0x5f746c,0,4.2,1,40,.15,6.31,{base:true})
     k.sign(0,3.45,-2.23,5.4,.93,end?'RESEMBOOL':'CENTRAL','NATIONAL RAIL • PLATFORM I',brass,PI)
     k.box('metal',iron,0,3, -2.13,5.5,1,.17)
     k.sign(0,3.48,-2.02,5.4,.93,end?'RESEMBOOL':'CENTRAL','NATIONAL RAIL • PLATFORM I',brass)
   })
   depot.hit(0,1,40,6.31,4.35,4.2)
   for(let i=-18;i<=18;i+=6)depot.hit(i,1,.17,.17,4.23)
   if(end)shop(depot.at(0,-9,0,PI),{w:27,d:8.35,levels:1,skin:'brick',wall:0xad5a41,roof:0x494952,sign:'East Station'})
 }
 engine(p.site(-265,50,3))
 for(const s of sides)for(let i=0;i<5;i++) {
   const farm=p.site(-256+22*s,16-i*15,3,-s*PI/2)
   if(i%2===0)shop(farm,{wood:true,w:12,levels:1+i%2,sign:i?'Orchard':'Repair shop',wall:0xf2e7d5,roof:0xb24332})
   else farm.tree(0,0,'oak',1.26)
 }
 const mill=p.site(-256,-17,3)

 for(const s of sides){
   lantern(mill,s*4,7)
   for(let i=0;i<13;i++)mill.draw(k=>{
    k.box('timber',0x956644,s*8,0,13+i*2,.14,1.2,.14)
    for(const h of [.3,.88])k.box('timber',0xd6c0a0,s*8,h,14+i*2,.09,.156,2)
   })
   mill.hit(s*8,25.5,.14,25,1.2)
 }
 const turbine=p.site(-290,-27,3)
 turbine.disk(0,0,4,15)
 turbine.draw(k=>{
   k.lathe('plaster',0xf2e3c8,0,0,0,[[4,0],[2.38,13],[0,13]],18)
   k.lathe('tile',0xb94835,0,13,0,[[2.79,0],[.12,4]],16)
 })
 turbine.move((group,mats)=>{
  const arms=moving(group,mats,k=>{
   for(let i=0;i<4;i++)k.at(0,0,0,0,()=>{
    k.box('timber',timber,0,0,0,.24,9,.25)
    k.box('cloth',ivory,.73,2,0,1.42,6.9,.096)
    for(let j=0;j<9;j++)k.box('timber',timber,.72,2+j*.86,.048,1.43,.071,.061)
   },0,PI/2*i)
   disc(k,'metal',brass,0,0,-1,.61,1.4)
  })
  arms.position.set(0,11.7,3.32)
  return t=>{arms.rotation.z=t*.24}
 })
}
