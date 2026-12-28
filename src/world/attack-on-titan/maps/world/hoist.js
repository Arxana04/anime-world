import { lift } from './layout.js'
import { clamp, damp, lerp, PI, smoothstep } from '../core/math.js'

const crest = 50, rideSeconds = 5.6
const onPlatform=(body)=>Math.abs(body.x-lift.x)<2 && Math.abs(body.z-lift.z)<2

// The car, railings and player use one height. A map jump cancels the
// trip and puts both the traveller and the floor at their new landing.
export function hoist(w){
 const rails=[-1,1].map(side=>w.physics.add(lift.x+side*1.93,lift.z,.14,4,1.07,0,0,'lift'))
 const floor=w.physics.add(lift.x,lift.z,4,4,0,0,-.41,'lift')
 let moving=false
 function position(y){
   w.lift.position.y=w.physics.liftY=floor.top=y
   floor.base=y-.42
   for(const rail of rails){rail.base=y;rail.top=y+1.07}
 }
 function arrive(body){
   moving=false
   if(Math.abs(body.x-lift.x)<10 && Math.abs(body.z-lift.z)<15)position(body.y>40?crest:0)
 }
 function call(body,dt){
   if(moving||body.flying||body.air||Math.abs(body.x-lift.x)>8||Math.abs(body.z-lift.z)>14)return
   const y=body.y>46?crest:0
   if(y===w.physics.liftY||onPlatform(body))return
   const delta=clamp(y-w.physics.liftY,-12*dt,12*dt)
   position(w.physics.liftY+delta)
 }
 function transport(link,body,yaw,tilt){
   if(link.to!=='summit' && link.to!=='lift')return null
   const up=link.to==='summit', from=up?0:crest, to=crest-from
   const x=body.x,z=body.z,at=up?-127.6:-116.4
   const turn = Math.atan2(Math.sin(PI-yaw),Math.cos(PI-yaw))
   const walkIn=Math.hypot(x-lift.x,z-lift.z)/4.25
   const walkOut=Math.abs(at-lift.z)/4.25
   const delay=Math.abs(w.physics.liftY-from)/12
   let elapsed=0, angle=0
   moving=true
   return dt=>{
     elapsed+=dt
     const time=elapsed-delay
     const p=smoothstep(time,0,Math.max(.001,walkIn))
     const climb=smoothstep(time,walkIn,walkIn+rideSeconds)
     const exit=smoothstep(time,walkIn+rideSeconds,walkIn+rideSeconds+walkOut)
     const lastX=body.x,lastZ=body.z
     const height=lerp(from,to,climb)
     if(time<0)position(w.physics.liftY+clamp(from-w.physics.liftY,-12*dt,12*dt))
     else position(height)
     body.x=lerp(x,lift.x,p)
     body.z=lerp(lerp(z,lift.z,p),at,exit)
     body.y=height
     const distance=Math.hypot(body.x-lastX,body.z-lastZ)
     body.stride+=distance*3.12
     body.gait=damp(body.gait,Math.min(1,distance/Math.max(dt*3,.001)),15,dt)
     body.run=body.sprint=0
     if(distance>.0001)body.yaw=Math.atan2(body.x-lastX,body.z-lastZ)
     else if(time>=walkIn)body.yaw=damp(body.yaw,0,6,dt)
     const focus=smoothstep(time,walkIn,walkIn+2.6)
     const step=focus-angle
     angle=focus
     if(exit>=1)moving=false
     return {done:!moving,pan:turn*step,pitch:(.23-tilt)*step}
   }
 }
 return {transport,arrive,call}
}
