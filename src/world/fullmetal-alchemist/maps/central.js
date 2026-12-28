import {arch,casement,circle,disc,ivory,iron,brass,sides,PI,moving,column,banner,lantern,pavement,ring,beam,oakDoor,shelves,counter} from '../../province-craft.js'
import {channel} from '../../province.js'
import {townHouse, panel} from '../../streetscape.js'
const granite=0xa6adac,bronze=0x467875,ink=0x26354e,buff=0xe5d4b5
function clocktower(hall){
 hall.block('ashlar',ivory,0,8,0,12,26,12)
 hall.block('ashlar',ivory,0,34,0,9,5,9)
 for(const s of sides)hall.block('ashlar',granite,s*5,0,0,2,8,12)
 hall.draw(k=>{
   for(const f of [9,10,19,23,32,33,34,38.5]){
     const w=f<34?12.8:10
     k.box('ashlar',f===19?granite:buff,0,f,0,w,.52,w,{base:true})
   }
   for(const sign of sides)for(const x of sides){
      k.box('ashlar',buff,x*5.69,0,sign*5.99,.78,33,.62)
      k.box('metal',ink,x*5.68,11,sign*6.32,.25,11,.05)
   }
   circle(4,angle=>k.at(0,0,0,angle,()=>{
     for(let j=-1;j<=1;j++){
       casement(k,j*2.57,12.4,6,1.52,4.3,granite,true)
       arch(k,j*2.57,16.86,6.14,.86,.24,.4,ivory,9)
       casement(k,j*2.57,35.1,4.5,1.43,2.7,iron)
     }
     disc(k,'metal',ink,0,27.5,6,3.83,.24,48)
     disc(k,'daylight',0xffeac0,0,27.5,6.25,3.46,.12,48)
     circle(12,(a,i)=>k.at(0,27.5,6.39,0,()=>k.box('plain',ink,0,2.88,0,.14,i%3?.36:.51,.1),0,a))
     if(angle!==0)for(const a of [-.64,1.51])k.at(0,27.5,6.5,0,()=>k.box('metal',ink,0,-.27,0,.12,2.61,.09),0,a)
     disc(k,'metal',brass,0,27.5,6.63,.21)
   }))
   arch(k,0,4,6.3,4,.94,1,ivory)
   k.lathe('metal',bronze,0,39,0,[[5.9,0],[5.3,.61],[4.9,2.2],[4,3.5],[2.6,4.72],[1.3,5.13],[1.15,6.7],[0,7.3]],24)
   k.lathe('metal',brass,0,46,0,[[.42,0],[.38,.63],[.09,.75],[0,4]],8)
 })
 hall.move((group,mats)=>{
   const hands=[2.87,1.98].map((l,i)=>{
      const h=moving(group,mats,k=>k.box('metal',ink,0,-.45,0,.15,l+.45,.1,{base:true}))
      h.position.set(0,27.5,6.48+i*.113)
      return h
   })
   return t=>{hands[0].rotation.z=-1.25-t*.052;hands[1].rotation.z=.56-t*.052/12}
 })
}

