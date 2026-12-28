import {region} from '../../province.js'
import {province,segment} from '../../province-plan.js'
import {smooth,lerp} from '../../../shared/terrain-math.js'
import {people} from '../character/outer.js'
import {climateBands} from './outer/sky.js'
import {streets} from './outer/streets.js'
import {crossing,theatre} from './outer/plazas.js'
import {observatory} from './outer/void.js'
import {shrine} from './outer/shrine.js'

const trails=[[-168,267,-168,-114,4],[168,267,168,-114,4],[-168,104,168,104,4]]
const p=province({
 seed:6194,rough:13,fieldColor:0x536454,
 pads:[[-168,168,4,133,0x646573],[168,168,4,133,0x737781],[-168,-168,4,103,0x411825],[168,-168,4,103,0x14152b]],
 pools:[[-168,-168,44],[168,-168,44],[0,0,69,58]],
 trails,climate:(x,z)=>z<-62?null:'pine',
 excavate:(x,z,h)=>{
   const d=Math.min(...trails.map(([a,b,c,e])=>segment(x,z,a,b,c,e)))
   return lerp(4,h,smooth(d,9,27))
 },
 tint:(c,x,z)=>smooth(Math.hypot(Math.abs(x)-168,z-168),93,129)
})
const tokyo=p.site(-168,168),sendai=p.site(168,168)
streets(p,tokyo,false)
streets(p,sendai,true)
theatre(tokyo)
crossing(sendai)
shrine(p.site(-168,-168,4))
observatory(p.site(168,-168,4))
for(const x of [-168,168]){
 for(let i=0;i<12;i++){
   const z=56-14*i
   for(const f of [-1,1]){
     const s=p.site(x+f*6,z)
     s.block('rock',0x302639,0,0,0,.55,1.5,.55)
     s.draw(k=>k.box('glass',x<0?0xff5d31:0x77ddff,0,1.5,0,.52,.28,.52))
     s.lamp(0,0,0,x<0?0xff6849:0x76ccff)
     if(i<9)p.plant(x+f*10,z,'pine',1.18)
   }
 }
}
p.forest(960)
export const stops=[
 ['tokyo','Tokyo No. 1 Colony',-168,222,0,-.19],
 ['theatre','Tokyo • Ring theatre',-168,191,0,-.21],
 ['market','Tokyo • Night market',-168,139,0,-.08,4.1],
 ['curtain','Tokyo • Black curtain',-168,88,Math.PI,-.48],
 ['sendai','Sendai Colony',168,201,0,-.16],
 ['deck','Sendai • Pedestrian deck',166.34,166,-.058,-.25,9],
 ['concourse','Sendai • West concourse',165,142,Math.PI,-.035,9],
 ['fracture','Sendai • Fractured tower',171,211,1.52,-.31],
 ['shrine','Malevolent Shrine',-168,-125,0,-.21,4],
 ['bell','Shrine • Bell house',-168,-159,0,-.36,4],
 ['void','Unlimited Void',168,-118,0,-.27],
 ['lens','Void • Orbital lens',168,-166,0,-.48,4],
]
export const world=region(p,{
 id:'jjk',realm:'jujutsu-kaisen',number:'06',title:'Barrier districts',
 sky:0x405882,fog:0x9396b2,density:.0055,portal:{x:-168,z:254,yaw:Math.PI},
 climateBands,people,stops,
 links:[[-172,215,'Cross to Sendai','sendai'],[172,194,'Cross to Tokyo','tokyo'],
 [-164,111,'Follow the embers','shrine'],[-172,-112,'Return to the theatre','theatre'],
 [164,111,'Follow the blue lights','void'],[172,-112,'Return to the station','sendai'],
 [-164,-112,'Cross to the orbital lens','void'],[164,-112,'Cross to the bell house','shrine']]
})
