import { beam } from '../../province-craft.js'
import { random } from '../../../shared/terrain-math.js'
import { base, sides, ink, white, iron, bronze, plaster, sash, fan, planter, payphone, compressor, planting } from './street-detail.js'

const stucco=0xc99961, green=0x385e52, walnut=0x513325, frame=0x9c6544, red=0x9b3121
const {PI}=Math

function hangingLight(k,x,y,z){
 k.box('plain',ink,x,y,z,.024,3.19-y,.023)
 k.lathe('daylight',0xffb247,x,y-.289,z,[[0,0],[.211,0],[.166,.19],[.076,.31],[0,.33]],12)
 k.lathe('metal',walnut,x,y-.339,z,[[.196,0],[.216,.042],[.221,.075]],12)
}

export function kissaten(k,block,w,f,h){
 const u=-7.59, v=f+3.18
 for(const s of sides){
   block(s*3.66,f+1.12,1.29,1.07,.67)
   block(s*6.98,f+1.06,.76,.69,.49)
   block(u+s*.754,v,.087,1.54,2.6)
   block(s*2.05,f+1.12,.58,.68,.49)
 }
 for(const s of sides)block(u+s*2.22,v+1.727,3.013,1.078,.793)
 block(u,v-.454,1.55,.573,2.45)
 block(u,v,1.65,1.58,2.668,2.177)
 block(-4.936,f+2.367,.769,.618,1.05)
 block(7.34,f+3.361,2.44,1.9,1.13)
 block(4.9,1.035,3.97,3.38,h+1.97,h)
 if(!k)return
 k.box('plaster',stucco,0,4.5,0,w,h-4.5,2*f,base)
 for(let i=0;i<4;i++){
   const span=i%2?2*f:w,depth=i%2?w/2:f
   k.at(0,0,0,PI*i/2,()=>{
     k.box('plaster',0xd7ac7c,0,4.21,depth+.05,span,.43,.28,base)
     for(const y of [5.282,8.35])for(let j=-2;j<=2;j++){
        const x=j*(span-2.392)/5
        sash(k,x,y,depth,2.277,1.51,walnut,(j+i)%3===0?0xd49d60:0,3)
        k.box('timber',walnut,x,y+1.66,depth+.254,2.67,.113,.71,{rx:.11,base:true})
        if(!i){
          for(const s of sides)k.box('metal',green,x+s*1.107,y-.11,depth+.34,.037,.62,.057)
          for(let j=0;j<3;j++)k.box('metal',green,x,y+.05+j*.219,depth+.372,2.34,.03,.044)
        }
     }
     k.box('metal',walnut,0,h-.19,depth+.013,span+.32,.22,.51)
   })
 }
 k.box('plaster',0xb68859,4.9,h,1.035,3.97,1.97,3.38)
 for(let i=0;i<2;i++)compressor(k,4.1+i*1.6,h+.192,2.89,1.36)
 k.box('timber',walnut,0,3.173,f+1.054,11.83,.191,2.27,{rx:.069,base:true})
 for(let j=-8;j<=8;j++)k.box('timber',0x674231,j*.716,3.342,f+1.054,.05,.055,2.245,{rx:.069,base:true})
 k.box('timber',0x432b22,0,3.071,f+2.158,11.88,.204,.133,base)
 k.box('timber',0x9d6b44,0,3.283,f+2.16,11.89,.054,.14,base)
 k.box('timber',walnut,0,3.475,f+.25,5.166,.642,.31)
 k.sign(0,3.81,f+.414,5.052,.523,'喫 茶　青 時 間','',bronze,0,'coffee')
 for(const s of sides) {
   k.box('timber',green,s*1.98,.01,f+.25,.765,3.134,.292)
   k.box('timber',plaster,s*1.529,.01,f+.373,.141,3.146,.134)
   for(const y of [.068,.826,2.809])k.box('timber',0x95745e,s*1.965,y,f+.383,.645,.071,.073)
   k.box('timber',walnut,s*4.02,.914,f+.263,3.56,.193,.93,base)
   k.box('timber',frame,s*4.02,1.086,f+.263,3.62,.053,.948,base)
   for(let j=0;j<=3;j++)k.box('timber',walnut,s*(2.346+j*1.12),1.128,f+.167,.11,1.918,.137)
   k.box('timber',walnut,s*4.03,2.356,f+.173,3.461,.087,.111)
   k.box('facade',0x909e92,s*4.04,1.107,f+.041,3.327,1.754,.016,base)
   for(const j of [3,5])hangingLight(k,s*j,2.62,f-.436)
   // Crockery and small biscuit jars behind the serving windows.
   for(let j=0;j<6;j++){
      const x=s*(2.68+j*.29)
      k.lathe('plain',[white,red,green][j%3],x,1.145,f+.418,[[.061,0],[.084,.128],[.071,.127],[.061,.114],[0,.113]],8)
      k.lathe('plain',white,x,1.138,f+.422,[[.106,0],[.12,.015],[0,.022]],8)
   }
   for(let i=0;i<3;i++) {
     const x=s*(4.49+i*.305)
     k.lathe('metal',0x997854,x,1.145,f+.328,[[.116,0],[.114,.234],[.085,.282],[0,.31]],9)
     k.box('plain',0xe7d392,x,1.243,f+.44,.136,.087,.024)
   }
   planter(k,3.58*s,f+1.12,1.71,.337,637+s)
   planter(k,4*s,f+1.44,.58,.201,948+s)
   planter(k,6.98*s,f+1.06,2.11,.36,348+s)
   planter(k,2.05*s,f+1.12,1.11,.231,313+s)
   beam(k,'metal',iron,[s*5.69,2.39,f+.2],[s*5.69,3.2,f+1.31],.047)
   k.box('metal',iron,s*7.891,0,f+.285,.082,h,.104)
   for(const y of [.322,3.151,6.19,8.43])k.box('metal',ink,s*7.89,y,f+.235,.138,.085,.252)
   // White folding panels, held open off the walk line.
   k.box('timber',white,s*1.465,.1,f-.65,.039,2.882,1.347)
   for(let j=0;j<5;j++) k.box('timber',green,s*1.434,.98+j*.34,f-.68,.016,.295,1.103)
   for(let j=0;j<3;j++) k.box('timber',white,s*1.422,.97,f-.68+j*.34-.34,.022,1.62,.038)
 }
 fan(k,0,3.205,f+.205,1.337,0x40534d,white,18)
 k.box('plain',walnut,-4.936,.1,f+2.367,.769,1.019,.089,{base:true,rx:-.14})
 k.box('plain',walnut,-4.936,.1,f+2.024,.769,1.019,.089,{base:true,rx:.17})
 for(const s of sides) beam(k,'timber',green,[-4.936+s*.358,.012,f+2.424],[-4.936+s*.358,1.12,f+2.165],.062)
 k.at(-4.936,.57,f+2.351,0,()=>{
    k.box('plain',green,0,-.421,0,.715,.935,.066)
    k.sign(0,.237,.04,.642,.302,'本 日','BLEND',white,0,'chalk')
    for(let j=0;j<4;j++)k.box('plain',white,-.026,-.021-.091*j,.044,.51-(j%2)*.11,.019,.021)
 },-.164)
 payphone(k,u,v)
 for(const s of sides){
   const x=u+s*2.22, z=v+1.727
   planting(k,x,z,3.013,1.078,187+s)
   for(let j=-1;j<=1;j++)k.box('metal',green,x+j*1.487,0,z+.592,.063,.823,.066)
   k.box('metal',green,x,.805,z+.592,3.012,.064,.067)
   for(const dir of sides)for(const offset of sides) {
      const c=x+.741*dir,z1=z+.598
      const pt=(i)=>[c+offset*(.087+.61*i/9),.361+.388*Math.sin(i*PI/18),z1]
      for(let j=0;j<9;j++)beam(k,'metal',green,pt(j),pt(j+1),.034)
   }
 }

 planting(k,7.34,f+3.361,2.44,1.9,891,5.46)
}

