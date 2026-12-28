import {vessel} from '../../../harbour.js'
import {lantern,brass,ivory,sides,timber,circle,PI,beam,casement,pavement,oakDoor,arch,ring,column,counter,banner} from '../../../province-craft.js'

export function orb(k,skin,color,x,y,z,r,h=r,n=10){
 k.lathe(skin,color,x,y,z,[[0,-h],[r*.76,-h*.68],[r,0],[r*.76,h*.68],[0,h]],n)
}

export function landing(s,color,destinations,sky,steam){
 if(!sky)vessel(s.at(9,111,-2-s.y),color,steam)
 const dock=s.at(0,89)
 dock.block(sky?'ashlar':'timber',sky?ivory:0xba8354,0,-.48,0,11,.53,64).deck=true
 dock.draw(k=>{
   for(let j=-31;j<=31;j++)k.box(sky?'metal':'timber',sky?brass:timber,0,.05,j,11,.01,.028)
   for(const d of sides){
     k.box('metal',brass,d*4.87,.052,0,.068,.01,64)
     k.sign(4*d,2.85,13.93,3.55,.85,destinations[(d+1)/2],'DEPARTURES',color,PI)
     k.sign(4*d,2.85,14.1,3.55,.85,destinations[(d+1)/2],'DEPARTURES',color)
     k.box('timber',timber,4*d,2.37,14,3.8,.94,.09)
     for(let j=-24;j<=32;j+=4){
       const x=5.22*d
       k.lathe('timber',timber,x,-4,j,[[.19,0],[.19,4.74],[0,4.74]],8)
       k.lathe('metal',brass,x,.57,j,[[.21,0],[.21,.18],[0,.18]],8)
     }
   }
 },135)
 for(const d of sides){
   dock.block('timber',timber,d*4,0,14,.19,2.8,.19)
   for(let j=-24;j<=32;j+=4)dock.disk(5.22*d,j,.2,.75,-4)
   for(const j of [-20,7,27])lantern(dock,d*4.69,j)
 }
}

// Two rows around a cross street and an open approach to the hall.
// The island controls the street section, facade rhythm and roof profile.
export function avenue(s,id,accent){
 const eastern=id==='wano',sugar=id==='whole-cake'
 const wide=id==='marineford'?17:id==='sabaody'?14:10
 if(eastern){
   pavement(s,0,44,wide,26,0xc2b29f,.04)
   pavement(s,0,-8,wide,22,0xc2b29f,.04)
 }else pavement(s,0,19,wide,76,id==='skypiea'?0xe3ebfa:sugar?0xf6cbb9:0xc2b29f,.04)
 if(!eastern)pavement(s,0,17,101,8,0xcbb7a0,.03)
 pavement(s,0,-10,35,17,0xcbbab0,.052)
 for(const d of sides){
   s.draw(k=>{
     if(!eastern)for(const x of [wide/2-.64,wide/2-.28])k.box('paving',accent,d*x,.041,27,.13,.013,59)
   })
   if(eastern||id==='dressrosa')for(const z of [2,33,49])lantern(s,d*(wide/2-.34),z)
   if(id==='marineford'||id==='dressrosa')for(const z of [-15,-5,55])banner(s,d*6.7,z,5.85,accent)
   if(!eastern&&id!=='dressrosa')continue
   for(let j=0;j<4;j++){
     const v=[2,31,42,53][j],a=wide/2+7+(j%2)*1.2
     const shop=s.at(d*a,v,0,-d*PI/2)
     const wall=(eastern?[ivory,0xe4c7af,0xdeb69e]:[0xffc58c,0xed9d92,0xffe4b0,0x92ccc4])[(j+(d+1))%(eastern?3:4)]
     const roof=eastern?[0x246061,0x536589,0x993452,0xb37232][j]:accent
     const levels=1+(j+1+d)%2+(id==='dressrosa'?2:1),h=levels*3.1
     shop.block('plaster',wall,0,-.2,0,9,h+.2,9)
     shop.draw(k=>{
       k.box('ashlar',0x917f72,0,-.1,0,9.18,.58,9.18)
       for(let l=0;l<levels;l++){
         k.box(eastern?'timber':'ashlar',eastern?timber:ivory,0,l*3.1+3,0,9.38,.24,9.38)
         for(const x of [-3,0,3]){
           if(!x&&!l)oakDoor(k,0,0,4.56)
           else casement(k,x,.84+l*3.1,4.54,1.64,1.68,eastern?timber:ivory)
         }
       }
       if(eastern){
         for(let j=0;j<levels;j++){
           for(let i=-5;i<=5;i++){
             const rise=.025*i*i
             k.box('tile',roof,i,3.1*j+2.94+rise,4.8,1.08,.23,1.97,{rx:.23,rz:.052*i})
             k.box('timber',0xb62725,i,3.1*j+2.66+rise,5.76,1.07,.17,.14,{rz:.052*i})
           }
         }
         k.box('timber',timber,0,4.2,5.68,.14,.14,2.48)
         k.box('timber',0x91221d,0,2.85,6.42,.14,1.44,1.14)
         for(const a of sides)k.sign(a*.09,3.54,6.42,.96,1.24,['茶','花','月','酒'][j],'',brass,a*PI/2)
       }
       k.gable('tile',roof,0,h+.18,0,9,9,eastern?2.05:3.2,{wall,trim:timber,eave:.9})
     })
     shop.draw(k=>{
       for(const side of sides){
         k.at(4.54*side,0,0,side*PI/2,()=>{
           for(let l=0;l<levels;l++)for(const x of [-2,2])casement(k,x,l*3.1+.91,0,1.44,1.51)
         })
         if(eastern)k.box('timber',timber,side*4.29,0,4.54,.19,h,.19)
       }
       if(!eastern)for(let i=-5;i<=5;i++){
         const c=i%2?roof:ivory
         k.box('cloth',c,i*.71,2.98,5.16,.71,.065,1.46,{rx:.24})
         k.box('cloth',c,i*.71,2.52,5.85,.71,.33,.064)
       }
     },85)
   }
 }
}

