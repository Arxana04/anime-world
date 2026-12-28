import * as T from 'three/webgpu'
import { beam, disc } from '../../province-craft.js'
import { put, solid, inSubway, stairwell, platformLevel as floor } from './plan.js'

const green=0x16865c, gold=0xe9b335, gray=0x9ca8b3, silver=0xb2c1cc, white=0xe1e2d9, ink=0x1c2a34
const base={base:true}
const sides=[-1,1]


// Exit 4 descends through three open terrain cells. The walls close the cut
// on both sides and the road deck resumes above the platform at z = −108.
for(const s of sides){
  solid(22+s*2.14,-102,.29,12.3,.96)
  solid(22+s*1.971,-97.985,.32,4.06,3.317)
  solid(22+s*9.086,-108.149,14.184,.302,-.44,-6)
  if(s<0)solid(6,-116,.413,16,-.44,-6)
  else for(const [z,d] of [[-120.4,7.2],[-109.6,3.2]])solid(38,z,.413,d,-.44,-6)
  solid(22+s*7.8,-111.6,.641,.641,-.4,-6)
  solid(22+s*12.6,-111.6,.641,.641,-.4,-6)
  solid(22+s*6.78,-112.31,3.37,1.125,floor+.917,-6)
}
solid(22,-108,4.15,.24,1.01,-.439)
for(const s of sides)solid(22+s*3.595,-96.03,3.09,.076,.975)
solid(22,-98.228,4.41,4.68,3.26,2.819)
solid(22,-96.099,4.18,.319,3.753,3.23)
solid(19.2,-95.94,.33,.29,4.32)
solid(19.2,-95.94,1.012,.47,4.32,2.89)
solid(11.8,-109.03,3.297,.851,floor+2.137,-6)
solid(32.2,-109.03,3.297,.851,floor+2.137,-6)
solid(22,-116,32,16,0,-.44)
solid(22,-120.85,32,6.3,-.446,-6)
solid(22,-115.241,9.252,.13,-.44,-2.148)
for(let i=-5;i<=5;i++){
  solid(22+i*2.622,-115,.376,13.84,-.44,-.691)
  solid(22+i*2.622,-112.45,.181,7.627,-.44,-.72)
}

// A surface ray from underground must pass through this one opening. Test
// the whole stair cut, including the thickness of the deck, to keep the
// skyline visible up the stairs even while the traveler is below ground.
export function streetOcclusion(){
 const cut = new T.Box3(new T.Vector3(19.9,-.52,-108.1),new T.Vector3(24.1,.1,-95.9))
 const frustum = new T.Frustum(), clip = new T.Matrix4()
 return camera=>{
   const { x,y,z }=camera.position
   if (y>=-.52 || !inSubway(x,z) || stairwell(x,z)) return false
   clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   frustum.setFromProjectionMatrix(clip,camera.coordinateSystem,camera.reversedDepth)
   return !frustum.intersectsBox(cut)
 }
}

export function stationRoof(){
 const panes=new T.Mesh(new T.PlaneGeometry(4.18,4.492,1,1).rotateX(-Math.PI/2),
  new T.MeshStandardNodeMaterial({color:0x6ba7ac,transparent:true,opacity:.45,
    metalness:.17,roughness:.22,side:T.DoubleSide,depthWrite:false}))
 panes.material.forceSinglePass=true
 panes.position.set(22,3.136,-98.228)
 return panes
}