const stone=0xc6c8c3, coping=0x858993,flag=0x196658
function watch(site,side){
 const h=33
 const support=site.hit(0,0,5.86,5.86,h,-.67)
 support.roof=(u,v)=>site.y+h*Math.min(1,Math.max(0,(2.93-Math.max(Math.abs(u),Math.abs(v)))/.92))
 site.draw(k=>{
   circle(4,a=>k.at(0,0,0,a,()=>{
     k.face('ashlar',stone,[[-2.93,-.48,2.93],[2.93,-.48,2.93],[2,31,2],[-2,31,2]])
     k.face('plain',coping,[[-2.82,-.41,2.95],[-2.29,-.41,2.95],[-1.57,31,2.05],[-1.97,31,2.05]])
     for(let j=0;j<5;j++)panel(k,'plain',ink,0,7+4.5*j,2.88-.134*j,.37,1.41)
     k.box('metal',ink,0,31.09,2.04,2.55,.82,.27)
   }))
   k.box('ashlar',coping,0,30.6,0,4.54,.35,4.54,{base:true})
   k.box('plain',stone,0,30.89,0,4.1,1.67,4.1)
   k.box('plain',ivory,0,32.51,0,4.26,.49,4.26)
   k.lathe('metal',iron,0,33,0,[[.15,0],[.08,4.6],[0,4.7]],8)
   k.box('cloth',flag,1.29*side,35.92,0,2.66,1.53,.067)
   k.box('cloth',brass,2.39*side,35.9,0,.14,1.57,.083)
 })
}
function rampart(site,length,gap=false){
 const span=(length-(gap?12:0))/2
 for(const d of sides){
    const wall=site.at((length-span)*.5*d,0)
    wall.block('ashlar',stone,0,-.27,0,span,15.74,2.4)
    wall.block('ashlar',coping,0,15.46,0,span,1.02,3.37).deck=true
    wall.draw(k=>{
      const sections=Math.round(span/9)
      for(let j=1;j<sections;j++){
        const x=span*(j/sections-.5)
        k.box('ashlar',0x969ba2,x,0,0,.62,15.52,2.69)
      }
      k.box('rubble',0x787783,0,0,0,span,1.44,2.79)
      k.box('plain',ivory,0,14.91,0,span,.42,2.53)
    })
 }
 if(!gap)return
 for(const d of sides){
    const post=site.at(6.49*d,0)
    post.block('ashlar',granite,0,-.14,0,3.43,20.91,5.1)
    post.draw(k=>{
      k.box('plain',ivory,0,19.78,0,3.81,1.06,5.34)
      for(const y of [3.23,14.83])k.box('plain',coping,0,y,0,3.74,.23,5.64)
      for(const s of sides){
        k.box('metal',ink,0,5,s*2.57,1.28,7,.22)
        k.box('metal',brass,0,5.14,s*2.69,.14,6.47,.087)
        k.box('daylight',0xffd890,0,6.63,s*2.71,.91,1.17,.136)
      }
    })
    site.lamp(d*5.7,.08,3,0xffbb6b,5)
 }
 site.block('ashlar',ivory,0,11.26,0,10.23,6.36,3.88)
 site.draw(k=>{
    for(const d of sides)k.at(0,0,0,d<0?PI:0,()=>{
       arch(k,0,6.58,1.83,4.73,.82,.89,ivory,23)
       k.sign(0,13.9,2.17,6.63,1.64,'CENTRAL','COMMAND  •  AMESTRIS',brass)
       for(let j=-4;j<=4;j++)k.box('plain',coping,j,16.08,1.99,.22,.71,.22)
    })
    k.box('ashlar',stone,0,17.46,0,10.41,.63,4.54)
    k.box('ashlar',coping,0,18.12,0,10.49,.23,4.74)
 })
}
function wing(site,width,depth,floors){
 const h=floors*3.68+1.75
 site.block('ashlar',0xc5bbaa,0,-.32,0,width,h+.32,depth)
 site.block('paving',0xa8a09a,0,h,0,width+.5,.49,depth+.5).deck=true
 site.draw(k=>{
   k.box('rubble',0x7e7872,0,-.08,0,width+.23,1.14,depth+.23)
   for(const y of [4.92,h-3.93,h-.33])k.box('plain',ivory,0,y,0,width+.58,.32,depth+.61)
   for(const s of sides)for(const across of [false,true]){
     const wall=across?depth:width,bays=Math.round(wall/3.03)
     k.at(across?s*width/2:0,0,across?0:s*depth/2,across?s*PI/2:s<0?PI:0,()=>{
       for(let i=0;i<bays;i++){
         const x=wall*((i+.5)/bays-.5)
         for(let j=0;j<floors;j++){
           const y=1.51+j*3.68
           panel(k,'plain',ink,x,y,.026,1.55,2.44)
           panel(k,'glass',0x394859,x,y+.18,.049,1.38,2.13)
           k.box('plain',ivory,x,y-.12,.141,1.75,.22,.41)
         }
         if(!across||bays===3){
           k.box('plain',buff,x+.45*wall/bays,4.88,.19,.38,h-5,.37)
           arch(k,x,h-1.76,.11,.78,.19,.22,buff,7)
         }
       }
     })
   }
 })
}
function headquarters(land){
 const centre=land.at(0,-68)
 for(const d of sides){
    wing(centre.at(22.46*d,0),28.9,14,4)
    wing(centre.at(30.8*d,26.05,0,-d*PI*.5),38.12,12.22,4)
    centre.block('ashlar',stone,d*7.64,0,0,1.07,20.61,15.03)
    centre.block('ashlar',ivory,d*5.7,0,7.47,3.1,5.41,1.23)
    centre.draw(k=>{
       for(const dz of [9.22,12.21]){
         column(k,d*5.92,0,dz,.64,6.72,ivory)
         column(k,d*3.78,0,dz,.56,6.72,ivory)
       }
       shelves(k,4.34*d,-5.82,3.73,3.75)
       for(let j=0;j<4;j++){
         const h=8.37+j*2.98
         casement(k,d*5.5,h,7.79,1.29,2.03,coping)
       }
       k.box('daylight',0xffdeb9,4.33*d,4.54,-5.43,3.29,.26,.28,{base:true})
    })
    for(const dz of [9.22,12.21])for(const x of [3.78,5.92])centre.disk(x*d,dz,.65,6.73)
    centre.lamp(d*4.2,.031,-4.1,0xffce83,4.1)
    centre.lamp(d*4.2,0,10,0xffdfae,4.1)
 }
 centre.block('ashlar',ivory,0,0,-6.83,15.11,5.73,.57)
 centre.block('ashlar',stone,0,5.32,0,15.94,15.44,15.43)
 centre.block('ashlar',ivory,0,6.31,10.26,14,1.65,6.65)
 centre.block('paving',0x857b7d,0,20.66,0,17,.59,16.29).deck=true
 counter(centre,0,-2.83,6.8)
 centre.draw(k=>{
    k.box('metal',ink,0,6.14,10.16,13.91,.17,6.45,{base:true})
    for(const x of [-3,0,3])for(const z of [-3,1,5])k.box('daylight',0xffebbb,x,5.15,z,1.7,.12,.43,{base:true})
    k.box('cloth',flag,0,7.74,7.92,6.44,12.32,.153)
    for(const s of sides)k.box('cloth',brass,s*2.87,7.88,8.018,.137,11.93,.101)
    k.at(0,14,8.05,0,()=>{
       ring(k,'metal',brass,0,0,0,1.81,.18,24)
    },PI/2)
    for(const s of sides)beam(k,'metal',brass,[0,11.4,8.19],[s*2.02,15.96,8.19],.23)
    k.box('metal',brass,0,12.36,8.21,.17,4.47,.11)
    k.box('cloth',0x7f342e,0,.045,6.51,4.35,.022,15.54)
    k.sign(0,7.24,13.61,8.85,1.19,'CENTRAL COMMAND','',brass)
    for(let j=-2;j<=2;j++)k.box('plain',j%2?0xd0c69f:0xeee0bd,j*.97,1.04,-2.87,.77,.025,.49,{yaw:.095*j})
    k.box('timber',0x75594a,0,1.28,-6.5,5.29,3.05,.18)
    k.sign(0,2.76,-6.36,4.64,1.62,'GENERAL STAFF','NORTH COMMAND',brass)
    for(const d of sides)k.at(6*d,0,-6.29,PI,()=>oakDoor(k,0,0,.55,1.59,3.1))
 })
}

