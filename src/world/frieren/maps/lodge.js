import {PI,sides,beam,iron,timber,ivory,brass,casement,oakDoor,gableLanding,shelves} from '../../province-craft.js'

const wood=0x8c5b37, stone=0xaca393, trim=0x4c3329, frost=0xeaf2ff
// A timber gallery on stone footings. The balcony and the roof are separate
// landing surfaces. The joists stop well clear of the threshold.
export function chalet(at,{door=false,snow=true,label='',shade=wood}={}){
 const base=3.51,roof=6.79
 if(door){
   for(const side of sides){
      at.block('rubble',stone,side*3.58,-.2,4.8,4.84,base+.2,.4)
      at.block('rubble',stone,side*5.8,-.2,-.14,.4,base+.2,9.58)
      at.block('timber',trim,side*1.19,0,5,.19,3.12,.23)
   }
   at.block('rubble',stone,0,-.2,-4.8,12,base+.2,.4)
   at.block('timber',trim,0,2.86,4.8,2.38,.66,.5)
   at.block('timber',0x8c6a50,0,-.18,0,11.4,.24,9.31).deck=true
   interior(at)
 }else at.block('rubble',stone,0,-.2,0,12,base+.2,10)
 at.block('timber',shade,0,base,0,12.21,roof-base,10.18)
 at.block('timber',shade,0,base-.29,5.76,10.5,.32,1.52).deck=true
 at.hit(0,6.44,10.5,.11,4.48,base)
 const ridge={eave:.92,end:.94,thick:snow?.28:.18}
 gableLanding(at,10.24,12.3,roof,3.42,PI/2,ridge)
 at.draw(k=>{
   k.gable(snow?'plaster':'tile',snow?frost:0x77402e,0,roof,0,10.24,12.3,3.42,{...ridge,wall:shade,wallSkin:'timber',trim,yaw:PI/2})
   k.box('brick',0x79605a,-3.87,roof-.2,-1.43,1,4.08,.86)
   k.box('ashlar',snow?frost:stone,-3.87,roof+3.79,-1.43,1.26,.33,1.05)
   if(!door)oakDoor(k,0,0,5,1.89,2.79)
   for(const d of sides){
     k.at(0,0,5*d,d===1?0:PI,()=>{
        for(const s of sides){
          casement(k,s*3.81,1.13,.055,2.08,1.45,trim,true)
          casement(k,s*3.24,4.47,.167,1.46,1.36,trim,true)
          k.box('timber',trim,6.01*s,base,.083,.27,3.48,.29)
          beam(k,'timber',trim,[s*6.87,roof-.53,.69],[0,roof+3.31,.69],.2,.21)
        }
        k.box('timber',trim,0,roof-.1,.13,12.47,.22,.24)
        k.box('timber',trim,0,roof+.77,.15,1.43,1.63,.117)
        for(const j of [-1,0,1])k.box('timber',wood,j*.39,roof+.81,.219,.31,1.54,.059)
        if(d===1)oakDoor(k,0,base,.16,1.74,2.5,trim)
        else casement(k,0,4.47,.17,1.42,1.36,trim)
     })
     k.at(6*d,0,0,PI*d/2,()=>{
       for(const j of [-1,0,1])for(const i of [0,1])casement(k,j*3.25,1.22+3.25*i,.059+i*.108,1.28,1.23,trim)
     })
     k.box('timber',shade,d*5.16,3.53,5.79,.13,.97,.14,{base:true})
     for(let j=0;j<3;j++)k.box('timber',shade,d*5.16,3.63+j*.33,5.76,.14,.135,1.5)
   }
   for(let j=-2;j<=2;j++){
      k.box('timber',shade,j*2.58,3.47,6.44,.15,1.1,.15)
      beam(k,'timber',trim,[j*2.58,2.4,4.99],[j*2.58,3.26,6.33],.129,.163)
   }
   for(let j=0;j<3;j++)k.box('timber',wood,0,3.63+j*.33,6.44,10.49,.14,.133)
   if(label)k.sign(0,3.29,6.59,4,.78,label,'',brass)
 })
 at.hit(-3.87,-1.43,1.11,.98,roof+4.12,roof+.79)
 at.draw(k=>{
   for(let i=0;i<8;i++){
     k.box('timber',trim,0,base+i*.43,5.098,12.27,.035,.027)
     for(const s of sides)k.box('timber',trim,6.11*s,base+i*.43,0,.024,.035,10.24)
   }
   for(let i=-3;i<=3;i++)k.box('timber',trim,1.87*i,10.03-1.04*Math.abs(i),5.52,.187,.19,1.04)
   for(const s of sides)for(const d of sides){
     k.box('timber',shade,3.24*d+s*1.15,4.41,5.23,.6,1.51,.08)
     for(let j=0;j<2;j++)k.box('metal',iron,3.24*d+s*1.15,4.65+.94*j,5.279,.59,.047,.035)
   }
 },108)
}

function interior(at){
 const fire=at.at(0,-4.04)
 fire.block('rubble',0x7f7065,0,.03,0,3.07,3.45,1.25)
 fire.draw(k=>{
   k.box('ashlar',stone,0,1.81,0,3.53,.23,1.62)
   k.box('plain',0x372733,0,.13,.65,2.01,1.39,.1)
   k.box('daylight',0xfa7f3d,0,.16,.73,1.57,.44,.15)
   for(let j=-4;j<=4;j++){
     k.lathe('daylight',j%2?0xffb543:0xe55c16,j*.171,.54,.71,[[.14,0],[.08,.29],[0,.38+.041*(j*j%7)]],5)
     k.box('metal',iron,j*.251,.16,.86,.038,.72,.05)
   }
   k.box('metal',iron,0,.78,.86,2.18,.072,.061)
   k.box('ashlar',stone,0,0,.78,3.32,.22,.75)
 })
 fire.lamp(0,.1,1.29,0xff9944,4)
 for(const d of sides){
   const side=at.at(d*3.62,0)
   side.hit(0,-4.32,3.36,.52,2.6)
   side.block('timber',wood,0,.96,0,1.72,.14,3.48)
   side.draw(k=>{
     shelves(k,0,-4.14,3.33)
     for(const s of sides){
       for(const t of sides)k.box('timber',trim,s*.71,0,t*1.55,.125,1.05,.125)
       k.box('timber',wood,s*1.37,.42,0,.49,.19,3.1)
       for(const t of sides)k.box('timber',trim,s*1.37,.02,t*1.37,.39,.47,.17)
       k.lathe('plaster',ivory,.18*s,1.11,s*.84,[[.11,0],[.18,.15],[.13,.17],[.09,.03],[0,.03]],10)
     }
     k.box('metal',brass,0,2.78,0,.16,.74,.16)
     k.lathe('daylight',0xffdd93,0,2.39,0,[[0,0],[.31,.09],[.36,.45],[0,.51]],8)
   })
   for(const s of sides)side.hit(s*1.37,0,.49,3.1,.61)
 }
 at.draw(k=>{
   k.box('cloth',0x94474b,0,.063,.82,2.45,.016,5.49)
   for(const s of sides)k.box('cloth',0xdeac65,s*1.073,.079,.82,.066,.008,5.24)
   for(let i=-2;i<=2;i++)k.box('timber',trim,0,3.26,i*2.11,11.47,.28,.24)
 })
}

