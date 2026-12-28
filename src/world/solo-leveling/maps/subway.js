import { beam, disc } from '../../province-craft.js'
import { put, solid } from './plan.js'

const green=0x16865c, gold=0xe9b335, gray=0x9ca8b3, white=0xe1e2d9, ink=0x1c2a34
const base={base:true}
const sides=[-1,1]
const floor=-5.4

// Exit 4 descends through three open terrain cells. The walls close the cut
// on both sides and the road deck resumes above the platform at z = −108.
for(const s of sides){
  solid(22+s*2.14,-102,.29,12.3,.96)
  solid(22+s*1.971,-97.985,.32,4.06,3.317)
  solid(22+s*9.086,-108.149,14.184,.302,-.44,-6)
  solid(22+s*16,-116,.413,16,-.44,-6)
  solid(22+s*7.8,-111.6,.641,.641,-.4,-6)
  solid(22+s*12.6,-111.6,.641,.641,-.4,-6)
  solid(22+s*6.78,-112.31,3.37,1.47,floor+.871,-6)
}
solid(22,-108,4.15,.24,1.01,-.439)
for(const s of sides)solid(22+s*3.595,-96.03,3.09,.076,.975)
solid(22,-98.228,4.41,4.68,3.753,2.819)
solid(22,-116,32,16,0,-.44)
solid(22,-121,32,6,-.446,-6)

put(22,-96,k=>{
 // A compact portal, white cladding with a green Line 2 identification band.
 k.box('plaster',white,0,2.819,-2.228,4.41,.378,4.68,base)
 k.box('metal',green,0,3.177,-2.228,4.446,.173,4.702,base)
 k.box('plaster',white,0,3.231,-.099,4.179,.521,.319,base)
 k.sign(0,3.444,.084,3.887,.507,'합정역   4','HAPJEONG STATION',green,0,'subway')
 k.box('metal',ink,0,0,-12,4.38,1,.243)
 for(const s of sides){
   k.box('tile',0xb6b8b8,2.14*s,floor,-6,.29,6.36,12.3,base)
   k.box('metal',gray,2.14*s,.914,-6,.348,.073,12.3)
   k.box('plaster',white,s*1.971,0,-1.985,.32,3.053,4.06)
   k.box('metal',green,s*1.951,.419,.084,.322,.298,.106)
   k.box('daylight',0xc1fcf4,s*1.44,2.749,-2.11,.115,.081,3.391,base)
   const x=s*1.84
   for(const [start,y,end,drop] of [[0,0,5.4,2.7],[5.4,-2.7,6.6,0],[6.6,-2.7,12,2.7]]){
     beam(k,'metal',gray,[x,.813+y,-start],[x,.813+y-drop,-end],.066)
     for(let i=0;i<4;i++){
       const z=-(start+(end-start)*i/4)
       k.box('metal',gray,x,y-drop*i/4-.095,z,.053,.92,.062)
     }
   }
   for (let i=0;i<6;i++)k.box('daylight',0xc9efea,s*1.978,.238-i*.869,-1.077-i*1.98,.064,.114,.393)
   for(let j=-3;j<=3;j++){
      k.box('metal',ink,s*3.595+j*.422,0,-.031,.047,.927,.052)
      k.box('plain',gold,s*.863+j*.142,.024,.339,.076,.012,.492)
   }
   k.box('metal',gray,s*3.595,.906,-.031,3.056,.069,.059)
   k.box('metal',gray,s*3.595,.423,-.031,3.056,.069,.059)
 }
 for(let flight=0;flight<2;flight++)for(let i=0;i<15;i++){
   const z=-i*.36-flight*6.6
   const y=-i*.18-flight*2.7
   k.box('paving',0x929ca4,0,y-.296,z-.18,4,.231,.361)
   k.box('metal',0x434d4e,0,y-.063,z-.321,3.98,.014,.063)
 }
 k.box('paving',0x8b918e,0,-2.937,-6,4,.237,1.203)
 k.box('tile',0xb3b8b7,0,floor-.17,-20,32,.17,16)
 k.box('plaster',white,0,-.44,-20,32,.44,16,base)
 for(const s of sides){
   k.box('tile',white,s*9.086,floor,-12.149,14.184,4.96,.302)
   k.box('tile',0xc0cecc,s*16,floor,-20,.413,4.96,16)
   for(const x of [7.8,12.6]){
      k.box('tile',white,s*x,floor,-15.6,.641,4.96,.641)
      k.box('metal',green,s*x,floor+1.23,-15.6,.673,.39,.673)
      k.sign(s*x,floor+2.1,-15.262,.605,.524,'2','',green,0,'metro')
   }
   k.box('metal',0xbd8658,s*6.78,floor+.4,-16.31,3.37,.152,1.07,base)
   for(let i=0;i<3;i++)k.box('metal',ink,s*6.78+1.244*(i-1),floor,-16.31,.104,.49,.917)
 }
 for(let i=-5;i<=5;i++){
   const x=i*2.622
   k.box('metal',gray,x,-.691,-19,.376,.26,13.84,base)
   k.box('daylight',0xd1f4ec,x,-.72,-16.45,.181,.064,7.627,base)
   k.box('metal',ink,x,-1.593,-19.241,.052,1.152,.069)
 }
 k.box('metal',green,0,-2.148,-19.241,9.252,.994,.13,base)
 k.sign(0,-1.651,-19.161,9.1,.901,'←  당산      합정      홍대입구  →','DANGSAN            238   HAPJEONG            HONGIK UNIV.',white,0,'metro')
 k.box('metal',ink,0,floor,-25,32,4.94,6)
 k.box('paving',gold,0,floor+.004,-21.26,31.6,.016,.478)
 // Stationary local train behind the yellow platform edge.
 for(let i=-3;i<=3;i++){
    const x=i*4.42
    k.box('metal',gray,x,floor,-22.47,4.376,3.29,1.067,base)
    k.box('plain',green,x,floor+.757,-21.909,4.362,.31,.042)
    for(const s of sides){
       k.box('metal',gray,x+s*.461,floor+.109,-21.879,.913,2.76,.069)
       for(const [u,w] of [[.472,.604],[1.544,1.072]]){
          k.box('plain',ink,x+s*u,floor+1.246,-21.797,w,1.166,.076)
          k.box('daylight',i===2?0xf6da8b:0x719197,x+s*u,floor+1.316,-21.747,w-.124,1.006,.042)
          k.box('metal',ink,x+s*u,floor+2.122,-21.71,w,.042,.051)
       }
    }
    k.box('daylight',0xffae4d,x,floor+2.863,-21.868,.96,.166,.031)
    disc(k,'metal',green,x-1.046,floor+2.869,-21.836,.165,.02,12)
 }
})

