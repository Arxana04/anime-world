import {PI,sin,cos,sides,brass,iron,ivory,column,arch,circle,disc,beam,spire,outcrop} from '../../province-craft.js'

const ash=0xb6b2a7, old=0x857f78, trim=0xd2c8b0, roof=0x48566b
function drum(at,r,h,ruined){
 // Each upper tier recedes. Recesses continue round the seaward side.
 const steps=h>40?4:3
 at.disk(0,0,r,h)
 at.draw(k=>{
   for(let j=0;j<steps;j++){
     const a=r*(1-j*.078),y=h*j/steps,b=h/steps
     k.lathe('ashlar',j%2?ash:trim,0,y,0,[[a*1.06,0],[a,.69],[a,b-.8],[a*1.07,b-.51],[a*1.07,b],[0,b]],16)
     const n=12
     circle(n,(angle,i)=>k.at(0,y,0,angle,()=>{
       const w=a*.24,hh=b*.56
       k.box('plain',iron,0,1.83,a-.06,w,hh,.19)
       k.box('plain',0x76655a,0,1.83,a+.048,.062,hh,.082)
       if((i+j)%5===0)k.box('daylight',0xfec486,0,1.9,a+.046,w*.71,hh*.69,.016)
       k.box('ashlar',old,0,1.63,a+.14,w+.36,.21,.36)
       arch(k,0,1.83+hh,a+.09,w*.53,.18,.34,ivory,7)
       k.at(0,0,0,PI/n,()=>k.box('ashlar',trim,0,.47,a-.03,.31,b-.61,.37))
     }))
   }
   if(ruined){
      circle(16,(angle,i)=>{
        if(i>7&&i<12)return
        k.at(0,h,0,angle,()=>{
          k.box('rubble',ash,0,0,.71*r,.29*r,2.3+1.66*sin(i*.78),.71)
        })
      })
   }else spire(k,0,h,0,r*.86,r*2.02,roof)
 })
 if(ruined){
   circle(16,(a,i)=>{
      if(i>7&&i<12)return
      at.hit(.71*r*sin(a),.71*r*cos(a),.29*r,.71,h+2.3+1.66*sin(i*.78),h,a)
   })
 }else{
   const ridge=at.disk(0,0,r*.97,h+r*2.02,h-.11)
   ridge.deck=true
   ridge.roof=(u,v)=>{
      const d=Math.hypot(u,v)/(.86*r)
      const height=2.02*r
      if(d<.37)return at.y+h+height*(1-.43*d/.37)
      if(d<.8)return at.y+h+height*(.57-.39*(d-.37)/.43)
      return at.y+h+.29+(.18*height-.29)*Math.max(0,(1.13-d)/.33)
   }
 }
}

function openArc(at,w,spring,thick=1.11){
 const r=w/2
 const rib=at.hit(0,0,w+thick*1.72,thick,spring+r+thick,spring)
 const rise=(u,radius)=>Math.sqrt(Math.max(0,radius*radius-u*u))
 rib.soffit=(u)=>at.y+spring+rise(u,r)
 rib.roof=(u)=>at.y+spring+rise(u,r+thick*.75)
 at.draw(k=>arch(k,0,spring,0,r,thick*.75,thick,trim,19))
}

