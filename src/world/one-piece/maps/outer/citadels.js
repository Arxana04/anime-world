import {harbor} from './naval.js'
import {orb} from './port.js'
import {PI,sides,brass,ivory,beam,arch,outcrop,circle,shop,spire} from '../../../province-craft.js'

function pagoda(s,tiers,w,paint){
 for(let j=0;j<tiers;j++){
   const r=w*(1-.12*j),y=j*6
   s.block('plaster',ivory,0,y,0,r,5,r)
   s.draw(k=>{
     for(let i=0;i<4;i++)k.at(0,y,0,i*PI/2,()=>{
       k.box('timber',paint,0,.24,r/2,r+.18,.42,.42)
       for(let t=-2;t<=2;t++){
         k.box('glass',0x264354,t*r*.18,1.34,r/2+.04,r*.136,2.31,.15)
         k.box('timber',paint,t*r*.18,1.34,r/2+.15,.13,2.31,.11)
       }
       const a=r/2+2.4,b=r*.37
       for(let m=-4;m<4;m++){
         const pt=(n,q)=>[n*q/4,4.34+.95*(n/4)**4+(q===b?1.74:0),q]
         const u=pt(m,a),v=pt(m+1,a)
         k.face('tile',0x254d5d,[u,v,pt(m+1,b),pt(m,b)])
         k.face('timber',0x552927,[v,u,pt(m,b),pt(m+1,b)])
         beam(k,'timber',paint,u,v,.36)
         beam(k,'metal',m===-4?brass:0x417087,u,pt(m,b),m===-4?.3:.12)
       }
     })
     k.box('tile',0x244455,0,y+5.84,0,r*.76,.23,r*.76)
   })
   s.hit(0,0,r+4.7,r+4.7,y+6,y+4.2)
 }
 s.draw(k=>spire(k,0,6*tiers,0,w*.27,6,paint))
}

export function bloom(s){
 pagoda(s.at(0,-28,8.4),5,19,0x9e2d27)
 const curve=[[-13,0,-47],[-21,21,-44],[-24,46,-38],[-14,57,-30],[4,62,-27],[16,59,-29],[26,52,-34]]
 s.draw(k=>{
   for(let j=1;j<curve.length;j++){
     const [x,y,z]=curve[j]
     beam(k,'timber',0x623034,curve[j-1],curve[j],11-j,9-j*.7)
     // Offset forks and green crowns make the trunk readable behind
     // the palace roof even at the start of the pier.
     if(j>1)circle(9,(a,i)=>{
       const u=x+(7+1.78*Math.sin(i*8))*Math.sin(a),v=z-5+9*Math.cos(a)
       const t=y+5+1.63*Math.sin(a*4)
       beam(k,'timber',0x5e3833,[x,y,z],[u,t,v],.65)
       orb(k,'plain',[0x3e8b4d,0x72aa56,0x388364][i%3],u,t+.75,v,5.78,2.3,9)
       orb(k,'plain',[0x81b648,0x78ba56,0x419651][i%3],u-.74,t+2.4,v+1.68,3.59,1.77,8)
     })
     if(j>1)circle(19,(a,n)=>{
       const tx=x+(6+1.96*Math.sin(n*3))*Math.sin(a),ty=y+4+2*Math.sin(5*a),tz=z+7*Math.cos(a)
       beam(k,'timber',0x613831,[x,y,z],[tx,ty,tz],1.06)
       orb(k,'plain',[0xfab1cc,0xec83ac,0xffced6][n%3],tx,ty,tz,4.6,2.67,8)
     })
   }
 })
 s.disk(-13,-47,4,12)
 for(const d of sides){
   s.tree(d*8,5,'blush',1.35)
   s.tree(d*9,61,'blush',1.52)
   s.tree(d*12,-8,'blush',1.52)
   for(let i=0;i<10;i++){
     const z=-43+i*11
     shop(s.at(d*(30+(i%2)*2),z,0,-d*PI/2),{wood:true,w:8,d:8,levels:1+i%3,roof:[0xb05c27,0x34777a,0x725487][i%3],hearth:false})
     s.tree(d*(42+i%3*3),z,'blush',1.45+i%3*.44)
   }
   for(let i=0;i<5;i++)outcrop(s.at(d*(52+i*3),-47+i*20,-3),10,13,21+14*Math.sin(i*4+d),[0x536771,0x72787a,0x708759],i)
   s.block('timber',0xb13822,4*d,0,58,.61,6.9,.61)
 }
 s.draw(k=>{
   for(const y of [5.2,6.62])k.box('timber',0xaf301b,0,y,58,11.4,.48,.47)
   k.box('tile',0x263544,0,7,58,12,.35,.67)
   for(let i=-3;i<=3;i++)orb(k,'glass',0xff7549,i,4.6,58,.31,.52)
 })
}

