import {sides,PI,beam,brass,ivory,arch,oakDoor,outcrop,casement,column,circle,spire} from '../../../province-craft.js'
import {windRose} from './naval.js'
import {orb} from './port.js'

export function promenade(s,id,paint){
 switch(id){
   case 'wano': canals(s);break
   case 'dressrosa': festival(s);break
   case 'egghead': rail(s);break
   case 'marineford': parade(s);break
   case 'skypiea': cloudWalk(s);break
   case 'sabaody': garden(s);break
   case 'whole-cake': sweetStreet(s);break
 }
 for(const d of sides){
   const post=s.at(4.74*d,78)
   post.disk(0,0,.34,4)
   post.draw(k=>{
     const wood=id==='wano'||id==='sabaody'
     k.lathe(wood?'timber':'metal',paint,0,0,0,[[.38,0],[.38,.33],[.2,.54],[.14,3.73],[.25,3.85],[0,4]],8)
     if(id==='marineford'||id==='dressrosa'){
       k.box('metal',brass,1.15*d,3.64,0,2.65,.085,.1)
       k.box('cloth',paint,1.4*d,.86,0,2.05,2.78,.07)
       k.box('cloth',ivory,1.4*d,1.04,0,2.05,.15,.11)
       if(id==='marineford')windRose(k,1.4*d,2.46,.062,.76)
     }else if(id==='egghead'){
       k.box('daylight',0x54eeff,0,.56,0,.24,3.3,.35)
     }else{
       const r=id==='whole-cake'?.96:.57
       orb(k,'glass',wood?0xff954b:0xffb7e0,0,4.08,0,r,.85)
       k.lathe('metal',brass,0,4.88,0,[[r*.79,0],[.08,.38]],10)
     }
   })
   post.lamp(0,.05,0)
 }
}

function canals(s){
 const red=0xba291f
 s.block('timber',0x9d5734,0,-.49,17,9,.55,28).deck=true
 for(const d of sides){
   s.block('rock',0x756c65,d*19,-4,17,3,4.17,15)
   s.block('timber',red,d*4.23,0,17,.18,1.23,28)
   for(let j=0;j<5;j++)outcrop(s.at(d*(26+11*j),74-j*2,-3),7,9,9+6*Math.sin(8*j+d),[0x4e5f68,0x7a8382,0x798f64],j)
   for(const z of [32,46,68])s.tree(d*(z===68?16:21),z,'blush',1.88)
 }
 s.draw(k=>{
   for(let j=0;j<=28;j++){
     k.box('timber',0x693728,0,.062,3+j,8.3,.01,.037)
     for(const d of sides){
       const peak=1.5+.7*Math.sin(j*PI/28)
       k.box('timber',red,4.23*d,1.1,3+j,.17,peak-1,.19)
       k.box('timber',0x682422,4.23*d,peak,3+j,.32,.18,1.14,{rx:-.079*Math.cos(j*PI/28)})
       if(j%4===0)orb(k,'metal',brass,4.23*d,peak+.26,3+j,.21,.27,7)
     }
   }
   for(const z of [36,56]){
     for(const d of sides)k.box('timber',red,d*5,0,z,.23,6.47,.23)
     for(let j=-5;j<=5;j++){
       const y=5+j*j*.056
       beam(k,'metal',brass,[j,y,z],[j+1,y+.056*(2*j+1),z],.048)
       orb(k,'glass',j%2?0xff6035:0xffc876,j,y-.41,z,.27,.45)
     }
   }
 })
}

function festival(s){
 for(const d of sides){
   for(const z of [11,22,62]){
     const stall=s.at(d*8,z,0,-d*PI/2)
     stall.block('timber',0x915737,0,0,0,4.6,1,1.5)
     stall.draw(k=>{
       for(const side of sides)k.box('timber',0x804820,side*2.21,0,0,.13,3.15,.13)
       for(let j=-5;j<=5;j++){
         k.box('cloth',j%2?0xe4533b:ivory,j*.47,3,0,.47,.14,3.4,{rx:.16})
         orb(k,'plain',j%3?0xf4a42e:0xc0382a,j*.39,1.23,0,.22)
       }
     })
   }
   for(const z of [4,31,42,53]){
     const bay=s.at(d*6.77,z,0,-d*PI/2)
     bay.draw(k=>{
       for(const y of [5.97,9.16]){
         k.box('ashlar',ivory,0,y,0,7.55,.24,1.32)
         k.box('metal',0x263842,0,y+1.24,.6,7.55,.1,.1)
         for(let j=-8;j<=8;j++)k.box('metal',0x263842,j*.46,y,.6,.055,1.22,.06)
       }
     })
   }
   for(let j=0;j<7;j++)s.tree(d*(15+6*j),65-j,'amber',1.11)
 }
 s.draw(k=>{
   for(const z of [2,27,46,54]){
     for(let i=-8;i<8;i++){
       const y=5.25+i*i*.024
       beam(k,'metal',brass,[i,y,z],[i+1,y+.024*(2*i+1),z],.047)
       const p=[[i,y,z],[i+.42,y-.98,z],[i+.87,y+.045*i,z]]
       const color=[0xea3421,0x2a769e,0xfabd31,0xfff5b8][(i+8)%4]
       k.face('cloth',color,p);k.face('cloth',color,p.reverse())
     }
   }
 })
}

