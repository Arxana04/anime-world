import {province} from '../../province-plan.js'
import {region} from '../../province.js'
import {smooth,lerp} from '../../../shared/terrain-math.js'
import {people} from '../character/residents.js'
import {alpine,country,amestris,terrainTint,perimeter} from './uplands.js'
import {command,waterway,riverLevel} from './central.js'
import {railway} from './rail.js'
import {desert} from './east.js'
import {briggs,laboratory,gate,waterfront} from './frontier.js'
export const stops=[
 ['central','Central City',-1.65,34,-.043,-.185],
 ['command','Central Command',-2,-6,-.039,-.118],
 ['staff','Central • Staff office',0,-62,0,-.052,3],
 ['clock','West Clock Tower',-61,-8,.436,-.53],
 ['canal','South Canal',-3,97,-.085,.169,3.24],
 ['quay','Canal Walk',12,118,.585,.148,3.13],
 ['platform','Central Station',-11,36,-1.07,-.084],
 ['station','Resembool Station',-256,41,1.951,-.017],
 ['resembool','Resembool',-256,16,.13,-.108],
 ['workshop','Automail Workshop',-254.29,-15,.35,.11,4.01],
 ['briggs','Fort Briggs',0,-210,0,-.29],
 ['upper','Fort Briggs • Gun Deck',22,-275,2.234,.018,68.32],
 ['pass','Northern Pass',0,-249,0,-.23],
 ['lab','Laboratory 5',-257,-225,-.05,-.12],
 ['chamber','Resonance Chamber',-256,-254,0,-.083],
 ['dublith','Dublith',-256,233,Math.PI,-.07],
 ['jetty','Lake Pier',-256,299,Math.PI,.14,.19],
 ['ferry','Lake Ferry',-250.49,305.64,0,.074,.21],
 ['ishval','Ishval',0,283,0,-.099],
 ['liore','Liore',256,282,0,-.15],
 ['nave','Liore • Sun Sanctuary',256,237,0,-.22,4.91],
 ['relief','Xerxes • Sun Gate',256,-7,0,-.374],
 ['xerxes','Ruins of Xerxes',256,25,0,-.148],
 ['truth','Gate of Truth',256,-237,0,-.26],
]
const p=province({seed:126,pads:[[0,0,3,137],[-256,0,3,75],[-256,256,0,62],[0,-256,34,91,0xe7edf3],[-256,-256,8,57,0x8f987b],[256,-256,28,66,0xe3ddd3],[256,0,7,88,0xe5bf84],[0,256,6,78,0xc5926c],[256,256,4,80,0xdfb876]],
 trails:[[-256,32,256,32],[-256,-256,256,-256],[-256,276,256,276],...[-256,0,256].map(x=>[x,-260,x,281])],
 pools:[[-256,331,114,50]],climate:(x,z)=>x>130||z>141&&x>-128?null:z< -117?'pine':'oak',
 tint:terrainTint,excavate:amestris,relief:(x,z,h)=>lerp(h,3,(1-smooth(Math.abs(z-50),6,32))*(1-smooth(Math.abs(x+128),178,221)))
})
command(p.site(0,0));waterway(p);railway(p);briggs(p.site(0,-256));laboratory(p.site(-256,-256));gate(p.site(256,-256))
desert(p.site(256,0),'xerxes');desert(p.site(0,256),'ishval');desert(p.site(256,256),'liore')
alpine(p);country(p);perimeter(p.site(-256,-256));waterfront(p);p.forest(550)
export const world=region(p,{id:'alchemy',realm:'fullmetal-alchemist',title:'Fullmetal Alchemist',number:'12',people,stops,water:riverLevel,portal:{x:28,z:56,yaw:-Math.PI*.5},density:.00315,
 links:[[2,43,'Train to Resembool','station'],[-256,43,'Return to Central','platform'],[-256,-274,'Study the gate','truth'],[256,-252,'Return to the chamber','chamber']]})
