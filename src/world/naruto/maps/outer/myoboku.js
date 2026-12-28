import {PI,cos,sin,brass,iron,sides,ring,beam,lantern,arch,disc,outcrop} from '../../../province-craft.js'
import {lerp,smooth} from '../../../../shared/terrain-math.js'
import {cascade} from '../../../cascade.js'
import {channel} from '../../../province.js'
import {oval} from './stone.js'
const {hypot,abs}=Math
const leaf=0x389039,gold=0xd7a348,rock=0x757969,slate=0x4b4b3e
const banks=[0xa56c3f,0xd49748,0xd4ba53]
function pool(x,z){
 return hypot((x+220)/11,(z+233)/9)
}
export function basin(x,z,h){
 h=lerp(14,h,smooth(Math.max(abs(x+220)-46,abs(z+220)-65),0,19))
 if(pool(x,z)>1.26)return h
 return 9+Math.max(0,pool(x,z)-.67)*9.35
}
export function water(x,z){
 return pool(x,z)<=1.25?12.16:-2
}

function toad(site,size,jet=false){
 const s=size
 const body=site.disk(0,0,1.81*s,3.49*s)
 body.roof=(u,v)=>site.y+s*(2.84+.65*Math.sqrt(Math.max(0,1-(u*u+v*v)/(2.92*s*s))))
 site.draw(k=>{
   oval(k,slate,0,s*.46,0,s*1.9,s*.64,s*1.71)
   oval(k,rock,0,s*1.62,0,1.56*s,s*1.51,1.41*s)
   oval(k,0x9b9c86,0,s*1.31,.82*s,1.14*s,.96*s,.72*s)
   oval(k,rock,0,s*2.56,s*.38,1.78*s,s*.94,s*1.44)
   oval(k,slate,0,s*2.29,s*1.53,1.1*s,.14*s,.34*s)
   for(const d of sides){
     oval(k,rock,d*1.29*s,s*.94,-.15*s,.61*s,.84*s,1.24*s)
     oval(k,slate,d*1.03*s,s*3.22,.61*s,s*.53,s*.51,s*.62)
     disc(k,'rock',0xb2a782,d*1.02*s,3.25*s,1.1*s,s*.33,.12*s,9)
     disc(k,'rock',0x313e35,d*1.02*s,3.25*s,1.21*s,s*.18,.056*s,7)
     beam(k,'rock',0x6c735b,[d*1.22*s,2.11*s,s],[d*.77*s,.45*s,1.54*s],.43*s)
     for(let j=0;j<3;j++)oval(k,rock,d*(.48+.24*j)*s,s*.43,s*1.59,.124*s,.22*s,.39*s,'rock',7,4)
     for(let j=0;j<4;j++)oval(k,0x5e6653,d*1.5*s,2.44*s,.13*s-j*.44*s,s*.27,s*.29,s*.31,'rock',6,4)
   }
   if(jet){
      disc(k,'metal',brass,0,s*2.26,s*1.48,s*.31,s*.84,12)
      disc(k,'plain',iron,0,s*2.26,s*2.33,s*.24,.06*s)
   }
 })
 if(jet)cascade(site.at(0,s*2.39,s*2.26),{drop:site.y+s*2.26-12.16,width:s*.41,reach:3.18,stream:0xd19028,crest:0xffdb7d})
}

// Segmented, hollow horns. Follow a bent centreline in a vertical plane,
// building annuli between neighbouring frames without seams.
function horn(site,rise,shade){
 const rings=[]
 for(let j=0;j<=18;j++){
   const angle=(j/18)*PI
   const y=rise*(.22+.78*sin(angle))+(j/18)*rise*.17
   const z=(1-cos(angle))*rise*.42
   const r=(.26-j*.006)*rise*(j%2===0?1.04:.93)
   const points=[]
   for(let i=0;i<12;i++){
     const a=i*PI/6
     points.push([r*sin(a),y+r*cos(a)*sin(angle),z-r*cos(a)*cos(angle)])
   }
   rings.push(points)
   const stop=site.disk(0,z,r,y+r,y-r)
   if(j<2)stop.low=site.y
 }
 site.draw(k=>{
   k.lathe('rock',shade,0,-.15,0,[[rise*.32,0],[rise*.34,rise*.091],[rise*.26,rise*.25]],12)
   for(let j=1;j<rings.length;j++)for(let i=0;i<12;i++){
      const a=rings[j-1],b=rings[j],next=(i+1)%12
      k.face('rock',j%3===1?gold:shade,[a[i],b[i],b[next],a[next]])
   }
   const last=rings.at(-1)
   k.face('plain',0x6a441b,last)
   k.lathe('rock',shade,0,rise*.38,rise*.84,[[.136*rise,0],[.178*rise,.44],[.181*rise,.96],[.104*rise,1.07],[.101*rise,0]],12)
 })
 return site.at(0,rise*.84,rise*.389)
}

