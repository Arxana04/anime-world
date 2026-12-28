import {region} from '../../province.js'
import {province} from '../../province-plan.js'
import {people} from '../character/residents.js'
import {association} from './association.js'
import {domain} from './granat.js'
import {north} from './north.js'
import {royal,belfry,bridge} from './towns.js'
import {harbour} from './port.js'
import {tomb} from './tomb.js'
import {country,terrain,color,mountainRoad,inlet} from './terrain.js'
import {village} from './swords.js'
import {plateau,lake,end} from './trail.js'
import {smooth,noise} from '../../../shared/terrain-math.js'
const snow=0xe7edf3
export const stops=[
 ['capital','Royal Capital',-1.4,301,-.035,-.156],
 ['court','Royal Fountain',-3,239,-.11,-.24],
 ['fair','Royal Capital • Lantern Fair',-67,255,0,-.284,4],
 ['chapel','Royal Chapel',-67,224,0,-.13,4],
 ['warm','Warm • Trading Port',212.5,355,-2.235,-.075,.55],
 ['dock','Warm • Merchant Quay',238.72,372,-2.71,-.16,.21],
 ['beacon','Warm • Breakwater',171,395,0,-.086,.79],
 ['magic','Äußerst • Magic City',0,55,0,-.242],
 ['library','Mage Association',0,-14,0,-.157,6.1],
 ['spire','Association Forecourt',-2.7,12,-.079,-.548],
 ['stacks','Library Gallery',-6.59,-33.49,2.83,.125,8.68],
 ['granat','Graf Granat’s Domain',-256,336,0,-.122],
 ['keep','Granat Keep',-258,279,-.053,-.21],
 ['arcade','Granat • Castle Court',-257,233,-.033,-.306,9],
 ['counsel','Granat • Audience Hall',-256,207,0,-.095,9],
 ['swords','Village of Swords',256,276,0,-.109],
 ['forge','Swordsmith’s Forge',253,248.24,Math.PI/2,.02],
 ['snowfield','Sword Village • Clearing',256,207,0,-.098],
 ['blade','Sword Village • Grotto',253.8,185.1,-2.65,.049,10],
 ['pass','Schwer Mountains',-256,31,0,-.16],
 ['north','Northern Lands',-256,-202,0,-.139],
 ['street','Northern Lands • Inn Street',-256,-260,.046,-.086],
 ['inn','Northern Inn',-256,-277,.19,.063,2.06],
 ['plateau','Northern Plateau',0,-226,.17,-.079],
 ['refuge','Mountain Refuge',-14,-256,0,-.074],
 ['hearth','Refuge • Fireside',-14,-266.74,-.052,.063,44.06],
 ['exam','First-Class Mage Exam Forest',256,25,.072,.143],
 ['bank','Exam Forest • Far Bank',256,-38,-3.1,.094],
 ['tomb','Ruins of the King’s Tomb',256,-213,0,-.29],
 ['threshold','Tomb • Stone Seals',256,-232,0,-.173],
 ['corridor','Gallery of Lights',256,-261,0,-.047,18],
 ['crypt','Royal Crypt',256,-290,0,-.12,18],
 ['ende','Ende',135,-325,.059,-.19],
 ['ascend','Ende • Castle Steps',131.4,-354,-.084,-.409],
 ['ruin','Ende • Broken Court',134,-381,0,-.216,15],
 ['lookout','Ende • Seaward Arch',132,-398,-3.026,-.119,15],
]
const p=province({seed:139,rough:22,pads:[[0,256,4,137],[219,345,.55,65,0x9f9f76],[0,0,4,107,0x8caa74],[-256,256,9,105,0x969953],[256,256,10,60,0xac974d],[256,0,1,85,0x809657],[-256,0,40,72,snow],[256,-256,18,71,0x858f74],[-256,-256,2,83,snow],[0,-256,44,65,snow],[134,-344,9,41,0x87b078]],
 trails:[[0,-276,0,362],[-256,307,-256,-271],[256,-260,256,289],[-256,271,256,271],[-256,22,256,22],[-256,-229,256,-229],[0,-256,134,-344,2]],
 pools:[[0,299,97,25],[0,50,113,25],[256,-9,33,24],[-256,-218,82,15]],
 excavate:terrain,tint:color,coastline:inlet,
 climate:(x,z)=>z< -90||x<-125&&z<105?'fir':x>150&&z>121?'amber':'oak',
 relief:(x,z,h)=>h+smooth(-z,45,244)*(1-smooth(x,-99,210))*(23+14*noise(x*.017,z*.023))})
harbour(p,belfry);royal(p);association(p,bridge);domain(p,belfry);north(p,bridge,belfry);mountainRoad(p,bridge);plateau(p.site(0,-256))
village(p);tomb(p.site(256,-256));lake(p);end(p)
country(p);p.forest(810)
export const world=region(p,{id:'frieren',realm:'frieren',number:'14',title:'Frieren',people,stops,
 portal:{x:0,z:348,yaw:Math.PI},sky:0x6090cb,fog:0xd6dce0,density:.00287,
 links:[[0,-23,'Follow the exam trail','exam',6.1],[256,23,'Return to the association','library'],
 [-256,-279,'Follow the pass to Ende','ende',2.06],[134,-356,'Return to the northern inn','north']]})
