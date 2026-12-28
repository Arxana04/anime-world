import {ridges,mountainStone,snowfall} from '../../orography.js'
import {outcrop,ivory,iron,timber,brass,arch,beam,casement,sides,PI,sin,cos,counter,shelves,pavement,disc,lantern} from '../../province-craft.js'
import {panel,townHouse,fenceLine} from '../../streetscape.js'
import {canalTerrain} from './central.js'
import {noise,smooth} from '../../../shared/terrain-math.js'
const {abs,max}=Math

const north=ridges([
 [-103,-277,67,138,101],[-71,-229,46,65,61],[111,-290,91,133,116],
 [91,-203,67,77,74],[34,-376,120,57,147],[-78,-363,87,59,111],
 [-149,-215,57,77,78],[131,-343,62,99,82],[-28,-327,42,37,59],
 [145,195,79,86,39],[373,306,65,81,41],[367,45,85,72,34]
])
const snow=mountainStone(57)
export function amestris(x,z,y){
 const plain=canalTerrain(x,z,y)
 const cliff=north(x,z,plain)
 const clear=1-smooth(Math.max(abs(x)-77,abs(z+270)-11),0,14)
 const slope=1-smooth(abs(x),14,31)
 // Keep the excavated city floors at a common elevation. Hills may
 // enter their silhouettes, but never bury a market stall or split the rings.
 const plaza=Math.min(Math.hypot(x-256,z),Math.hypot(x-256,z-256),Math.hypot(x,z-256))
 const access=max(clear,slope*(1-smooth(abs(z+243),64,100)),1-smooth(plaza,78,111))
 return cliff*(1-access)+access*plain
}
export function terrainTint(c,x,z,y){
 if(z<-159&&abs(x)<182)snow(c,x,z,y)
 if((x>129||z>157&&x>-118)&&z>-154){
    const sand=.5+.5*noise(x*.04,z*.047)
    c.setRGB(.66+.092*sand,.445+.094*sand,.218+.08*sand)
 }
}

export function alpine(p){
 const site=p.site(0,-270,34)
 snowfall(site,150,37021)
 for(const d of sides){
    // Snowy service deck. The derrick, cranes and parapet are on the actual
    // fortress roof, away from the artillery openings.
    const deck=site.at(0,0,34.32)
    const hut=deck.at(d*32,-1)
    hut.block('metal',0x586475,0,0,0,12.72,4.64,9.63)
    hut.draw(k=>{
       k.box('plaster',0xe3eef8,0,4.58,0,13.17,.43,10.1)
       for(let i=-2;i<=2;i++){
         casement(k,i*2.25,1.23,4.91,1.63,2.12,iron)
         panel(k,'daylight',0x6e9cb5,i*2.25,1.39,5.05,1.34,1.87)
       }
       k.lathe('metal',iron,d*4.45,4.6,0,[[.39,0],[.33,3.14],[.61,3.28],[0,3.5]],10)
    })
    for(let j=0;j<5;j++){
      const x=d*(6.3+14*j)
      deck.block('metal',0x52616b,x,-.2,-7.65,10,1.22,1.04)
      deck.draw(k=>{
       k.box('plain',0xe5eef6,x,1,-7.66,10.05,.21,1.2)
       k.box('metal',0x4e5a69,x,0,-7.65,.14,2.43,.14)
       k.box('daylight',0xffaf6a,x,2.26,-7.67,.27,.46,.27)
      })
    }
    const crane=deck.at(d*47,-2)
    crane.block('metal',iron,0,0,0,2,7.1,2)
    crane.draw(k=>{
      for(const s of sides){
        beam(k,'metal',0x657481,[0,6,s*.61],[d*9,13,s*.62],.36)
        beam(k,'metal',0x657481,[0,4.53,s*.61],[d*9,13,s*.62],.26)
      }
      for(let i=1;i<9;i++){
        const x=d*i
        k.box('metal',iron,x,5.93+i*.77,0,.18,.17,1.42)
      }
      beam(k,'metal',0x303642,[9*d,13,0],[9*d,2.71,0],.055)
      k.box('timber',timber,9*d,1.29,0,1.37,1.47,1.45,{base:true})
    })
    for(const a of [8,19,25,30,35,40,45,50,63,69,73]){
      const x=a*d
      site.draw(k=>{
        for(let j=0;j<3;j++){
          const y=9.75+j*8.03
          k.box('metal',0x233344,x,y,9.18,1.43,.6,.91)
          k.box('daylight',0xf3b977,x,y+.11,9.669,1.23,.41,.07)
        }
        for(let j=0;j<4;j++){
          k.lathe('daylight',0xa2c2db,x+.29*j,31,9.1,[[0,-1-(j%3)*.46],[.14,.31]],5)
        }
      },147)
    }
    for(const z of [-42,-18,28,43]){
      const x=40+abs(z)%21
      const at=p.site(d*x,-256+z)
      outcrop(at,7.4,8.1,9+14*abs(cos(z)),[0x526075,0x8698ab,0xe2f3fa,0xffffff],z,10)
    }
    for(let i=0;i<8;i++){
      const pine=p.site(d*(24+3*i),-192+sin(i*3.51)*9.9)
      pine.tree(0,0,'pine',1.28+(i%3)*.3)
    }
    site.draw(k=>{
      for(const h of [2.63,8.72])for(const z of [-9,9]){
        k.box('metal',iron,d*6.82,h,z,.64,1.22,1.2)
        k.box('daylight',0xffd68a,d*6.8,h+.25,z*1.071,.54,.71,.17)
      }
    })
    site.lamp(d*5.9,.14,8.6,0xffac6d,6)
 }
}

