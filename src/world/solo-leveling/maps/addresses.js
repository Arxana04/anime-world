import { beam,disc } from '../../province-craft.js'
import { streetTree,hedge } from '../../street-trees.js'
import { random } from '../../../shared/terrain-math.js'
import { solid } from './plan.js'

const sides=[-1,1],base={base:true},silver=0xa9b8be, steel=0x303e4a, white=0xe4e8e4,
  ink=0x131d2a, emerald=0x17665f, gold=0xd7a45d, amber=0xffae4d,
  red=0xd82937,brick=0x985745, denim=0x526680
const {PI,cos,sin}=Math
const materials=[silver,white,gold,brick,0xdfcfba,0x719488]

// Separate collision registration from deferred draws, so a second visit
// never adds more entries to the district's spatial index.
export function forecourt(x,z,i,h){

 const part=(a,b,w,d,t,bottom)=>solid(x+a,z+b,w,d,t,bottom)
 for(const s of sides){
   if(i!==3)part(s*6,14.28,1.76,.59,4.26)
   else part(s*4.92,15.47,3.47,.61,4.26,2.93)
   const depth=i===3?1.96:1.71
   part(10.7*s,15.35,i===3?6.5:6.34,depth,i===3?1.35:.83)
   if(i!==3&&i!==5)part(12.06*s,15.35,.257,.257,.485+(4.86+i*.35)*.65)
   if(i===3)part(10.7*s,15.35,6.8,2.29,3.79,3.15)
   if(i===4)for(let j=0;j<10;j++){
      const y=5+j*3.26
      part(9.24*s,14.72,12.92,1.47,y+.17,y)
      part(9.24*s,15.38,12.92,.083,y+1.22,y+.17)
   }
   if(i===0)for(let j=0;j<7;j++){
      const dz=2.19-.04*j*j
      part((j+.5)*s,14+.5*dz,1,dz,h,5)
   }
 }
 if(i===1)for(let j=-9;j<9;j++){
    const depth=.337+2.391*Math.cos((j+.5)*.164)
    part((j+.5)*1.26,14+depth*.5,1.26,depth,5.552,4.291)
 }
 if(i===3){
    part(0,14.57,14.75,1.119,10.35,4.69)
    for(const s of sides)part(10.675*s,14.19,10.65,.41,10.14)
 }
 if(i===2)part(0,14.44,5.43,1.058,h,4.69)
}

function forecourtBed(k,s,i){
 const x=10.7*s, z=15.35
 const rand=random(87+i*78+s)
 k.box('ashlar',i===2?steel:silver,x,0,z,6.34,.438,1.71)
 k.box('plain',0x2f2628,x,.438,z,6.08,.064,1.53)
 hedge(k,rand,x,z,5.96,1.27,.51,.54)
 if(i!==5)streetTree(k,rand,x+s*1.36,.485,z,4.86+i*.35,i===4?[0x552b27,0x873624,0xb13f21,0xe6753e,0xffb953]:undefined)
 for(let j=-2;j<=2;j++)k.box('metal',steel,x+j*1.178,.036,z+.871,.754,.157,.051)
 k.box('daylight',i===2?gold:0xeac895,x,.287,z+.873,6.27,.047,.046)
}

function glassRibbon(k,w,d,y,trim,split=0) {
 for(let j=0;j<4;j++)k.at(0,0,0,j*PI/2,()=>{
    const width=j%2?d:w, depth=(j%2?w:d)*.5
    k.box('plaster',trim,0,y,depth+.143,width,.756,.373,base)
    k.box('metal',steel,0,y+.715,depth+.139,width,.108,.476,base)
    if(split)for(const s of sides)k.box('metal',split,s*(width/2-.35),y+.81,depth+.087,.481,2.187,.251)
 })
}

