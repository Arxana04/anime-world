// The freight hall is a repeatable local encounter. It deliberately has no
// campaign save dependency and does not modify bystander or hero health.
const {hypot,sin,cos,min,max,atan2,abs}=Math
const centreX=88,centreZ=-89
const inside=b=>abs(b.x-centreX)<6.77&&b.z> -99.5&&b.z<-79.1&&b.y<4.1&&b.y>-.6&&!b.flying
const hp=340
const clamp=(x,a,b)=>min(b,max(a,x))
const patterns=[
 {kind:'hammer',tell:'Sidestep the hammer',seconds:.88,radius:1.91,damage:22,reach:2.3},
 {kind:'sweep',tell:'Jump or move out',seconds:.84,radius:3.45,damage:28,reach:0},
 {kind:'rush',tell:'Dodge the charge',seconds:1.04,radius:1.67,damage:34,reach:5.45},
]
export function match(){
 const target={x:centreX,y:0,z:centreZ-4}
 const mark={x:centreX,z:centreZ,dx:0,dz:1,length:0}
 let state='idle',heart=100,guard=hp,time=0,age=0,count=0,pattern=patterns[0],hurt=0,flash=0,pace=0,yaw=0
 const active=()=>state==='chase'||state==='windup'||state==='swing'||state==='recover'
 function reset(){
   Object.assign(target,{x:centreX,z:centreZ-4})
   state='idle';heart=100;guard=hp;time=age=count=hurt=flash=pace=yaw=0
   pattern=patterns[0]
 }
 function change(s,t=0){state=s;time=age=t}
 function prompt(b){
   if(active()||!inside(b))return ''
   return state==='won'?'Rematch the Night Foreman':state==='lost'?'Retry the freight duel':'Challenge the Night Foreman'
 }
 function start(b){
   if(!prompt(b))return false
   reset()
   if(hypot(b.x-target.x,b.z-target.z)<3)target.z=centreZ+4
   change('chase',.71)
   return true
 }
 function aim(b,heading,range){
   if(!active()||!inside(b))return
   const x=target.x-b.x,z=target.z-b.z,d=hypot(x,z)
   if(d<=range+.38&&(d<1.1||x*sin(heading)+z*cos(heading)>.28*d))return target
 }
 function strike(point,radius,slot){
   if(!active()||abs(point.y)>2.6||hypot(point.x-target.x,point.z-target.z)>radius+.57)return false
   const damage=[31,58,68,97,85][slot]??31
   guard=max(0,guard-damage)
   hurt=.22
   if(!guard)change('won')
   return true
 }
 function warn(b){
   pattern=patterns[count++%patterns.length]
   const dist=hypot(b.x-target.x,b.z-target.z)
   mark.dx=sin(yaw);mark.dz=cos(yaw)
   const len=min(pattern.reach,dist)
   mark.x=clamp(target.x+len*mark.dx,centreX-5.45,centreX+5.45)
   mark.z=clamp(target.z+len*mark.dz,-97.6,-81.44)
   mark.length=hypot(target.x-mark.x,target.z-mark.z)
   change('windup',pattern.seconds*(guard<hp*.37?.81:1))
 }
 function tick(dt,b,hit){
   hurt=max(0,hurt-dt);flash=max(0,flash-dt)
   pace=0
   if(!active())return
   if(!inside(b)){reset();return}
   time=max(0,time-dt)
   const x=b.x-target.x,z=b.z-target.z,d=hypot(x,z)
   if(state==='chase'){
     yaw=atan2(x,z)
     const reach=patterns[count%3].kind==='rush'?5.5:2.2
     if(d>reach){
       pace=guard<hp*.4?4.32:3.52
       const k=min(d-reach*.88,dt*pace)/d
       target.x=clamp(target.x+x*k,82.34,93.66)
       target.z=clamp(target.z+z*k,-98,-80.5)
     }
     if(!time&&d<reach+1.12)warn(b)
   }else if(state==='windup'&&!time){
     change('swing',.25)
     const gap=hypot(b.x-mark.x,b.z-mark.z)
     if(pattern.kind==='rush'){target.x=mark.x;target.z=mark.z}
     if(gap<=pattern.radius && b.y<(pattern.kind==='sweep'?.42:1.36)){
       heart=max(0,heart-pattern.damage);flash=.29
     }
     hit?.(mark,flash>0)
     if(!heart)change('lost')
   }else if(state==='swing'&&!time)change('recover',.81)
   else if(state==='recover'&&!time)change('chase',.24)
 }
 return {reset,prompt,start,aim,strike,tick,target,mark,active,
   get state(){return state},get guard(){return guard},get health(){return heart},
   get timing(){return age?1-time/age:1},get facing(){return yaw},
   get pattern(){return pattern},get hit(){return hurt/.22},get hurt(){return flash/.29},get pace(){return pace},
   get percent(){return guard/hp},
 }
}
