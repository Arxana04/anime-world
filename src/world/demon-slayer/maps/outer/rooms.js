import {PI,sides,beam,brass} from '../../../province-craft.js'
import {frame,lacquer,lantern,paper} from './timber.js'

function blossom(k,x,y,z,r,color){
 for(let j=0;j<5;j++){
  const a=j*PI*.4
  k.at(x,y,z+j*.002,0,()=>k.box('cloth',color,0,0,0,r*.6,r,.014),0,a)
 }
 k.box('metal',brass,x,y-.1*r,z+.017,.32*r,.32*r,.02)
}

// A folding screen with alternating leaves and a branch crossing the hinges.
export function screen(a,width){
 for(let i=0;i<6;i++){
  const s=i%2?1:-1,x=(i-2.5)*width/6
  const leaf=a.at(x,0,0,s*.26)
  leaf.block('timber',frame,0,.15,0,width/5.7,2.47,.095)
  leaf.draw(k=>{
   k.box('metal',0xe3ad51,0,.26,.053,width/5.7-.13,2.23,.02)
   const y=1.14+.15*i
   beam(k,'timber',frame,[-width/11.4,y, .084],[width/11.4,y+.15,.084],.058)
   for(let j=-1;j<=1;j++)blossom(k,j*width/20,y+.32*s-j*.24,.12,.15+.054*(j+1),j?0xcc403e:paper)
   for(const t of sides)k.box('metal',brass,t*(width/11.4-.065),.19,.08,.135,.15,.062)
  },49)
 }
}

export function jars(a,tone){
 a.block('timber',frame,0,.15,0,3.6,2.47,.67)
 a.draw(k=>{
  for(let i=0;i<4;i++){
   const y=.22+i*.593
   k.box('timber',0xa86339,0,y,.42,3.62,.065,.49)
   for(let j=-4;j<=4;j++){
    const x=j*.373,h=(j+i)%3?.34:.419
    k.lathe('plain',(j+i)%2?tone:0xf2dcb4,x,y+.066,.492,[[.114,0],[.142,h*.67],[.082,h*.82],[.076,h],[0,h]],7)
    k.box('metal',brass,x,y+.066+h,.49,.153,.054,.153)
    k.box('cloth',0xffeacc,x,y+.145,.627,.147,.143,.011)
   }
  }
 },30)
}

export function teaRoom(a,w,d,i){
 if(i%2===0||i===11)moonPanel(a.at(0,1-d/2),w*.57)
 else screen(a.at(0,1-d/2),w*.59)
 wovenRunner(a,[0x425465,0x7c3945,0x594071][i%3],d-4)
 const table=i%2?0x713724:0x241c22
 for(const s of sides){
  const x=s*(w/2-2.68)
  const alcove=a.at(s*2.36,-d/2+1.94)
  if(i%3===1&&s<0)jars(a.at(-w/2+2.28,-d/2+.52),0x426d78)
  else arrangement(alcove,s,[0x38646a,0x89683a,0xf4dfb2][i%3])
  const wall=a.at(s*(w/2-.22),0,0,-s*PI/2)
  wall.draw(k=>{
   for(let j=-1;j<=1;j++){
    const u=j*2.95
    k.box('cloth',paper,u,1.08,0,1.28,1.95,.026)
    for(const t of sides)k.box('timber',frame,u,2.02+t,.014,1.42,.071,.07)
    for(let n=0;n<4;n++){
     const x=.31*Math.sin(n*2+i)
     beam(k,'timber',0x574a33,[u,1.22,.037],[u+x,1.68+n*.32,.037],.027)
     blossom(k,u+x,1.68+n*.32,.066,.117,n%2?0x884746:0xb28360)
    }
   }
  },34)
  a.block('cloth',0xc7b878,x,.151,.32,3.85,.06,d-3)
  a.block('timber',table,x,.21,.35,1.15,.63,3.35)
  a.draw(k=>{
   for(const t of sides){
    k.box('cloth',0x355043,x+t*1.88,.205,.32,.08,.017,d-3)
    for(let j=-1;j<=1;j++){
      k.box('cloth',i%2?lacquer:0x545686,x+t*1.04,.215,.35+j*1.16,.68,.125,.61)
      k.lathe('plain',paper,x+t*.37,.841,.35+j*1.16,[[.08,0],[.103,.18],[.08,.19],[0,.158]],8)
    }
   }
   k.lathe('metal',brass,x,.84,.35,[[.115,0],[.19,.13],[.107,.246],[0,.27]],10)
   lantern(k,x,2.98,.35)
   k.box('metal',brass,x,3.32,.35,.039,.39,.039)
  },46)
 }
}