function association(k,h){
 // A bow of blue glass is supported by a semicircle of slender steel fins.
 const point=(a,y,scale=1)=>[8.19*sin(a),y,12.2+4*cos(a)*scale]
 for(let i=-8;i<8;i++){
   const a=i*.131, b=a+.131
   k.face('glass',0x416b91,[point(a,5),point(b,5),point(b,h-.13),point(a,h-.13)])
   k.face('metal',0x9eabb9,[[0,h-.13,12.2],point(a,h-.13),point(b,h-.13)])
   const [x,,z]=point(a,0)
   k.box('metal',i%2?steel:silver,x,5,z+.048,i%2?.089:.17,h-4.8,.157,base)
   for(const y of [5.2,9.1,10.1,23.08,40.97,h-.71])beam(k,'metal',silver,point(a,y,1.036),point(b,y,1.036),.23,.223)
 }
 for(const s of sides){
    for(let i=0;i<6;i++){
       const x=s*(7.258+i*1.494)
       k.box('plaster',i===0||i===5?white:silver,x,4.77,14.23,.489,h-4.43,.76,base)
       k.box('metal',steel,x-.097,5.319,14.624,.08,h-5.3,.042)
    }
    for(const y of [12.09,22.45,36.97,48.46,h-1.46]){
       k.box('metal',silver,s*11.424,y,14.114,8.38,.497,.537,base)
       k.box('daylight',0x76ccff,s*11.424,y+.09,14.394,8.38,.076,.074)
    }
    // Carried over the side elevation, visible from the evacuation road.
    k.at(s*16,0,0,s*PI/2,()=>{
       for(let n=-5;n<=5;n++)k.box('plaster',0x8396a6,n*2.52,4.921,.128,.29,h-4.51,.417)
       for(const y of [7.21,10.18,27.88,45.49,h-1.6])k.box('metal',steel,0,y,.153,28,.41,.51)
    })
 }
 disc(k,'plain',0x243446,0,9.37,16.45,2.185,.156,48)
 disc(k,'plain',0xb9955b,0,9.37,16.615,2.066,.05,48)
 disc(k,'plain',0x263852,0,9.37,16.678,1.926,.066,48)
 for(const s of sides){
   for(let j=0;j<5;j++)beam(k,'metal',gold,[.539*s,9.117+j*.193,16.781],
       [s*(1.494-j*.161),9.53+j*.236,16.781],.139,.117)
   beam(k,'daylight',0xffd990,[0,7.79,16.82],[s*.68,9.91,16.82],.11)
 }
 k.box('metal',ink,0,4.67,16.27,11.987,1.814,.45,base)
 k.sign(0,5.611,16.52,11.783,1.674,'한 국   헌 터   협 회','HUNTERS   ASSOCIATION',gold,0,'bronze')
}

function clinic(k,h){
 // Segment the glass arc so each mullion and radial support follows the
 // canopy instead of aligning to the building grid.
 const pos=(i,y)=>[i*1.26,y,14.337+2.391*Math.cos(i*.164)]
 for(let i=-9;i<9;i++){
   const a=pos(i,4.346),b=pos(i+1,4.346)
   k.face('metal',0x708d96,[a,b,pos(i+1,5.539),pos(i,5.539)])
   for(const y of [4.321,4.926,5.512])beam(k,'metal',silver,pos(i,y),pos(i+1,y),.089)
   beam(k,'metal',white,a,pos(i,5.539),.063)
   k.face('plain',silver,[[a[0],4.293,14.149],[b[0],4.293,14.149],b,a])
   k.face('plain',white,[[a[0],5.552,14.132],pos(i,5.552),pos(i+1,5.552),[b[0],5.552,14.132]])
 }

 const teal=0x348981
 for(let y=5;y<h-1;y+=3)glassRibbon(k,32,28,y,white,teal)
 for(const s of sides){
   k.box('plain',white,s*8.41,4.86,14.297,1.074,h-4.38,.839,base)
   k.box('metal',teal,s*8.41,5.87,14.74,.28,h-5.99,.087)
   k.box('metal',white,s*6,.026,14.367,1.682,4.194,.427)
   k.box('daylight',red,s*6,1.35,14.64,.465,1.38,.13)
   k.box('daylight',red,s*6,1.811,14.65,1.393,.445,.142)
 }
 k.box('plain',white,0,5.017,14.252,5.281,10.321,.762,base)
 for (const [w,h] of [[3.87,1.173],[1.173,3.87]])k.box('daylight',0xd92837,0,10.883-h/2,14.727,w,h,.233)
 k.sign(0,6.294,14.665,5.246,1.739,'서울 종합병원','SEOUL   GENERAL',teal,0,'clinic')
 k.box('metal',red,0,4.234,16.793,7.56,.948,.212,base)
 k.sign(0,4.702,16.921,7.354,.856,'응 급 의 료 센 터','EMERGENCY    24 H',white,0,'red')
 for(const s of sides){
    k.box('plain',teal,s*9.78,h-.12,7.22,10.99,1.39,3.47)
    k.sign(s*9.78,h+.56,8.99,9.771,1.13,'서울 종합병원','',white,0,'metro')
 }
}

