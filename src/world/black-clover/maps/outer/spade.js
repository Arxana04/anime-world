import { PI, arch, banner, brass, circle, cos, disc, iron, ivory, lantern, pavement, sides, sin, spire, timber } from '../../../province-craft.js'
import { snowfall } from '../../../orography.js'
import { panel, townHouse } from '../../../streetscape.js'
import { atelier, hall } from './halls.js'

const snow=0xe5edf9, blue=0x344460, stone=0x8795aa, garnet=0x882c46

function keep(site,r,h,point){
  const crown=r*1.16
  site.disk(0,0,r,h)
  site.disk(0,0,crown,h+.23,h-3.6).deck=true
  if(point){
    const peak=site.disk(0,0,r*1.13,h+point,h)
    peak.roof=(u,v)=>site.y+h+.2+point*Math.max(0,1-Math.hypot(u,v)/(r*1.13))
    peak.deck=true
  }
  site.draw(k=>{
    k.lathe('ashlar',stone,0,-.3,0,[[r*1.08,0],[r*1.08,1.3],[r,2],[r,h-3.3],[crown,h-2],[crown,h+.31],[0,h+.31]],20)
    for(let j=4;j<h-4;j+=6){
      k.lathe('ashlar',ivory,0,j-.68,0,[[r,-.31],[r+.2,0],[r+.2,.31],[r,.38]],20)
      circle(12,a=>k.at(r*sin(a),j,r*cos(a),a,()=>{
        panel(k,'plain',iron,0,0,.025,.92,2.51)
        panel(k,'glass',0x4a6587,0,.13,.042,.54,2.21)
      }))
    }
    circle(16,a=>k.at(crown*sin(a),h,crown*cos(a),a,()=>{
      k.box('ashlar',stone,0,0,-.25,r*.22,1.39,.78)
      k.box('plain',snow,0,1.39,-.25,r*.22+.13,.2,.86)
      k.box('ashlar',blue,0,-3.2,-.3,r*.16,1.74,.78)
    }))
    if(point)spire(k,0,h+.2,0,r,point,blue)
    else k.lathe('plain',snow,0,h+.02,0,[[crown-.48,0],[crown-.48,.18],[0,.18]],20)
  })
}

function winterGate(at){
  for(const s of sides){
    keep(at.at(s*10,0),4.6,14,11)
    at.block('ashlar',stone,s*24,0,0,21,8.4,3)
    at.draw(k=>{
      k.crenels('ashlar',stone,s*24,8.4,0,21,2.8)
      k.box('plain',snow,s*24,8.4,0,21,.24,3.18)
      k.box('ashlar',blue,s*24,6.6,0,21,.39,3.31)
    })
    banner(at,s*5.62,3.43,6.2,garnet)
  }
  at.hit(0,0,12,3.2,12,6).soffit=(u)=>at.y+6+Math.sqrt(Math.max(0,30.25-u*u))
  at.draw(k=>{
    for(const s of sides)arch(k,0,6,1.46*s,5.5,.68,.52,ivory,19)
    for(let i=0;i<22;i++){
      const x=i*.5-5.25,y=6+Math.sqrt(30.25-x*x)
      k.box('ashlar',stone,x,y,0,.51,13-y,2.74,{base:true})
    }
    k.box('plain',snow,0,13,0,13,.27,3.13)
    k.crenels('ashlar',stone,0,13.25,0,12,1.2)
  })
}

function candle(k,x,y,z,i){
  const h=.27+.09*(i+3)
  k.lathe('metal',brass,x,y,z,[[.21,0],[.21,.08],[.06,.1],[.08,.24],[.18,.27]],9)
  k.lathe('plain',ivory,x,y+.26,z,[[.12,0],[.12,h],[0,h]],9)
  k.lathe('glass',0xffbe60,x,y+.26+h,z,[[0,0],[.054,.09],[0,.23]],7)
}

export function spade(p){
  const base=p.site(176,-176)
  // Stop indoor snow at the ceiling of any covered space, including the gate.
  const weather=base.at(0,0)
  snowfall({...weather,move(make){
    weather.move((group,mats,env)=>{
      const update=make(group,mats,env)
      return (t,dt,b,camera)=>{
        update(t,dt,b,camera)
        if(p.ceiling(b.x,b.z,b.y+1)<Infinity)group.visible=false
      }
    })
  }},172,454)
  const court=base.at(0,-36)
  const room=hall(court,{height:17,wall:stone,roof:blue,accent:garnet,name:'Winter Court'})
  winterGate(base.at(0,67))
  atelier(base.at(31,0,0,-PI/2),'The Chandler',snow,ivory,garnet,candle)
  pavement(base,0,20,10,84,0xa0aabe)
  for(const s of sides){
    for(const [x,z,r,h,spireHeight] of [[18,-51,8,44,21],[17,-25,5.5,24,15],[37,-39,7,28,0],[10,-68,5.6,51,14],[50,-57,4,19,13]])
      keep(base.at(s*x,z),r,h,spireHeight)
    for(const [x,z,w] of [[28,-35,9],[40,-49,12]]){
      base.block('ashlar',stone,s*x,0,z,w,13,5)
      base.draw(k=>k.crenels('ashlar',stone,s*x,13,z,w,2))
    }
    for(const z of [17,33,49]){
      townHouse(base.at(s*17,z,0,-s*PI/2),{w:13,d:10,levels:z===33?3:2,frame:0x46333a,wall:ivory,roof:snow,awning:z===33?garnet:null})
      banner(base,s*7,z,5,garnet)
      lantern(base,s*6,z-4)
    }
    for(const x of [34,49,64])for(const z of [21,44]){
      townHouse(base.at(s*x,z),{w:12,d:12,levels:2+Number(x===49),wall:0xb6c2c9,roof:snow,frame:blue})
    }
    for(let i=0;i<12;i++)base.tree(s*(28+4*i),-12-p.rand()*5,'fir',1.28+p.rand())
    for(let i=0;i<16;i++)base.tree(s*(10+p.rand()*52),73+p.rand()*9,'fir',1+p.rand()*1.1)
    for(const z of [-6,-2,2,6]){
      room.block('timber',timber,s*4,.38,z,2.54,.16,.8)
      room.draw(k=>{
        for(const dir of sides)k.box('timber',timber,s*4+dir,0,z,.21,.4,.6)
        k.box('cloth',garnet,s*4,.54,z,2.44,.085,.74)
      })
    }
    room.draw(k=>{
      for(const z of [-9,0,9]){
        k.box('cloth',garnet,s*5.8,7.1,z+.55,2.34,7.3,.06,{base:true})
        k.box('metal',brass,s*5.8,14.34,z+.55,2.73,.14,.15)
        disc(k,'metal',brass,s*5.8,11.6,z+.62,.82)
        disc(k,'cloth',blue,s*5.8,11.6,z+.76,.63)
      }
    })
  }
  court.draw(k=>{
    disc(k,'metal',brass,0,11,13.22,3.26)
    disc(k,'glass',0x6899bb,0,11,13.37,3.03)
    circle(12,a=>k.at(0,11,13.52,0,()=>k.box('metal',brass,0,0,0,.113,3.09,.12),0,a))
    disc(k,'metal',brass,0,11,13.69,.78)
  })
}