export function hall(s,id,title,accent){
 const shrine=id==='wano',lab=id==='egghead',cake=id==='whole-cake'
 const skin=lab?'metal':shrine?'timber':'ashlar',wall=shrine?0x85362a:lab?0x9dbbc8:cake?0xe2a79a:ivory
 exhibit(s,id,accent)
 s.block('paving',0xd2b89f,0,-.22,0,22,.29,20).deck=true
 s.block(skin,wall,0,0,-9.74,22,8,.52)
 s.block(skin,wall,0,7.93,0,23,.54,21).deck=true
 s.block(skin,wall,0,5.4,9.74,5,2.6,.52)
 for(const d of sides){
   s.block(skin,wall,d*6.75,0,9.74,8.5,8,.52)
   s.block(skin,wall,d*10.74,0,0,.52,8,19)
   for(const z of [-6,0,6]){
     s.disk(d*7,z,.53,8)
     s.lamp(d*7,.07,z,0xffce83,4)
   }
   counter(s,5.25*d,-3,3.05,accent)
   s.draw(k=>{
     for(const z of [-6,0,6]){
       if(shrine){
         k.box('timber',0x983326,d*7,0,z,.58,8,.58)
         for(const a of sides)beam(k,'timber',timber,[d*7,5.52,z],[d*7,7.89,z+a*2.52],.33)
       }else if(lab){
         k.box('metal',0x1e3452,d*7,0,z,1,8,.91)
         k.box('daylight',0x6feaff,d*6.48,.4,z,.09,7.24,.34)
       }else if(id==='sabaody'){
         k.lathe('timber',timber,d*7,0,z,[[.85,0],[.31,3.18],[.5,5.74],[1.37,8]],8)
       }else if(cake){
         for(let j=0;j<16;j++)k.lathe('plain',j%2?0xffeee2:0xc43654,d*7,j*.5,z,[[.49,0],[.49,.5]],10)
       }else column(k,d*7,0,z,.37,8,shrine?timber:wall,8)
       k.at(d*10.46,0,z,-d*PI/2,()=>casement(k,0,1.1,0,3.1,4.5,brass,true))
       k.box('metal',brass,d*7,6.9,z,.92,.34,.92)
     }
     for(const z of [-3,3]){
       k.box('metal',brass,d*4,5.81,z,.05,2.16,.05)
       orb(k,'glass',0xffd17d,d*4,5.72,z,.54,.83)
     }
     for(const x of [4,8.75]){
       k.box(skin,accent,d*x,0,10.14,.58,7.93,.54)
     }
     casement(k,d*6.34,1.32,10.08,3.17,3.66,accent,true)
     k.box('cloth',accent,d*4.38,1,-9.42,2.68,6,.11)
     for(let j=0;j<3;j++){
       const x=d*5.25+j-1
       if(lab){
         k.box('metal',0x284560,x,1.03,-3,.76,.62,.39)
         k.box('daylight',0x52d4f1,x,1.13,-2.79,.63,.41,.06)
       }else if(shrine||id==='marineford'){
         k.at(x,1.18,-3,0,()=>k.lathe('cloth',ivory,0,-.35,0,[[.14,0],[.14,.7],[0,.7]],9),PI/2)
         k.at(x,1.18,-3,0,()=>k.lathe('cloth',accent,0,-.058,0,[[.15,0],[.15,.116]],9),PI/2)
       }else if(cake){
         k.lathe('plaster',0x8b4b2a,x,1.03,-3,[[.21,0],[.29,.34],[0,.34]],9)
         orb(k,'plain',0xffb6a7,x,1.42,-3,.29,.17)
         orb(k,'plain',accent,x,1.64,-3,.085)
       }else orb(k,'glass',id==='sabaody'?0xbeeedd:ivory,x,1.33,-3,.31,.34+j*.09)
     }
   })
 }
 s.draw(k=>{
   interior(k,id,accent)
   if(shrine||id==='marineford')k.box('cloth',accent,0,.075,0,4.3,.021,19)
   for(const d of sides)k.box('cloth',brass,d*1.91,.098,0,.09,.01,19)
   for(let z=-8;z<=8;z+=4)k.box(skin,accent,0,7.42,z,21,.51,.38)
   k.sign(0,6.52,10.15,5.83,1.21,title,'',brass)
   arch(k,0,3.02,10.12,2.43,.34,.42,brass)
   for(const d of sides)k.box('metal',brass,d*2.6,0,10.12,.34,3.07,.42)
   k.box('metal',brass,0,7.86,0,23.45,.33,21.44)
   if(id!=='marineford')return
   k.at(0,4,-9.18,0,()=>{
     ring(k,'metal',brass,0,0,0,2.5,.19)
     ring(k,'metal',accent,0,0,.04,2.14,.1)
   },PI/2)
   circle(8,a=>beam(k,'metal',brass,[0,4,-9.07],[2*Math.sin(a),4+2*Math.cos(a),-9.07],.11))
 })
}

