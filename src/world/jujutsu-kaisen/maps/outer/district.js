import {ink,steel,enamel,gold,red,oak,base} from '../fitout.js'
const {PI,sin,cos}=Math
const labels=['KASUMI','EAST EXIT','TICKET HALL','STEREO','NIGHT SCHOOL','NORTH GATE']
const flags=['KIRI','YORU','AOBA','NAGI','SORA','TORI']
const navy=0x102c43

export function cladding(s,w,d,h,n,tint){
 // The ends of the corner blocks face the square. Keep the window reveals
 // and infill panels at distinct depths on all four approaches.
 const grid=n%3===0?enamel:navy
 s.draw(k=>{
   for(const f of [-1,1])k.at(f*w/2,0,0,f*PI/2,()=>{
     for(let i=-3;i<=3;i++){
       k.box('metal',grid,i*d/7,0,.16,.195,h+.16,.39)
     }
     for(let i=2;i<h-2;i+=3.81)k.box('plain',grid,0,i,.12,d,.48,.22)
     const x=f*(d*.5-2.25)
     k.box('metal',navy,x,0,.4,3.47,h*.78,.78)
     k.box('plain',tint,x,4,.85,3.19,13.6,.18)
     for(let i=0;i<4;i++)k.sign(x,15.8-i*3.23,.96,2.98,2.88,flags[n%6][i],'',tint)
     const ad=-f*1.72
     k.box('metal',ink,ad,7,.47,10,6,.36,base)
     k.box('daylight',tint,ad,7.26,.68,9.7,5.5,.12)
     k.sign(ad,10.2,.77,9.1,2.68,labels[n%6],'CITY   /   06',tint)
     for(let i=0;i<5;i++)k.box('plain',enamel,ad-3.8+i*1.9,7.49,.76,1.36,.38,.06)
     k.box('plain',tint,0,3.83,.48,d,.27,1.09,base)
   })
   for(let i=-3;i<=3;i++)k.box('metal',grid,i*w/7,4,d/2+.185,.17,h-3.94,.16)
   for(let i=0;i<3;i++){
     const y=10.4+i*5.9
     if(y+4>h)break
     k.box('metal',navy,-w*.26,y,d/2+.34,6.4,3.15,.56,base)
     k.sign(-w*.26,y+1.53,d/2+.64,6.22,2.05,labels[(n+i)%6],'',tint)
     k.box('daylight',tint,-w*.26,y+.14,d/2+.66,6.2,.19,.05)
   }
   if(n%2===0){
     for(const f of [-1,1])k.box('metal',steel,f*2,h+3,0,.14,5,.14)
     k.box('plain',tint,0,h+5,0,11,3.54,.35,base)
     k.sign(0,h+6.72,.19,10.4,2.82,flags[n%6],'',tint)
   }else{
     k.box('metal',steel,0,h+3,0,.19,10,.19)
     for(let i=0;i<5;i++)k.box('plain',red,0,h+4+i*2,0,.215,.89,.215)
     k.box('daylight',red,0,h+13,0,.33,.44,.33)
   }
 })
}

function stand(k,f,j){
 const x=f*5.43,z=j*1.36-1
 k.box('timber',0x542827,x,1.1,z,.79,.22,1.28)
 for(let i=0;i<4;i++){
   const c=[0xbc3221,0xfca431,0x92b87a,0xffdf92][(j+4)%4]
   k.lathe('plain',c,x,1.32,z+(i-1.5)*.29,[[.11,0],[.15,.11],[.05,.21],[0,.21]],6)
 }
}
export function stalls(s){
 for(const f of [-1,1]){
   s.draw(k=>{
     for(let j=-3;j<=3;j++){
       stand(k,f,j)
       const z=j*1.91
       k.box('timber',0x592615,f*6.11,0,z,.18,5.92,.18)
       k.box('timber',oak,f*5.83,3.82,z,3,.21,.15,{rz:f*.16,base:true})
       k.box('cloth',j%2===0?0xa53227:navy,f*4.81,2.76,z,.07,.94,1.85,base)
       k.sign(f*4.76,3.25,z,1.54,.51,j%2?'NOODLES':'MARKET','',gold,-f*PI/2)
       k.box('metal',ink,f*3.61,3.77,z,.049,2.23,.049)
       k.lathe('daylight',j%2?0xff622e:0xffb74b,f*3.61,3.06,z,[[.17,0],[.36,.19],[.36,.72],[.18,.95]],10)
       k.lathe('glass',0xee973c,f*3.61,3.06,z,[[.368,.28],[.368,.64]],10)
       for(const y of [3.03,3.98])k.box('metal',navy,f*3.61,y,z,.4,.092,.4,base)
       k.box('timber',0x47271e,f*5,0,z*.68-1,.11,1.08,.073)
     }
     for(let i=0;i<3;i++)k.box('timber',0x502420,f*6.14,4.01+i*.21,-.1,3-i*.6,.21,13.38,base)
     for(let j=-3;j<=3;j++){
       if(f>0)k.box('timber',oak,0,5.72,j*2,8,.22,.18,base)
       if(f>0)k.box('timber',0x482619,0,5.54,j*2,7,.19,.13,base)
     }
     k.box('plain',f<0?red:navy,2.41*f,3.8,f*7.57,3.3,1.32,.18,base)
     k.box('metal',ink,2.41*f,5.11,f*7.57,.09,.94,.09)
     k.sign(2.41*f,4.45,f*7.69,3.12,.94,'TEA  /  RICE','',gold,f>0?0:PI)
   },85)
 }
}

