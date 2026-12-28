import {PI,gableLanding,arch,beam,brass,casement,circle,column,counter,disc,ivory,iron,lantern,pavement,ring,sides,sin,timber} from '../../province-craft.js'
import {townHouse} from '../../streetscape.js'
const ash=0xbdafa2,lead=0x485260,honey=0xe2b477,ochre=0xb88b5d,rust=0x994b34
const clay=[0xac4d32,0xb9633b,0xad654b,0x985548,0x724838,0xb47843,0x75413c,0xa85830]
const lime=[0xe7c399,0xdecfae,0xd99471,0xcba982,0xe3d5c4]
const {cos}=Math

// Roof ridge runs away from the street. The projecting upper floor has
// open space below the brackets, and a carved front gable with a dormer.
export function gableEnd(plot,index,w=10,d=11,storeys=2,snow=false){
 const wall=lime[index%lime.length],roof=snow?0xedf1f4:clay[index%clay.length]
 const h=3.14*storeys+.46,rise=w*(.42+.056*(index%3)),a=w/2,b=d/2
 plot.block('rubble',ash,0,-.28,-.29,w-.24,3.72,d-.58)
 plot.block('plaster',wall,0,3.41,0,w,h-3.41,d)
 gableLanding(plot,d,w,h,rise,PI/2,{eave:.46})
 plot.draw(k=>{
   k.at(0,h,0,PI/2,()=>k.gable('tile',roof,0,0,0,d,w,rise,{eave:.46,wall,wallSkin:'plaster',trim:timber}))
   for(let j=0;j<storeys;j++)k.box('timber',timber,0,3.23+j*3.14,0,w+.18,.26,d+.24)
   for(const q of sides)k.at(0,0,q*b,q===1?0:PI,()=>{
      const front=q===1
      const base=front?-.58:0
      for(const s of sides){
        for(let i=0;i<storeys-1;i++)casement(k,s*w*.216,4.14+3.14*i,.044,1.7,1.63,timber)
        k.box('timber',timber,s*(a-.11),3.35,.014,.23,h-3.32,.26)
        k.box('timber',timber,s*w*.36,3.44,.081,.17,h-3.29,.19)
        beam(k,'timber',timber,[s*(a-.16),3.67,.122],[s*w*.344,5.8,.122],.148)
        beam(k,'timber',timber,[s*(a-.22),h,.084],[0,h+rise-.09,.084],.24)
        k.box('timber',timber,s*w*.27,h,.1,.146,rise*.44,.14)
        casement(k,s*w*.304,.91,base,1.41,1.6,timber)
      }
      k.box('timber',timber,0,3.44,.126,.21,h+rise-3.44,.19)
      k.box('timber',timber,0,h+.03,.048,w,.23,.28)
      k.box('timber',timber,0,h+rise*.36,.086,w*.63,.18,.19)
      if(front){
        k.box('timber',0x51332a,0,0,base+.11,1.97,2.61,.21)
        k.box('timber',0x82503b,0,0,base+.22,1.63,2.42,.12)
        k.box('metal',brass,.54,1.14,base+.34,.12,.12,.14)
        arch(k,0,2.27,base+.22,.94,.21,.27,ivory,9)
      }
   })
   for(const s of sides)k.at(a*s,0,0,s*PI/2,()=>{
     for(let j=-1;j<=1;j++){
       k.box('timber',timber,j*d*.319,3.41,.039,.13,h-3.23,.19)
       for(let i=1;i<storeys;i++){
         k.box('plain',iron,(j+.25)*d*.285,1.04+i*3.14,0,1.22,1.39,.11)
         k.box('glass',lead,(j+.25)*d*.285,1.11+i*3.14,.054,1.07,1.22,.058)
       }
     }
   })
 })
 plot.draw(k=>{
   for(let j=-2;j<=2;j++){
     beam(k,'timber',timber,[w*.19*j,2.61,b-.61],[w*.19*j,3.41,b+.07],.17)
   }
   for(const s of sides){
     k.box('timber',timber,s*w*.23,3.89,b+.28,1.61,.21,.38)
     for(let i=-3;i<=3;i++){
       const x=s*w*.23+i*.2
       k.lathe('plain',0x598044,x,4.05,b+.28,[[.12,0],[.13,.13],[0,.31]],5)
       k.lathe('plain',index%2?0xe05250:0xffde9b,x,4.21,b+.37,[[.07,0],[.12,.081],[0,.19]],5)
     }
   }
 },74)
}

