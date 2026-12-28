import * as T from 'three/webgpu'
import {PI,brass,iron,sides,lantern,arch,beam} from '../../../province-craft.js'
import {panel,townHouse} from '../../../streetscape.js'
import {hall,steps,cargo} from './craft.js'

function beacon(s,height){
 s.disk(0,0,2.29,height+2.61).deck=true
 s.draw(k=>{
   const h=height
   k.lathe('ashlar',0xc49b67,0,0,0,[[2.2,0],[2.2,.69],[1.63,1.23],[1.48,h-5],[2,h-4],[2,h-3.55],[1.55,h-3.5],[1.55,h],[2.17,h+.23],[2.17,h+.52]],8)
   k.lathe('daylight',0xffb247,0,h-3.49,0,[[1.55,0],[1.55,3.48]],8)
   k.lathe('metal',0x81604c,0,h+.52,0,[[2.18,0],[1.44,.42],[1.27,1.3],[.52,2],[.1,2.6],[0,2.61]],12)
   for(let j=0;j<8;j++)k.at(0,0,0,j*PI/4,()=>{
     k.box('metal',iron,0,h-3.52,1.53,.21,3.68,.22)
     k.box('daylight',0xffbf5e,0,2.5,1.57,.22,h-7,.108)
     for(let i=3;i<h-5;i+=2)k.box('metal',brass,0,i,1.63,.45,.15,.12)
   })
 })
 // The light is trapped below the ceiling even at noon. Fade the mesh at
 // the rim using vertex colours so neighbouring pools can overlap softly.
 s.move(group=>{
   const material=new T.MeshBasicNodeMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
   const geo=new T.CircleGeometry(10,32).rotateX(-PI/2)
   const tint=new Float32Array(geo.attributes.position.count*3)
   tint.set([.52,.21,.041])
   geo.setAttribute('color',new T.BufferAttribute(tint,3))
   const pool=new T.Mesh(geo,material)
   group.add(pool)
   pool.position.y=.057
   return t=>{material.opacity=.77+.06*Math.sin(t*3.2+height)}
 })
}

export function underground(p){
 const cavern=p.site(-220,-180,4)
 // A paving slab on top of the terrain cut. Two holes remain in the lid,
 // one for the canal basin and one above the stair's final flight.
 for(const [a,b,c,d,h] of [
   [-304,-275,-252,-108,40],[-275,-263,-252,-244,40],
   [-275,-263,-244,-116,37.6],[-275,-263,-116,-108,40],
   [-263,-191,-252,-108,40],[-191,-185,-252,-158,40],
   [-191,-185,-136,-108,40],[-185,-136,-252,-108,40],
 ]){
   const s=p.site((a+b)/2,(c+d)/2,h)
   const slab=s.block('paving',0xb8a489,0,34-h,0,b-a+.004,h-34,d-c+.004)
   slab.deck=true
   // Let a swimmer press right against the cut bank before climbing.
   if(a===-263||b===-275)slab.roof=u=>Math.abs(u)>(b-a)*.5+.002?-Infinity:h
 }
 cavern.block('paving',0x756762,0,-.25,0,158,.28,134).deck=true
 for(const d of sides){
   cavern.block('rock',0x55484a,d*79,0,0,2,30,136)
   cavern.block('rock',0x55484a,0,0,d*67,157,30,2)
 }
 steps(p.site(-188,-208,4,PI),180)
 for(const d of sides){
   const x=-188+d*2.91
   p.site(x,-147,40).block('ashlar',0x857565,0,-.22,0,.54,1.31,22)
 }
 p.site(-188,-158,40).block('ashlar',0x857565,0,-.22,0,6,1.31,.61)
 for(let i=0;i<7;i++){
   const s=p.site(-188,-204+i*10,6+i*5)
   for(const d of sides)s.draw(k=>{
     k.box('metal',iron,d*1.96,0,0,.12,2.45,.12)
     k.box('daylight',0xffac49,d*1.96,2.45,0,.32,.49,.32)
     k.box('metal',brass,d*1.96,2.94,0,.43,.12,.43)
   })
 }
 // Broken inverted spurs between the taller natural supports.
 for(let i=0;i<162;i++){
   const x=-296+p.rand()*152,z=-244+p.rand()*128
   if(Math.abs(x+188)<7&&z>-177)continue
   const r=2+p.rand()*6,h=1.3+p.rand()*5
   const s=p.site(x,z,34)
   s.draw(k=>k.lathe('rock',0x433941,0,-h,0,[[.04,0],[r*.28,h*.65],[r*.67,h*.9],[r,h+.41]],7))
   s.disk(0,0,r,0,-h).soffit=(u,v)=>34-h+h*Math.min(1,Math.hypot(u,v)/r*1.9)
 }
 for(const x of [-251,-149])for(const z of [-233,-161,-125]){
   const s=p.site(x,z,4)
   s.disk(0,0,4.4,30)
   s.draw(k=>k.lathe('rock',0x69584c,0,0,0,[[4.5,0],[2.43,6],[2,19],[3.4,25],[7,30]],9))
 }
 for(const x of [-263,-228,-212,-174])for(const z of [-216,-174,-142]){
   beacon(p.site(x,z,4),19+p.rand()*4)
 }
 for(const [x,d] of [[-289,1],[-274,-1],[-238,1],[-202,-1],[-161,-1]]){
   for(let j=0;j<8;j++){
     const z=-236+j*15
     if(j===2||j===4||(x===-161&&j%2===1))continue
     const s=p.site(x,z,4,d*PI/2)
     if(x===-238&&j===3)hall(s,'The Brass Wick','Lamp oil & pottery',0xb69263,0x563931)
     else {
       townHouse(s,{w:12,d:9,levels:2+(j%3),wall:[0xab865e,0x876553,0x79565a][j%3],roof:0x503639,brick:true,awning:j%2?0x356551:null,balcony:j%2===0,smoke:false})
       // Small rooms stay lit even when the sun is up outside the caves.
       s.draw(k=>{
         for(let floor=0;floor<2+j%3;floor++){
           for(let bay=0;bay<4;bay++){
             if(!floor&&(bay===1||bay===2)||((j+floor+bay)%3===0))continue
             const u=3*bay-4.5
             panel(k,'daylight',floor%2?0xe68c37:0xffc068,u,.96+3.15*floor,4.547,1.05,1.44)
           }
         }
       })
     }
   }
 }
 for(const z of [-229,-199,-153,-128]){
   const s=p.site(-220,z,4)
   for(const d of sides){
     lantern(s,d*5,0)
     cargo(s,d*8,2,2)
     s.block('brick',0x895744,d*10,0,0,2,16,3)
   }
   s.draw(k=>{
     arch(k,0,6,0,9,1,3,0x9d7650,21)
     beam(k,'metal',iron,[-10,13,0],[10,13,0],.11)
     for(let i=-4;i<=4;i++)k.box('daylight',0xffb457,i*1.31,12.48,0,.24,.55,.24)
   })
   const span=s.hit(0,0,18,3,16,6)
   span.soffit=u=>10+Math.sqrt(Math.max(0,81-u*u))
   span.roof=u=>10+Math.sqrt(Math.max(0,100-u*u))
 }
}