function guild(k,h){
 for(const s of sides){
   for(let j=0;j<6;j++){
     const x=s*(3.127+j*2.42)
     k.box('metal',0x4c4942,x,4.71,14.217,.557,h-4.43,.641,base)
     k.box('metal',gold,x,4.711,14.589,.131,h-4.49,.161,base)
   }
   for(const y of [7.787,12.062,24.034,39.03,h-.74])k.box('metal',gold,s*9.29,y,14.498,13.514,.15,.158)
   k.box('metal',ink,s*6,.027,14.24,1.738,4.232,.64)
   for(let n=-2;n<=2;n++)k.box('metal',gold,s*6+.29*n,.118,14.576,.108,4.11,.055)
 }
 k.box('ashlar',0x28272a,0,4.693,14.441,5.43,h-4.725,1.058,base)
 for(const s of sides)for(const [y,w] of [[12.436,1.73],[11.35,1.427],[10.317,.984]]){
   beam(k,'daylight',amber,[0,y-2.119,15.063],[s*w,y,15.063],.192)
 }
 k.box('metal',gold,0,5.872,15.08,8.325,1.675,.23)
 k.sign(0,6.631,15.208,8.12,1.451,'헌 터 스   길 드','HUNTERS    /    GUILD',gold,0,'bronze')
 for(let j=0;j<4;j++)k.box('metal',gold,0,14.21+j*.301,15.045,3.492-j*.433,.126,.149)
}


function market(k){
 const names=[['떡볶이','TTEOKBOKKI'],['만두','MANDU'],['수산','SEAFOOD'],['과일','FRUIT']]
 const tile=[0x944345,0x98612c,0x325f77,0x396644]
 for(const s of sides){
   k.box('brick',brick,s*10.675,0,14.19,10.65,10.14,.41)
   k.box('metal',steel,s*10.675,0,14.419,9.333,5.16,.072)
   k.box('plaster',0x965636,s*10.675,9.73,14.38,10.65,.427,.67,base)
   for(const y of [5.36,8.91])k.box('plaster',white,s*10.675,y,14.38,10.65,.152,.33)
   k.box('metal',ink,s*5.48,0,14.61,.363,10.18,.81)
   k.box('daylight',amber,s*5.478,.532,15.054,.066,8.35,.123)
   for(let j=0;j<2;j++){
     const x=s*(8.995+j*3.394),index=(s===1?0:2)+j
     k.box('timber',tile[index],x,0,15.35,3.208,.898,1.908)
     k.box('timber',0xc58852,x,.84,15.35,3.268,.143,1.982)
     for(let n=-2;n<=2;n++)k.box('cloth',n%2?tile[index]:0xebddc7,x+n*.652,3.019,15.41,.656,.154,2.339,{base:true,rx:.215})
     k.box('metal',tile[index],x,2.568,16.481,3.308,.452,.093,base)
     k.sign(x,2.806,16.559,3.209,.411,...names[index],tile[index],0,['red','bronze','blue','mint'][index])
     for(let n=-2;n<=2;n++) {
       const u=x+n*.574
       k.box('timber',0x674435,u,.983,15.748,.533,.143,1.146)
       for(let a=-1;a<=1;a++)k.lathe('plain',[0xd45336,0xe6d1b2,0x5c9085,0xeb9b39][index],
         u,1.088,15.742+.332*a,[[.157,0],[.185,.094],[.085,.226],[0,.257]],6)
     }
     k.box('daylight',0xffb356,x,2.846,15.53,2.58,.043,.177,base)
     for(const end of sides)k.box('metal',silver,x+1.539*end,.976,15.164,.053,2.256,.093)
   }
   k.sign(s*10.671,7.021,14.433,7.689,1.548,s<0?'한 국 음 식':'생 선 ・ 채 소',s<0?'FOOD    ARCADE':'FRESH    MARKET',amber,0,s<0?'bronze':'red')
 }
 k.box('brick',0x995839,0,5.239,14.263,11.12,4.83,.813,base)
 const edge=(i,z)=>[i*.65,5.762+3.79*Math.sqrt(1-(i/8)**2),z]
 for(let i=-8;i<8;i++){
   const a=edge(i,14.776),b=edge(i+1,14.776)
   k.face('metal',0x2e392f,[[0,5.386,14.776],b,a])
   beam(k,'metal',gold,a,b,.334)
   beam(k,'daylight',amber,edge(i,14.97),edge(i+1,14.97),.081)
   k.box('metal',silver,a[0],5.565,14.824,.051,a[1]-5.55,.067)
 }
 k.box('metal',emerald,0,6.709,14.975,7.17,1.354,.234)
 k.sign(0,7.399,15.105,6.989,1.208,'한 강 야 시 장','RIVER    NIGHT    MARKET',white,0,'mint')
 for(let i=-6;i<=6;i++){
   const z=15.48,y=3.13+.171*Math.abs(i)
   k.box('metal',ink,i*.784,y,z,.027,4.32-y,.029)
   k.lathe('daylight',i%2?0xfa6922:0xffbb45,i*.784,y-.27,z,
     [[.146,0],[.232,.124],[.232,.459],[.166,.573],[0,.603]],9)
   for(const a of [-.26,.298])k.box('metal',ink,i*.784,y+a,z,.225,.059,.228,base)
 }
}