function gardens(land){
 pavement(land,0,-40,109,92,0xb5aca0)
 for(const s of sides){
   for(const x of [13,38]){
     for(const z of [-13,-35]){
       if(x===38&&z===-35)continue
       const bed=land.at(x*s,z)
       bed.draw(k=>{
         k.box('plain',0x729350,0,.013,0,15,.12,15.4)
         for(const d of sides){
           k.box('ashlar',ivory,d*7.55,.041,0,.25,.21,15.64)
           k.box('ashlar',ivory,0,.042,d*7.7,14.91,.21,.23)
         }
       })
       bed.hit(0,0,15.22,15.44,.133).deck=true
       for(const d of sides){
         if(x===38)bed.tree(d*5.61,-4,'oak',.73)
         bed.draw(k=>{
           k.box('plain',0x477144,6.61*d,.15,0,.6,.49,12.94)
           k.box('plain',0x6f9d56,6.61*d,.62,0,.59,.13,12.94)
           k.box('plain',0x567d41,0,.13,d*6.51,12.96,.36,.47)
         })
         bed.hit(d*6.61,0,.62,12.94,.75)
         bed.hit(0,d*6.51,12.96,.48,.49)
       }
     }
   }
   for(let j=0;j<5;j++){
      const z=1-j*10.46
      if(j===0||j===4)banner(land,s*5.64,z,5.12,flag)
      lantern(land,s*7.47,z-2.64,3.71)
   }
   for(const x of [4.37,4.87,23,49.25])land.draw(k=>k.box('plain',0x887670,s*x,.033,-39,.138,.013,89))
 }
 land.draw(k=>{
   for(const [r,w,c] of [[6,.27,iron],[5.5,.13,brass],[4.48,.259,iron],[3.89,.16,brass],[1.58,.23,bronze]]){
     ring(k,'metal',c,0,.073,-23.8,r,w,60)
   }
   circle(16,(a,i)=>k.at(0,0,-23.8,a,()=>k.box('metal',brass,0,.068,4.9,.16,.013,i%2?.43:1.06)))
   circle(8,a=>k.at(0,0,-23.8,a,()=>k.box('paving',ink,0,.047,2.75,.126,.016,1.92)))
 })
}
function boulevard(site){
 const tints=[0xd8be9c,0xc48870,0xbba68f,0xd9d4be,0xbeae98,0xb0a9a2]
 const signs=['Gazette','Post Office','Bakery','Grand Hotel','Bookbinder','West Apothecary']
 const lot=(x,z,angle,i,main=false)=>{
    const room=site.at(x,z,0,angle)
    townHouse(room,{w:main?12.31:13.61,d:main?10.24:11.26,levels:3+(i%3),wall:tints[i%6],roof:i%2?0x495667:0x634c48,brick:i%2===0,balcony:main,smoke:i%4!==2,awning:main?[0x8d3c2e,0x225b59][i%2]:null,sign:main?signs[i%6]:null})
 }
 pavement(site,0,31,140,48,0xafa195)
 for(const d of sides){
   for(let j=0;j<6;j++){
      const x=19.6+j*13.08
      lot(d*x,21.27,0,j+(d>0?3:0),true)
      if(j>1)lot(d*(x+j*1.68),67,PI,3+j)
      if(j===5)continue
      site.tree(d*(16+j*13),29.7,'oak',.87)
      lantern(site,d*(11.45+j*13),33,3.75)
   }
   for(let j=0;j<6;j++){
     const z=4.32-17.52*j
     if(d===-1&&j===2)continue
     lot(70.9*d,z,-d*PI/2,j+2)
   }
   for(let j=0;j<8;j++){
     const z=29-20*j
     if(j===4)continue
     lot(94*d,z,-d*PI/2,j)
   }
   for(let j=0;j<5;j++){
     lot(d*(12.41+j*17.54),-104.5,0,j+1)
   }
   for(const s of sides){
     const radial=site.at(111*d,-23+s*41,0,d*PI*.5)
     for(let i=0;i<3;i++)townHouse(radial.at(17.3*(i-1),0),{w:15.61,d:10.4,levels:3+i,wall:tints[3+i],brick:!!i,smoke:false,pitched:false,roof:granite})
   }
   for(let j=0;j<4;j++)site.draw(k=>k.box('plain',0x726962,d*(6.42+j*17.78),.024,31,.16,.016,45))
 }
 clocktower(site.at(-70.91,-30.6,0,PI/2))
}
export function command(site){
 gardens(site)
 headquarters(site)
 for(const d of sides){
   for(const s of sides)watch(site.at(55*d,-40+47*s),d)
   rampart(site.at(55*d,-40,0,PI/2),94,true)
   rampart(site.at(0,-40+47*d),110,true)
 }
 boulevard(site)
}