export function hapjeong(k){
 // Glazed canopy, enamel route code and a marker visible down the street.
 for(const s of sides){
   k.box('metal',white,s*2.084,2.819,-2.228,.232,.441,4.68,base)
   k.box('metal',green,s*2.166,3.074,-2.228,.105,.151,4.71,base)
   k.box('metal',ink,s*1.44,2.811,-2.11,.123,.184,3.416,base)
 }
 for(let i=0;i<7;i++)k.box('metal',0x728890,0,2.993,-.052-.734*i,4.173,.233,.121,base)
 k.box('metal',white,0,2.816,-.051,4.441,.454,.157,base)
 k.box('metal',green,0,3.15,.014,4.451,.128,.102,base)
 k.box('metal',gray,-2.8,-.1,.06,.246,4.217,.223)
 k.box('metal',ink,-2.8,2.89,.06,1.012,1.43,.47,base)
 k.box('metal',gold,-2.8,3.79,.06,1.034,.537,.488,base)
 for(const s of sides){
   const turn=s>0?0:Math.PI
   k.sign(-2.8,4.056,.06+s*.26,.932,.467,'4','',gold,turn,'ink')
   k.sign(-2.8,3.377,.06+s*.252,.954,.779,'합정','HAPJEONG',green,turn,'metro')
 }
 k.box('metal',green,-2.8,2.756,.06,.337,.136,.303,base)
 k.box('plaster',white,0,3.231,-.099,4.179,.521,.319,base)
 k.sign(0,3.501,.084,4.065,.496,'238    합정역     622','HAPJEONG    ·    EXIT  4',green,0,'subway')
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
 // The street surface owns y=0. Keep the cap strictly below it.
 k.box('plaster',white,0,-.44,-20,32,.37,16,base)
 for(const s of sides){
   k.box('tile',white,s*9.086,floor,-12.149,14.184,4.96,.302)
   if(s<0)k.box('tile',0xc0cecc,-16,floor,-20,.413,4.96,16)
   else for(const [z,d] of [[-24.4,7.2],[-13.6,3.2]])k.box('tile',0xc0cecc,16,floor,z,.413,4.96,d)
   for(const x of [7.8,12.6]){
      k.box('tile',white,s*x,floor,-15.6,.641,4.96,.641)
      k.box('metal',green,s*x,floor+1.23,-15.6,.673,.39,.673)
      k.sign(s*x,floor+2.1,-15.262,.605,.524,'2','',green,0,'metro')
   }
   for(let i=0;i<5;i++){
     k.box('timber',0xb48057,s*6.78,floor+.4,-16.752+i*.214,3.37,.111,.191,base)
     k.box('timber',0xb48057,s*6.78,floor+.518+i*.083,-15.799,3.37,.076,.082,base)
   }
   const u=s*10.2
   k.box('metal',ink,u,floor,-13.03,3.297,2.137,.851)
   k.box('metal',white,u,floor+.172,-13.478,3.18,1.847,.086)
   k.sign(u,floor+1.786,-13.533,2.84,.393,'승차권 발매기','TICKETS   ·   1회용 교통카드',green,Math.PI,'subway')
   for(let lane=-1;lane<=1;lane++){
     const x=u+lane*1.011
     k.box('metal',ink,x,floor+.947,-13.554,.829,.58,.075)
     k.box('daylight',0x64aeae,x,floor+1.025,-13.608,.691,.424,.048)
     k.box('metal',silver,x,floor+.797,-13.611,.887,.139,.257,base)
     k.box('metal',ink,x,floor+.556,-13.553,.553,.115,.073)
     k.box('daylight',green,x,floor+.589,-13.599,.382,.031,.057)
   }
   k.box('plain',green,s*9.074,floor+1.727,-12.321,14.093,.24,.067)
   k.box('plain',0x955537,s*9.074,floor+1.563,-12.32,14.093,.103,.062)
   k.box('metal',ink,s*4.78,floor+2.26,-12.349,4.677,.852,.091,base)
   k.sign(s*4.78,floor+2.685,-12.407,4.552,.791,'나가는 곳     4','WAY   OUT    ·    EXIT 4',gold,Math.PI,'ink')
   for(let i=0;i<4;i++){
     k.box('plain',gold,s*1.232+(i-1.5)*.094,floor+.006,-15.57,.062,.017,6.59)
   }
   for(let i=0;i<3;i++)k.box('metal',ink,s*6.78+1.244*(i-1),floor,-16.31,.104,.49,.917)
 }
 for(let i=-5;i<=5;i++){
   const x=i*2.622
   k.box('metal',gray,x,-.691,-19,.376,.26,13.84,base)
   k.box('daylight',0xd1f4ec,x,-.72,-16.45,.181,.064,7.627,base)
   if(Math.abs(i)<=1)k.box('metal',ink,x,-1.593,-19.241,.052,1.152,.069)
 }
 k.box('metal',green,0,-2.148,-19.241,9.252,.994,.13,base)
 k.sign(0,-1.651,-19.161,9.1,.901,'←  당산      합정      홍대입구  →','DANGSAN            238   HAPJEONG            HONGIK UNIV.',white,0,'metro')
 k.box('metal',ink,0,floor,-25,32,4.94,6)
 k.box('metal',white,0,floor+3.139,-21.825,31.92,.691,.524,base)
 k.box('plain',green,0,floor+3.617,-21.553,31.82,.063,.031)
 k.box('plain',gray,0,floor+.008,-20.01,31.6,.011,.32)
 for(let j=0;j<4;j++) k.box('plain',gold,0,floor+.022,-20.15+j*.092,31.63,.023,.041)
 for(let i=-2;i<=2;i++){
   const x=i*6.12
   k.box('metal',silver,x,floor+3.83,-21.795,.089,.921,.17,base)
   k.sign(x,floor+3.39,-21.544,2.632,.397,'238   합정   Hapjeong','',green,0,'ivory')
 }
 k.box('paving',gold,0,floor+.004,-21.26,31.6,.016,.478)
 // Stationary local train behind the yellow platform edge.
 for(let i=-3;i<=3;i++){
    const x=i*4.42
    k.box('metal',gray,x,floor,-22.47,4.376,3.29,1.067,base)
    k.box('metal',ink,x,floor+.015,-21.719,4.422,.149,.144)
    k.box('plain',ink,x,floor+.111,-21.712,.045,3.047,.133)
    k.box('plain',0xd8dccc,x,floor+.911,-21.627,4.388,.061,.048)
    for(const s of sides) {
      k.box('metal',ink,x+s*1.033,floor+.141,-21.734,.107,3.046,.19,base)
      k.box('metal',silver,x+s*1.033,floor+.117,-21.629,.076,3.041,.049)
      k.box('metal',ink,x+s*2.154,floor+.091,-21.761,.139,3.077,.216)
      k.box('metal',gray,x+s*.519,floor+2.614,-21.726,.991,.053,.17)
      k.box('plain',gold,x+s*.409,floor+.893,-21.573,.136,.111,.05)
      k.box('plain',ink,x+s*.409,floor+.927,-21.533,.067,.028,.037)
    }
    k.sign(x,floor+.431,-21.783,.873,.233,Math.abs(i+4)+'-1','',green,0,'ink')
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
    disc(k,'metal',green,x-1.476,floor+2.869,-21.836,.165,.02,12)
 }
}
put(22,-96,hapjeong)