export function flats(k,block,w,f,h,n) {
 for(let j=0;j<=n;j++){
   const y=4.5+j*3.25
   block(0,f+.709,w,1.56,y+.164,y)
   if(j<n)block(0,f+1.39,w,.091,y+1.281,y+.1)
 }
 for(const s of sides){
    block(s*5.91,f+.76,2.13,1.02,1.16)
    block(s*9.58,f+1.54,2.81,1.45,1.06)
 }
 block(-6.2,-1,3.46,3.46,h+2.6,h)
 if(!k)return
 const rng=random(1048)
 k.box('plaster',0xb9b2a3,0,4.5,0,w,h-4.5,2*f,base)
 k.box('tile',0x888e83,0,3.44,f+.084,w,1.06,.38,base)
 k.sign(0,3.862,f+.289,3.716,.681,'東　町　荘','',0x6c887b,0,'bronze')
 for(const s of sides){
   for(let j=0;j<3;j++)sash(k,s*(3.77+j*3.06),1.15,f+.21,2.19,1.58,iron,0,2)
   planting(k,s*9.58,f+1.54,2.81,1.45,578+s,s===1?5.41:0)
   compressor(k,s*5.91,.207,f+.748,1.66)
   k.box('metal',0x756a5b,s*11.708,.02,f+1.427,.153,h-.034,.154)
   {
     k.at(0,0,0,PI,()=>{
       for(let j=0;j<n;j++)for(let m=0;m<3;m++){
        const x=s*(1.846+m*3.94)
        sash(k,x,5.52+j*3.25,f,2.11,1.47,green,j%2===0&&m===1?0x9b8161:0)
       }
     })
   }
   k.at(s*w/2,0,0,PI/2*s,()=>{
      for(let j=0;j<n;j++) {
        for(let m=-2;m<=2;m++)sash(k,m*3,5.463+j*3.25,0,1.49,1.23,iron,(j*m)%3===1?0xbda477:0)
        k.box('plain',0x818271,0,4.5+j*3.25,.097,f*2,.146,.319,base)
      }
      for(const u of [-7.91,7.91])k.box('metal',iron,u,0,.108,.16,h,.158)
   })
 }
 k.box('plaster',0xb6afa3,-6.2,h,-1,3.46,2.6,3.46)
 for (let j=0;j<=n;j++){
   const y=4.5+j*3.25
   k.box('plaster',0xcecabc,0,y,f+.709,w,.164,1.56,base)
   if(j===n)break
   k.box('metal',ink,0,y+1.23,f+1.39,w,.051,.087)
   k.box('metal',iron,0,y+.314,f+1.39,w,.051,.087)
   for(let q=-58;q<=58;q++)k.box('plain',0xc1c0ac,q*.204,y+.157,f+1.39,.028,1.11,.042)
   for(let i=0;i<6;i++) {
     const x=i*3.96-9.9,lit=rng()>.52
     sash(k,x,y+.291,f,2.91,2.31,iron,lit?(j%2?0xf6b97a:0xe3dec4):0,3)
     if(i)k.box('plaster',plaster,x-1.98,y+.171,f+.766,.111,2.32,1.17)
     k.box('plain',lit?0x92623e:0x546066,x,y+1.86+rng()*.391,f+.209,2.839,.349,.034)
     if((i+j)%3===0){
        compressor(k,x+1.29,y+2.34,f+.301,.796)
        k.box('metal',0x999d9c,x+.41,y+2.927,f+.298,1.8,.053,.074)
        k.box('metal',0x999d9c,x-.46,y+2.6,f+.298,.068,.366,.074)
     }
     if((i+j)%4===1)k.at(0,y+.164,0,0,()=>planter(k,x-.89,f+.68,.683,.221,i*5+3))
     if((i+2*j)%4===0){
       k.box('metal',iron,x,y+2.24,f+1.11,3.812,.036,.054)
       for(const s of sides)k.box('metal',iron,x+s*1.89,y+2.21,f+1.11,.04,1.08,.04)
       for(let p=-1;p<=1;p++){
         const c=[0xe4e3cd,0x55748c,0xa38773][p+1]
         k.box('cloth',c,x+p*.84,y+1.326,f+1.112,.684,.937,.085)
         for(let r=0;r<4;r++)k.box('cloth',c,x+p*.84+r*.14-.205,y+1.326,f+1.167,.064,.847,.041)
       }
     }
   }
 }
}