const green=0x457043,clay=0xe4ca85,cedar=0x866548
export function house(site){
 const roof=site.hit(0,0,17.83,12.65,11.25,6.3)
 roof.deck=true
 roof.roof=u=>site.y+6.4+4.85*(1-Math.abs(u)/8.915)
 site.block('timber',cedar,0,-.42,0,16.72,1.43,11.78).deck=true
 site.block('plaster',clay,0,1,-5.79,16.8,5.69,.32)
 site.block('timber',cedar,0,4.21,0,16.78,.21,11.67)
 for(const d of sides){
   site.block('plaster',clay,8.24*d,.99,0,.31,5.68,11.8)
   site.block('plaster',clay,d*4.86,1,5.75,7.04,3.23,.39)
   site.block('brick',0xb4b2a5,d*5.06,6.32,1.14,1.19,4.37,1.39)
   site.draw(k=>{
     k.box('ashlar',ivory,d*5.06,10.51,1.14,1.36,.31,1.55)
     k.at(d*8.32,0,0,d*PI/2,()=>{
       for(let j=-1;j<=1;j++)for(const y of [1.92,4.81])casement(k,j*3.74,y,.1,1.76,1.26,green)
     })
     k.at(0,0,5.92*d,d<0?PI:0,()=>{
       for(const side of sides)for(const u of [2.91,6.26])for(const y of [1.76,4.35]){
          const x=side*u
          casement(k,x,y,.07,1.49,1.66,green,true)
          for(const dir of sides){
            k.box('timber',green,x+dir*1.06,y-.04,.14,.48,1.77,.087)
            for(let i=0;i<5;i++)k.box('timber',0x375038,x+dir*1.06,y+.13+i*.3,.19,.46,.054,.018)
          }
       }
       casement(k,0,7.67,.053,2.54,1.28,green,true)
     })
   })
 }
 site.block('plaster',clay,0,4.06,5.76,16.59,2.66,.39)
 site.draw(k=>{
   k.at(0,6.76,0,PI/2,()=>k.gable('tile',0x596b59,0,0,0,11.8,16.6,4.3,{trim:green,wall:clay,wallSkin:'plaster'}))
   k.box('timber',green,0,4.11,6.63,7.69,.19,1.61,{base:true})
   for(let i=-8;i<=8;i++)k.box('timber',green,i*.46,4.28,7.32,.071,.91,.077)
   k.box('timber',green,0,5.17,7.32,7.62,.12,.13)
   for(const d of sides)k.box('timber',green,d*1.29,.96,5.99,.17,3.17,.24)
   k.sign(0,3.54,6.25,2.58,.76,'AUTO MAIL','',brass)
   for(const x of [-5.6,0,5.6])k.box('daylight',0xffdfac,x,4.09,0,1.47,.14,.4,{base:true})
   shelves(k,-4.4,-5.23,4.2,2.79)
 })
 site.hit(0,6.63,7.69,1.61,4.3,4.11)
 for(let i=0;i<5;i++){
   const z=6.32+i*.58
   site.block('rubble',0xa59585,0,-.26,z,3.15,1.27-i*.2,.59).deck=true
 }
 const workshop=site.at(0,0,1.01)
 counter(workshop,3.35,-2.36,4.88)
 workshop.draw(k=>{
    k.box('timber',cedar,3.28,1.34,-5.47,5.96,1.31,.12)
    for(let i=0;i<12;i++){
      const x=.61+i*.467
      k.box('metal',i%2?iron:brass,x,1.52,-5.36,.079,.48+.33*sin(i),.104)
      disc(k,'metal',iron,x,2.21,-5.25,.14,.08,10)
    }
    for(const x of [2.1,3.4,4.85])k.lathe('metal',0xa8a49b,x,1.04,-2.36,[[.17,0],[.17,.31],[.11,.4],[0,.43]],10)
 })
}
export function country(p){
 const field=p.site(-256,0)
 house(field.at(0,-17))
 for(const s of sides){
   fenceLine(field.at(s*39,12),12,2.1,cedar)
   fenceLine(field.at(s*39,29),12,2.1,cedar)
   for(let j=0;j<3;j++)for(let i=0;i<6;i++){
     field.tree(s*(30.5+i*3.68),16+4*j,'amber',.45+.1*p.rand())
   }
   for(let j=0;j<14;j++)field.draw(k=>{
      k.box('rubble',0xb7ae9b,s*(3.38+j*.085),-.19,-6+j*1.53,.51,.61+.05*sin(j*3.7),1.56)
   })
   field.hit(s*3.94,4,.75,21,.4)
   for(let i=0;i<3;i++){
     const site=field.at(s*(35+i*4.23),-49)
     site.disk(0,0,1.96,3.2)
     site.draw(k=>{
       k.lathe('cloth',0xc7a35a,0,0,0,[[2.06,0],[1.84,2.73],[1.61,3.09],[0,3.31]],10)
       for(const y of [.88,2.2])k.lathe('timber',timber,0,y,0,[[2.04-y*.052,0],[2.04-y*.052,.105]],10)
     })
   }
   p.meadow(-256+s*9,-16,7,57,1409,[0xfff5ba,0xffc14a,0xffeeda],1.31)
   p.meadow(-256+s*48,-4,9,24,1600,null,1.52)
 }
}

