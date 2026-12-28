import {iron,ivory,PI,sides,ring} from '../../province-craft.js'

export function track(site){
 const surface=0xb9503e
 site.draw(k=>{
   for(const s of sides)k.box('plain',surface,22*s,-.17,0,9,.21,44)
   for(const s of sides)k.lathe('plain',surface,0,.04,s*22,[[26.5,0],[17.5,0]],42,{from:s>0?-PI/2:PI/2,to:s>0?PI/2:PI*1.5})
   for(let i=0;i<=6;i++)for(const s of sides){
      const r=17.5+i*1.5
      k.box('plain',ivory,r*s,.04,0,.068,.015,44)
      k.lathe('plain',ivory,0,.058,s*22,[[r+.033,0],[r-.033,0]],42,{from:s>0?-PI/2:PI/2,to:s>0?PI/2:PI*1.5})
   }
   k.box('plain',ivory,0,.018,0,32,.022,.12)
   ring(k,'plain',ivory,0,.03,0,7,.14)
   for(const d of sides){
     k.box('plain',ivory,16*d,.02,0,.158,.036,47)
     k.box('plain',ivory,0,.038,23.5*d,32,.021,.13)
     for(const s of sides)k.box('metal',ivory,s*3.62,0,23.5*d,.115,2.81,.115)
     k.box('metal',ivory,0,2.77,23.5*d,7.34,.12,.12)
   }
 })
 for(const d of sides){
   for(const s of sides)site.hit(s*3.62,23.5*d,.12,.12,2.85)
   site.hit(0,23.5*d,7.34,.13,2.9,2.77)
   for(let j=0;j<8;j++){
     site.block('plaster',j%2?0xc5cad1:0x5f81ab,d*(31+j),0,0,1,.34+j*.4,48)
   }
   for(const z of [-31,31]){
     const pole=site.at(d*29,z)
     pole.disk(0,0,.21,22)
     pole.draw(k=>{
       k.lathe('metal',iron,0,0,0,[[.35,0],[.12,22]],8)
       k.box('metal',iron,0,20,0,4.85,2.41,.48)
       for(const y of [20.27,21.37])for(let i=-2;i<=2;i++)k.box('daylight',0xd4eef3,i*.88,y,-.29,.77,.77,.18)
     })
   }
 }
}
