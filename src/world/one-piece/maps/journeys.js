import {harborWeather} from './outer/light.js'
import {region} from '../../province.js'
import {province} from '../../province-plan.js'
import {noise,smooth} from '../../../shared/terrain-math.js'
import {promenade} from './outer/streets.js'
import {guides} from '../character/outer.js'
import {landing,avenue,hall} from './outer/port.js'
import {bloom,bastion,watercourse} from './outer/citadels.js'
import {confection,laboratory,cloudCity,grove} from './outer/wonders.js'

// Centres, elevations and colors also drive coast cuts, map pins and dock routes.
const ports=[
 ['wano','Wano Country',0,260,.21,0x98ae63,0xaf303c,'Plum Court',bloom],
 ['dressrosa','Dressrosa',-296,-172,.21,0xbeb65e,0x267492,'Hall of the Games',watercourse],
 ['whole-cake','Whole Cake Island',0,-320,.21,0xf7c8ae,0xc52e60,'Sugar Salon',confection],
 ['egghead','Egghead Island',296,-172,.21,0x60a952,0x087d9a,'Magnetic Laboratory',laboratory],
 ['sabaody','Sabaody Archipelago',296,160,.21,0x85bc50,0x217e68,'Pearl Nursery',grove],
 ['marineford','Marineford',-296,160,.21,0x92a086,0x284675,'Chart Room',bastion],
 ['skypiea','Skypiea',0,0,84,0xf4fbff,0x4986bf,'Wind Conservatory',cloudCity],
]
export const weather=harborWeather(ports)
const stops=[],people=[],links=[]
function coastline(x,z){
 let h=-12
 for(const [id,,a,b,y] of ports){
   const u=x-a,v=z-b
   if(id==='skypiea'||Math.abs(u)>140||Math.abs(v)>140)continue
   const d=Math.hypot(u,v)
   const tide=12*noise(x*.05,z*.05)+5*Math.sin(.17*u+.08*v)
   let edge=96+tide
   if(v>58)edge-=smooth(v,58,80)*(edge-83)*Math.max(0,1-Math.abs(u)/41)
   if(id==='sabaody'){
     edge=Math.max(69,63+tide*.55)
     for(let j=0;j<8;j++){
       const angle=(j+.5)*Math.PI/4
       const r=Math.hypot(u-88*Math.sin(angle),v-88*Math.cos(angle))
       h=Math.max(h,y-12*smooth(r,16+tide*.16,36))
     }
   }
   const canal=id==='wano'?5*(1-smooth(Math.abs(v-17),4,7))*smooth(22-Math.abs(u),0,6):0
   h=Math.max(h,y-12*smooth(d,edge-7,edge+17)-canal)
 }
 return h
}
const p=province({seed:58,pads:ports.map(([,,x,z,y,c])=>[x,z,y,58,c]),coastline})
for(const [i,[id,name,x,z,y,,color,room,landmark]] of ports.entries()){
 const site=p.site(x,z,y),sky=id==='skypiea'
 const local=(key,title,u,v,yaw,pitch)=>stops.push([key,title,x+u,z+v,yaw,pitch,y+.15])
 local(id,name,0,90,0,id==='egghead'?-.24:-.136)
 local(id+'-street',name+' • Promenade',-2,35,-.036,-.204)
 local(id+'-hall',room,-3.15,-24,-.032,-.092)
 const [guide,line]=guides[i]
 people.push([guide,x+3,z+6,line,y+.06])
 const destinations=[-1,1].map(dir=>{
   const [key,label]=ports[(i+dir+ports.length)%ports.length]
   links.push([x+dir*3,z+103,'Depart for '+label,key,y])
   return label
 })
 landing(site,color,destinations,sky,id==='egghead'||id==='marineford')
 avenue(site,id,color)
 promenade(site,id,color)
 hall(site.at(0,-28),id,room,color)
 landmark(site)
}
export const world=region(p,{climateBands:weather.climateBands,id:'water',realm:'water-seven',number:'02',title:'Outer Islands',people,stops,links,
 portal:{x:0,z:376,yaw:Math.PI},sky:0x378edf,fog:0xc5e9f6,density:.0047})
