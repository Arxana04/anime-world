import { beam,disc } from '../../province-craft.js'
import { base, sides, ink, white, plaster, bronze, iron, amber, sash, planting, clockFace, compressor } from './street-detail.js'
const teal=0x386659, red=0xb32423, oxblood=0x58282b, cream=0xefd495

function blade(k,x,z,y,text,width,color,style,vertical=false){
 const size=width*.94
 k.box('metal',color,x,y,z,width,size*text.length+.27,width*.51,base)
 for(let j=0;j<text.length;j++)k.sign(x,y+size*(text.length-j-.5)+.131,z+width*.256,
   width*.928,size*.984,text[j],'',color,0,style)
 if(vertical)for(const s of sides)
   k.box('daylight',0xff5c33,x+s*width*.513,y+.14,z,.069,size*text.length,.09)
}

function school(k,f,n,h) {
 // Classroom ribbons wrap a clock tower. Glazing sits behind the blue-green
 // balcony edge, with individual projected louvres above the south windows.
 for(const s of sides){
   for(let i=0;i<4;i++)sash(k,s*(4.25+i*2.93),.93,f+.19,2.45,1.89,teal,i===0?0xd7cfad:0,3)
   k.box('plaster',0xe1d6bc,s*2.58,.053,f+.43,.98,h-.053,.87,base)
   for(let j=0;j<n;j++) {
     const y=4.5+j*3.25
     for(let i=0;i<4;i++)sash(k,s*(4.51+i*2.93),y+.741,f+.101,2.666,1.867,teal,(i+j)%3===1?0xeed7a1:0,3)
     k.box('plaster',0xe6dacc,s*9.07,y+2.812,f+.38,11.98,.172,1.09,base)
     k.box('metal',teal,s*9.07,y+2.981,f+.901,11.98,.131,.071,base)
   }
   k.box('plaster',0xccbe9e,s*2.303,0,f+1.89,.271,3.25,.268)
   planting(k,s*9.75,f+2.83,5.95,1.74,73+s,6.33)
   const u=s*5.312
   k.box('ashlar',0x99907e,u,0,f+3.061,.76,2.364,.71)
   k.box('ashlar',plaster,u,2.362,f+3.061,.877,.177,.814)
   k.box('metal',bronze,u,.831,f+3.438,.369,1.32,.056)
   for(let i=0;i<4;i++)k.sign(u,1.963-i*.307,f+3.468,.324,.298,(s===1?'第四高校':'学校法人')[i],'',bronze,0,'bronze')
 }
 k.box('plaster',0xd4cbb5,0,4.5,f+.179,4.591,h-1.78,.48,base)
 for(let j=0;j<n;j++)sash(k,0,5.117+j*3.25,f+.399,3.513,2.135,iron,0,5)
 k.box('metal',teal,0,h+2.51,f-.38,5.541,.298,2.78,base)
 k.box('plaster',plaster,0,h-.02,f-1.023,4.62,2.65,2.38)
 clockFace(k,0,h+1.275,f+.456,1.038)
 k.box('metal',teal,0,3.519,f+2.131,4.31,.821,.198,base)
 k.sign(0,3.924,f+2.254,4.217,.747,'第 四 高 校','',teal,0,'ivory')
}

function hospital(k,f,n){
 for(const s of sides) {
   for(let j=0;j<4;j++)sash(k,s*(3.69+2.83*j),.57,f+.228,2.518,2.23,iron,j%2?0:bounce(s),2)
   k.box('tile',0xc6d8d6,s*6.99,0,f+1.72,.489,3.21,.489)
   for(const y of [.172,.6])k.box('plain',red,s*6.99,y,f+1.72,.51,.196,.51)
   k.box('daylight',0xf24838,s*6.99,2.97,f+1.98,.473,.19,.104)
   for(let j=0;j<n;j++){
      const y=4.5+3.25*j
      k.box('plaster',0xe3e9e1,s*8.377,y,f+.061,11.192,.904,.331,base)
      k.box('metal',0x498888,s*8.377,y+.241,f+.249,11.192,.216,.092,base)
      for(let i=0;i<5;i++)sash(k,s*(3.964+i*2.216),y+1.1,f+.044,2.01,1.776,iron,(i+2*j)%4===1?0xc5e3db:0)
   }
   planting(k,s*10.921,f+1.85,4.75,1.63,s+79)
 }
 k.box('tile',0xdfebeb,0,4.421,f+.367,5.546,n*3.25+.094,.765)
 k.box('metal',teal,0,5.03,f+.813,1.768,n*3.25-1.1,.124)
 for(const [w,h] of [[3.484,1.168],[1.168,3.484]])k.box('daylight',red,0,12.22-h*.5,f+.992,w,h,.37)
 k.box('plain',white,0,3.37,f+2.2,14.917,.992,.227,base)
 k.sign(0,3.918,f+2.328,7.662,.881,'中　央　病　院','CENTRAL    MEDICAL    CENTER',teal,0,'clinic')
 for(const s of sides) k.sign(5.581*s,3.9,f+2.331,3.057,.884,'救　急','EMERGENCY',red,0,'red')
 function bounce(s){return s===1?0xcbebdb:0xf8ecd7}
}