export function perimeter(site){
 for(const s of sides){
   const flank=site.at(s*16.85,15)
   flank.block('plaster',0x777d82,0,-.33,0,28.04,6.53,.64)
   flank.draw(k=>{
     k.box('metal',iron,0,6.14,0,28.4,.38,1.03)
     for(let j=-2;j<3;j++){
       k.box('rubble',0x5b626a,j*5.64,-.1,.27,.4,6.19,.37)
       for(let a=0;a<4;a++){
         const x=j*5.64+1.53
         beam(k,'plain',0x494d57,[x+cos(a)*.39,5-a,.352],[x+cos(a+1)*.39,4-a,.352],.029)
       }
     }
     k.at(-11.82*s,0,.37,0,()=>{
       k.box('metal',iron,0,0,0,2.18,3.94,.16)
       for(let j=-2;j<=2;j++)k.box('timber',0x47342e,.38*j,.16,.14,.36,3.5,.21)
       k.box('metal',iron,0,.74,.27,1.98,.13,.083)
       k.box('metal',iron,0,3.08,.27,1.98,.13,.083)
       k.box('daylight',0xffbd67,0,4.74,.14,.34,.57,.16)
     })
   })
   site.lamp(4.84*s,0,15.51,0xffb45e,5.02)
   lantern(site,8.62*s,21)
   townHouse(site.at(s*31,-25,0,-s*PI*.5),{w:18.5,d:9.4,wall:0x936761,levels:2,brick:true,sign:'Stores  •  V'})
   for(let j=0;j<3;j++){
     const silo=site.at(s*(22+j*4),-2)
     silo.disk(0,0,1.77,12)
     silo.draw(k=>{
        k.lathe('metal',0x4f5a66,0,0,0,[[1.78,0],[1.77,10.99],[1.31,11.84],[0,12]],14)
        for(let j=0;j<4;j++)k.lathe('metal',iron,0,1.72+j*2.46,0,[[1.89,0],[1.89,.134]],14)
     })
   }
 }
 site.draw(k=>{
   arch(k,0,4.81,15,2.85,.59,.82,iron)
   k.sign(0,7.09,15.76,4.04,1.08,'LABORATORY  5','AUTHORIZED PERSONNEL',0xedba54)
 })
 site.hit(0,15,5.7,.7,8.1,5)
 pavement(site,0,21,24,12,0x77737a,.05)
}

