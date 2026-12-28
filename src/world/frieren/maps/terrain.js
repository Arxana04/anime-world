import {smooth,noise,lerp} from '../../../shared/terrain-math.js'
import {ridges,snowfall,mountainStone} from '../../orography.js'
import {outcrop,sides,lantern,sin,cos} from '../../province-craft.js'

const {abs,max}=Math
const peaks=ridges([
  [-327,50,74,69,74],[-302,2,59,75,87],[-321,-64,61,114,128],
  [-202,43,48,97,70],[-188,-10,81,96,131],[-220,-70,52,104,58],
  [-158,-119,144,73,76],[-320,-169,91,101,65],[-112,-199,81,97,86],
  [-295,-337,118,69,123],[-227,-367,91,84,111],[-126,-329,101,72,107],
  [-66,-229,61,79,62],[-39,-362,88,70,117],[12,-396,68,51,63],[45,-327,58,71,95],[49,-282,48,51,64],
  [338,-290,91,105,101],[295,-305,62,95,97],[192,-282,74,91,82],
  [216,-243,42,59,53],[300,-248,42,62,62],[248,-341,63,83,78],
  [188,198,75,63,74],[223,145,86,55,92],[272,151,51,48,76],[297,206,47,59,72],
  [-359,148,114,67,39],[-134,106,92,87,33],[112,249,47,49,31],
])
const snow=mountainStone(63,0x8c8992,0xecf3fd)
const gardens=mountainStone(112,0x6f7860,0xf8f4e2)
export function terrain(x,z,h){
 let y=peaks(x,z,h)
 function level(cx,cz,w,d,height,fall=14){
   const t=smooth(max(abs(x-cx)-w,abs(z-cz)-d),0,fall)
   if(t!==1)y=lerp(height,y,t)
 }
 level(-256,246,72,91,9)
 if(abs(x+256)<23)y-=7*(1-smooth(abs(z-251),1,5.78))*(1-smooth(abs(x+256),9,20))
 level(0,214,106,55,4)
 level(0,306,68,49,4)
 level(0,-14,87,83,4)
 level(-256,0,11,64,40,19)
 // The arched crossing spans a ravine cut through the plateau. Keep flat
 // landing cells at its two ends and use the same triangles below the span.
 y-=28*(1-smooth(abs(z),9,22))*(1-smooth(abs(x+256),13,33))
 level(-256,-256,54,44,2,47)
 level(-256,-216,11,34,2,32)
 level(0,-256,24,38,44,54)
 level(0,-331,7,36,40,31)
 level(134,-344,39,38,9)
 level(256,-272,18,42,18,9)
 level(256,-224,24,16,18,17)
 level(256,246,36,56,10,35)
 level(256,195,18,23,10,35)
 return y
}
// Final grading is after the noisy shoreline. This keeps the stone apron
// and all foundations on their bearing surface at both ends of the quay.
export function inlet(x,z,bed){
 const town=1-smooth(max(abs(x-219)-65,abs(z-344)-24),0,18)
 const bay=(1-smooth(abs(x-219),79,99))*smooth(z,364,376)
 const bluff=1-smooth(max(abs(x-134)-44,abs(z+359)-46),0,17)
 return lerp(lerp(lerp(bed,.55,town),-7.1,bay),9,bluff)
}
export function color(c,x,z,y,rise){
 const cliff=smooth(rise,.47,1.7)*(.7+.24*noise(x*.13,z*.11))
 if(z<-96&&x<77||x<-143&&z<105){
   snow(c,x,z,y)
   if(y<61&&z<82)c.lerp({r:.81,g:.87,b:.94},(1-smooth(y,43,64))*.84)
   c.lerp({r:.174,g:.209,b:.249},cliff)
   return .16
 }else if(z<-204&&x>165||x>149&&z>95&&z<238){
   gardens(c,x,z,y)
   c.lerp({r:.161,g:.177,b:.219},cliff)
   if(x>186&&z>142&&z<238){
     c.lerp({r:.81,g:.87,b:.94},(1-smooth(z,218,236))*(1-cliff))
     if(abs(x-256)<9)c.lerp({r:.102,g:.103,b:.119},1-smooth(z,189,199))
     return smooth(z,211,237)
   }
 }
}
export function mountainRoad(p,bridge){
 const at=p.site(-256,0,40)
 bridge(at,5,true)
 // A second reach of the exposed rock is visible below the stone piers.
 // Continue supports to the actual floor of the ravine.
 for(let j=-15;j<=15;j+=10)at.block('rubble',0x746e67,0,-31,j,9.74,20.1,1.9)
 for(const d of sides){
   for(let j=0;j<14;j++){
      const x=d*(15+5*sin(.87*j)**2),z=-55+j*8.16
      const edge=p.site(at.x+x,z)
      const h=7+6.48*(1+sin(j*1.43+d))
      outcrop(edge,6.72,7.19,h,[0x777687,0xa1a3b2,0xf0f2fd],j)
      if(abs(z)>23.16)at.tree(8.46*d,z,'fir',1.28+.66*cos(j*1.29))
      if(j%3===0&&abs(z)>26)lantern(at,5.43*d,z,2.97)
   }
 }
 snowfall(at,118,39312)
 snowfall(p.site(0,-256,44),120,17219)
 snowfall(p.site(-256,-256,2),96,6413)
 snowfall(p.site(256,194,10),44,1384)
}
export function country(p){
 // Concentrate foliage in belts and around the wooded hillside behind the
 // entrance. Marked trails, lake edges and door approaches remain clear.
 const patches=[
   [256,-266,58,82,116,'oak'],[-256,252,87,107,96,'oak'],[0,214,133,87,98,'oak'],
   [-256,-215,76,97,110,'fir'],[0,-244,74,92,117,'fir'],[0,-19,105,85,81,'willow'],
   [256,230,59,66,63,'fir'],[-256,0,36,93,77,'fir'],
 ]
 for(const [x,z,w,d,n,type] of patches){
    for(let j=0;j<n;j++){
       const a=j*2.39996,r=.83+.39*p.rand(),u=x+w*r*sin(a),v=z+d*r*cos(a)
       if(p.path(u,v)<3.36||p.ground(u,v)<.5||p.obstacle(u,v,.72)>p.ground(u,v)+.33)continue
       if(z===214&&(v>261||abs(u)<106&&v>155))continue
       if(z===252&&abs(u+256)<68&&v<311)continue
       if(z===-19&&v>12&&abs(u)<106)continue
       if(z===230&&(v>282||v<202))continue
       if(z===0&&abs(v)<25)continue
       if(z===-215&&abs(u+256)<51&&v<-190)continue
       if(z===-266&&abs(u-256)<21)continue
       if(Math.hypot(p.ground(u+1,v)-p.ground(u-1,v),p.ground(u,v+1)-p.ground(u,v-1))>2.03)continue
       const rough=noise(u*.033,v*.041)
       p.plant(u,v,type,1.08+p.rand()*.99+.1*rough)
    }
 }
}