// Original geometric poster compositions, individual frames and a busy
// illuminated list of shows. The lights below the marquee are physical bulbs.
function cinema(k,f,w,n) {
 const h=4.5+n*3.25
 k.box('metal',0x232128,0,4.212,f+.191,w,h-4,.512,base)
 for(const s of sides) {
   k.box('metal',bronze,s*(w*.5-.29),0,f+.418,.219,h,.092)
   for(let j=0;j<3;j++){
     k.box('plaster',oxblood,s*(8.015+j*.55),.1,f+.332,.308,h,.582)
     k.box('daylight',0xef3a21,s*(8.015+j*.55),.687,f+.629,.071,h-1.257,.077)
   }
   for(let j=0;j<7;j++)
      k.box('metal',j%3?bronze:ink,s*7,.04+j*.118,f+.265,1.687,.047,.123)
   k.box('metal',ink,s*7,1.012,f+.374,1.87,1.954,.256)
   k.sign(s*7,2.68,f+.519,1.67,.417,'上 映 時 間','',cream,0,'cinema')
   for(let i=0;i<4;i++)k.sign(s*7,2.246-i*.326,f+.529,1.61,.274,['12:30  01','15:00  02','18:15  03','21:40  01'][i],'',cream,0,'ink')
 }
 const colors=[0xc26543,0x416475,0xbda365]
 for(let j=-1;j<=1;j++){
   const x=j*4.79
   k.box('metal',bronze,x,5.699,f+.484,4.511,5.97,.346,base)
   k.box('plain',colors[j+1],x,5.811,f+.676,4.283,5.734,.075)
   disc(k,'plain',j===0?cream:0xea9e68,x-j*.689,9.585,f+.718,1.05,.075)
   for(let v=-6;v<=6;v++){
     const h=1.07+1.89*(.5+.5*Math.sin(25*j+v*41))
     k.box('plain',ink,x+v*.326,5.871,f+.81,.322,h,.051)
     k.box('daylight',amber,x+v*.326,5.87+h*.837,f+.836,.135,.114,.052)
   }
   k.sign(x,6.561,f+.884,4.19,1.23,['夜の街','遠い灯','六月の雨'][j+1],
      ['MIDNIGHT','LAST LIGHT','JUNE RAIN'][j+1],cream,0,'cinema')
 }
 k.box('metal',oxblood,0,3.355,f+2.199,21.319,1.326,.254,base)
 k.sign(0,4.047,f+2.336,11.921,1.124,'夕　暮　劇　場','TWILIGHT    C I N E M A',bronze,0,'cinema')
 for(const s of sides)k.sign(s*8.24,4.063,f+2.336,4.16,.889,s<0?'本 日 上 映':'最 終 上 映',s<0?'NOW PLAYING':'21 : 40',red,0,'red')
 for(let j=-28;j<=28;j++){
   for(const y of [3.351,4.66])k.box('daylight',0xffcc64,j*.367,y,f+2.345,.088,.103,.091)
 }
 blade(k,-10.211,f+1.03,4.766,'映画館',1.943,red,'red',true)
 for(let i=-5;i<=5;i++)k.box('metal',bronze,i*.85,12.192,f+.486,.141,1.726-.237*Math.abs(i),.088)
}

