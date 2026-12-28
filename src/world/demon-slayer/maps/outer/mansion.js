import {sides,PI,pavement,brass} from '../../../province-craft.js'
import {hall,gate,frame,roof} from './timber.js'
import {ward,jars,teaRoom} from './rooms.js'

function butterfly(k,x,y,z){
 for(const s of sides)for(const upper of [false,true]){
  const h=upper?.66:.46
  k.at(x,y,z,0,()=>{
   k.box('cloth',0x332e4d,0,0,0,h*.68,h,.057)
   k.box('cloth',upper?0x8364a8:0x68baa9,0,.049,.028,h*.53,h-.10,.05)
   for(let j=-1;j<=1;j++)k.box('plain',0xf7eddb,j*.128,h-.137,.066,.059,.054,.035)
  },0,s*(upper?.82:2.16))
 }
 k.box('metal',brass,x,y-.25,z+.035,.073,.58,.08)
}

export function mansion(p){
 const court=p.site(-156,168)
 const main=court.at(0,-30)
 hall(main,20,14,{name:'Recovery Ward',levels:2,cloth:0x735a9c})
 ward(main)
 main.draw(k=>{
  for(const s of sides){
   k.box('timber',frame,s*6,4.38,7.28,2.25,2.12,.15)
   butterfly(k,s*6,5.34,7.4)
  }
 })
 gate(court.at(0,35),8,5.5,'蝶 • Butterfly Mansion')
 pavement(court,0,5,6,54)
 pavement(court,0,0,53,5,0xb6b1a8,.023)
 for(const s of sides){
  const wing=court.at(s*32,0,0,-s*PI/2)
  hall(wing,22,12,{pass:s===1,name:s===1?'East Dispensary':'Tea Pavilion',cloth:0x418277})
  if(s===1){
   for(let j=-2;j<=2;j++)if(j)jars(wing.at(j*4,-5.42),0x537663)
   for(const t of sides){
    wing.block('timber',frame,t*5,.15,-1,5,.81,1.21)
    wing.draw(k=>{
     for(let i=0;i<5;i++){
      k.lathe('plain',0xb7d1c9,t*(3+i),.96,-1,[[.16,0],[.22,.22],[.18,.25],[0,.08]],9)
      k.box('cloth',0xf5eddc,t*(3+i),.967,-.57,.34,.043,.22)
     }
    },40)
   }
  }else teaRoom(wing,22,12,1)
  for(const t of sides){
   const z=t*14
   court.tree(s*22,z,'blush',1.31)
   for(let j=0;j<3;j++){
    const x=s*(6+j*3.31)
    court.block('rubble',0x817963,x,-.1,z,2.94,.24,10)
    p.meadow(court.x+x,court.z+z,2.79,9.78,115,[0xcbafe9,0xffe5e8,0xc9c5ff],1.5)
   }
  }
  p.meadow(court.x+s*15,207,19,6,580,[0xc481ab,0xdbaed9,0xf8c7e5],1.5)
  for(let j=0;j<5;j++)court.tree(s*(8+j*7),30,'willow',1.1)
  const walk=court.at(s*17,-23)
  roof(walk,11,3.4,3.42,1.26)
  for(const t of sides)for(const v of sides)walk.block('timber',frame,t*4.53,0,v*1.44,.19,3.39,.19)
  for(let j=0;j<=12;j++){
   const b=court.at(s*(6+j*3),35)
   b.block('plaster',0xdfd3bc,0,-.1,0,3,2.19,.42)
   b.block('slate',0x434756,0,2.09,0,3,.17,.69)
   b.block('timber',frame,s*1.5,0,0,.21,2.29,.54)
  }
 }
}