// Leave the centre line open through the middle of each display.
function exhibit(s,id,accent){
 const dais=s.at(0,-6)
 dais.disk(0,0,2.22,.44)
 dais.draw(k=>{
   k.lathe('timber',accent,0,.08,0,[[2.25,0],[2.25,.16],[2.11,.17],[2.11,.39],[0,.39]],28)
   k.lathe('metal',brass,0,.16,0,[[2.26,0],[2.26,.07]],28)
   k.at(0,.47,0,0,()=>{
     switch(id){
       case 'skypiea':
         k.lathe('metal',brass,0,1.52,0,[[1.61,0],[1.52,.25],[1.24,.46],[1.14,2.12],[.66,2.56],[0,2.7]],20)
         k.lathe('metal',0xb48541,0,1.52,0,[[1.5,0],[1.12,1.64],[0,1.66]],18,{inside:true})
         k.box('metal',brass,0,4.18,0,.19,2.79,.19)
         orb(k,'metal',brass,0,1.34,0,.36)
         break
       case 'wano':
         k.lathe('tile',0x2b715e,0,0,0,[[.73,0],[1.04,.79],[.73,1.22],[.82,1.32],[0,1.32]],16)
         circle(7,(a,i)=>{
           const x=1.42*Math.sin(a),y=2.72+1.17*Math.cos(i*3.34),z=1.23*Math.cos(a)
           beam(k,'timber',timber,[0,1,0],[x,y,z],.15)
           for(let j=-1;j<=1;j++)orb(k,'plain',j===0?0xf78292:0xffbaca,x+j*.45,y+.2*j,z,.55,.43)
         })
         break
       case 'marineford':
         k.box('timber',timber,0,0,0,1.8,.85,1.1)
         k.box('timber',0xa46038,0,.81,0,3.4,.26,1.77)
         k.box('cloth',ivory,0,1.07,0,3,.03,1.36)
         k.at(0,1.29,0,PI/2,()=>{
           k.box('timber',accent,0,0,0,.7,.41,2.54)
           for(const z of [-.65,.65]){
             k.box('timber',timber,0,.4,z,.08,2.66,.08)
             for(const y of [1.15,2.14])k.box('cloth',ivory,0,y,z,1.4,.8,.047)
           }
         })
         break
       case 'whole-cake':
         for(let i=0;i<3;i++){
           const r=1.57-.34*i,y=i*.91
           k.lathe('plaster',i%2?0xc94462:0xf29e74,0,y,0,[[r,0],[r,.9],[0,.9]],20)
           circle(16,a=>orb(k,'plain',ivory,r*Math.sin(a),y+.81,r*Math.cos(a),.17,.23,6))
         }
         orb(k,'plain',0xbc1c42,0,3,0,.47)
         break
       case 'dressrosa':
         k.lathe('metal',brass,0,0,0,[[.95,0],[.95,.3],[.34,.69],[.21,1.17],[.68,1.39],[1.22,2.71],[1.27,2.9],[1.11,2.92],[.5,1.63],[0,1.6]],22)
         for(const d of sides)k.at(1.16*d,2,0,0,()=>ring(k,'metal',brass,0,0,0,.67,.11),PI/2)
         break
       case 'egghead':
         orb(k,'daylight',0x2ca6de,0,2.5,0,.86)
         circle(3,a=>k.at(0,2.5,0,a,()=>k.lathe('metal',brass,0,0,0,[[1.83,0],[1.91,0],[1.91,.09],[1.83,.09],[1.83,0]],32),1.22))
         break
       case 'sabaody':
         circle(12,a=>k.at(0,0,0,a,()=>orb(k,'plain',0xc0e9d4,0,.66,1.06,.44,1.36,8),.72))
         orb(k,'glass',0xf7fafa,0,1.72,0,.89)
         break
     }
   })
 },110)
 dais.disk(0,0,1.52,id==='skypiea'?7.5:4.31,.33)
 dais.lamp(0,.47,0,id==='egghead'?0x6beaff:0xffcf7d,3)
}

