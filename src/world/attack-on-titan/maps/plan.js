import { rooftop } from './world/rooftop.js'
import {deckY} from './world/crossing.js'
import { bridges, north, arcZ, R, trailX, plots } from './world/layout.js'
const pi = Math.PI
export const portal = { x: 0, z: 98, yaw: pi }
export const stops = [
  ['market', 'Market Plaza', 0, 16, 0, 0.055],
  ['gate','Shiganshina South Gate',0,119, pi, -0.15],
  ['road','Southern Coach Road', 0,187, 0,-0.16],
  ['fields','Barley Terraces',trailX(273),273, -0.55, 0.1],
  ['garrison','Garrison Barracks', 4, 126, -pi/2,0],
  ['home','The Timber Houses',-1,36,pi/2,0.05],
  ['canal','West Canal',-35,70,-0.13,0.25,deckY],
  ['quay','North Quay',-26,-58,1.38,0.18],
  ['haven','The Copper Stag',4,-36,-pi/2,0.03],
  ['chapel','Wall Chapel', 10,-10,-pi/2,-0.16],
  ['smithy','Blacksmith’s Yard',-79,-90,0,0.03],
  ['stable','East Stables',76,-90,0,0.03],
  rooftop,
  ['steps','Western Stair',-143,-120,-pi/2,-0.19],
  ['wall','Wall Maria', -53.4,-118.78,-2.72,0.405,50],
  ['lift','Wall Lift',24,-116,0,-0.21],
  ['summit','The High Walk',24,-130,pi,0.38,50],
  ['north','Inner Gate',0,-101,0,-0.16],
  ['valley','Northern Valley',trailX(-197),-197,pi,0.02],
]
export const links = [
  [24,-118.4,'Ride up to Wall Maria','summit',0],
  [24,-128,'Ride down to the district','lift',50],
  [3.5,113,'Coach to the terraces','fields'],
  [trailX(273)+2,273,'Coach to the south gate','gate'],
  [-38.8,70,'Ferry to North Quay','quay',1.14],
  [-26,-58,'Ferry to West Canal','canal'],
]
export { people } from '../character/residents.js'
export function atlas(ctx, houses) {
 ctx.fillStyle='#829553'
 ctx.fillRect(-1500,-1500,3000,3000)
 for(const {x,z,w,d,c,s,color} of plots){
   ctx.save();ctx.translate(x,z);ctx.rotate(-Math.atan2(s,c));ctx.fillStyle='#'+color.toString(16);ctx.fillRect(-w,-d,2*w,2*d);ctx.restore()
 }
 ctx.fillStyle='#dfbb90'
 for(let z=-480;z<480;z+=2)ctx.fillRect(trailX(z)-4,z,8,2.1)
 ctx.lineWidth=10
 ctx.strokeStyle='#5a5047'
 ctx.beginPath();ctx.moveTo(-R,north);ctx.lineTo(-R,arcZ)
 ctx.arc(0,arcZ,R,pi,0,true);ctx.lineTo(R,north);ctx.closePath()
 ctx.fillStyle='#b69a7d';ctx.fill();ctx.stroke()
 ctx.fillStyle='#645951';ctx.fillRect(-1500,north-5,3000,10)
 ctx.fillStyle='#569aa6';ctx.fillRect(-37,-125,10,203)
 ctx.fillStyle='#e3cba5'
 ctx.fillRect(-6,-139,12,300);ctx.fillRect(-18,-22,36,43)
 for(const z of bridges){const w=Math.sqrt(R**2-Math.max(0,z-arcZ)**2)-5;ctx.fillRect(-w,z-3,w*2,6)}
 for(const {x,z,W,D,yaw,type} of houses){
   ctx.save();ctx.translate(x,z);ctx.rotate(-yaw);ctx.fillStyle=type?'#743b2a':'#a45137'
   ctx.fillRect(-W/2,-D/2,W,D);ctx.restore()
 }
 ctx.fillStyle='#f9d690';ctx.fillRect(-141,-122,88,4);ctx.fillRect(22,-126,4,8)
}
