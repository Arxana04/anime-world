import {weather} from './outer/air.js'
import {province,segment} from '../../province-plan.js'
import {region} from '../../province.js'
import {ridges,mountainStone} from '../../orography.js'
import {smooth,lerp} from '../../../shared/terrain-math.js'
import {people} from '../character/outer.js'
import {district} from './outer/district.js'
import {mansion} from './outer/mansion.js'
import {mountains,verges} from './outer/mountains.js'

const {min,max,PI,abs}=Math
const trails=[
 [156,259,156,-180,5],[-156,208,-156,155],[-156,155,-173,155],[-173,155,-173,119],
 [-173,119,-156,91],[-156,91,-156,-183],[-156,-156,156,-156],[-188,168,224,168],
]
const high=ridges([
 [158,-326,168,176,222],[265,-260,163,187,161],[-212,-308,185,208,190],
 [-66,-282,132,170,129],[359,-48,153,211,186],[-339,-98,140,180,166],
 [40,-16,125,154,167],[-64,30,114,148,119],[249,32,105,122,87],
 [-272,39,112,138,81],[32,348,176,128,132],[-289,295,138,124,87],
])
const stone=mountainStone(204,0x525168)
const p=province({
 seed:5913,rough:24,fieldColor:0x556e4b,
 pads:[[156,168,6,103,0x927460],[-156,168,6,77,0x8b9b62],[156,-156,60,55,0x334c46],[-156,-156,60,62,0x739957]],
 trails,pools:[[-276,172,52,78],[16,247,69,34]],
 climate:(x,z)=>z<90?'pine':x>0?'amber':'willow',
 relief:(x,z,h)=>high(x,z,h+max(0,30-z*.18)),
 excavate(x,z,h){
  const distance=min(segment(x,z,-156,-156,156,-156),segment(x,z,-156,168,156,168),
   segment(abs(x),z,156,-156,156,168))
  // Level the roads through the forest before sampling the shared lattice.
  const level=6+54*(1-smooth(z,-91,88))
  return lerp(level,h,smooth(distance,12,62))
 },
 tint(c,x,z,y,rise){
  stone(c,x,z,y)
  if(rise>.8)c.multiplyScalar(.78)
  return x>80&&z<0?.29:.79
 },
})
district(p)
mansion(p)
mountains(p)
verges(p)
weather(p)
p.forest(3900)

export const stops=[
 ['district','Entertainment District',156,248,0,-.098],
 ['lanterns','Lantern Road',156,209,0,-.129],
 ['peony','Peony Tea Room',144,186,PI/2-.21,.089,6.15],
 ['orchid','Orchid House',168,226,-PI/2+.24,.059,6.15],
 ['crossing','West Gate',104,168,-PI/2,-.149,6],
 ['mansion','Butterfly Mansion',-156,211,0,-.061],
 ['garden','Medicine Garden',-156,168,0,.018],
 ['ward','Recovery Ward',-156,141,.235,.075,6.15],
 ['dispensary','East Dispensary',-127,168,-PI/2,.08,6.15],
 ['pavilion','Tea Pavilion',-186,168,PI/2+.23,.098,6.15],
 ['ascent','Western Ascent',-156,4,0,-.083],
 ['fujikasane','Mount Fujikasane',-156,-95,0,-.073],
 ['arbor','Wisteria Tunnel',-156,-121,0,.036,60],
 ['refuge','Wisteria Refuge',-156,-181,0,.084,60.15],
 ['ridge','High Traverse',0,-156,-PI/2,-.15],
 ['natagumo','Mount Natagumo',156,-87,0,-.108],
 ['silk','Spider Silk Grove',156,-128,0,-.025],
 ['lodge','The Empty Lodge',156,-178,-.14,.109,60.15],
 ['descent','Lantern Descent',156,19,PI,.18],
]
export const world=region(p,{id:'swordsmith',realm:'demon-slayer',number:'03',title:'Demon Slayer • Lantern Roads',
 portal:{x:156,z:259,yaw:PI},sky:0x527aa5,fog:0xb5c3ce,density:.00368,people,stops,
 links:[[156,98,'Take the silk trail','natagumo',6],[156,-105,'Return to Lantern Road','lanterns'],
 [-173,150,'Climb to the wisteria','fujikasane'],[-156,-144,'Return to the mansion','garden',60],
 [106,168,'Visit the mansion','mansion',6],[-110,168,'Return to the district','crossing']]})
