import {PI,sides,timber,brass,iron,lantern,beam,ring,cos,sin,outcrop,gableLanding} from '../../province-craft.js'
import {naturalArch} from '../../strata.js'
import {chalet} from './lodge.js'

const cap=0xf2f7ff, faces=[0x575b65,0x898992,cap], garnet=0x8d3237
function blade(at){
 outcrop(at,1.64,1.48,1.05,[0x4e505a,0x626779,0x85858e],1.51,11)
 at.disk(0,0,.14,3.46,.79)
 at.draw(k=>{
   // Four bevels and separate inlay catch the light even in back view.
   const tip=[[0,0,.076],[.144,0,0],[0,0,-.076],[-.144,0,0]]
   for(let i=0;i<4;i++){
     const [ax,,az]=tip[i],[bx,,bz]=tip[(i+1)%4]
     k.face('metal',i%2?0x678196:0xeaf7ff,[[ax*.69,.6,az],[bx*.69,.6,bz],[bx,2.42,bz],[ax,2.42,az]])
   }
   k.lathe('metal',brass,0,2.32,0,[[.117,0],[.212,.062],[.212,.24],[.091,.33]],8)
   k.lathe('cloth',garnet,0,2.56,0,[[.081,0],[.074,.63]],9)
   for(let i=0;i<6;i++)k.lathe('metal',iron,0,2.635+i*.1,0,[[.082,0],[.082,.027]],8)
   k.lathe('metal',brass,0,3.18,0,[[.089,0],[.139,.12],[.097,.24],[0,.34]],8)
   for(const d of sides){
      beam(k,'metal',brass,[0,2.51,0],[.59*d,2.38,0],.132,.098)
      beam(k,'metal',brass,[.54*d,2.4,0],[.69*d,2.49,0],.115)
      k.at(0,2.5,.199*d,0,()=>k.box('daylight',0x97ddff,0,-.066,0,.132,.132,.058),0,PI/4)
   }
 })
}

function smithy(at){
 const w=13,d=10,h=4.23
 at.block('rubble',0x7e6f65,0,-.15,-4.69,w,h+.18,.64)
 for(const s of sides){
   at.block('rubble',0x8e7a68,6.19*s,-.1,-1.97,.62,h+.1,5.8)
   for(const j of [1.21,4.62])at.block('timber',timber,6.18*s,0,j,.41,h,.41)
 }
 gableLanding(at,w,d,h,3.75)
 at.draw(k=>{
   k.gable('tile',0x734c38,0,h,0,w,d,3.75,{trim:timber,wall:0xbd995f,wallSkin:'timber'})
   k.box('timber',timber,0,h-.33,4.64,w,.38,.37)
   k.sign(0,3.6,4.91,3.36,.81,'Forge','',brass)
   for(const s of sides)beam(k,'timber',timber,[s*6.18,2.89,4.59],[s*4.67,4,4.59],.197)
   k.box('brick',0x704b3d,0,.05,-3.36,4.62,4.23,2.14)
   k.box('plain',iron,0,.09,-2.27,3.77,2.56,.11)
   k.box('rubble',0x6d6661,0,-.01,-2.14,4.15,.58,1.13)
   for(let i=-9;i<=9;i++){
     k.lathe('daylight',i%2?0xffcd6a:0xff712d,.165*i,.53,-2.05,[[.19,0],[.114,.45],[.084,.61],[0,.78+.48*sin(i*4.3)]],6)
     k.box('metal',iron,.181*i,.46,-1.78,.048,.7,.044)
   }
   k.box('metal',iron,0,1.05,-1.78,3.36,.049,.049)
   k.box('brick',0x66483c,0,h,-3.42,1.53,4.49,1.47)
   k.box('ashlar',0x6a5f59,0,h+4.34,-3.42,1.8,.38,1.79)
   k.lathe('timber',timber,-1.6,0,2.09,[[.57,0],[.47,.71],[0,.71]],10)
   k.box('metal',iron,-1.6,.69,2.09,.68,.36,.46)
   k.box('metal',0x575e64,-1.6,.98,2.09,1.48,.21,.55)
   k.box('daylight',0xff7c30,-1.77,1.19,2.14,1.23,.05,.138)
   for(let i=-3;i<=3;i++)beam(k,'metal',0xbdd1dc,[4+i*.244,.02,-2.37],[4.13+i*.24,2.72,-3.26],.103,.056)
   k.box('timber',timber,4,1.52,-2.92,2.21,.17,.21)
   for(const d of sides)k.box('timber',timber,4+d,0,-2.92,.15,1.81,.19)
   k.lathe('timber',timber,3.78,0,2,[[.86,0],[.98,1.13],[.87,1.13],[.79,.16],[0,.16]],12)
   k.lathe('glass',0x419296,3.78,.98,2,[[.89,0],[0,0]],12)
   for(const h of [.15,.9])k.lathe('metal',iron,3.78,h,2,[[.88+h*.116,0],[.896+h*.116,.1]],12)
 })
 at.hit(0,-3.17,4.51,3.12,4.23)
 at.hit(0,-3.42,1.77,1.77,h+4.71,h)
 at.disk(-1.6,2.09,.63,1.24)
 at.disk(3.78,2,.99,1.13)
 at.hit(4,-2.91,2.23,.94,2.64)
 at.lamp(0,0,-1.56,0xff7629,6.3)
}

