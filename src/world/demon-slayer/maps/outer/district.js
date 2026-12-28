import {PI,beam,sides,pavement,brass} from '../../../province-craft.js'
import {townHouse} from '../../../streetscape.js'
import {frame,gate,hall,lacquer,lantern,paper,tile} from './timber.js'
import {teaRoom} from './rooms.js'

function crossing(a){
 const line=i=>[i*1.85,5.6+i*i*.09,0]
 a.draw(k=>{
  for(let i=-4;i<=4;i++){
   const [x,y]=line(i)
   if(i<4)beam(k,'timber',frame,line(i),line(i+1),.046)
   lantern(k,x,y-.68,0,i%2?0xff4c26:paper)
   k.box('metal',brass,x,y-.33,0,.03,.36,.03)
  }
  for(const s of sides)beam(k,'timber',frame,line(s*4),[s*8,7.19,0],.046)
 })
 a.lamp(0,.03,0,0xff9b4d,5.6)
}

export function district(p){
 const a=p.site(156,168)
 pavement(a,0,0,15.8,153,0x88605a)
 pavement(a,0,0,109,12,0x987767,.024)
 for(const s of sides){
  gate(a.at(0,s*71),11,7.1,s>0?'花灯り • Lantern Road':'北門 • Mountain Gate')
  for(let j=0;j<3;j++){
   const dz=(j-1)*40+s*11
   cart(a.at(s*6.52,dz,0,-s*PI/2),j+(s===1?1:0))
  }
  for(const t of sides){
   for(let j=0;j<3;j++){
    const z=t*(18+20*j),i=j+(t>0?3:0)+(s>0?6:0)
    const shop=a.at(14*s,z,0,-s*PI/2)
    const name=['Vermilion','Reed Moon','Swallow','Peony','Carp','Chrysanthemum','Ginkgo','Nine Bells','Lantern Iris','Crane','Kingfisher','Orchid'][i]
    hall(shop,18,12,{name,levels:[3,2,3,4,3,2,4,3,2,3,2,3][i],
     cloth:[0x893740,0x214863,0x754376,0xc65538][i%4],wood:i%3===0?0x72252a:frame,
     tint:i%2?0xffbe62:0xec9775,top:i%2?tile:0x473845})
    teaRoom(shop,18,12,i)
    if(s===1)crossing(a.at(0,z))
    shop.draw(k=>{
     for(let x=-7;x<=7;x+=2){
      lantern(k,x,6.54,7.01,x%3?0xe44828:paper)
      k.box('metal',brass,x,6.86,7.01,.052,.42,.052)
     }
     for(const sign of sides){
      k.box('timber',frame,sign*7.73,4.34,7.18,.18,2.83,1.6)
      for(const face of sides)k.sign(sign*7.85,5.8,7.21,1.45,2.72,['花','月','香','茶'][i%4],'',brass,face*PI/2)
     }
    },88)
    townHouse(a.at(35*s,z,0,s*PI/2),{w:17,d:12,levels:2+(i%3),wall:0xdab18e,roof:tile,frame,smoke:false,door:false})
   }
  }
  for(const t of sides)for(let j=-2;j<=2;j++){
   const x=s*(48+12*j)
   a.tree(x,t*5,'amber',1.18)
   a.lamp(x,0,t*5,0xff6747)
  }
  for(const t of sides)a.draw(k=>{
   for(let i=0;i<43;i++)k.box('rubble',i%2?0x5d4b52:0x58494a,s*6.26,.019,t*(7+i*1.5),.34,.044,1.46)
  },67)
  gate(a.at(s*53,0,0,PI/2),7.4,5.75,s<0?'Butterfly Road':'Autumn Gate')
 }
 for(let j=0;j<5;j++){
  const a=p.site(235,130+j*19,6,-PI/2)
  townHouse(a,{w:16,d:11,wall:0xecc692,frame:lacquer,levels:j===2?6:2,smoke:false,roof:tile})
 }
}

// Narrow market carts stay behind the line of paving stones, keeping the
// entire centre of the avenue free for traffic.
function cart(a,i){
 a.block('timber',frame,0,.19,0,3.31,.86,1.37)
 a.block('timber',0x9f5a37,0,1.05,0,3.59,.118,1.64)
 const color=[0x934046,0x326165,0x634473][i%3]
 for(const s of sides)a.block('timber',frame,s*1.47,0,-.47,.088,2.72,.092)
 a.draw(k=>{
  k.box('cloth',color,0,2.7,0,3.75,.083,1.73,{rx:.17})
  k.box('timber',0x80482e,0,2.51,.87,3.87,.081,.083)
  for(let j=-3;j<=3;j++)k.box('cloth',color,j*.53,2.13,.88,.516,.39,.045)
  k.sign(0,2.35,.92,2.15,.45,['団子 • Dango','お茶 • Tea','甘味 • Sweets'][i%3])
  for(const s of sides){
   k.at(s*1.14,.43,.762,0,()=>{
    k.lathe('timber',0x7b4729,0,0,0,[[.358,0],[.434,0],[.434,.095],[.358,.095],[.358,0]],12)
    for(let j=0;j<5;j++)k.box('timber',0xaf7147,0,0,0,.064,.095,.769,{yaw:j*PI/5})
    k.lathe('metal',brass,0,0,0,[[.09,0],[.09,.12],[0,.12]],8)
   },PI/2)
   k.box('timber',frame,s*1.66,1.17,0,.068,1.49,.068)
   lantern(k,s*1.46,1.99,.26,0xf35323)
  }
  for(let j=-1;j<=1;j++){
   const u=j*.78
   k.box('timber',0xc79a6c,u,1.17,.073,.73,.058,.71)
   if(i%3===1){
    k.lathe('plain',0x7c977f,u,1.23,0,[[.123,0],[.196,.16],[.18,.21],[0,.184]],9)
    k.lathe('plain',0x677741,u,1.424,0,[[.139,0],[0,.004]],9)
   }else for(let t=-1;t<=1;t++){
    k.box('timber',0xba8e51,u+.217*t,1.294,.11,.019,.021,.64)
    for(let n=0;n<3;n++){
     k.lathe('plain',[0x92ac5e,0xffedcc,0xf69b91][n],u+.217*t,1.23,.19*n-.153,[[.054,0],[.089,.074],[.058,.154],[0,.166]],6)
    }
   }
  }
 },49)
 a.lamp(0,.03,1,0xff974e)
}
