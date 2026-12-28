import {lerp,smooth,noise} from '../../../../shared/terrain-math.js'
import {cascade} from '../../../cascade.js'
import {channel} from '../../../province.js'
import {PI,sides,cos,sin,outcrop,timber,beam,lantern} from '../../../province-craft.js'
import {sentinel} from './stone.js'

const {abs,max}=Math
const moss=[0x4d5c5a,0x747e75,0x728455]
export function height(x,z,h){
 const u=x+220,a=abs(u)
 const blend=1-smooth(max(a-110,abs(z-201)-126),0,55)
 if(!blend)return h
 // A second river feeds the fall from above the ledge. A swimmer can
 // climb either bank and a shallow lip makes the drop visible from above.
 const crest=1-smooth(z,152,160)
 // Keep a full dry terrain cell beyond each bank. The water surface has
 // three straight outer edges, but none of them may be exposed from above.
 const spread=smooth(152-z,2,49)
 const width=12.5+spread*(11.7+2.11*sin(z*.12))
 const bendU=u+spread*2.34*cos(z*.151)
 const bank=smooth(abs(bendU),width-4.2,width+2.13)
 const upper=57.6+2.13*noise(u*.089,z*.049)-10*(1-bank)*smooth(z,82+4*sin(u*.23),96+3*sin(u*.16))
 const bend=42+3.2*noise(z*.08,u*.11)+4.2*sin(z*.057)
 const flank=smooth(a,bend-2,bend+29)*(1-smooth(z,240,298))
 const cliff=57+31*noise(u*.029,z*.039)+8*noise(u*.14,z*.07)
 const shore=1-smooth(max(a-24,abs(z-214)-39),-4,15)
 const floor=2.27-8.31*shore
 let base=lerp(floor,upper+12*flank,crest)
 base=lerp(base,cliff,flank)
 // A path behind the cascade joins the base of both cliffs above the foam.
 if(a<46&&z>=160&&z<=165)base=2.27
 if(a<=13&&z>=144&&z<=152)base=50.33
 if(z===152&&a===12)base=53.52
 if(z===152&&a===16)base=58.16
 return lerp(h,base,blend)
}
export function topRiver(x,z){
 return abs(x+220)<34&&z>=74&&z<=152?54.1:-2
}
function footbridge(at){
 const deck=at.block('timber',timber,0,-.43,0,82,.46,3.51)
 deck.deck=true
 for(const s of sides){
   at.hit(0,1.67*s,82,.19,1.16)
   at.draw(k=>{
      for(let i=0;i<2;i++)k.box('timber',0x5b3c29,0,.4+i*.59,s*1.67,82,.1,.12)
      for(let i=-10;i<=10;i++)k.box('timber',0x8e5133,4.07*i,-.25,s*1.67,.19,1.59,.22)
   })
 }
 for(let j=0;j<8;j++){
   const pier=at.at((j-3.5)*9.91,0)
   pier.block('rubble',0x787468,0,-10,0,1.48,9.61,3.42)
   pier.draw(k=>{
     for(const d of sides)beam(k,'timber',timber,[0,-2.62,1.54*d],[2.52,-.36,1.54*d],.27)
   })
 }
}

export function valley(p){
 const place=p.site(-220,200,2.27)
 // A narrow bridge at the foot of the water leaves a view through the
 // froth on the ground and supports the long walk to the other bank.
 channel(p.site(-220,113),68,78,54.1,0x1b777d,0x89c5bc)
 cascade(p.site(-220,152,54.1),{width:25,drop:56.16,reach:24,runUp:9})
 for(const d of sides){
   const foot=place.at(d*32.64,-2,-4.27,-d*PI/2)
   sentinel(foot,d>0)
   for(let j=0;j<14;j++){
     const z=146+j*8.86,x=d*(47+4.31*sin(j*1.97))
     const peak=32+14.01*(1+cos(j*1.87+.8))
     const knoll=p.site(-220+x,z,p.ground(-220+x,z)-3.6)
     outcrop(knoll,10.71,11.28,peak,moss,j*1.71+d,9)
     if(j%2===0&&z>204)outcrop(p.site(-220+d*35.82,z),5.7,4.33,4.52+sin(j),moss,j)
     for(let i=0;i<3;i++){
       const u=d*(76+i*7.94)
       place.tree(u,z-199.4+i*2.81,'oak',1.33+p.rand())
     }
   }
   for(let j=0;j<6;j++){
      const x=d*(18.2+2.36*sin(j*.72)),z=153-j*4.25
      outcrop(p.site(-220+x,z),6.18,5.87,7.41+3*cos(j*.68),moss,j)
   }
   for(let j=0;j<11;j++){
     const z=83+j*5.22,x=d*(31+2.61*sin(j*1.73))
     if(j%3!==2)place.tree(x,z-200,j%2?'willow':'oak',1.19+.43*cos(j))
     outcrop(p.site(-220+x-1.8*d,z+2,p.ground(-220+x-1.8*d,z+2)-1.67),3.49,3.64,3.68+2.3*cos(j*1.42),moss,j)
   }
   for(let j=0;j<7;j++){
     const x=-220+d*(16.62+3.78*j)
     const at=p.site(x,155.35,1.8)
     outcrop(at,4.54,4.12,48.2+12*cos(j*1.31+d),moss,j*1.35)
   }
   for(let j=0;j<3;j++){
     const x=d*(10+6.08*j)
     place.tree(x,84+j*8.18,'willow',1.22+p.rand())
     p.meadow(place.x+x,280,8,21,223,null,1.18)
   }
   lantern(place,5.52*d,78.8,2.72)
   for(let j=0;j<6;j++)lantern(place,5.89*d,86.64+7.12*j,3.14)
 }
 footbridge(place.at(0,43))
}
