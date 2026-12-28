import {region} from '../../province.js'
import {weatherBands} from '../../weather-bands.js'
import {smooth} from '../../../shared/terrain-math.js'
import {landscape,paradis} from './outer/paradis.js'
import {underground} from './outer/underground.js'
import {trost} from './outer/trost.js'
import {harbour,liberio} from './outer/marley.js'
import {people} from '../character/outer.js'
import {market} from './outer/market.js'

const {PI,abs}=Math
const p=landscape()
underground(p)
trost(p)
harbour(p)
liberio(p)
market(p)
paradis(p)
const climateBands=weatherBands([{
 weight:(x,z,y)=>(1-smooth(y,28,39))*(1-smooth(abs(x+220),78,85))*(1-smooth(abs(z+180),66,73)),
 sky:0x241a25,haze:0x563533,sun:0xffc779,density:.011,ambient:.78,power:.19,dimming:.39,
},{
 weight:(x,z)=>smooth(x,62,163)*(1-smooth(z,55,181)),
 sky:0x546b86,haze:0xe0c9b9,clouds:0xffead3,sun:0xffdfc2,density:.0047,
}])

export const stops=[
 ['trost','Trost District',-220,-55,0,-.34],
 ['avenue','Rose Avenue',-220,-119,0,-.108],
 ['survey','Survey Room',-231,-204,PI/2,.021,40.12],
 ['canal','Trost Canal',-269,-180,.24,.27,40.11],
 ['stair','West Stair',-306,-173.2,0,-.33,43.2],
 ['rose','Wall Rose',-244,-267.64,PI-.31,.57,90],
 ['descent','Lamp Stair',-188,-128,0,.19,40],
 ['underground','Underground City',-220,-124,0,-.24,4.03],
 ['arcade','Oil Market',-220,-195,PI,-.11,4.03],
 ['wick','The Brass Wick',-236,-191,PI/2,0,4.12],
 ['paradis','Paradis Island',-220,56,.46,-.15],
 ['mill','Cornflower Mill',-218,93,1.33,-.24],
 ['store','Mill Shop',-195,88,-PI/2,0,18.12],
 ['sea','Paradis Coast',-222,290,-2.51,.029],
 ['pier','Island Landing',-139,216,-PI/2,0,.24],
 ['packet','Packet Steamer',-124,225,-1.95,.038,.21],
 ['port','Marley Harbour',128,216,.32,-.084,.24],
 ['crane','Freight Pier',140,168,PI/2,-.12,.24],
 ['mail','Packet Office',163,195,0,0,.33],
 ['marley','Marley',260,207,1.32,-.19],
 ['liberio','Liberio',260,37,0,-.118],
 ['cafe','Cobalt Café',241,-42,PI/2,.032,8.12],
 ['square','Clock Square',263,-60,.74,-.39],
]
export const world=region(p,{
 id:'titan',realm:'attack-on-titan',number:'10',title:'Attack on Titan • Beyond Wall Rose',
 portal:{x:-220,z:-44,yaw:PI},sky:0x367dc1,fog:0xb7d4e4,density:.00348,people,stops,climateBands,
 water:(x,z,y=Infinity)=>abs(x+269)<5.84&&abs(z+180)<64&&y>33?38.93:-2,
 links:[
   [-223,-108,'Climb Wall Rose','rose',40],[-230,-272,'Return to Rose Avenue','avenue',90],
   [-185,-132,'Descend to the oil market','underground',40],[-217,-124,'Climb to Trost','descent',4.03],
   [-217,-55,'Coach to the mills','paradis'],[-217,56,'Return to Trost','trost'],
   [-217,88,'Cart to the packet boat','pier'],[-139,218,'Return to the mills','mill',.24],
   [-128,218,'Cross to Marley','port',.24],[128,218,'Sail for Paradis','pier',.24],
   [260,211,'Take the mail coach','liberio'],[263,37,'Coach to the harbour','marley'],
 ],
})
