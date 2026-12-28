import { PI, arch, beam, brass, circle, column, ivory, lantern, moving, outcrop, ring, sides } from '../../../province-craft.js'
import { cascade } from '../../../cascade.js'
import { townHouse } from '../../../streetscape.js'
import { hall, atelier } from './halls.js'

const jade=0x268687, turquoise=0x6ed9da
const slate=[0x334b4d,0x52665f,0x749380,0x659359]

function viaduct(site){
  site.block('paving',ivory,0,-.71,0,10,.83,58).deck=true
  for(const d of sides){
    site.block('ashlar',ivory,d*4.8,.95,0,.35,.19,58)
    site.hit(d*4.8,0,.25,58,1.15,.12)
    for(let i=-7;i<=7;i++){
      const z=i*4
      site.draw(k=>column(k,d*4.8,0,z,.25,1.06))
      if(i%3===0)lantern(site,4.38*d,z)
    }
    for(const z of [-17,0,17]){
      site.disk(4*d,z,1.07,-.66,-9)
      site.draw(k=>column(k,4*d,-9,z,.92,8.33,ivory))
    }
    site.draw(k=>{
      for(let i=-27;i<=27;i++)k.box('metal',jade,d*4.8,.12,i,.065,.83,.068)
      k.box('paving',jade,d*3.18,.124,0,.34,.012,57.8)
      for(const z of [-8.5,8.5])k.at(4*d,0,z,d*PI/2,()=>{
        for(let j=0;j<13;j++){
          const a=(j+.5)*PI/13
          k.at(8.55*Math.cos(a),-4.91+3.97*Math.sin(a),0,0,()=>{
            k.box('ashlar',ivory,0,0,0,2.15,.52,1.16,{base:true})
          },0,Math.atan2(-3.97*Math.cos(a),8.55*Math.sin(a)))
        }
      })
    })
  }
}

function spring(site,r){
  site.disk(0,0,r,.88)
  site.draw(k=>{
    k.lathe('ashlar',ivory,0,0,0,[[r,0],[r,.18],[r-.17,.23],[r-.11,.67],[r,.7],[r,.82],[r-.28,.82],[r-.28,.58]],24)
    ring(k,'daylight',turquoise,0,.67,0,r-.25,r-.25)
    column(k,0,.61,0,.22,1.5)
    k.lathe('metal',brass,0,2.04,0,[[.13,0],[.6,.16],[.68,.32],[0,.3]],12)
    circle(10,a=>k.at(0,2.32,0,a,()=>{
      let prev=[0,0,.58]
      for(let i=1;i<=7;i++){
        const t=i/7,next=[0,t*.9-t*t*2.61,.58+(r*.79-.58)*t]
        beam(k,'daylight',turquoise,prev,next,.04)
        prev=next
      }
    }))
  })
}

function cup(k,x,y,z,i){
  const size=.38+.12*Math.cos(i*2)
  k.lathe('tile',i%2?jade:ivory,x,y,z,[[.13,0],[.24,size*.5],[.11,size],[.13,size+.09],[.08,size+.09],[.08,size-.04]],10)
  k.lathe('metal',brass,x,y+size,z,[[.14,0],[.14,.041]],10)
}

// The upriver packet sits at anchor. The hull narrows towards the keel
// and the canvas bellies between the yard and boom.
function packet(at){
  at.hit(0,0,3.4,10.4,1.16,-1.2)
  at.disk(0,0,.14,11)
  at.move((group,mats)=>{
    const boat=moving(group,mats,k=>{
      const planks=[[-6.3,.1],[-4.2,1.28],[-1.4,1.78],[2,1.78],[4.75,1.21],[5.94,.08]]
      const wood=0x774531
      for(let j=0;j<planks.length-1;j++){
        const [a,u]=planks[j],[b,v]=planks[j+1]
        k.face('timber',0xb47e52,[[-u,.93,a],[-v,.93,b],[v,.93,b],[u,.93,a]])
        for(const s of sides){
          const edge=[[u*s*.34,-.62,a*.88],[v*s*.34,-.62,b*.88],[v*s,.93,b],[u*s,.93,a]]
          k.face('timber',wood,s===1?edge.reverse():edge)
          beam(k,'metal',brass,[u*s,.93,a],[v*s,.93,b],.14)
          beam(k,'timber',wood,[u*s,1.42,a],[v*s,1.42,b],.11)
          k.box('timber',wood,u*s,.91,a,.12,.52,.12)
        }
      }
      k.lathe('timber',wood,0,.9,0,[[.17,0],[.089,10.24],[0,10.34]],10)
      for(const h of [3.18,9.7])k.box('timber',wood,0,h,0,6.11,.15,.16)
      for(const s of sides)beam(k,'timber',wood,[0,10.43,0],[s*1.53,1,1.8],.043)
      const cloth=(x,t)=>[x,3.25+t*6.5,.14+Math.sin(t*PI)*1.2]
      for(let i=0;i<10;i++)for(let j=0;j<8;j++){
        const x=(i-5)*.56,y=x+.56,a=j/8,b=(j+1)/8
        const face=[cloth(x,a),cloth(y,a),cloth(y,b),cloth(x,b)]
        const c=i===0||i===9?jade:ivory
        k.face('cloth',c,face)
        k.face('cloth',c,face.reverse())
      }
      k.box('timber',wood,0,.93,3.2,2.07,.86,1.8)
      k.box('cloth',jade,0,1.78,3.2,2.22,.16,1.94)
    })
    return (t,dt,body,camera)=>{
      group.visible=camera.position.distanceToSquared(group.position)<225**2
      boat.position.y=.056*Math.cos(t*1.42)
      boat.rotation.z=.025*Math.sin(t*.94)
    }
  })
}

