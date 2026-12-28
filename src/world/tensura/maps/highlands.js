import {smooth} from '../../../shared/terrain-math.js'
import {mountainStone,ridges} from '../../orography.js'

const {abs,hypot,max,min}=Math
const summits=ridges([
  [-321,-267,56,89,69],[-301,-246,44,51,46],[-191,-280,43,59,53],[-237,-329,69,41,41],
  [-82,-252,61,124,117],[-113,-304,69,79,79],[-67,-348,73,65,94],
  [101,-285,81,98,87],[68,-241,44,62,77],[24,-352,131,70,133],[-24,-323,63,37,61],
  [70,-164,56,55,31],[177,-161,41,78,58],[192,-92,42,62,49],
  [327,207,51,78,67],[260,164,90,45,39],[211,194,52,41,38],
])
const stone=mountainStone(84,0x766d6d)
export function relief(x,z,y){
   const distance=max(x-139,-x-121,z-117,-z-87,x-z-188)
   const city=min(1-smooth(distance,0,9),smooth(hypot(x-128,z+128),39,47))
   const trade=1-smooth(max(abs(x)-41,abs(z+266)-44),1,15)
   const gulf=1-smooth(max(abs(x+256)-25,abs(z+265)-35),0,12)
   const crags=summits(x,z,y)
   let hill=crags+(y-crags)*max(gulf,trade)
   // Set the drilling floor first, then raise the separate dragon ridge.
   hill+=(25-hill)*trade
   hill+=(32-hill)*(1-smooth(hypot(x-128,z+128),39,52))
   return hill+(4-hill)*city
}
export function rockColor(c,x,z,y){
 if(z<-142&&y>25||z>120&&y>20)stone(c,x,z,y)
}
