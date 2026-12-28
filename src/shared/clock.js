// Fixed lighting is a view setting. It never advances campaign events,
// local shop hours or saved progress. One complete cycle takes 12 minutes
// unless the realm already has a local clock.
export const hours = Object.freeze({ morning: 6.75, day: 12, sunset: 17.75, night: 23 })
export const daySeconds = 720
const wrap=h=>(h%24+24)%24
const known=mode=>Object.hasOwn(hours,mode)
const smooth = (a,b,x) => {
 const u=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return u*u*(3-2*u)
}
export function sunlight(h) {
 const hour=wrap(h)
 const elevation=Math.cos((hour-12)*Math.PI/12)
 const night=1-smooth(-.39,.16,elevation)
 const glow=1-smooth(.04,.5,Math.abs(elevation))
 const morning=hour<12?glow:0
 const name=night>.8?'night':glow>.18?morning?'morning':'sunset':'day'
 // Legacy skies use one scalar with the warm horizon at 0.5, noon at
 // zero and moonlight at one. Dawn has a softer band than sunset.
 const twilight=night+(1-night)*glow*(hour<12?.31:.42)
 return {hour,elevation,night,glow,morning,name,twilight}
}

export function worldTime(settings,initial=11,query=''){
 let previous=settings.timeOfDay
 let override=known(query)
 let mode=override?query:known(previous)?previous:'cycle'
 let now=hours[mode]??initial
 let elapsed=2,from=now
 const duration=1.6
 function set(next,local=false){
   if(next!=='cycle'&&!known(next))return
   mode=next
   override=local
   from=now
   elapsed=0
 }
 function step(dt,localHour){
   if(settings.timeOfDay!==previous){
     previous=settings.timeOfDay
     set(previous)
   }
   const external=Number.isFinite(localHour)
   if(mode==='cycle'&&!external){
     now=wrap(now+24*dt/daySeconds)
     elapsed=duration
   }else{
     const goal=mode==='cycle'?wrap(localHour):hours[mode]
     elapsed+=dt
     // Cross midnight by the short arc. When a local schedule is resumed,
     // ease back into its advancing hour instead of popping between skies.
     const delta=wrap(goal-from+12)-12
     now=elapsed>=duration?goal:wrap(from+delta*smooth(0,duration,elapsed))
   }
   return sunlight(now)
 }
 return {step,set,get mode(){return mode},get local(){return override}}
}
