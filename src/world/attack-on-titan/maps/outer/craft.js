import {furnish} from './interiors.js'
import {beam,brass,iron,timber,sides,casement,counter,gableLanding,shelves,PI} from '../../../province-craft.js'

export function cargo(site,x,z,n=1){
 site.hit(x,z,1.19,1.19,1.12*n)
 site.draw(k=>{
   for(let i=0;i<n;i++){
     k.at(x,i*1.12,z,i*.073,()=>{
       k.box('timber',0xaa7346,0,0,0,1.08,1.1,1.08)
       for(const d of sides){
         for(const y of [.07,.95])k.box('timber',0x805035,0,y,0,1.17,.11,1.17)
         k.box('metal',iron,d*.38,0,0,.065,1.12,1.13)
         beam(k,'timber',0x925f39,[-.48,.14,d*.56],[.48,.94,d*.56],.101,.07)
       }
     })
   }
 },110)
}

// Door is on local +Z. The central aisle continues all the way to the rear desk.
export function hall(s,name,trade,wall=0xe3cfad,roof=0x9f4632){
 s.block('timber',0xa17453,0,-.12,0,12,.24,10).deck=true
 for(const d of sides){
   s.block('plaster',wall,5.82*d,0,0,.36,5.1,10)
   s.block('plaster',wall,3.48*d,0,4.82,4.32,5.1,.36)
 }
 s.block('plaster',wall,0,0,-4.82,11.4,5.1,.36)
 s.block('timber',timber,0,3.25,4.82,2.64,1.85,.36)
 s.block('timber',timber,0,5.1,0,12,.24,10).deck=true
 gableLanding(s,12,10,5.34,3.7)
 s.draw(k=>{
   k.gable('tile',roof,0,5.34,0,12,10,3.7,{wall,trim:timber})
   k.sign(0,4.09,5.19,5.23,1.12,name,trade,brass)
   for(const z of [-4,-2,0,2,4])k.box('timber',timber,0,4.72,z,11.74,.38,.22,{base:true})
   for(const d of sides){
     for(const x of [1.34,5.84])k.box('timber',timber,x*d,0,5.08,.21,5.21,.24)
     casement(k,3.49*d,1,5.02,2.16,1.94,timber,true)
     casement(k,3.49*d,1,4.49,2.16,1.94,timber,true)
     for(const z of [-4.45,0,4.45]){
       k.box('timber',timber,d*5.55,.07,z,.22,5,.23)
       beam(k,'timber',timber,[d*5.55,3.41,z],[d*4.12,5,z],.21)
     }
     for(const z of [-2.3,2.3])k.at(d*6,0,z,d*PI/2,()=>casement(k,0,1,.04,1.66,2,timber))
   }
   k.box('cloth',roof,0,.121,1.15,2.31,.012,6.74)
   for(const d of sides)k.box('cloth',brass,d*.97,.135,1.15,.035,.01,6.74)
   for(const z of [-2,2]){
     k.box('metal',iron,0,3.79,z,.074,1.03,.074)
     k.lathe('daylight',0xffca76,0,3.34,z,[[0,0],[.24,.19],[.16,.43],[0,.51]],8)
     k.lathe('metal',brass,0,3.74,z,[[.41,0],[.12,.143],[0,.17]],12)
   }
 })
 counter(s,0,-2.5,5)
 const {cafe,bread}=furnish(s,trade)
 const books=trade.includes('Archive')||trade.includes('Mail')
 if(books){
   s.hit(0,-4.26,7,.6,2.62)
   s.draw(k=>shelves(k,0,-4.26,7,2.62),54)
 }else if(!bread&&!cafe)for(let i=-2;i<=2;i++)cargo(s,i*1.38,-3.92,i%2?1:2)
 if(!cafe)for(const d of sides){
   s.block('timber',timber,d*4,0,.8,1.42,1,4.59)
   s.draw(k=>{
     k.box('timber',0xbe834f,d*4,1,.8,1.56,.16,4.68)
     for(let j=-2;j<=2;j++){
       const z=.8+j*.84
       if(books){
         for(let i=0;i<3+j;i++)k.box('cloth',i%2?0x805232:0x29524c,d*4,1.16+i*.088,z,.56,.088,.38,{yaw:i*.119})
       }else{
         k.lathe('plaster',j%2?0x9d5935:0x496a66,d*4,1.16,z,[[.16,0],[.24,.14],[.21,.28],[.12,.37],[.14,.42],[.09,.42],[.1,.33]],12)
       }
     }
   },65)
 }
 s.lamp(0,.12,1)
}

// Each 40 cm tread leaves room for the controller's padded foot radius.
export function steps(at,n){
 for(let i=0;i<n;i++){
   at.block('ashlar',i%2?0xb5a690:0xbdae99,0,i*.2-.6,-.2-i*.4,4,.8,.403).deck=true
 }
 for(const d of sides){
   at.draw(k=>{
     for(let j=0;j<=n;j+=5)k.box('metal',iron,d*1.97,j*.2-.24,-j*.4,.1,1.28,.103)
     for(const y of [-.56,1])beam(k,'timber',timber,[d*1.97,y,0],[d*1.97,y+n*.2,-n*.4],.16)
   })
   const rail=at.hit(d*1.97,-n*.2,.14,n*.4,1+n*.2,-.58)
   rail.soffit=(u,v)=>at.y+n*.1-v*.5-.66
   rail.roof=(u,v)=>at.y+n*.1-v*.5+1.1
 }
}
