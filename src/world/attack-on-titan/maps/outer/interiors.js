import {PI,brass,timber,iron,ivory,sides,disc,arch} from '../../../province-craft.js'

function cup(k,x,y,z){
 k.lathe('plaster',ivory,x,y,z,[[0,0],[.18,0],[.18,.022],[.08,.026],[.112,.21],[.094,.21],[.094,.16],[0,.16]],14)
 k.lathe('plain',0x52342a,x,y+.17,z,[[.092,0],[0,0]],14)
 disc(k,'plaster',ivory,x+.114,y+.12,z,.059,.023,9)
}

function bakery(k){
 k.box('brick',0x9f5842,0,.1,-4.02,4.3,2.21,1.14)
 k.box('brick',0x974736,0,2.3,-4.06,2.2,2.81,.92)
 k.box('plain',0x312322,0,.64,-3.43,2.52,1.34,.062)
 arch(k,0,.72,-3.37,1.26,.23,.24,0xdfb98b)
 k.box('ashlar',ivory,0,.59,-3.27,3.41,.19,.55)
 for(let i=-5;i<=5;i++){
   k.lathe('daylight',i%2?0xf75c17:0xffaf2e,i*.183,.81,-3.24,[[.134,0],[.12,.16],[.018,.43+.156*Math.sin(i)]],6)
 }
 for(const d of sides){
   k.lathe('cloth',0xd5bc84,d*3.39,.11,-3.86,[[.56,0],[.71,.5],[.57,1.11],[.23,1.28],[.36,1.42],[0,1.42]],12)
   for(let j=0;j<4;j++){
     const x=d*(.51+j*.5)
     k.lathe('plaster',0xce873c,x,1.03,-2.49,[[.19,0],[.238,.08],[.17,.21],[0,.26]],12)
     for(const t of sides)k.box('plain',0xffdb86,x+t*.06,1.249,-2.48,.031,.025,.21,{yaw:.31})
   }
 }
}

function coffee(at){
 for(const d of sides)for(const z of [-.43,2.21]){
   const table=at.at(d*3.71,z)
   table.disk(0,0,.89,1.11)
   table.draw(k=>{
     k.lathe('metal',iron,0,.12,0,[[.51,0],[.27,.12],[.067,.21],[.07,.76],[.35,.89]],12)
     k.lathe('timber',0xba8155,0,1,0,[[0,0],[.87,0],[.89,.09],[0,.11]],20)
     for(const side of sides)cup(k,.36*side,1.11,0)
   },75)
   for(const t of sides){
     const chair=table.at(t*1.16,0,0,-t*PI/2)
     chair.block('timber',timber,0,.12,0,.53,.48,.51)
     chair.block('timber',timber,0,.58,-.22,.53,.61,.092)
   }
 }
 at.draw(k=>{
   for(const d of sides){
     k.box('plain',0x244950,d*2.31,1.58,-4.43,2.25,1.72,.18)
     k.sign(d*2.31,2.74,-4.3,2.17,.52,d>0?'Dark roast':'Morning tea','',brass)
     for(let j=0;j<4;j++)k.box('plain',ivory,d*2.31,1.79+j*.16,-4.32,1.6-j*.12,.031,.019)
     for(let j=1;j<=4;j++)cup(k,j*.53*d,1.03,-2.53)
   }
   k.lathe('metal',brass,0,.13,-3.91,[[.6,0],[.49,1.97],[.67,2.01],[.62,2.39],[.43,2.61],[.13,2.75],[0,2.8]],16)
   disc(k,'metal',iron,0,2.31,-3.33,.25,.09)
   disc(k,'plaster',ivory,0,2.31,-3.23,.201,.07)
 },70)
}

export function furnish(s,trade){
 const cafe=trade==='Coffee merchant',bread=trade==='Mill shop'||trade==='Flour store'
 const oil=trade==='Lamp oil & pottery'
 if(cafe)coffee(s)
 if(bread){
   s.hit(0,-4,4.3,1.14,2.3)
   for(const d of sides)s.disk(d*3.39,-3.86,.71,1.54)
   s.draw(bakery,84)
 }
 s.draw(k=>{
   for(const d of sides){
     k.box('timber',timber,4.41*d,.12,-4.57,.18,4.67,.16)
     k.box('timber',timber,d*5.52,.12,0,.18,.48,9.31)
     for(let i=0;i<6;i++){
       k.box('cloth',brass,d*.89,.139,3.23-i*.83,.097,.021,.097,{yaw:PI/4})
     }
   }
   if(oil){
     for(let j=-4;j<=4;j++){
       const x=j*1.14,h=2.75+.41*Math.cos(j*2.34)
       k.box('metal',brass,x,h,-2.81,.033,5-h,.033)
       k.lathe('daylight',j%2?0xff9331:0xffbd4a,x,h-.77,-2.81,[[0,0],[.24,.15],[.29,.48],[.17,.71],[0,.82]],8)
       for(const y of [h-.66,h-.14])k.lathe('metal',iron,x,y,-2.81,[[.25,0],[.26,.08]],8)
     }
   }else if(!cafe&&!bread){
     for(let j=-3;j<=3;j++){
       k.box('timber',0xd09855,j*.6,1.03,-2.5,.51,.2,.42,{yaw:j*.21})
       k.box('cloth',ivory,j*.6,1.23,-2.5,.08,.016,.422,{yaw:j*.21})
     }
   }
 },72)
 return {cafe,bread}
}