function interior(k,id,accent){
 switch(id){
   case 'wano':
     for(const d of sides){
       for(let j=0;j<4;j++){
         const x=d*(j*1.34+2.91)
         k.box('plain',0xffdb91,x,.08,-8.86,1.31,5.83,.21)
         k.box('timber',timber,x+.64,0,-8.69,.11,5.95,.16)
         for(let n=0;n<5;n++)k.box('timber',timber,x,n*1.37,-8.65,1.35,.083,.07)
       }
       for(let j=-2;j<=2;j++){
         const z=j*3
         k.box('cloth',0xc1b570,d*4.47,.08,z,4.27,.04,2.88)
         k.box('cloth',timber,d*2.42,.12,z,.14,.02,2.91)
       }
       for(const z of [-8,-4,0,4,8]){
         beam(k,'timber',0x5d2219,[d*7,5.75,z],[d*4.23,7.52,z],.33)
         k.box('timber',accent,d*4,6.92,z,6,.32,.35)
       }
     }
     for(let m=-3;m<=3;m++){
       k.box('metal',brass,m*1.93,5.95,-6,.07,1.5,.07)
       orb(k,'glass',0xff552c,m*1.93,5.67,-6,.46,.73)
     }
     break
   case 'dressrosa':
     for(const z of [-6,0,6]){
       arch(k,0,1.08,z,6.51,.44,.57,0xd89952,24)
       arch(k,0,1.08,z+.33,6.71,.11,.21,ivory,24)
     }
     for(const d of sides)for(let j=0;j<4;j++){
       const x=d*(2.31+j*1.68)
       k.box('brick',0x964634,x,.08,-8.93,1.65,5.3,.67)
       k.box('glass',0x345e95,x,1.33,-8.56,1.22,3.44,.12)
       arch(k,x,4.78,-8.48,.63,.13,.17,brass,9)
     }
     for(let j=0;j<7;j++)ring(k,'paving',j%2?ivory:accent,0,.09,0,j+.83,.97)
     break
   case 'whole-cake':
     for(let i=-8;i<=8;i++){
       k.box('plain',i%2?0xf293ac:0xffedda,i,0,-9.1,.96,7.54,.42)
       orb(k,'plain',ivory,i,6.9,-8.62,.64,1.22+.46*Math.sin(i*6))
     }
     for(const z of [-6,-1,4])for(let i=-6;i<=6;i++)orb(k,'plain',i%2?0xfebabe:ivory,i,7.18,z,.82,.85+Math.cos(i)*.37,7)
     for(let i=-6;i<=6;i++)for(let j=-8;j<=8;j++)if((i+j)%2)k.box('paving',0xffb8c8,i,.073,j,.98,.012,.98)
     break
   case 'skypiea':
     for(let i=-8;i<=8;i++){
       const h=4+2.47*Math.cos(i*.69)
       k.lathe('metal',brass,i,0,-8.51,[[.29,0],[.33,h-.44],[.46,h],[.39,h],[.2,h-.2]],9)
       orb(k,'plain',0xe9f3ff,i,.42,-8.02,1.07,1.23+.55*Math.sin(i))
     }
     for(let i=0;i<4;i++)k.lathe('metal',brass,0,5.8+.39*i,0,[[2+i,0],[2+i,.18],[2.27+i,.18],[2.27+i,0],[2+i,0]],32)
     break
   case 'marineford':
     for(const d of sides){
       for(let j=-2;j<=2;j++){
         const x=d*(4.72+j*.62)
         k.box('timber',timber,x,0,-8.8,.12,6.55,.12)
         k.box('cloth',j%2?ivory:0x24477b,x,2,-8.76,.56,4,.11)
       }
       for(const z of [-6,0,6])beam(k,'metal',0x344059,[d*7,3.65,z],[d*2.8,7.52,z],.48)
     }
     break
   case 'egghead':
     k.box('metal',0x162535,0,.074,0,20,.013,18)
     for(let i=-9;i<=9;i++){
       k.box('daylight',0x3273ac,i,.09,0,.018,.01,18)
       k.box('daylight',0x3273ac,0,.09,i,20,.01,.018)
       k.box('metal',0x1f3856,i,0,-9,.97,7.5,.6)
       for(let j=0;j<6;j++)k.box('daylight',j===3?0xff9844:0x3ce0f2,i,.69+j,-8.65,.78,.08+.27*Math.sin(i+j)**2,.08)
     }
     for(const z of [-6,0,6])for(const d of sides){
       beam(k,'metal',0x344c63,[d*7,3.4,z],[d*3.64,7.52,z],.61)
       beam(k,'daylight',0x4cddfe,[d*7,3.4,z+.34],[d*3.64,7.52,z+.34],.11)
     }
     break
   case 'sabaody':
     for(const d of sides)for(let j=0;j<5;j++){
       const x=d*(j*1.5+1.29),h=4+.82*Math.sin(j*3)
       beam(k,'timber',0x437159,[d*7,0,-8],[x,h,-8.31],.65)
       orb(k,'plain',j%2?0x578750:0x729f48,x,h+1,-8.24,2.11,1.84,8)
       orb(k,'glass',0x9cebee,x,h-.42,-7.27,.41)
     }
     for(let j=-8;j<=8;j++)k.box('timber',0xbe8f59,0,.075,j,19,.034,.97)
     break
 }
}