function apartments(k,h) {
 const rand=random(7017)
 for(const s of sides){
   k.box('brick',brick,s*9.01,0,14.086,13.987,4.995,.282)
   for(let j=0;j<4;j++){
     k.box('metal',steel,s*(4.25+2.81*j),1.371,14.27,2.348,1.774,.141)
     k.box('metal',silver,s*(4.25+2.81*j),1.372,14.389,.074,1.82,.131)
   }
   for(let j=0;j<10;j++){
     const y=5+j*3.26
     k.box('plaster',0xe1d6c6,s*9.24,y,14.72,12.92,.17,1.47,base)
     k.box('plaster',silver,s*9.24,y+.156,15.38,12.92,.525,.129,base)
     k.box('metal',0x89877c,s*9.24,y+1.17,15.381,12.92,.049,.083)
     for(let n=-13;n<=13;n++)k.box('metal',white,s*9.24+n*.486,y+.629,15.38,.037,.566,.044)
     for(let i=0;i<4;i++){
       const x=s*(4.304+i*3.22)
       k.box('plaster',0xb8bdaf,x-s*1.51,y+.17,14.678,.136,3.099,1.292)
       k.box('plain',0x26374d,x,y+.19,14.047,2.976,2.797,.132)
       const c=rand()>.53
       k.box(c?'daylight':'metal',c?0xdab281:0x4f7185,x,y+.256,14.128,2.782,2.534,.071)
       k.box('metal',silver,x,y+.216,14.197,.076,2.579,.056)
       if((i+j)%3===1){
         k.box('metal',white,x-.79,y+.416,14.516,.887,.731,.46,base)
         for(let a=0;a<5;a++)k.box('metal',steel,x-.79,y+.54+a*.116,14.769,.661,.036,.034)
       }
       if((i+j)%5===2){
          k.box('metal',silver,x,y+2.464,14.706,3.136,.053,.053)
          for(let p=0;p<3;p++)k.box('cloth',[0x91acbb,0xedd5c3,0x6c7888][p],x-.868+p*.784,y+1.546,14.706,.646,.937,.061)
       }
     }
   }
 }
 k.box('plaster',0xcfbbab,0,4.91,14.316,5.386,h-4.53,.784,base)
 for(let i=0;i<10;i++)k.box('metal',steel,0,5.426+i*3.26,14.726,1.637,1.576,.086)
 k.box('plain',0xcac3ac,0,8.087,14.795,4.844,3.412,.167)
 k.sign(0,9.744,14.888,4.606,2.222,'101','',emerald,0,'ivory')
 k.sign(0,5.204,14.883,5.316,1.22,'한 강 아 파 트','RIVERSIDE   /   101',emerald,0,'mint')

}