function gate(at){
 for(const d of sides){
   const wing=at.at(d*7.74,0)
   wing.block('ashlar',ash,0,0,0,4.91,23.03,4.85)
   wing.draw(k=>{
     for(const y of [2,10.21,19.77,22.73])k.box('ashlar',trim,0,y,0,5.41,.62,5.33)
     for(const s of sides)k.at(0,0,2.48*s,s>0?0:PI,()=>{
        for(const j of sides){
          k.box('rubble',old,j*2.03,0,.02,.61,23.18,.83)
          k.box('plain',iron,j*.78,12.72,0,.81,4.71,.14)
          arch(k,.78*j,17.37,.11,.44,.22,.46,ivory,7)
          column(k,j*.88,3.07,.7,.26,6.96,trim,8)
        }
        disc(k,'metal',brass,0,6.7,.33,.47,.11,8)
     })
     if(d>0)spire(k,0,23.28,0,2.95,9.08,roof)
     else for(let j=0;j<6;j++)k.box('rubble',ash,0,23.26,-2+j*.79,4.63,1.04+.61*sin(j),.76)
   })
   if(d>0){
      const tip=wing.disk(0,0,3.24,32.36,23)
      tip.roof=(x,z)=>at.y+23.49+8.87*Math.max(0,1-Math.hypot(x,z)/3.24)
   }
 }
 openArc(at,10.62,7.36,2.34)
 for(const s of sides){
   const face=at.at(0,1.41*s,0,s>0?0:PI)
   face.draw(k=>{
     arch(k,0,7.36,0,5.34,.51,.61,ivory,25)
     beam(k,'ashlar',trim,[-5.71,13.27,0],[0,19.18,0],.56,.51)
     beam(k,'ashlar',trim,[0,19.18,0],[5.71,13.27,0],.56,.51)
     disc(k,'metal',old,0,15.25,.06,1.3,.16,16)
     disc(k,'daylight',0xc6f1ff,0,15.25,.23,.95,.11,12)
     circle(8,a=>k.at(0,15.25,.37,0,()=>k.box('metal',brass,0,.18,0,.107,.98,.105),0,a))
   })
 }
 at.hit(0,0,2.62,3.22,16.52,13.92)
}

export function castle(p){
 const landing=p.site(134,-371,9)
 const stairDepth=.478
 for(let j=0;j<24;j++){
    const high=.25*(j+1),z=(23.5-j)*stairDepth
    landing.block('ashlar',j%6===0?trim:ash,0,-.05,z,10.16,high+.05,stairDepth).deck=true
    for(const d of sides)landing.block('ashlar',old,d*5.43,-.11,z,.7,high+.81,stairDepth)
 }
 landing.block('rubble',old,0,-.23,-15,68,6.01,30).deck=true
 landing.block('paving',ash,0,5.78,-15,68.25,.22,30.1).deck=true
 const court=landing.at(0,-3.21,6)
 gate(court)
 for(const d of sides){
   const aisle=court.at(21.6*d,0)
   for(let i=-2;i<=2;i++){
     const ruined=i===2&&d===1
     const x=i*5.67
     aisle.disk(x,0,.94,ruined?2.61:6.96)
     aisle.draw(k=>column(k,x,0,0,.78,ruined?2.61:6.96,trim))
     if(i===2||ruined||i===1&&d===1)continue
     openArc(aisle.at(x+2.835,0),4.38,6.48,.91)
   }
   const route=court.at(6.47*d,-14)
   for(let j=0;j<4;j++){
      const z=j*5.73-8.61
      const h=d<0&&j===2?4.06:10.51
      route.disk(0,z,.93,h)
      route.draw(k=>column(k,0,0,z,.72,h,ash))
      if(j===3||d<0&&j>0)continue
      openArc(route.at(0,z+2.865,0,PI/2),4.53,10.11,1.23)
   }
   for(let j=0;j<6;j++){
     const x=(8.74+j*4.52)*d
     landing.draw(k=>{
        k.box('ashlar',trim,x,0,.16,.69,5.85,.66)
        k.box('plain',iron,x+1.74*d,2.26,.02,1.44,2.04,.09)
        arch(k,x+1.74*d,4.23,.09,.76,.21,.43,ash,7)
     })
   }
   drum(court.at(13.47*d,-19.91),5.38,d<0?46.8:37.46,d<0)
   drum(court.at(28*d,-12.37),4.16,d>0?30.2:24.6,d>0)
   for(let j=0;j<7;j++){
     const x=(6.11+j*4.12)*d
     const rubble=court.at(x,-11.15+2.44*sin(j*2))
     outcrop(rubble,1.49,1.33,1.21+.81*cos(j*1.71),[old,ash,trim],j*1.1)
   }
   const wall=court.at(33*d,-16)
   wall.block('rubble',old,0,0,.71,1.54,2.13,19.42)
   for(let j=0;j<6;j++)wall.block('ashlar',ash,0,2.09,-7+j*3.21,1.63,1.43+1.01*sin(j*d),2.74)
 }
 openArc(court.at(0,-22.61),11.68,10.17,1.58)
}