export function ward(a){
 for(const s of sides){
  for(let j=-1;j<=1;j++){
   const bed=a.at(s*6.35,j*3.58,0,-s*PI/2)
   bed.block('timber',0x815039,0,.15,0,1.65,.36,3.18)
   bed.hit(0,0,1.66,3.14,.89,.15)
   bed.block('timber',frame,0,.17,-1.56,1.78,1.17,.13)
   bed.draw(k=>{
    k.box('cloth',0xfff7e2,0,.51,0,1.64,.18,3.1)
    k.box('cloth',0xf5ebd5,0,.69,-1,1.14,.18,.56)
    k.box('cloth',0xb3cdc7,0,.694,.49,1.68,.194,1.97)
    k.box('cloth',0xfcf4db,0,.888,-.396,1.67,.053,.27)
    for(const t of sides)k.box('metal',brass,t*.75,.89,.51,.036,.012,1.9)
   })
   const table=a.at(s*4.34,j*3.58+.42)
   table.block('timber',frame,0,.15,0,.66,.66,.71)
   table.draw(k=>{
    k.lathe('plain',paper,0,.82,0,[[.12,0],[.22,.09],[.2,.1],[0,.052]],12)
    k.box('timber',0x9b5e43,0,.45,.36,.57,.26,.04)
    k.box('metal',brass,0,.55,.4,.08,.067,.055)
   },30)
  }
  arrangement(a.at(s*8.77,-5.82),s,0x4d716c)
  for(const j of [-1,1]){
   const curtain=a.at(s*7.42,j*1.81)
   curtain.block('cloth',0xb6c9bc,0,.53,0,2.93,2.5,.083)
   curtain.draw(k=>{
    k.box('metal',brass,0,3.1,0,3.34,.055,.055)
    for(const t of sides)k.box('metal',brass,t*1.6,3.09,0,.041,.41,.04)
    for(let n=-7;n<=7;n++){
     k.box('cloth',n%2?0xe3ebdb:0xcbdacb,n*.193,.53,0,.177,2.49,.116,{yaw:n%2?.38:-.38})
     k.box('metal',brass,n*.193,3.01,0,.016,.12,.04)
    }
   },34)
  }
  jars(a.at(s*5.45,-6.41),0x4a827c)
 }
 screen(a.at(0,-5.89),6)
}

// Individual reeds wind around a ceramic vessel on each alcove sill.
function arrangement(a,side,color){
 a.block('timber',frame,0,.15,0,1.55,.46,.99)
 a.draw(k=>{
  k.box('timber',0x81412b,0,.61,0,1.64,.08,1.08)
  k.lathe('plain',color,0,.69,0,[[.19,0],[.267,.23],[.132,.41],[.102,.68],[.139,.7],[.071,.72]],12)
  for(let j=-2;j<=2;j++){
   const x=j*.26,y=2.12+.24*Math.cos(j*1.64)+side*j*.13
   beam(k,'timber',0x405638,[0,1.26,0],[x,y,0],.032)
   k.box('plain',0x54703e,x*.7,1.57+j*.04,0,.1,.36,.064,{rz:.8*side})
   blossom(k,x,y,.035,.119,j%2?0xffac91:0xfff7cd)
  }
 },33)
}

// A hand-cut landscape across a wide textile. The moon sits behind two
// overlapping bands of mountain silhouettes, in front of the silk backing.
function moonPanel(a,w){
 a.block('timber',frame,0,.16,0,w,3.03,.16)
 a.draw(k=>{
  k.box('cloth',0x304558,0,.31,.083,w-.23,2.68,.025)
  for(const s of sides)k.box('metal',brass,0,1.68+s*1.31,.124,w-.18,.039,.021)
  k.at(-w*.21,2.25,.129,0,()=>{
   k.lathe('metal',0xe6b96c,0,0,0,[[.57,0],[0,.006]],28)
  },PI/2)
  for(let row=0;row<2;row++){
   const z=.156+row*.016
   const point=j=>[(j/24-.5)*(w-.34),1.62+.28*Math.sin(j*1.06+row)+.42*Math.cos(j*.48+row)-row*.42,z]
   for(let j=0;j<24;j++){
    const u=point(j),v=point(j+1)
    k.face('cloth',row?0x497274:0x788190,[[u[0],.41,z],[v[0],.41,z],v,u])
   }
  }
  for(let j=0;j<10;j++){
   const x=w*.21+j*.156
   for(let n=0;n<3;n++){
    const h=.64+.19*n+.56*Math.cos(j*.54)**2,z=.19+.002*n+.008*j
    k.face('plain',0x193738,[[x-.28,h-.24,z],[x+.28,h-.24,z],[x,h+.42,z]])
   }
  }
 })
}

export function wovenRunner(a,color,depth){
 a.draw(k=>{
  k.box('cloth',color,0,.162,0,2.12,.016,depth)
  for(const s of sides){
   k.box('cloth',brass,s*.97,.178,0,.023,.007,depth)
   for(let j=0;j<17;j++)k.box('cloth',paper,j*.12-.96,.167,s*depth*.5,.046,.008,.18)
   for(let j=0;j<depth;j++){
    const z=j-depth*.5+.5
    k.box('cloth',paper,s*.831,.178,z,.114,.006,.114,{yaw:PI*.25})
   }
  }
 },38)
}