function rail(s){
 for(const d of sides){
   for(const [j,z] of [0,26,44,61].entries()){
     const bay=s.at((12+j%2*5)*d,z)
     const h=[19,11,14,8][j]
     const enamel=[0xf7ac41,0xe1536d,0x47baaf,0x6963d5][(j+(d+1))%4]
     bay.disk(0,0,6.25,h)
     bay.draw(k=>{
       k.lathe('metal',0xd9e7f0,0,0,0,[[6,0],[6,h-3],[7,h-2],[6,h],[0,h]],16)
       for(let y=1;y<h-3;y+=4){
         k.lathe('facade',0x104476,0,y,0,[[6.14,0],[6.14,2.2]],16)
         k.lathe('daylight',0x3fdcef,0,y,0,[[6.19,2.16],[6.19,2.41]],16)
       }
       orb(k,'metal',enamel,0,h,0,3.33,1.73)
       k.lathe('metal',enamel,0,h-3,0,[[6.08,.1],[7.08,1],[6.91,1.51]],16)
       k.lathe('daylight',0x95f7f8,0,h-.11,0,[[4.2,0],[4.2,.14],[3.1,.14]],18)
       for(const angle of [0,-d*PI/2])k.at(0,0,0,angle,()=>{
         k.box('metal',enamel,0,2.7,6.23,4.25,1.3,.36,{base:true})
         k.sign(0,3.35,6.44,3.95,1.05,(d<0?'E':'W')+' 0'+(j+1),'',enamel)
       })
       for(let n=0;n<8;n++)k.at(0,0,0,n*PI/4,()=>{
         k.box('metal',enamel,0,.065,6.05,.35,h-3,.47)
         k.box('daylight',0xd9fdff,0,.54,6.31,.115,h-4,.074)
       })
     })
   }
   for(const z of [12,33,54,72]){
     const mast=s.at(6*d,z)
     mast.block('metal',0x29456b,0,0,0,.6,5.72,.68)
     mast.draw(k=>{
       beam(k,'metal',0xa6c1d2,[0,5,0],[-2*d,7.52,0],.54)
       k.box('daylight',0x7ffaff,0,.72,0,.29,4.48,.74)
       k.box('metal',0x29456b,-3*d,7.21,0,2.41,.58,.64)
       k.box('daylight',0x7ffaff,-3*d,7.1,0,2.43,.2,.64)
     })
   }
   s.draw(k=>{
     k.box('metal',0x203759,7*d,5.26,40,.91,.9,68)
     k.box('daylight',0x3aecff,6.49*d,5.43,40,.16,.21,68)
   })
 }
}

function parade(s){
 for(const d of sides){
   for(let j=0;j<5;j++){
     const gun=s.at(15*d,10*j)
     gun.block('ashlar',0xe0e1e1,0,0,0,8,5,10)
     gun.draw(k=>{
       for(let t=-1;t<=1;t++)k.box('ashlar',ivory,3.15*d,5,3*t,1.71,1.32,1.67)
       k.box('timber',0x6c4237,0,5,0,3,1.5,3)
       k.at(0,6.39,0,0,()=>{
         k.lathe('metal',0x2e3442,0,0,0,[[0,-2],[1.4,-1],[.95,3],[1.11,3.41],[1.11,4],[.71,4],[.71,3],[0,3]],14)
       },PI*.38)
       k.box('metal',0x2b4664,0,4,0,8.3,.57,10)
     })
     const mast=s.at(9*d,10*j+4)
     mast.block('metal',0x264275,0,0,0,.26,10.8,.26)
     mast.draw(k=>{
       k.box('cloth',0x25588f,d*1.5,6.75,0,3,3.74,.11)
       k.box('cloth',ivory,d*1.5,7,0,3,.2,.14)
       for(const angle of [0,PI])k.at(d*1.5,8.74,0,angle,()=>windRose(k,0,0,.082,1.16))
       orb(k,'metal',brass,0,10.85,0,.29)
     })
   }
   for(let j=0;j<3;j++){
     const q=s.at(d*(8.27+j*2),56)
     q.block('timber',0x875034,0,0,0,1.83,1.55+j*.42,2)
     q.draw(k=>{
       for(const t of sides)k.box('metal',0x383748,t*.65,0,0,.19,1.61+j*.42,2.1)
     })
   }
 }
 s.draw(k=>{
   for(const z of [5,20,35,50]){
     k.box('paving',ivory,0,.055,z,15,.01,.22)
     for(const d of sides)k.box('paving',0x385786,d*2.5,.056,z-2,5.1,.01,.79,{yaw:-d*.46})
   }
 })
}