function rosette(site){
 site.draw(k=>{
    for(const s of sides)k.at(0,0,s*.42,s<0?PI:0,()=>{
      for(const [r,c,z] of [[4.66,ash,.04],[4.32,ivory,.18],[4.09,iron,.3],[3.83,0x506982,.42]])disc(k,'ashlar',c,0,0,z,r,.17,48)
      circle(12,(a,i)=>k.at(0,0,.63,0,()=>{
        disc(k,'glass',i%2?0x96516a:0x58709c,0,2.81,0,.679,.16,12)
        k.at(0,2.81,.19,0,()=>ring(k,'ashlar',ivory,0,0,0,.73,.093,16),PI/2)
        beam(k,'ashlar',ivory,[0,.43,.21],[0,2.15,.21],.125)
      },0,a))
      disc(k,'metal',brass,0,0,.88,.86,.16,12)
      disc(k,'glass',0x9a6b4d,0,0,1.07,.62,.11,8)
    })
 })
}
function chapel(site,belfry){
 gableLanding(site,33.9,22.86,20.46,12.06,PI/2,{eave:.46})
 site.block('ashlar',0xe0d3bf,0,0,-16.34,22.86,20.53,.87)
 site.block('ashlar',0xe3dac3,0,6.34,16.34,22.86,14.12,.81)
 site.block('timber',timber,0,20.11,0,22.88,.36,33.49)
 for(const d of sides){
   site.block('ashlar',0xddd0b9,11.12*d,0,0,.83,20.43,33.11)
   site.block('ashlar',0xe3dac3,7.24*d,0,16.34,8.41,6.51,.81)
   site.block('ashlar',ivory,10.66*d,0,16.88,1.46,21.34,1.89)
   for(let i=0;i<5;i++){
      const archway=site.at(10.94*d,-13.33+i*6.59,0,d*PI/2)
      archway.block('ashlar',ash,2.95,0,.93,.84,16.61,1.34)
      archway.draw(k=>{
         for(const s of sides)k.at(0,0,s*.56,s>0?0:PI,()=>{
             k.box('plain',iron,0,4.07,0,3.47,9.77,.14)
             k.box('glass',0x536794,0,4.27,.13,3.01,9.56,.12)
             disc(k,'glass',0x558c93,0,13.83,.06,1.53,.13)
             arch(k,0,13.83,.18,1.59,.32,.44,ivory,11)
             for(const a of sides)k.box('ashlar',ivory,a*.51,4.24,.19,.131,9.69,.14)
             for(let j=0;j<3;j++)k.box('ashlar',ash,0,5+j*3,.21,3.36,.11,.16)
          })
      })
      const z=10.81-i*4.98
      site.disk(d*8.14,z,.64,19.89)
      site.draw(k=>column(k,d*8.14,0,z,.67,20.12,ash,14))
      site.lamp(d*7.73,.09,z,0xffcc86,4.31)
   }
   for(let i=0;i<7;i++){
     const z=10.74-i*2.73
     site.block('timber',timber,d*4.46,0,z,4.49,.57,.72)
     site.block('timber',timber,d*4.46,.53,z+.31,4.54,.73,.12)
   }
 }
 site.draw(k=>{
   k.at(0,20.46,0,PI/2,()=>k.gable('slate',lead,0,0,0,33.9,22.86,12.06,{eave:.46,wall:ivory,wallSkin:'ashlar',trim:ash}))
   k.box('cloth',0x943f3c,0,.018,3.71,3.67,.051,25.34)
   arch(k,0,3.34,16.84,3,.67,.74,ivory,17)
   arch(k,0,3.34,17.02,3.63,.32,.43,ash,17)
   for(const s of sides){
     beam(k,'ashlar',ivory,[s*11.86,20.23,17.24],[0,32.94,17.24],.69)
     k.box('ashlar',ivory,6.76*s,.2,16.85,1.13,13.66,.88)
   }
   for(let j=-1;j<=1;j++){
     casement(k,2.44*j,7.84,16.88,1.81,4.1,ash,true)
     arch(k,2.44*j,11.94,16.99,1,.26,.52,ash,11)
   }
   for(let j=-2;j<=2;j++)arch(k,0,12.12,5.02*j,7.77,.67,.76,ivory,17)
   for(const d of sides)k.box('cloth',brass,d*1.62,.064,3.71,.079,.018,25.34)
 })
 rosette(site.at(0,16.69,17.82))
 rosette(site.at(0,-16.63,11.44))
 site.block('ashlar',ivory,0,0,-12.3,8.91,.39,6.83).deck=true
 counter(site.at(0,0,.39),0,-10,4.44)
 belfry(site.at(7.28,-20),4.21,32.84,lead,ivory)
}
function stall(at,cloth,index){
 counter(at,0,.41,4.01)
 for(const d of sides)for(const s of sides)at.block('timber',timber,d*1.92,0,s*1.14,.14,3.02,.13)
 at.draw(k=>{
   for(const d of sides){
      beam(k,'timber',timber,[2.26*d,2.71,1.51],[2.26*d,2.71,-1.51],.12)
      for(const s of sides)beam(k,'timber',timber,[2.28*d,2.7,1.41*s],[0,3.81,1.41*s],.12)
      k.box('cloth',cloth,d*1.14,3.25,0,2.56,.1,3.23,{rz:-d*.46,base:true})
   }
   k.box('timber',ochre,0,2.78,1.13,4.37,.21,.18)
   for(let j=-2;j<=2;j++){
     const x=.74*j
     k.box('timber',ochre,x,1.03,.37,.67,.23,.71)
     for(let i=0;i<4;i++)k.lathe(index%2?'plaster':'timber',[0x875238,0xcc8752,0x808061,0x6d7d88][(i+2*index)%4],x+(i%2-.5)*.29,1.26,.21+(i>1?.31:0),[[.115,0],[.143,.19],[.078,.27],[.081,.32],[0,.32]],7)
     if(j%2===0){
       k.lathe('glass',0xffcf81,x,2.13,1.13,[[.11,0],[.17,.24],[.11,.39],[0,.46]],8)
       k.box('metal',brass,x,2.53,1.13,.041,.34,.041)
     }
   }
 })
 at.lamp(0,.03,1.12,0xf7a939,4.62)
}
export function churchMarket(town,belfry){
 const church=town.at(-67,-42)
 chapel(church,belfry)
 const fair=town.at(-67,-9.23)
 pavement(fair,0,0,48,36,0xbca28a,.037)
 for(const d of sides){
   for(let i=0;i<3;i++){
      stall(fair.at(9*d,-7.64+i*6.31,0,-d*1.471),[0xba4935,honey,0x789977][i],i)
      const post=fair.at(6.72*d,-9.85+i*6.31)
      post.block('timber',timber,0,0,0,.12,5.31,.12)
   }
   for(let i=0;i<3;i++)gableEnd(town.at(-67+d*18.8,-22.61+9.11*i,0,-d*PI/2),i+(d===1?4:0),8.23,10.34,2+i%2)
   for(let i=0;i<5;i++){
     const z=-37.12-i*11.92
     const x=-67+d*(19.31+1.37*sin(i*2.59))
     townHouse(town.at(x,z,0,-d*PI/2),{w:11.06,d:9.1,levels:2+i%2,roof:clay[i],wall:lime[i],frame:timber,shutters:i%2?0x547484:false})
   }
   for(let i=0;i<3;i++)lantern(fair,4.72*d,-7.64+i*6.31)
 }
 for(let row=0;row<3;row++)fair.draw(k=>{
    const z=-9.85+row*6.31
    for(let i=-7;i<=7;i++){
       const y=4.22+i*i*.018
       k.box('timber',timber,i*.896,y,z,.934,.032,.037,{rz:i*.04})
       if(!row||row===2){
          const points=[[i*.896-.334,y,z],[i*.896,y-.68,z],[i*.896+.334,y,z]]
          const shade=[rust,honey,0x265d68,0xd38732][(i+row+8)%4]
          k.face('cloth',shade,points)
          k.face('cloth',shade,points.reverse())
       }else{
          k.lathe('glass',0xffd689,i*.896,y-.38,z,[[0,0],[.16,.14],[.15,.33],[.048,.39]],7)
       }
    }
 })
}
export function wards(town,belfry){
 churchMarket(town,belfry)
 for(const side of sides){
    const corner=town.at(side*99,-43.6)
    corner.block('ashlar',ash,0,0,0,3.21,8.14,87.84)
    corner.draw(k=>k.crenels('ashlar',ash,0,8.13,0,3.23,87.93))
    for(let j=0;j<4;j++)belfry(town.at(side*99,-j*29),3.83,14.5,lead)
    for(let i=0;i<5;i++){
       const arm=town.at(side*(11+i*19.03),-87)
       arm.block('ashlar',ash,0,0,0,19.22,8.13,3.11)
       arm.draw(k=>k.crenels('ashlar',ash,0,8.12,0,19.22,3.13))
    }
    for(let j=0;j<5;j++)town.tree(43*side,-62+j*11,'oak',1.03)
    if(side===1)for(let i=0;i<3;i++)for(let j=0;j<6;j++){
       if(i===0&&j===3)continue
       const x=49.27+i*16.97+1.64*sin(i*3+j),z=-72+j*12.82+cos(j)*1.04
       const site=town.at(x,z,0,i%2?PI/2:-PI/2)
       townHouse(site,{w:10.72,d:12,levels:2+j%2,wall:lime[(i+j)%5],roof:clay[(i*3+j)%8],frame:timber,shutters:j%3===1?0x826443:false})
    }
 }
 // North return lane separates the chapel precinct from the castle.
 for(let j=0;j<4;j++){
    const site=town.at(-23+j*14.84,-45.96,0,PI)
    if(j===1||j===2)continue
    townHouse(site,{w:10.86,d:9.33,levels:2,roof:clay[j],wall:lime[j],frame:timber})
 }
 for(const [x,w] of [[-54.95,14.21],[-86.1,23.61],[73,50]]){
    const wall=town.at(x,1)
    wall.block('ashlar',ash,0,-.21,0,w,7.48,3.71)
    wall.draw(k=>k.crenels('ashlar',ash,0,7.27,0,w,3.77))
 }
 for(const d of sides)lantern(town,-67+d*4.05,2.53)
 for(let j=0;j<3;j++)town.tree(-67+9.62*j,-74,'oak',1.38)
}
