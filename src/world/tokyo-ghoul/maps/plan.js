import { ferryLinks, wharf } from './ferry.js'
import { harborFloor, harborCeiling } from './harbor.js'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'

export const stops = [
 ['ward','20th Ward',-2.2,19,-.11,-.085],
 ['anteiku','Anteiku Café',0,3.3,0,.065],
 ['arcade','Twentieth Avenue',22,17,0,-.07],
 ['ccg','CCG Headquarters',84,24,-.22,-.36],
 ['records','Public Records',88,6,0,.04],
 ['ruin','11th Ward • Aogiri Tree Hideout',88,-69,0,-.24],
 ['yard','Freight Courtyard',88,-81,0,-.05],
 ['duel','11th Ward • Freight Hall',86.4,-84,-.024,.17],
 ['lift','Northern Service Lift',22,-50,0,-.04],
 ['underground','24th Ward Underground',22,-64,0,-.08,-14],
 ['sluice','Flood Control • West Lift',22,-126,Math.PI,-.09,-14],
 ['cochlea','Cochlea Detention Center',-88,-64.2,0,-.28],
 ['gallery','Cochlea • Central Gallery',-88,-84,0,-.2],
 ['re',':re Café',-88,104,0,-.13],
 ['roastery','The Roastery',-88,91.3,0,.04],
 ['bay','South Quay',22,198,Math.PI,-.1],
 ['pier','Lantern Pier',22,219,Math.PI,.035,.16],
 ['terminal','Harbor Terminal',22,wharf,0,.035,.16],
 ['seaside','Seaside Promenade',22,324,Math.PI,-.07,.16],
 ['approach','Bay Promenade',154,193,Math.PI,-.09],
 ['bridge','Rainbow Crossing',0,266,-Math.PI/2,-.15,10],
 ['overlook','Skyline Walk',-128,264,.63,.103,10],
 ['lanterns','Lantern Alley',-44,19,0,-.1]
]
export { people } from '../character/residents.js'
export const links = [
 ...ferryLinks,
 [22,-54,'Descend to the 24th Ward','underground'],
 [22,-62,'Return to Twentieth Avenue','lift',-14],
 [22,-129,'Take the lift to Cochlea','gallery',-14],
 [-88,-98,'Descend to flood control','sluice']
]
export const shore = 204
export function ground(x,z){
 return -Math.min(4.5,Math.max(0,Math.max(Math.abs(x),Math.abs(z))-shore)*.25)
}
const below=(x,z,y)=>y < -5 && Math.abs(x-22) <= 12 && z>=-132 && z<=-59
export const floor=(x,z,y=Infinity)=>below(x,z,y)?-14:harborFloor(x,z,y,ground(x,z))
export const water=(x,z)=>ground(x,z)<-1.8?-1.8:-Infinity

// Build each room's physical footprint once. Only allocate triangle arrays when
// entering the realm, one block at a time, and release them after upload.
export function layout() {
 const bins = new Map(), blocks = new Map(), solids=[]
 const index=(u,v)=>Math.floor(u/12)*1000+Math.floor(v/12)
 function site(x,z,base=0){
 const key=base<0?'tunnel':Math.round(x/88)*100+Math.round(z/88)
 if(!blocks.has(key))blocks.set(key,[])
 function draw(make){blocks.get(key).push(k=>k.at(x,base,z,0,make))}
 // Local bottom and top. A raised block catches both the head and the camera.
 function box(u,v,w,d,h,bottom=0,turn=0){
 const r={x:x+u,z:z+v,a:w/2,b:d/2,top:base+h,low:base+bottom,c:Math.cos(turn),s:Math.sin(turn)}
 solids.push(r)
 const dx=Math.abs(r.c*r.a)+Math.abs(r.s*r.b)+1.5
 const dz=Math.abs(r.s*r.a)+Math.abs(r.c*r.b)+1.5
 for(let i=Math.floor((r.x-dx)/12);i<=Math.floor((r.x+dx)/12);i++)
 for(let j=Math.floor((r.z-dz)/12);j<=Math.floor((r.z+dz)/12);j++){
 const id=i*1000+j
 if(!bins.has(id))bins.set(id,[])
 bins.get(id).push(r)
 }
 return r
 }
 return {box,draw}
 }
 function probe(x,z,pad,y,up){
 const list=pad>1?solids:bins.get(index(x,z))
 let result=up?Infinity:-Infinity
 if(!list)return result
 for(const r of list){
 if(r.open)continue
 const a=x-r.x,b=z-r.z
 if(Math.abs(a*r.c-b*r.s)>=r.a+pad||Math.abs(a*r.s+b*r.c)>=r.b+pad)continue
 if(up){
 if(r.low>y+.01)result=Math.min(result,r.low)
 } else if(y>=r.low-.01)result=Math.max(result,r.roof ? r.roof(a,b) : r.top)
 }
 return result
 }
 function drawMap(ctx){
 const paint=(c,x,z,w,d)=>{ctx.fillStyle=c;ctx.fillRect(x-w/2,z-d/2,w,d)}
 paint('#142237',0,0,4000,4000)
 paint('#424153',0,0,422,422)
 for(let n=-154;n<=154;n+=44) {
 paint('#a2978e',n,0,8,408)
 paint('#a2978e',0,n,408,8)
 }
 for(const r of solids)if(r.low===0&&r.a*r.b>1)paint('#262332',r.x,r.z,r.a*2,r.b*2)
 for(const side of [-1,1])paint('#f4c386',side*154,228,12,64)
 paint('#f4c386',0,266,320,12)
 paint('#be906d',22,216,6.5,28)
 paint('#be906d',22,311,6.5,22)
 paint('#5b5461',22,333,208,22)
 for(let z=224;z<308;z+=8)paint('#f3cec3',29.5,z,1.1,3)
 paint('#309aab',22,-93,3,76)
 for(const [x,z] of links)paint('#ffb868',x,z,3,3)
 }
 return {site,drawMap,obstacle:(x,z,pad=.32,y=Infinity)=>probe(x,z,pad,y,false),
 ceiling:(x,z,y)=>Math.min(probe(x,z,.32,y,true),harborCeiling(x,z,y)),
 *batches(){for(const parts of blocks.values()){const kit=new Builder();for(const f of parts) f(kit);yield kit}}
 }
}