export const canalY=.51
const inside=(x,z)=>Math.abs(x)<10.16&&z>73.91&&z<150.1
export function canalTerrain(x,z,y){
 // Bed and banks align with the four-metre ground lattice. Keep the flight
 // approach over the town flat and ease into the hill behind the north wall.
 const street=Math.max(Math.abs(x)-122,Math.abs(z+1)-118)
 if(Math.abs(x)<36&&z>=110&&z<=154)return Math.abs(x)<=10&&z<150?-4:3
 const plain=Math.max(0,Math.min(1,1-street/23))
 const grade=plain*3+(1-plain)*y
 if(Math.abs(x)>10||z<74||z>150)return grade
 return -4
}
export const riverLevel=(x,z)=>inside(x,z)?canalY:-2
export function waterway(p){
 const land=p.site(0,112,3)
 for(const s of sides){
   const bank=land.at(s*10,0)
   bank.block('ashlar',coping,0,-7,0,1.03,7,75).deck=true
   bank.block('paving',buff,s*2.4,-1.23,0,4.21,1.36,75).deck=true
   for(let j=0;j<5;j++){
     const z=-32+j*16
     lantern(bank,3.8*s,z,3.84)
     const house=bank.at(14.71*s,z,0,-s*PI/2)
     townHouse(house,{w:14.91,d:12,levels:4,brick:j%2===0,roof:0x546070,wall:[0xd2baa3,0xb8886e,0xb2a491][j%3],awning:j%2?0x275250:0x953e41})
   }
   land.block('ashlar',granite,0,-7,38*s,20,7.09,1.27).deck=true
   // Cover the interpolated last terrain cell. The lowest step must dip
   // below a swimmer's feet so the same stair works in both directions.
   land.block('paving',buff,0,-5,40.28*s,20.5,5.03,3.49).deck=true
   for(let i=0;i<10;i++)land.block('ashlar',granite,0,-5,(-36.92+i*1.03)*s,6.24,5-i*.407,1.05).deck=true
 }
 for(let i=0;i<2;i++){
    const deck=land.at(0,-16+i*35)
    deck.block('metal',0x843b33,0,-.49,0,22.15,.73,6.83).deck=true
    deck.draw(k=>{
       for(let i=-16;i<=16;i++)k.box('timber',i%2?0x83543c:0x805441,i*.662,.24,0,.644,.048,6.65,{base:true})
    })
    for(const s of sides){
       deck.hit(0,s*3.33,22.14,.16,1.28,.22)
       deck.draw(k=>{
         for(let j=-10;j<=10;j++){
           k.box('metal',ink,j,.24,s*3.34,.1,1.15,.11)
           if(j%2===0)k.box('metal',brass,j,1.37,s*3.34,.15,.139,.15)
         }
         k.box('metal',iron,0,1.29,s*3.34,22.19,.12,.16)
         k.box('metal',0x702833,0,-.74,s*3.28,21.97,.37,.36,{base:true})
         k.box('metal',brass,0,-.06,s*3.42,21.97,.1,.07)
       })
    }
 }
 channel(land,19.67,75,canalY,0x1c4857,0x579b9a)
}