export function bastion(s){
 harbor(s)
 s.block('ashlar',0xd1dce4,0,0,-46,58,29,16)
 for(const d of sides){
   s.block('ashlar',ivory,19*d,0,-28,16,19,21)
   for(const [x,z,h] of [[50,28,38],[41,-31,47]]){
     const peak=s.at(d*x,z)
     outcrop(peak,14,14,h,[0x6e6471,0x968484,0xb7a7a4],x*d)
     pagoda(peak.at(0,0,h-.7),1,6,0x973537)
     peak.draw(k=>{
       k.box('metal',brass,0,h+9,0,.2,9,.2)
       k.box('cloth',ivory,4,h+14,0,8,4,.13)
       k.box('cloth',0x264475,4,h+14,0,8,.51,.18)
     })
   }
   for(let i=0;i<5;i++){
     const tower=s.at(d*(20+10*i),62-2*i*i)
     tower.disk(0,0,5,8)
     tower.draw(k=>{
       k.lathe('ashlar',ivory,0,-1,0,[[5,0],[4,8],[5,8.4],[5,9],[0,9]],14)
       for(let j=-2;j<=2;j++)k.box('metal',0x26374a,j*1.4,4,3.55,.69,.69,3)
     })
   }
 }
 pagoda(s.at(0,-46,29),4,25,0xb1362d)
 s.draw(k=>{
   for(let i=-6;i<=6;i++)k.box('glass',0x364e6d,i*4,25,-37.89,1.34,2.6,.3)
   for(const d of sides)for(let i=0;i<4;i++){
     k.box('ashlar',0xa8bdd7,d*(13+4*i),0,-17.19,1.2,20,1.44)
     arch(k,d*(13+4*i),19.94,-17.19,1.4,.41,1)
   }
 })
}

export function watercourse(s){
 for(let i=-4;i<=4;i++){
   const x=i*15
   s.block('brick',0xad7052,x,0,-58,3,20,6)
   if(i<4)s.draw(k=>arch(k,x+7.5,14,-58,6,1.55,6,0xd69b6f))
 }
 s.block('ashlar',ivory,0,20.5,-58,124,3,6.5)
 for(const d of sides){
   const b=s.at(13*d,-27)
   b.disk(0,0,4.2,34)
   b.draw(k=>{
     k.lathe('ashlar',0xf0c49b,0,0,0,[[4,0],[4,29],[4.8,30],[4.8,34],[0,34]],16)
     spire(k,0,34,0,4.7,12,0xb6462d)
     circle(10,a=>k.at(0,0,0,a,()=>k.box('glass',0x364866,0,30.45,4.71,1.1,2.86,.3)))
   })
   for(let i=0;i<6;i++){
     const q=s.at(d*(31+i%2*5),i*11-7,0,-d*PI/2)
     if(d<0&&i>0&&i<5)continue
     shop(q,{levels:2+i%3,wall:i%2?0xf9d67d:0xf8ad99,awning:0xb84837})
   }
 }
 const arena=s.at(-46,17)
 circle(20,(a,i)=>{
   const bay=arena.at(20*Math.sin(a),20*Math.cos(a),0,a)
   bay.block('ashlar',ivory,3.09,0,0,1.08,10,3)
   bay.block('ashlar',0xd49c68,0,9.76,0,6.95,1.3,3.69)
   bay.draw(k=>arch(k,0,7,0,2.57,.66,3))
   if(i%5===0)bay.block('brick',0xaf4728,0,11,0,3,1.84,3)
 })
 arena.draw(k=>k.lathe('paving',0xdeb368,0,.06,0,[[18,0],[0,0]],36))
 s.draw(k=>k.lathe('tile',0x28779a,0,8.47,-28,[[11,0],[10,6],[6,11],[0,13]],20))
}
