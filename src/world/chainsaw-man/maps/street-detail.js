import { arch, beam, disc } from '../../province-craft.js'
import { foliage, hedge, streetTree } from '../../street-trees.js'
import { random } from '../../../shared/terrain-math.js'

export const base={base:true}, sides=[-1,1],
 ink=0x1a242a, bronze=0xb4945e, plaster=0xdbcdb4, iron=0x414947, pine=0x455f4b,
 amber=0xffce7d, brick=0x803c2a, white=0xf6eedb, mint=0x65907c
const {sin,cos,PI}=Math

// Set window panes behind a projecting sill and the upper transom. The
// casing and the horizontal light break read even at the far curb.
export function sash(k,x,y,z,w,h,trim=iron,light=0,split=2) {
 k.box('plain',ink,x,y-.06,z+.044,w+.146,h+.128,.104)
 k.box(light?'daylight':'metal',light||0x435669,x,y,z+.106,w,h,.046)
 for(let i=1;i<split;i++)k.box('metal',trim,x+w*(i/split-.5),y,z+.151,.059,h,.074)
 k.box('metal',trim,x,y+h*.71,z+.16,w,.067,.064)
 k.box('plaster',trim,x,y-.12,z+.109,w+.27,.115,.313,base)
}
export function fan(k,x,y,z,r,tone,trim,half=14){
 for(let i=0;i<half;i++){
   const p=(n)=>[x+r*cos(PI*n/half),y+r*sin(PI*n/half),z]
   k.face('metal',tone,[[x,y,z],p(i),p(i+1)])
   if(i%2===1)beam(k,'metal',trim,[x,y,z+.054],[p(i)[0],p(i)[1],z+.054],.057)
 }
 arch(k,x,y,z+.05,r,.14,.19,trim,half+1)
 k.box('metal',trim,x,y-.065,z+.07,2*r+.26,.1,.2)
}
export function clockFace(k,x,y,z,r) {
 disc(k,'plain',ink,x,y,z,r,.114,28)
 disc(k,'plain',0xf3e7ce,x,y,z+.114,r*.92,.039,28)
 for(let i=0;i<12;i++){
   const a=i*PI/6
   beam(k,'metal',iron,[x+sin(a)*r*.71,y+cos(a)*r*.71,z+.174],
     [x+sin(a)*r*.88,y+cos(a)*r*.88,z+.174],r*.052)
 }
 for(const [a,t] of [[.97,.52],[3.66,.69]])
   beam(k,'metal',ink,[x,y,z+.2],[x+r*t*sin(a),y+r*t*cos(a),z+.2],r*.076)
 disc(k,'plain',bronze,x,y,z+.24,r*.063,.042,12)
}
export function compressor(k,x,y,z,w=1) {
 k.box('metal',0xaaa79c,x,y,z,w,.65*w,.43,base)
 k.box('plain',iron,x,y+.071*w,z+.22,w*.89,.51*w,.043)
 disc(k,'plain',0x313636,x-.157*w,y+.328*w,z+.248,.226*w,.032,12)
 for(let i=0;i<6;i++)k.box('metal',0x989789,x,y+w*(.1+i*.087),z+.28,.86*w,w*.027,.037)
 k.box('metal',0x687575,x+.31*w,y+.08,z+.292,.21*w,.49*w,.037)
 for(const s of sides)k.box('metal',iron,x+s*.33*w,y-.1,z-.02,.074,.11,.49)
}
export function planter(k,x,z,h,r,seed) {
 const rand=random(seed)
 k.lathe('plain',seed%3?0x91604a:0x657368,x,0,z,[[.71*r,0],[r,r*1.38],[1.08*r,r*1.38],[1.08*r,r*1.58],[r*.89,r*1.62],[0,r*1.57]],10)
 const y=r*1.58
 for(let j=0;j<4;j++){
    const u=x+cos(j*2.4)*r,v=z+sin(2.4*j)*r
    const tip=y+h*(.51+rand()*.37)
    beam(k,'timber',0x544130,[x,y,z],[u,tip,v],.024)
    for(let n=0;n<6;n++){
       const a=n*2.4
       foliage(k,rand,u+cos(a)*r*.67,tip-h*(n*.073),v+sin(a)*r*.58,r*(.51+rand()*.45),r*.62,undefined,5)
    }
 }
}
export function planting(k,x,z,w,d,seed,height=0) {
 const rand=random(seed)
 k.box('ashlar',0x6f7571,x,0,z,w,.28,d)
 k.box('plain',0x312622,x,.28,z,w-.17,.055,d-.17)
 hedge(k,rand,x,z,w-.34,d-.24,.324,.71)
 if(height)streetTree(k,rand,x,.3,z,height)
}

