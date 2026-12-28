// A double-ended harbour launch shuttles between two floating piers. Its
// position is shared by the hull, collision, foot support and wake shader.
export const quay = 219, wharf = 308, lane = 29.5, platform = .16
export const ferryLinks = [
  [22.7,quay,'Ride to the Harbor Terminal','terminal',platform],
  [22.7,wharf,'Ride to Lantern Pier','pier',platform],
]
export const ferries = (link) => link.to==='terminal'||link.to==='pier'
const clamp = t => Math.max(0,Math.min(1,t))
const ease = t => clamp(t)**2*(3-2*clamp(t))
const lerp = (a,b,t) => a+(b-a)*t
const rideTime=10.8, walkSpeed=4.35, boardingX=27.04
export function ferryMotion(){
 const state={z:quay,speed:0,moving:false}
 function reset(body){
   const close=Math.abs(body.x-22)<6
   // A jump to a boarding point calls the boat to that side. Do not
   // move the floor out from under someone landing on the vessel.
   if(state.moving || close && Math.min(Math.abs(body.z-quay),Math.abs(body.z-wharf))<7)
     state.z=body.z>(quay+wharf)/2?wharf:quay
   state.speed=0
   state.moving=false
 }
 function transport(link,body,yaw,tilt){
   if(!ferries(link))return null
   const outward=link.to==='terminal'
   const dir=outward?1:-1
   const from=outward?quay:wharf
   const to=outward?wharf:quay
   const at=state.z, x=body.x,z=body.z
   const wait=Math.abs(at-from)/(wharf-quay)*rideTime
   const approach=Math.hypot(x-22.7,z-from)/walkSpeed
   const enter=(boardingX-22.7)/walkSpeed
   const turn=Math.atan2(Math.sin((outward?Math.PI:0)-yaw),Math.cos((outward?Math.PI:0)-yaw))
   let elapsed=0, last=0
   state.moving=true
   function sail(a,b,time){
     const u=clamp(time/rideTime)
     state.z=lerp(a,b,ease(u))
     state.speed=(b-a)*6*u*(1-u)/rideTime
   }
   return dt=>{
     elapsed+=dt
     const travel=elapsed-wait-approach-enter
     const exit=clamp((travel-rideTime)/enter)
     const u=clamp((elapsed-wait-approach)/enter)
     if(elapsed<wait)sail(at,from,elapsed*rideTime/wait)
     else sail(from,to,travel)
     const previousX=body.x, previousZ=body.z
     if(elapsed<wait+approach){
       const v=approach?clamp((elapsed-wait)/approach):1
       body.x=lerp(x,22.7,v)
       body.z=lerp(z,from,v)
     }else{
       body.x=lerp(22.7,boardingX,u-exit)
       body.z=state.z
     }
     const dx=body.x-previousX, dz=body.z-previousZ
     const walking=travel<0||travel>rideTime
     const distance=walking?Math.hypot(dx,dz):0
     body.y=platform
     body.stride+=distance*3.12
     body.gait+=(Math.min(1,distance/Math.max(dt*3,.001))-body.gait)*(1-Math.exp(-dt*16))
     body.altitude=body.air=body.run=body.sprint=body.swim=0
     if(distance>.0001)body.yaw=Math.atan2(dx,dz)
     else if(!walking){
        const delta=(dir===1?0:Math.PI)-body.yaw
        body.yaw+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*7))
     }
     const angle=ease((travel+enter)/(enter+1.9))
     const rotation=angle-last
     last=angle
     if(exit>=1)state.moving=false
     return {done:!state.moving,pan:turn*rotation,pitch:(-.035-tilt)*rotation}
   }
 }
 return {state,arrive:reset,transport}
}

export function onLaunch(x,z,at){
 const u=Math.abs(x-lane), v=Math.abs(z-at)
 return u<=3.75&&v<=10.5&&u+Math.max(0,v-8.6)*.9<=3.75
}
