import * as T from 'three/webgpu'
import { base, ink, steel } from '../../jujutsu-kaisen/maps/fitout.js'
import { platform } from './ferry.js'

const pearl=0xe8e1d6, navy=0x153246, trim=0x297089, amber=0xffb969
const panel=(k,c,...a)=>k.box('metal',c,...a,base)
const lamp=(k,c,...a)=>k.box('daylight',c,...a,base)
function waterline(k) {
 // Each seam follows the same cutaway at either bow. The finished deck
 // and the navigation footprint agree, even at the four clipped corners.
 function ring(y,w,d){
   const tip=w-1.71
   const z=d-1.9
   return [[-w,y,-z],[-tip,y,-d],[tip,y,-d],[w,y,-z],[w,y,z],[tip,y,d],[-tip,y,d],[-w,y,z]]
 }
 let below=ring(-3.62,2.16,8.91)
 k.face('metal',ink,below)
 for(const [y,w,d,color] of [
  [-1.61,3.39,10.29,0x842f32],[-1.33,3.48,10.34,navy],
  [-1.17,3.53,10.36,pearl],[-.27,3.72,10.49,trim],
  [-.14,3.8,10.54,ink],[-.03,3.75,10.5,pearl],[platform,3.75,10.5,navy]
 ]){
   const upper=ring(y,w,d)
   for(let i=0;i<8;i++){
    const j=(i+1)%8
    k.face('metal',color,[below[i],upper[i],upper[j],below[j]])
   }
   below=upper
 }
 k.face('timber',0xad7851,below.reverse())
}
export function launch({box,draw}){
 // A broad walk on the port side remains clear all the way to both ends.
 box(.49,0,4.16,13.9,3.26,platform)
 box(.49,0,4.81,14.45,3.48,3.13)
 box(.53,0,1.64,3.5,3.97,3.46)
 box(.53,0,.12,.12,5.55,3.92)
 for(const s of [-1,1]){
  box(-3.63,s*4.95,.11,7.09,1.24,platform)
  box(0,s*10.36,4.05,.13,1.24,platform)
  for(const j of [-1,1])box(2.81*j,9.47*s,2.6,.12,1.24,platform,Math.atan2(j*1.9,s*1.71))
 }
 box(3.63,0,.11,17,1.24,platform)
 draw(k=>{
   waterline(k)
   panel(k,pearl,.49,platform,0,4.17,.78,13.88)
   panel(k,navy,.49,.94,0,4.09,1.91,13.8)
   panel(k,pearl,.49,2.85,0,4.27,.29,14.04)
   panel(k,trim,.49,3.14,0,4.81,.19,14.45)
   panel(k,pearl,.49,3.33,0,4.79,.15,14.42)
   panel(k,navy,.53,3.47,0,1.64,.5,3.5)
   panel(k,steel,.53,3.94,0,.105,1.55,.105)
   panel(k,pearl,.53,4.73,0,1.36,.101,.11)
   lamp(k,0xff3530,.53,5.43,0,.132,.12,.132)
   for(let i=-6;i<=6;i++)panel(k,steel,.53,3.58,i*.24,1.69,.081,.095)
   // The cabin has a warm yellow ceiling line and individual sash mullions.
   for(const s of [-1,1]){
     const x=.49+s*2.09
     lamp(k,amber,x,2.67,0,.113,.075,13.74)
     for(let i=-4;i<=4;i++){
        const z=i*1.493
        lamp(k,i%3?0xf5b774:0xe58f58,x-s*.034,1.05,z,.072,1.45,1.408)
        panel(k,navy,x+s*.014,1.08,z,.044,.48,1.44)
        panel(k,steel,x+s*.064,1.54,z,.085,.057,1.49)
        panel(k,pearl,x+s*.063,.89,z+.717,.118,1.98,.096)
        panel(k,ink,x+s*.031,1.55,z+.21,.051,1,.035)
     }
     for(const z of [-7.84,7.84]){
        panel(k,navy,s*2.05,.15,z,.33,.31,.54)
        panel(k,steel,s*2.05,.46,z,.43,.101,.68)
     }
     const z=s*6.95
     for(let i=-1;i<=1;i++){
       panel(k,ink,.49+i*1.31,.99,z,1.27,1.78,.13)
       lamp(k,0x8ecbd4,.49+i*1.31,1.28,z+s*.074,1.17,1.24,.033)
       panel(k,navy,.49+i*1.31,1.28,z+s*.099,.041,1.13,.052)
     }
     k.sign(.49,.55,z+s*.051,2.93,.52,'水 上 バ ス','BAY  /  07',amber,s<0?Math.PI:0)
     for(const j of [-1,1]){
       lamp(k,j<0?0xff3945:0x47e998,.49+2.18*j,3.48,s*6.81,.186,.18,.21)
       k.box('metal',pearl,2.81*j,1.16,s*9.47,2.62,.085,.084,{...base,yaw:Math.atan2(j*1.9,s*1.71)})
     }
     for(const y of [.6,1.16]){
       panel(k,pearl,0,y,s*10.36,4.11,.076,.079)
       panel(k,pearl,-3.63,y,s*4.95,.08,.076,7.12)
       panel(k,pearl,3.63,y,s*4.21,.08,.076,8.54)
     }
     for(let i=-2;i<=2;i++)panel(k,ink,i,.14,s*10.36,.069,1.09,.068)
     for(const j of [-1,1])for(let i=0;i<=5;i++)
       panel(k,ink,j*3.63,.14,s*(1.418+i*1.418),.071,1.09,.07)
     for(let i=-3;i<=3;i++){
        const zz=i*2.48
        k.shape('metal',ink, new T.TorusGeometry(.276,.096,6,16),s*3.713,-.53,zz,[1,1,1],[0,Math.PI/2,0])
        panel(k,steel,s*3.733,-.34,zz,.044,.61,.052)
     }
   }
   panel(k,ink,3.63,.14,0,.07,1.09,.07)
   // A pair of painted life rings between the cabin windows.
   for(const z of [-4.6,4.6]){
    k.shape('metal',0xeb512f,new T.TorusGeometry(.365,.091,8,22),-1.77,1.08,z,[1,1,1],[0,Math.PI/2,0])
    for(const s of [-1,1]){
      panel(k,pearl,-1.77,1.08+s*.365-.09,z,.203,.187,.126)
      panel(k,pearl,-1.77,1,z+s*.365,.203,.156,.19)
    }
   }
 })
}
