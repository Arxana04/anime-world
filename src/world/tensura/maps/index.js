import {lakeBank} from './promenade.js'
import {province} from '../../province-plan.js'
import {region} from '../../province.js'
import {relief,rockColor} from './highlands.js'
import {people} from '../character/residents.js'
import {capital} from './federation.js'
import {streetGroves} from './planting.js'
import {cave,forest,labyrinth,dragon} from './wilds.js'
import {stronghold,foundry,trade,emporium} from './neighbours.js'
export const stops=[
 ['city','Rimuru City',-1.52,15,-.023,-.106],
 ['hall','Federation Hall',0,-55,0,.013,5.11],
 ['federation','Jura Tempest Federation',0,116,0,-.126],
 ['park','Council Gardens',0,-28,0,-.31],
 ['pond','Lake Promenade',-55,-53,Math.PI*.5,.21,4],
 ['guild','Eastern Exchange',66,-4,0,-.28],
 ['clock','Clock Gate',26,-6,-.416,-.36],
 ['market','Festival Street',0,61,0,-.092],
 ['arena','Tempest Colosseum',82,65,0,-.11],
 ['tier','Colosseum • Upper Gallery',82,86,0,.288,17.47],
 ['arch','Labyrinth Door',82,45,0,-.273],
 ['forest','Great Jura Forest',-256,19,0,-.09],
 ['cave',"Veldora’s Sealed Cave",-256,-223,0,-.133],
 ['seal','Crystal Gallery',-256,-252,0,-.145],
 ['dwargon','Armed Nation of Dwargon',0,-223,0,-.19],
 ['forge','Artisan Workshop',18,-241.2,-Math.PI/2,.04,25],
 ['court','Royal Foundry Court',0,-277,0,-.162,25],
 ['blumund','Kingdom of Blumund',-256,280,0,-.095],
 ['falmuth','Kingdom of Falmuth',0,290,0,-.157],
 ['chapel','Falmuth • Golden Dome',0,224,0,-.134,9.17],
 ['sanctum','Lubelius • Inner Sanctuary',256,-287,0,-.146,18.17],
 ['lubelius','Holy Empire of Lubelius',256,-215,0,-.244],
 ['dungeon','Ramiris’ Labyrinth',256,37,0,-.16],
 ['centre','Labyrinth Heart',256,5,0,-.2,5],
 ['eurazania','Eurazania',256,287,0,-.15],
 ['dragon','Forgotten Dragon City',128,-100,0,-.158],
]
const p=province({seed:73,coastline:lakeBank,excavate:relief,tint:rockColor,fieldColor:0x83a750,rough:15,pads:[[0,0,4,148],[-256,0,4,59,0x638a47],[-256,-256,11,66,0x79927b],[0,-256,25,59,0x8c7d65],[-256,256,5,61],[0,256,9,63],[256,-256,18,65],[256,0,5,56,0x769d73],[256,256,5,64,0xbb985a],[128,-128,32,47,0x6f978b]],
 pools:[[138,187,51,49],[-89,-47,22,29],[-180,-96,47,42]],trails:[[-256,18,256,18],[-256,-234,256,-234],[-256,279,256,279],[0,0,256,-256],...[-256,0,256].map(x=>[x,-260,x,289])],
 climate:(x,z)=>{
   // The square corners of Blumund's outer blocks extend past the round pad.
   if(Math.abs(x+256)<66&&Math.abs(z-256)<42)return null
   return z<-153?'pine':z>152&&x>105?'amber':'willow'
 }})
capital(p);forest(p);cave(p.site(-256,-256));foundry(p.site(0,-256))
trade(p.site(-256,256));stronghold(p.site(0,256));stronghold(p.site(256,-256),true)
labyrinth(p.site(256,0));emporium(p.site(256,256));dragon(p.site(128,-128))
// Three excluded willows each free one pair of draws in the seeded scatter.
p.forest(1043)
streetGroves(p)
export const world=region(p,{id:'tempest',realm:'tensura',title:'Tensura',number:'13',people,stops,sky:0x3b9be4,fog:0xb3d6db,density:.00282,portal:{x:11,z:79,yaw:-Math.PI/2},
 links:[[0,-65,'Council passage to the labyrinth','dungeon',5.11],[82,44,'Through the rose door','dungeon',4],[256,32,'Return to the colosseum','arch'],[256,-1,'Return to the council','hall',5],[-256,-274,'Visit the dragon shrine','dragon'],[128,-143,'Return to the crystal gallery','seal']]})
