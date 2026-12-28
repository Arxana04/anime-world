import {ridges,mountainStone} from '../../../orography.js'
import {province} from '../../../province-plan.js'
import {naturalArch} from '../../../strata.js'
import {outcrop,timber,brass,ivory,beam,moving,PI,lantern,sides} from '../../../province-craft.js'
import {townHouse,fenceLine} from '../../../streetscape.js'
import {lerp,noise,smooth} from '../../../../shared/terrain-math.js'
import {hall,cargo} from './craft.js'

const {max,abs,sin}=Math
const uplift=ridges([
 [-320,-338,110,120,97],[-98,-279,66,119,79],[-382,32,116,218,103],
 [-101,24,83,105,51],[364,-250,111,169,113],[218,-286,151,177,98],
 [371,97,68,158,58],[288,314,156,88,82],
])
const stone=mountainStone(105,0x655f51)
function fields(z){
 const h=lerp(40,18,smooth(z,-60,58))
 return lerp(h,.21,smooth(z,122,205))
}

export function landscape(){
 return province({
   seed:6610,rough:15,fieldColor:0x7d9c52,
   trails:[[-220,-340,-220,288,4],[-220,88,-181,88,3],[-220,216,-134,216,4],[130,216,260,216,5],[260,216,260,-169,5]],
   pads:[[-220,-180,40,116,0xbfac91],[-220,88,18,44,0x93a856],[260,-74,8,106,0xb9a988],[217,210,.21,69,0xbdac91]],
   climate:(x,z)=>{
     if(x<0){
       if(z>240&&z<351&&abs(x+220)<95)return null
       if(abs(x+220)<118&&z<-60&&z>-289||abs(x+220)<52&&z>42&&z<132||z>190&&z<247&&x>-248)return null
       return x<-334||z<-309?'pine':'oak'
     }
     if(x>135&&x<369&&z>-190&&z<40||x>102&&x<306&&z>127&&z<275)return null
     return z<0?'pine':'willow'
   },
   relief:uplift,
   excavate(x,z,h){
     if(x>0){
       const y=lerp(8,.21,smooth(z,40,149))
       const q=max(abs(x-260)-106,abs(z+74)-114)
       const dock=max(abs(x-215)-97,abs(z-210)-66)
       const road=max(abs(x-260)-10,abs(z-98)-66)
       return lerp(y,h,smooth(Math.min(q,dock,road),0,39))
     }
     const city=max(abs(x+220)-112,abs(z+180)-104)
     const plateau=lerp(40,h,smooth(city,0,57))
     const trench=max(abs(x+220)-80,abs(z+180)-68)
     if(trench<=0)return 4
     const width=12+smooth(z,15,57)*32+smooth(z,144,203)*45*(1-smooth(z,222,248))
     const path=max(abs(x+220)-width,-z-350,z-301)
     const coast=lerp(plateau,41+noise(x*.057,z*.065)*6,smooth(z,220,248)*(1-smooth(z,260+sin(x*.059)*11,271+sin(x*.059)*11)))
     return lerp(fields(z),coast,smooth(path,0,19))
   },
   coastline(x,z,y){
     const edge=114+21*sin(z*.018)+15*noise(x*.017,z*.018)
     const pier=1-smooth(abs(z-216),55,100)
     const coast=x<0?lerp(Math.min(94,edge),edge,smooth(z,-65,10)):edge
     const margin=abs(x)-lerp(coast,144,pier)
     if(x<0)y=lerp(y,-9,smooth(z,298+sin(x*.057)*8,329))
     return lerp(-11,y,smooth(margin,-16,0))
   },
   tint(c,x,z,y,rise){
     if(x<0&&z>241&&y<2.1)c.set(0xe8d39a)
     else if(rise>.76)c.set(0x766d60)
     else stone(c,x,z,y)
     return z>248&&x<0?0:1
   },
 })
}