function cloudWalk(s){
 for(const d of sides){
   for(const [i,z] of [1,26,48].entries()){
     const tower=s.at(d*(13+i*2),z),h=9+3*i
     tower.disk(0,0,6,h+5)
     tower.draw(k=>{
       k.lathe('plaster',ivory,0,0,0,[[6,0],[5.5,h],[0,h]],16)
       orb(k,'tile',i===1?0x4bbdd0:0xe1aa48,0,h,0,6.2,6)
       spire(k,0,h+5,0,1.33,3,0x527db7)
       circle(10,a=>k.at(0,0,0,a,()=>{
         casement(k,0,h-5,5.74,1.87,3.18,brass)
         arch(k,0,h-1.92,5.74,1,.19,.5,brass,7)
       }))
     })
   }
   for(let j=0;j<13;j++){
     const z=5*j
     s.draw(k=>orb(k,'plain',0xe2f3ff,d*(11+2*Math.sin(j)),.11,z,4.62,1.64))
   }
 }
 for(const z of [12,39,62]){
   for(const d of sides)s.disk(d*6.4,z,.59,5)
   s.draw(k=>{
     for(const d of sides)column(k,d*6.4,0,z,.5,5)
     arch(k,0,5,z,6.07,.74,1.33,ivory,23)
     arch(k,0,5,z+.68,6.3,.21,.14,brass,23)
     orb(k,'metal',brass,0,11.81,z,.74)
   })
 }
}

function garden(s){
 for(const d of sides){
   for(let j=0;j<12;j++){
     const z=5*j+1
     s.tree((10+4*Math.cos(j*2)+5)*d,z,'willow',1.27+.7*Math.sin(7*j))
   }
   for(const z of [9,38]){
     const hut=s.at(d*(z===9?12:17),z,0,-d*PI/2)
     hut.disk(0,0,4.5,8)
     hut.draw(k=>{
       k.lathe('timber',0x9d6745,0,0,0,[[4,0],[4.5,4],[0,4]],12)
       k.lathe('tile',0x3e9662,0,4,0,[[0,0],[6,0],[3,2.7],[.2,5]],16)
       oakDoor(k,0,0,4.26)
       for(const t of sides)k.at(0,0,0,.86*t,()=>casement(k,0,1.25,4.23,2,1.69))
     })
   }
   for(const z of [0,26,52,64]){
     const post=s.at(7.7*d,z)
     post.disk(0,0,.38,3.25)
     post.draw(k=>{
       k.lathe('timber',0x634a32,0,0,0,[[.38,0],[.25,2.9],[.61,3.24],[0,3.24]],8)
       orb(k,'glass',0xc9f6da,0,3.89,0,.73)
     })
   }
 }
 s.draw(k=>{
   for(let j=0;j<62;j++)k.box('timber',j%3?0xb89262:0x9a744c,0,.059,57-j,9+.75*Math.sin(j),.035,.97)
 })
}

function sweetStreet(s){
 for(const d of sides){
   for(const [j,z] of [1,25,43].entries()){
     const pastry=s.at(d*(13+2*(j%2)),z,0,-d*PI/2)
     const h=5+(j+d+1)%3*2
     pastry.disk(0,0,6,h+5)
     pastry.draw(k=>{
       k.lathe('plaster',0xf4b588,0,0,0,[[6,0],[6,h],[0,h]],16)
       k.lathe('plain',0x793235,0,h,0,[[6.22,-1.75],[6.22,-.67]],16)
       orb(k,'plain',0xffc8bc,0,h,0,6.27,3.14)
       orb(k,'plain',0xd82d4d,0,h+3.46,0,1.35)
       circle(14,(a,i)=>k.at(0,0,0,a,()=>{
         orb(k,'plain',0xfff4e7,0,h,6,1.05,1.29+.57*Math.sin(i*7))
         if(i%2)casement(k,0,1.16,5.99,1.83,1.74,0xb04752)
       }))
       oakDoor(k,0,0,6.04,2.14,3.19,0x9d3727)
     })
   }
   for(const z of [8,20,34,51,67]){
     const cane=s.at(d*5.15,z)
     cane.disk(0,0,.42,4.88)
     cane.draw(k=>{
       for(let i=0;i<12;i++)k.lathe('plain',i%2?ivory:0xcf2450,0,i*.35,0,[[.37,0],[.37,.35]],10)
       for(let j=0;j<10;j++){
         const pt=a=>[d*(Math.cos(a)-1),4.2+Math.sin(a),0]
         beam(k,'plain',j%2?ivory:0xcf2450,pt(j*PI/10),pt((j+1)*PI/10),.65)
       }
     })
   }
 }
}