export function village(p){
 const lane=p.site(256,256)
 for(const d of sides){
   for(let j=0;j<4;j++){
     const home=lane.at(d*(12.32+(j%2)*1.84),24-15.76*j,0,-d*PI/2)
     if(j===2&&d<0)smithy(home)
     else chalet(home,{shade:[0x805235,0x96683f,0xa26a3e,0x73432c][j],label:j===1&&d>0?'Wayside':'' ,snow:false})
     const tree=lane.at(d*21.72,21.4-j*15.77)
     tree.tree(0,0,'amber',1.42)
     lantern(lane,d*5.69,16.36-15.69*j,2.72)
     if(j===2)continue
     p.meadow(256+d*5.04,277-15.76*j,1.8,5.5,72,[0xe9b974,0xc54a3d,0xe9e2e6],.83)
     const outer=lane.at(d*29.83,25-16*j,0,d===1?PI:0)
     chalet(outer,{shade:j===1?0x79452e:0xb68759,snow:false})
   }
 }
 lane.draw(k=>{
   for(let i=0;i<3;i++)ring(k,'rubble',0x897866,0,.037,0,4.84-i*.245,.182,40)
 })
 for(const d of sides){
   for(let i=0;i<9;i++){
     const x=d*(12.05+1.83*sin(i*1.8+d)),z=180+i*5.42
     const ledge=p.site(256+x,z)
     outcrop(ledge,5.93,7.52,7.72+5.36*(.66+sin(i*1.84)**2),faces,1.45*i+d)
     if(i%2)ledge.tree(6*d,0,'fir',1.94)
   }
   for(let i=0;i<8;i++){
     const rock=p.site(256+d*(4.69+.71*sin(i)),195.7+3.02*i)
     outcrop(rock,.74+1.04*sin(i)**2,1.74,.84+1.04*cos(i)**2,faces,i*.76)
   }
   for(let i=0;i<3;i++)outcrop(p.site(256+d*(8.89+i*7),219+i),5.3,4.29,11+i*3.81,faces,i)
 }
 naturalArch(p.site(256,187),{width:12.9,depth:16,clear:8.6,height:13.66})
 for(let i=-2;i<=2;i++)outcrop(p.site(256+i*5.67,178),6.83,4.09,16.9+sin(i)*1.77,faces,i)
 blade(p.site(256,188))
 const grove=p.site(256,202,10)
 grove.draw(k=>{
   for(let j=0;j<244;j++){
      const x=6.63*sin(j*1.733),z=18*cos(j*3.99)
      const r=.056+.147*cos(j*.733)**4
      k.lathe('rock',z<-6.92?0x575564:j%2?0xbbc3d0:0x8c9298,x,-.022,z,[[r,0],[r*.71,.041],[0,r*.57]],5)
   }
 },81)
}