function mill(s){
 const shaft=s.disk(0,0,4.42,15)
 shaft.deck=true
 s.draw(k=>{
   k.lathe('plaster',0xd6bf9a,0,0,0,[[4.43,0],[3.1,15],[0,15]],18)
   k.lathe('rubble',0x877c69,0,0,0,[[4.53,0],[4.5,1.17],[4.37,1.44]],18)
   for(const y of [4,8,14])k.lathe('timber',timber,0,y,0,[[4.57-y*.089,0],[4.57-y*.089,.24]],18)
   k.lathe('tile',0x853c30,0,15,0,[[0,0],[4.04,0],[3.96,.21],[.22,4.8],[0,5]],18)
   for(let j=0;j<6;j++)k.at(0,0,0,j*PI/3,()=>{
     k.box('timber',timber,0,5,3.94,1.17,1.92,.21)
     k.box('glass',0x283235,0,5.13,4.05,.92,1.61,.06)
     k.box('ashlar',ivory,0,4.91,4.09,1.45,.17,.34)
   })
   k.box('timber',timber,0,0,4.28,1.81,2.99,.4)
   k.box('timber',timber,0,11.79,4.62,.55,.42,3.33)
 })
 s.disk(0,0,3.94,20,15).roof=(u,v)=>s.y+20-Math.hypot(u,v)*1.23
 s.move((parent,materials)=>{
   const sail=moving(parent,materials,k=>{
     for(let j=0;j<4;j++)k.at(0,0,0,0,()=>{
       k.box('timber',timber,0,0,0,.24,10.07,.23)
       for(let i=0;i<11;i++)k.box('timber',0x925630,.81,2.95+i*.66,.12,2.06,.072,.13)
       k.box('timber',timber,1.67,2.94,0,.11,6.68,.12)
       for(let i=0;i<5;i++)k.box('cloth',ivory,.82,3.03+i*1.32,.035,1.58,1.26,.055,{base:true})
       beam(k,'metal',brass,[0,.9,.14],[1.67,3,.14],.061)
     },0,j*PI/2)
     k.box('metal',brass,0,-.41,.17,.82,.82,.37)
   })
   sail.position.set(0,12,6.31)
   return t=>{sail.rotation.z=t*.31+.48}
 })
}
export function paradis(p){
 mill(p.site(-240,88,18,PI/2))
 mill(p.site(-202,115,18,-PI/2))
 hall(p.site(-193,88,18,-PI/2),'Blue Cornflower','Mill shop')
 for(const d of sides){
   for(const z of [64,107]){
     if(d>0&&z===107)continue
     townHouse(p.site(-220+d*33,z,18,-d*PI/2),{frame:timber,levels:2,w:13,d:10,shutters:0x365648})
   }
   for(const z of [62,112]){
     fenceLine(p.site(-220+d*6,z,18,PI/2),10,2)
     lantern(p.site(-220+d*5,z,18),0,0)
   }
   for(let i=0;i<7;i++){
     const z=-46+i*34
     if(i===4)continue
     p.meadow(-220+d*19,z,26,33,511,[0x91acfd,0xf9eab8,0x9982de],1.28)
     p.meadow(-220+d*43,z,21,34,363,null,1.61)
   }
 }
 cargo(p.site(-232,81),0,0,2)
 naturalArch(p.site(-175,285),{width:17,depth:12,height:27,clear:14,cap:0x829c54,wall:0x675c51,rock:0x494344})
 // Broken spurs on both lips of the cove and a low reef in the tide line.
 const basalt=[0x373938,0x514e49,0x686559,0x7d7b66]
 for(const [x,z,r,h] of [[-198,277,5,7],[-188,298,4,4],[-178,304,8,11],
   [-148,313,9,21],[-262,298,7,8],[-277,308,9,13],[-195,317,5,7],[-246,319,4,6]]){
   outcrop(p.site(x,z),r,r*.74,h,basalt,x)
 }
 for(let i=0;i<88;i++){
   const x=-259+p.rand()*72,z=289+p.rand()*29
   if(abs(x+220)<6)continue
   const r=.08+.68*p.rand()
   outcrop(p.site(x,z),r,r*.79,r*.58,basalt,i,6)
 }
 p.forest(3650)
}
