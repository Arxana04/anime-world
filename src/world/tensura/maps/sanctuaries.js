import {PI,sides,arch,column,beam,brass,cos,disc,circle,ivory,ring,sin,outcrop} from '../../province-craft.js'
import {hipRoof,townHouse} from '../../streetscape.js'
const ink=0x36364f,lilac=0x807ba8,pearl=0xbbb7d2,light=0xed8ce7
export function vault(site){
 // The original low walls are the puzzle, never an exterior boundary.
 // A two-sided gate at each end leads below the vault.
 for(const s of sides){
   site.block('ashlar',ink,s*25.56,0,0,.94,12.01,52.18)
   for(const d of sides){
     site.block('ashlar',ink,14.67*d,0,s*25.52,22.33,12.1,1)
     const wing=site.at(21.62*d,s*25.11)
     wing.block('ashlar',lilac,0,-.12,0,6.37,15.91,6.49)
     const top=wing.disk(0,0,4.26,23.16,15.77)
     top.roof=(u,v)=>wing.y+15.79+7.37*Math.max(0,1-Math.hypot(u,v)/4.26)
     wing.draw(k=>{
        k.lathe('metal',ink,0,15.74,0,[[4.52,0],[4.14,.23],[0,7.42]],8)
        for(const y of [.24,8,14.88]){
          k.box('ashlar',pearl,0,y,0,6.87,.62,7)
          k.box('metal',brass,0,y+.51,0,6.96,.13,7.09)
        }
        for(let i=0;i<4;i++)k.at(0,0,0,i*PI/2,()=>{
           for(const h of [3.56,10.41]){
             k.box('plain',ink,0,h,3.26,1.69,2.57,.12)
             k.box('daylight',0x9799d4,0,h+.26,3.34,.67,2.01,.09)
             arch(k,0,h+2.57,3.31,.92,.26,.26,pearl,9)
           }
        })
     })
   }
   site.block('ashlar',lilac,0,9.71,25.62*s,7.35,2.56,1.18)
   site.draw(k=>{
     for(let j=-2;j<=2;j++){
       k.at(0,0,s*25.89,s===1?0:PI,()=>{
         k.box('ashlar',lilac,j*7.88,10.91,0,7.91,.37,1.19)
         if(j!==0){
            k.box('ashlar',lilac,j*7.88,0,.29,1.37,11.54,.99)
            k.box('metal',brass,j*7.88,.63,.81,.25,9.79,.12)
            k.at(j*7.88,6.63,.86,0,()=>{
              k.box('metal',brass,0,-1.08,0,2.16,2.16,.31)
              k.box('daylight',light,0,-.81,.15,1.62,1.62,.21)
            },0,PI/4)
         }
       })
     }
     for(let j=-2;j<=2;j++)k.at(0,0,10*j,0,()=>{
       k.box('ashlar',lilac,0,10.88,0,50.73,1.32,.73)
       for(const d of sides){
         beam(k,'ashlar',lilac,[d*24.64,5.12,0],[d*16.92,11.81,0],.77)
         beam(k,'metal',brass,[d*24.48,4.87,0],[d*16.77,11.5,0],.18)
       }
     })
   })
 }
 site.block('ashlar',ink,0,12,0,53.46,1.06,53.46).deck=true
 const drum=site.at(0,0,13.06)
 drum.disk(0,0,19.46,2.16)
 const roof=drum.disk(0,0,19.55,10.12,2.09)
 roof.roof=(x,z)=>drum.y+2.13+8*Math.sqrt(Math.max(0,1-(x*x+z*z)/382.21))
 drum.draw(k=>{
   k.lathe('ashlar',lilac,0,0,0,[[19.42,0],[19.42,.46],[19.06,.52],[19.06,1.61],[19.51,1.72],[19.51,2.13],[0,2.13]],32)
   k.lathe('slate',0x594373,0,2.12,0,[[19.57,0],[18.8,2.23],[14.2,5.43],[8.2,7.32],[0,8]],32)
   circle(16,a=>k.at(0,0,0,a,()=>{
     for(const [v,h,w,y] of [[19.58,2.12,18.86,4.35],[18.86,4.35,14.27,7.55],[14.27,7.55,8.2,9.44],[8.2,9.44,0,10.12]])beam(k,'metal',brass,[0,h,v],[0,y,w],.19)
     k.box('daylight',light,0,.88,19.1,2.76,.48,.21)
   }))
 })
 site.draw(k=>{
   for(const r of [3,3.41,6.21,6.53,10.21,10.51])k.at(0,10.77,0,0,()=>ring(k,'daylight',r>5?0xa17fe5:0x63d9cb,0,0,0,r,.137,64),PI)
   circle(12,(a,i)=>k.at(0,0,0,a,()=>{
     k.box('metal',brass,0,10.74,7,.137,.16,7.44)
     k.lathe('daylight',i%2?light:0x67d2e6,0,8.5,10.61,[[0,0],[.29,.58],[.14,1.62],[0,2.37]],6)
   }))
 })
 site.lamp(0,.09,0,0xb3bcff,8)
}
export function dragonCourt(site){
 const jade=0x447b7c
 const bronze=0xa28644
 for(const d of sides){
   for(let j=0;j<4;j++){
     const land=site.at(d*21.69,j*10-15,0,-d*PI/2)
     land.block('ashlar',0x62847a,0,-.09,0,9.52,1.11,9.3)
     land.block('ashlar',0x93b0a0,0,.94,0,7.41,7+j%2*4.68,7.48)
     const h=7.94+j%2*4.68
     hipRoof(land,8.44,8.41,h,4.16,jade)
     land.draw(k=>{
       k.box('metal',bronze,0,h-.31,0,8.13,.2,8.17)
       for(let a=0;a<4;a++)k.at(0,0,0,a*PI/2,()=>{
          k.box('plain',0x153d47,0,1,3.76,3.51,4,.19)
          arch(k,0,5,3.86,1.78,.34,.46,ivory,9)
          disc(k,'metal',bronze,0,3.1,3.92,1.29)
          disc(k,'daylight',0x44ccd3,0,3.1,4.07,.69)
       })
     })
   }
   for(let j=0;j<11;j++){
     const z=j*5.2-26
     outcrop(site.at(31*d,z),4.96,5.74,4.42+2.3*(1+cos(2*j)),[0x4e6856,0x6e8b74,0x77967d],j)
   }
   for(let i=0;i<3;i++){
     const relic=site.at((12+i*7.76)*d,-26.3)
     relic.disk(0,0,1.71,15-i*2)
     relic.draw(k=>column(k,0,0,0,1.23,15-i*2,jade))
   }
 }
 // A serpentine ridge over the open colonnade, built from linked bronze
 // segments. All spans are well above the walking lane.
 site.draw(k=>{
   for(const d of sides){
     let last
     for(let j=0;j<=30;j++){
       const z=j*1.11-16.65,x=d*(9.03+.72*cos(j*.7)),y=13.19+2.1*sin(PI*j/15)**2
       if(last)beam(k,'metal',j%3?jade:brass,last,[x,y,z],1.35)
       last=[x,y,z]
       k.lathe('metal',bronze,x,y+.57,z,[[.39,0],[.24,.42],[0,1.32]],6)
     }
     for(const s of sides){
        k.at(d*9.12,13.52,s*16.4,s<0?PI:0,()=>{
          k.box('metal',jade,0,-.92,0,2.98,2.14,3.06)
          k.box('metal',jade,0,-1.28,2.01,2.06,1.19,2.21)
          for(const f of sides){
            beam(k,'metal',brass,[f*.94,.64,-.37],[f*2.39,3.64,-1.68],.49)
            k.box('daylight',0x65e6dc,f*1.03,.12,1.53,.62,.27,.21)
            k.box('metal',ivory,f*.61,-1.59,2.93,.27,.51,.29)
          }
        })
     }
   }
 })
}
export function citadel(site){
 const wine=0x853935
 for(const side of sides){
   for(let i=0;i<3;i++){
     const x=side*(27+i*12.43)
     for(let j=0;j<3;j++)townHouse(site.at(x,6.21+j*12.94,0,-side*PI/2),{
       w:11.52,d:9.81,levels:i%2+2,roof:0x944734,wall:j%2?0xe3bd83:0xc98e5c,shutters:0x985841,smoke:false
     })
   }
   const tower=site.at(side*24.37,-20.04,11.96)
   tower.block('ashlar',0xcc8b54,0,0,0,8.12,9,9.74)
   hipRoof(tower,9.13,10.15,9,7.5,wine)
   tower.draw(k=>{
     for(let i=0;i<4;i++)k.at(0,0,0,i*PI/2,()=>{
        k.box('metal',brass,0,7.98,0,8.46,.32,10)
        for(let j=-1;j<=1;j++)k.box('plain',ink,j*2.42,1.44,4.93,1.31,4.87,.22)
     })
   })
 }
 site.draw(k=>{
   for(const d of sides){
     disc(k,'metal',brass,1.47*d,14.08,-12.31,1.09,.16,12)
     disc(k,'metal',0x643329,.98*d,12.79,-12.28,.32,.16,7)
     disc(k,'metal',ivory,.47*d,11.48,-12.37,.69,.31)
   }
   disc(k,'metal',0x543522,0,11.89,-11.95,.46,.14,6)
   circle(14,a=>k.at(0,12.51,-12.71,0,()=>k.box('metal',0xb65b27,0,2.39,0,.74,1.38,.14),0,a))
 })
}