export function heart(p){
  const base=p.site(-176,176)
  viaduct(base.at(0,64))
  packet(base.at(-19,64,-4,1.14))
  const temple=base.at(0,-36)
  const room=hall(temple,{name:'Hall of Springs',height:10,wall:ivory,roof:jade,accent:jade,open:true})
  const shop=atelier(base.at(-31,0,0,PI/2),'River Ceramics',jade,ivory,jade,cup)
  for(const s of sides){
    shop.disk(s*4.68,-3.76,.91,2.45)
    shop.draw(k=>{
      k.lathe('tile',jade,s*4.68,0,-3.76,[[.53,0],[.57,.14],[.49,.23],[.88,1.12],[.84,1.58],[.37,2],[.38,2.3],[.5,2.31],[.5,2.46],[.39,2.46],[.39,2.21]],16)
      k.lathe('metal',brass,s*4.68,1.12,-3.76,[[.89,0],[.89,.11]],16)
    })
  }
  for(const s of sides){
    spring(room.at(s*5.83,4.5),1.77)
    spring(base.at(s*10,-10),3.13)
    const falls=base.at(s*58,-64)
    const drop=s===1?31:46
    falls.disk(0,-8,11,drop-4,-11)
    falls.draw(k=>{
      k.lathe('rock',0x537364,0,-11,-8,[[12,0],[11,drop+7],[10.8,drop+7.1],[0,drop+7.1]],16)
      ring(k,'daylight',turquoise,0,drop-3.87,-8,10.75,10.75)
    })
    cascade(falls.at(0,-.24,drop-4),{drop,width:12,reach:14,seed:21+s})
    for(const d of sides){
      outcrop(falls.at(d*14,-3,-9),10,13,drop+9+d*5,slate,s*d)
      outcrop(falls.at(d*22,5,-8),12,13,drop*.56+8,slate,5*d)
      for(let i=0;i<6;i++)falls.tree(d*(11+i*3),-22-i,'willow',1.8+i*.22)
    }
    for(let i=0;i<12;i++){
      const x=s*(32+Math.sin(i*.57)*3),z=-48+i*3
      base.tree(x,z,'willow',1.12+.55*p.rand())
    }
    for(let j=0;j<8;j++)base.tree(s*(9+p.rand()*26),93+p.rand()*9,'willow',1.1+p.rand())
    for(const z of [15,34])townHouse(base.at(s*19,z,0,-s*PI/2),{
      w:13,d:11,levels:z===15?2:1,wall:ivory,roof:z===15?0x337d70:0xbd7147,balcony:true,shutters:jade,awning:jade})
    for(const z of [7,24,39,-17])lantern(base,s*6,z)
    for(const x of [10,16,22]){
      temple.disk(s*x,18,.89,11)
      temple.draw(k=>column(k,s*x,0,18,.78,11,ivory))
    }
    temple.block('ashlar',ivory,s*16,11,18,14.3,1.13,2.56)
    for(const z of [-13,-5,3,11]){
      temple.disk(s*20,z,.7,8)
      temple.draw(k=>column(k,s*20,0,z,.55,8,ivory))
    }
    temple.block('ashlar',ivory,s*20,8,-1,1.85,.83,26.1)
    for(const x of [28,45,63,78])for(const z of [12,33,90]){
      const at=base.at(s*x,z)
      at.tree(0,0,'willow',1.8+p.rand()*1.3)
    }
    p.meadow(base.x+s*17,165,22,11,415,0xffbdcf)
    p.meadow(base.x+s*32,198,12,31,690,0xffedc5)
  }
  temple.draw(k=>{
    k.box('ashlar',ivory,0,11,18,18,1.13,2.56,{base:true})
    k.face('ashlar',ivory,[[-23.15,12.13,19.26],[23.15,12.13,19.26],[0,17.65,19.26]])
    k.face('ashlar',ivory,[[23.15,12.13,16.74],[-23.15,12.13,16.74],[0,17.65,16.74]])
    for(const s of sides)beam(k,'metal',brass,[0,17.75,18],[23.5*s,12.12,18],.38,3.23)
    arch(k,0,13,19.44,2.26,.23,.23,brass)
    for(const s of sides)beam(k,'metal',jade,[0,12.56,19.45],[s*1.26,14.27,19.45],.32)
  })
  temple.hit(0,18,18,2.56,12.13,11)
}