export function markings(s){
 s.draw(k=>{
   for(const f of [-1,1]){
     for(const z of [-90,-76,-48,-30,29,43,56,79,96]){
       const x=f*7.54
       k.lathe('metal',ink,x,.048,z,[[.53,0],[0,0]],12)
       for(let i=-2;i<=2;i++)k.box('plain',steel,x,.049,z+i*.138,.66,.007,.036)
     }
     for(const sign of [-1,1])for(let i=0;i<2;i++){
       k.box('plain',0x343848,f*(3.2+i*1.91),.041,sign*62,.41,.003,74)
     }
     for(const z of [-70,47,78]){
       k.box('plain',enamel,4*f,.047,z,.31,.01,3.32)
       for(const a of [-1,1])k.box('plain',enamel,4*f+.38*a,.049,z-1.48,.31,.01,1.51,{yaw:a*.58})
     }
   }
 },110)
 for(const f of [-1,1]){
   for(const z of [25,52,75,-51]){
     const corner=s.at(9.93*f,z,.135,-f*PI/2)
     corner.block('metal',f===1?red:navy,0,0,0,1.72,2.1,.88)
     corner.draw(k=>{
       k.box('daylight',enamel,0,1,.461,1.58,.92,.04)
       for(let i=-3;i<=3;i++)for(let j=0;j<3;j++)
         k.box('plain',[red,gold,navy,0x247644][(i+j+4)%4],i*.21,1.08+j*.29,.497,.145,.21,.04)
       k.box('metal',ink,0,.32,.45,1.21,.26,.04)
       k.sign(0,.77,.47,1.29,.33,'COLD TEA')
     },65)
   }
 }
}

export function breakage(s){
 for(const f of [-1,1]){
   const origin=f>0?1.9:-4.5
   s.draw(k=>{
     for(let i=0;i<4;i++){
       const y=4.39+i*4
       // Pull the missing corners apart with tilted chunks and exposed iron.
       for(let j=0;j<8;j++)k.box('rubble',j%2===0?0x615965:0x918474,origin+sin(j*13)*1.6,y-.61,5.88+cos(j*9)*.38,.67,.71,.78,{rz:j*.43,rx:.33,base:true})
       k.box('metal',0x70352d,origin,y,5.55,.33,3.77,.28,{rz:f*.61,rx:.25,base:true})
       k.box('metal',0x59444a,origin,y+1.29,5.49,4.17,.17,.18,{rz:f*.41,rx:.22,base:true})
     }
   })
 }
 for(let i=0;i<54;i++){
   const x=sin(i*43)*6.37,z=7+i%9+.68*cos(i),r=.23+(i%7)*.096
   const h=r*(.37+.27*cos(i))
   s.draw(k=>k.box('rubble',i%3?51*0x010101:0x938889,x,.07,z,r,h,r*.87,{yaw:i,rz:.26,rx:-.27}),85)
   if(r>.52)s.disk(x,z,r*.51,h+.2)
 }
 s.draw(k=>{
   k.box('metal',red,-1.12,1.91,6.83,6.82,1.73,.32,{rz:-.35,base:true})
   k.at(-1.39,2.73,7.01,0,()=>k.sign(0,0,0,6.43,1.38,'PLAZA 7'),0,-.35)
   k.box('metal',ink,-4.14,.07,6.84,.3,4.59,.33,{rz:-.23})
 })
 s.hit(-1.3,6.83,6.65,.35,3,.57)
}