export function standard(k,x,z){
 k.lathe('metal',0x34413c,x,0,z,[[.27,0],[.25,.14],[.17,.32],[.153,.88],[.124,.97],[.086,1.13],[.067,4.38],[.144,4.42],[.144,4.49],[0,4.49]],10)
 for(const a of [-1,0,1]){
   const u=x+a*.44,y=a?4.04:4.51
   if(a)beam(k,'metal',iron,[x,y-.48,z],[u,y,z],.076)
   k.lathe('metal',iron,u,y-.08,z,[[.071,0],[.11,.09],[.193,.144]],8)
   k.lathe('daylight',0xffe8c7,u,y+.06,z,[[.132,0],[.197,.162],[.185,.37],[.135,.46],[0,.494]],10)
   k.lathe('metal',iron,u,y+.48,z,[[.202,0],[.137,.064],[.048,.121],[0,.24]],8)
 }
}

// Steel booth, open folding door, telephone and a suspended receiver.
export function payphone(k,x,z) {
 const silver=0x9ba5a7, green=0x198356
 k.at(x,0,z,0,()=>{
   for(const s of sides)for(const t of sides)
     k.box('metal',silver,.76*s,.015,.74*t,.078,2.43,.079)
   for(const s of sides) {
     k.box('facade',0x9ccacc,s*.757,.15,0,.019,2.05,1.41,base)
     for(const y of [.12,1.11,2.14])k.box('metal',silver,.755*s,y,0,.072,.049,1.49)
   }
   k.box('facade',0xafc5c7,0,.16,-.74,1.46,2.06,.02)
   k.box('metal',silver,0,0,0,1.64,.126,1.6)
   k.box('metal',silver,0,2.19,0,1.6,.254,1.57,base)
   k.box('metal',0xc93125,0,2.41,0,1.69,.18,1.67,base)
   k.box('metal',0xb9372a,0,2.588,0,1.57,.077,1.55)
   k.sign(0,2.313,.798,1.23,.206,'公 衆 電 話','',green,0,'ivory')
   k.box('daylight',0xdfede4,0,2.135,0,.53,.064,.91,base)
   for(let j=0;j<10;j++)k.box('metal',ink,j*.091-.412,2.285,.794,.042,.105,.022)
   k.box('metal',iron,0,.173,-.53,.18,.68,.21)
   k.box('metal',silver,0,.85,-.4,1.42,.084,.622)
   k.box('plain',green,.08,.94,-.43,.44,.67,.37)
   k.box('plain',0x245342,.08,1.02,-.24,.343,.431,.041)
   k.box('daylight',0x8bb984,.079,1.368,-.216,.26,.052,.035)
   for(let i=-1;i<=1;i++)for(let j=0;j<4;j++)
      k.box('metal',white,.079+.085*i,1.081+j*.068,-.209,.064,.043,.027)
   k.box('metal',silver,.08,1.498,-.234,.24,.043,.021)
   k.box('plain',ink,.08,1.51,-.22,.156,.01,.011)
   k.box('plain',0x0c412c,-.219,1.06,-.24,.092,.44,.094)
   for(const h of [1.027,1.47])k.box('plain',0x0e5537,-.21,h,-.237,.134,.119,.17)
   const cord=(i)=>[-.21-i*.028,1.05-.38*sin(i*PI/10)+i*.013,-.139-.113*i/10]
   for(let i=0;i<10;i++)beam(k,'plain',ink,cord(i),cord(i+1),.014)
   for(let i=0;i<2;i++)k.at(.608,0,.49-.55*i,(i?1:-1)*.41,()=>{
      for(const h of [.14,1.21,2.09])k.box('metal',silver,0,h,0,.08,.065,.631)
      k.box('facade',0x90bbbd,0,.15,0,.021,1.97,.562)
      for(const s of sides)k.box('metal',silver,0,.17,s*.294,.049,1.96,.053)
   })
 })
}
