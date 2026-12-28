import * as T from 'three/webgpu'
import {original} from '../../../shared/original.js'
import {prepareFigure} from '../../../shared/figure.js'
import {match} from '../maps/duel.js'

const {sin,PI,hypot}=Math
function safetyGear(rig){
 const metal=new T.MeshStandardMaterial({color:0xeeb552,roughness:.32,metalness:.64})
 const rubber=new T.MeshStandardMaterial({color:0x253141,roughness:.82})
 const bands=[]
 for(const {elbow,arm} of rig.limbs){
   for(const [y,r,h,material] of [[-.16,.073,.201,rubber],[-.093,.078,.029,metal],[-.232,.07,.017,metal]]){
     const guard=new T.Mesh(new T.CylinderGeometry(r,r*.87,h,12),material)
     guard.position.y=y
     elbow.add(guard)
     bands.push(guard)
   }
   const plate=new T.Mesh(new T.SphereGeometry(.104,12,8,0,PI*2,0,PI*.61),metal)
   plate.scale.set(1.1,.86,1.14)
   plate.position.y=-.026
   arm.add(plate)
   bands.push(plate)
 }
 const collar=new T.Mesh(new T.TorusGeometry(.133,.043,8,20),rubber)
 collar.position.y=.475
 collar.rotation.x=PI/2
 rig.body.add(collar)
 bands.push(collar)
 return ()=>{for(const o of bands)o.geometry.dispose();metal.dispose();rubber.dispose()}
}

function readout(){
 const ui=document.createElement('section')
 ui.id='freight-match'
 ui.hidden=true
 ui.innerHTML='<header>11TH WARD  /  NIGHT FOREMAN</header><div><i></i></div><div><i></i></div><strong role="status"></strong>'
 const [guard,heart]=ui.querySelectorAll('i'),message=ui.querySelector('strong')
 document.body.appendChild(ui)
 return {ui,draw(m){
   ui.hidden=m.state==='idle'
   if(ui.hidden)return
   guard.style.transform='scaleX('+m.percent+')'
   heart.style.transform='scaleX('+m.health/100+')'
   if(ui.dataset.phase!==m.state)ui.dataset.phase=m.state
   const label=m.state==='won'?'Freight hall cleared':m.state==='lost'?'Down • Try again':
     m.state==='windup'?m.pattern.tell:m.state==='recover'?'Strike now':'Move and attack'
   if(message.textContent!==label)message.textContent=label
 }}
}
function warning(scene){
 const group=new T.Group()
 const geo=new T.RingGeometry(.957,1,64).rotateX(-PI/2)
 const mat=new T.MeshBasicMaterial({color:new T.Color(0xff472b).multiplyScalar(2.8),transparent:true,depthWrite:false})
 const disk=new T.Mesh(new T.CircleGeometry(.985,64).rotateX(-PI/2),new T.MeshBasicMaterial({color:0xff482b,transparent:true,opacity:.23,depthWrite:false}))
 const ring=new T.Mesh(geo,mat),wave=ring.clone()
 const shadow=new T.Mesh(new T.CircleGeometry(.53,28).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x110f23,transparent:true,opacity:.43,depthWrite:false}))
 group.add(ring,wave,disk)
 group.visible=shadow.visible=false
 scene.add(group,shadow)
 return {shadow,group,update(m){
   group.visible=m.state==='windup'||m.state==='swing'
   shadow.position.set(m.target.x,.039,m.target.z)
   if(!group.visible)return
   group.position.set(m.mark.x,.063,m.mark.z)
   group.scale.setScalar(m.pattern.radius)
   const warn=m.state==='windup'
   wave.scale.setScalar(warn?Math.max(.005,m.timing):1+m.timing*.44)
   disk.material.opacity=warn?.09+m.timing*.26:.48*(1-m.timing)
   mat.opacity=warn?.95:1-m.timing
 },dispose(){group.removeFromParent();shadow.removeFromParent();mat.dispose();disk.material.dispose();shadow.material.dispose()}}
}
export function freightDuel(scene,impact){
 const fight=match(),bar=readout(),mark=warning(scene)
 const look={id:'resident-forge',size:1.12}
 let model,closed=false,release,pending=false,error=false
 function request(){
   if(pending||closed)return
   pending=true
   prepareFigure(look.id).then(()=>{
      if(closed)return
      model=original(look)
      release=safetyGear(model.rig)
      model.actor.visible=false
      scene.add(model.actor)
   }).catch(()=>{error=true})
 }
 const reset=()=>{
   fight.reset()
   bar.ui.hidden=true
   mark.group.visible=false
   if(model)model.actor.visible=false
 }
 function update(t,dt,b,paused){
   const near=hypot(b.x-88,b.z+89)<52
   if(near)request()
   if(!model)return
   const {rig,actor,animate,distance}=model
   actor.visible=mark.shadow.visible=near
   if(!near){if(fight.state!=='idle')reset();return}
   if(!paused)fight.tick(dt,b,(point,hurt)=>{
     impact({x:point.x,y:.13,z:point.z})
     if(hurt)impact({x:b.x,y:b.y+1,z:b.z})
   })
   const f=fight,target=f.target
   actor.position.set(target.x,0,target.z)
   const yaw=f.active()?f.facing:Math.atan2(b.x-target.x,b.z-target.z)
   actor.rotation.set(0,yaw,0)
   distance(false,false)
   animate(paused?0:dt,f.pace)
   const wind=f.state==='windup'?f.timing:f.state==='swing'?1-f.timing:0
   const blow=f.state==='swing'?sin(PI*f.timing):0
   const down=f.state==='won'?1:0
   const step=f.state==='chase'?sin(t*4)*.06:0
   rig.body.rotation.x+=.14-f.hit*.51+.62*blow+.72*down
   rig.body.rotation.y+=.56*wind-.52*blow
   rig.hip.position.y-=down*.31+wind*.08
   for(const {arm,elbow,s} of rig.limbs){
      arm.rotation.x-=.43+wind*(s>0?2.1:.71)+blow*.86+step*s
      elbow.rotation.x-=.87-.65*blow
      arm.rotation.z+=s*(.18+(f.pattern.kind==='sweep'?blow:0))
   }
   mark.update(f)
   bar.draw(f)
 }
 return {
    reset,update,active:fight.active,aim:fight.aim,strike:fight.strike,
    prompt:b=>model?fight.prompt(b):'',
    start:b=>!!model&&fight.start(b),
    stats:()=>({state:fight.state,health:fight.health,opponent:fight.guard,ready:!!model,error}),
    dispose(){closed=true;bar.ui.remove();mark.dispose();release?.();model?.dispose()}
 }
}