function fronds(at,h,color){
 at.disk(0,0,.39,h)
 at.draw(k=>{
    k.lathe('rock',0x4e8331,0,0,0,[[.62,0],[.41,h*.6],[.16,h],[0,h]],7)
    for(let i=0;i<7;i++)k.at(0,h*(.63+.052*i),0,i*2.4,()=>{
       const l=h*(.51+.12*cos(i*1.87)),w=l*.23
       const vein=f=>[0,(.21*sin(f*PI)-.14*f)*l,l*f]
       for(let j=0;j<6;j++){
         const f=j/6,g=(j+1)/6
         const edge=(q,d)=>[d*w*(.03+sin(q*PI)**.78),vein(q)[1]-.21*sin(q*PI)*w,l*q]
         for(const d of sides){
           const a=vein(f),b=vein(g),c=edge(g,d),e=edge(f,d)
           const face=[a,b,c,e]
           k.face('cloth',j%2?color:leaf,face)
           k.face('cloth',0x295930,face.reverse())
           if(j>0&&j<5){
             const knot=[.34*c[0],b[1]*.66+.34*c[1]+.029,b[2]]
             const x=w*.097,z=l*.038
             k.face('cloth',j%2?0xd5e77b:0xdf6046,[[knot[0]-x,knot[1],knot[2]],[knot[0],knot[1]+.09,knot[2]+z],[knot[0]+x,knot[1],knot[2]],[knot[0],knot[1]+.09,knot[2]-z]])
           }
         }
         beam(k,'timber',0xb2bd3c,vein(f),vein(g),.09)
       }
    })
 })
}

function sanctuary(site){
 for(const d of sides){
   site.block('rubble',0xddac52,d*8.88,0,0,.94,7.62,15.82)
   site.block('rubble',0xbd8046,d*6.29,0,7.64,6.53,7.59,.87)
   site.block('timber',0xb84c25,d*3,0,7.87,.4,4.17,.67)
   lantern(site,d*3.75,9.34,2.44)
   for(const j of [-1,0,1])toad(site.at(d*6.44,j*4.21,0,-d*PI/2),.79)
 }
 site.block('rubble',0xc68a48,0,0,-7.64,17.86,7.81,.79)
 site.block('timber',0xdfac4f,0,7.3,0,18.96,.79,16.04).deck=true
 site.block('rubble',0xd69c46,0,6.64,7.6,6.24,.81,.98)
 const cap=site.disk(0,0,13,17.61,7.91)
 cap.roof=(u,v)=>site.y+8+9.61*Math.sqrt(Math.max(0,1-(u*u+v*v)/169))
 site.draw(k=>{
   k.lathe('tile',0x695839,0,8,0,[[0,0],[13.05,0],[13.05,.41],[12.34,3.83],[10.37,5.82],[7.91,7.43],[5.43,8.91],[1.23,9.62],[0,9.76]],20)
   k.lathe('metal',gold,0,17.36,0,[[1.33,0],[.62,.49],[.58,1.92],[0,3.36]],12)
   arch(k,0,3.72,8.19,2.88,.43,.64,0x914026)
   k.box('paving',0xcca25c,0,-.12,0,17,.18,15.2)
   for(let j=0;j<3;j++)ring(k,'metal',brass,0,.09,1.66,2.32+j*.42,.15,18)
   k.box('cloth',0x92332e,0,1.17,-7.11,6.41,6.21,.07)
   disc(k,'metal',gold,0,4.29,-7.06,1.89,.18,8)
   k.sign(0,7.28,8.24,5.28,.92,'Sage Hall','',0x8fe6bd)
   for(const d of sides)for(let j=0;j<3;j++){
      const z=j*4.42-4.42
      k.box('metal',iron,4.18*d,5.82,z,.077,1.86,.084)
      k.lathe('daylight',0xf9be69,4.18*d,4.72,z,[[.17,0],[.46,.11],[.46,1.04],[.12,1.19],[0,1.19]],10)
   }
 })
 site.block('timber',0x874b2d,0,0,-5.36,5.11,.64,1.79)
}

export function mountain(p){
 const shrine=p.site(-220,-220,14)
 const heart=shrine.at(0,-13)
 channel(heart,26,22,12.16,0xb27924,0xf2c14c)
 toad(shrine.at(0,-28),3.06,true)
 for(const d of sides){
   const spout=horn(shrine.at(32.41*d,-13,0,-d*PI/2),29.78,d===1?0xcc7a32:0xd9ad48)
   cascade(spout,{drop:spout.y-12.16,reach:3.02,width:4.81,stream:0xc49329,crest:0xffdf71})
   for(let j=0;j<6;j++){
      const r=1.13+.45*sin(3.51*j)**2
      const at=shrine.at(d*(12.2+j*4.58),7.78+j*3.17,0,-d*1.15)
      toad(at,r)
   }
   for(let i=0;i<11;i++){
     const x=d*(41.2+6.39*cos(2.51*i)),z=i*8.72-48.22
     fronds(shrine.at(x,z),8.81+3.12*sin(i*.74+d),i%2?0x66ba46:0x699c3e)
   }
   for(let i=0;i<4;i++)fronds(shrine.at((19.41+7.22*i)*d,-49.46),12+i*.76,0x9abc49)
   for(let j=0;j<7;j++){
      const x=(24+j*5.99)*d
      const u=p.site(shrine.x+x,shrine.z-62.21+sin(j*1.62)*8.2)
      outcrop(u,13.51,11,22.51+17.64*(1+sin(j*1.8)),banks,j+d)
   }
   for(let j=0;j<5;j++){
      const x=d*(6.82+j*3.92)
      p.meadow(-220+x,-193,5.86,17.81,168,[0xffc85d,0xe53c37,0xffdbaf],1.35)
   }
 }
 sanctuary(shrine.at(0,-51))
}