function hotel(k,f,n) {
 for(const s of sides){
   k.box('ashlar',0x614844,s*3.09,.013,f+.394,2.73,3.207,.62)
   for(const x of [s*2.054,s*4.052]){
      k.box('metal',bronze,x,.15,f+.735,.073,2.951,.079)
      k.box('daylight',amber,x,1.231,f+.804,.127,1.025,.143)
   }
   k.box('metal',bronze,s*4.33,0,f+1.73,.193,3.24,.193)
   k.box('metal',ink,s*7.71,.11,f+.347,5.752,3.177,.335)
   for(let j=0;j<4;j++){
     k.box('daylight',0x965438,s*(5.67+j*1.36),.304,f+.517,1.181,2.714,.081)
     for(let v=0;v<3;v++)k.box('timber',oxblood,s*(5.29+j*1.36+v*.381),.236,f+.589,.051,2.837,.057)
   }
   planting(k,s*7.615,f+1.75,4.087,1.756,s+234)
   for(let j=0;j<n;j++){
     for(let i=0;i<3;i++)sash(k,s*(3.057+i*2.874),5.207+3.25*j,f+.107,2.027,1.952,0x804e3f,(i+2*j)%5===1?0xc67a44:0,2)
   }
 }
 k.box('brick',0x623533,0,4.465,f+.258,3.427,n*3.25,.634)
 for(let i=-3;i<=3;i++) k.box('metal',bronze,i*.42,5.1,f+.628,.043,n*3.25-.808,.196)
 blade(k,9.741,f+1.39,5.42,'ホテル八',2.01,red,'ink',true)
 k.box('metal',0x383130,0,3.365,f+2.212,9.436,.942,.221,base)
 k.sign(0,3.836,f+2.336,8.37,.87,'H O T E L     E I G H T','',bronze,0,'bronze')
 for(let j=-10;j<=10;j++)k.box('daylight',amber,j*.424,3.184,f+2.047,.127,.053,.121,base)
}

function station(k,f,n){
 for(let i=-7;i<=7;i++){
   if(Math.abs(i)>1)sash(k,i*1.826,1.168,f+.214,1.645,1.635,teal,0xb6c8b7)
   for(let j=0;j<n;j++)sash(k,i*1.813,5.057+j*3.25,f+.05,1.145,2.12,iron,(i+j)%4===2?0xd1ddb9:0,1)
 }
 k.box('metal',teal,0,3.38,f+2.18,25.579,.96,.282,base)
 k.sign(0,3.889,f+2.336,5.09,.917,'北　口　駅','KITA-GUCHI',teal,0,'ivory')
 clockFace(k,0,6.439,f+.391,1.289)
 for(let i=-15;i<=15;i++)k.box('metal',0x54796c,i*.81,4.288,f+1.19,.142,.121,2.137,base)
}

function depot(k,f,w){
 for(const s of sides){
   for(let j=0;j<5;j++)sash(k,s*(4.36+j*1.98),4.95,f+.091,1.73,1.677,iron,j===1?0x996540:0)
   k.box('metal',0x655e58,6.874*s,8.891,0,14.64,.191,26.834,{base:true,rz:-s*.189})
   beam(k,'metal',iron,[0,10.376,f+.312],[s*w*.51,7.741,f+.312],.196)
   for(let i=0;i<11;i++){
      const x=s*(i+.5)*1.27
      k.box('metal',0x6a6761,x,7.74,f,.176,2.5-i*.235,.183)
   }
   for(let j=0;j<3;j++)compressor(k,s*(6.23+j*2.71),.031,f+.986,1.862)
   k.box('metal',0x9a5834,s*2.291,0,f+.377,.251,3.18,.214)
 }
 for(const s of sides)k.face('plaster',iron,[[-s*w/2,7.75,s*f],[s*w/2,7.75,s*f],[0,10.246,s*f]])
 k.sign(0,3.861,f+.245,4.832,.98,'第 三 倉 庫','DEPOT   /   03',red,0,'ink')
}

export function streetFront(k,block,type,w,f,n) {
 const h=4.95+3.25*n
 if(type!=='warehouse' && type!=='school')block(w*.2,-f*.28,w*.35,f*.58,h+2.01,h)
 for(const s of sides){
   if(type==='school'){
     block(s*2.303,f+1.89,.271,.268,3.25)
     block(s*9.75,f+2.83,5.95,1.74,1.06)
     block(s*5.312,f+3.061,.76,.71,2.539)
   }
   if(type==='hotel'){
     block(s*3.09,f+.39,2.73,.62,3.22)
     block(s*4.33,f+1.73,.193,.193,3.24)
     block(s*7.615,f+1.75,4.087,1.756,1.06)
   }
   if(type==='ward'){
     block(s*6.99,f+1.72,.489,.489,3.21)
     block(s*10.921,f+1.85,4.75,1.63,1.06)
   }
   if(type==='warehouse')for(let j=0;j<3;j++)block(s*(6.23+j*2.71),f+.986,1.862,.43,1.24)
 }
 if(type==='school')block(0,f-1.023,4.62,2.38,h+2.65,h)
 if(type==='warehouse')for(let i=-7;i<=7;i++)block(i*1.84,0,1.84,2*f,10.313-Math.abs(i)*.35,h-.52)
 if(!k)return
 if(type==='ward')hospital(k,f,n)
 if(type==='cinema')cinema(k,f,w,n)
 if(type==='hotel')hotel(k,f,n)
 if(type==='station')station(k,f,n)
 if(type==='warehouse')depot(k,f,w)
 if(type==='school')school(k,f,n,h)
}