function station(k){
 k.box('plaster',0xc6cecc,0,4.994,14.238,31.97,3.184,.689,base)
 k.box('metal',emerald,0,7.828,14.63,32.046,.51,.162,base)
 for(let i=-6;i<=6;i++) {
    const x=i*2.483
    k.box('metal',silver,x,8,14.197,.232,8.927,.461,base)
    k.box('metal',ink,x,4.86,14.58,.067,2.908,.044)
    k.box('metal',steel,x,14.711,14.428,2.449,.291,.666,base)
 }
 k.box('metal',emerald,0,4.249,16.704,14.115,1.24,.415,base)
 k.sign(0,4.93,16.935,7.991,1.146,'합   정   역','H A P J E O N G     S T A T I O N',white,0,'subway')
 for(const s of sides){
   k.box('metal',emerald,s*6,0,14.283,1.76,4.26,.59)
   k.sign(s*6,2.72,14.592,1.35,1.316,'2','',white,0,'metro')
   k.sign(s*6,1.531,14.596,1.635,.594,'합정','HAPJEONG',white,0,'subway')
   k.sign(s*5.351,4.931,16.943,2.611,1.123,s===1?'2 ↗':'↖ 6',s===1?'LINE  2':'LINE  6',emerald,0,s===1?'metro':'bronze')
 }
}

export function address(k,i,h,name,accent) {
 if(i!==3){
   k.box('glass',[0x50769a,0x7095a4,0x454c60,0,0x768687,0x60818e][i],0,5,0,32,h-5,28,base)
   for(const s of sides){
      for(const edge of sides)k.box('metal',materials[i],15.929*s,4.835,13.822*edge,.423,h-4.751,.712)
      if (i!==0) for(let n=-3;n<=3;n++) {
        k.box('metal',i===1||i===4?materials[i]:steel,16.074*s,5,3.662*n,.233,h-4.87,.145)
        if (i===2 || i===5) k.box('daylight',i===2?gold:emerald,s*16.201,5,3.662*n,.04,h-5,.052)
      }
      k.box('metal',steel,0,4.793,13.899*s,32,.316,.594,base)
   }
   k.sign(0,h-2.17,-14.138,10.219,2.233,...name,accent,PI,i===1?'clinic':'ink')
 }else k.box('metal',steel,0,5,0,32,.24,28,base)
 // The floor plate stays at the original 4.26 m clearance.
 k.box('metal',i===1?white:i===5?emerald:steel,0,4.26,15.2,14,.42,3,base)
 for(let j=-4;j<=4;j++)k.box('daylight',i===2||i===3?amber:white,j*1.44,4.242,15.574,.339,.036,.639,base)
 for(const s of sides){
    k.box('metal',materials[i],s*2.055,.04,14.06,.21,4.19,.413)
    if(i!==3&&i!==4){
      for(let j=0;j<5;j++){
        const x=s*(3.43+j*2.766)
        k.box('metal',i===1?0x617f88:denim,x,.434,14.016,2.627,3.679,.071)
        for(const dy of [.61,2.773])k.box('metal',materials[i],x,dy,14.065,2.641,.072,.093)
        k.box('metal',materials[i],x,1.173,14.074,.062,1.624,.096)
        k.box('daylight',accent,x,3.281,14.092,2.413,i===2?.084:.053,.051)
      }
      k.box('metal',silver,s*9,.129,14.072,13.778,.181,.11)
      k.sign(s*3.728,1.77,14.208,2.27,.976,...[
        ['접수','REGISTRATION'],['응급실','24 HOURS'],['임무','MISSIONS'],[],[],['매표소','TICKETS']
      ][i],accent,0,['enamel','clinic','bronze','','','subway'][i])
    }
    if(i!==3)forecourtBed(k,s,i)
    if(i!==1)for(let j=0;j<5;j++)k.box('timber',0x71472f,s*15.39,.1,j*5-10,.22,4.51,.39)
 }
 k.box('paving',i===2?0x5e5551:0x88939b,0,.004,15.241,4.17,.021,2.419)
 for(let j=-8;j<=8;j++)k.box('metal',silver,j*.235,.025,15.238,.032,.013,2.227)
 ;[association,clinic,guild,market,apartments,station][i](k,h)
}

