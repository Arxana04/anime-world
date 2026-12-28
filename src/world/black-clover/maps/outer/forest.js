import { CatmullRomCurve3, TubeGeometry, Vector3, InstancedMesh, Matrix4, MeshBasicMaterial, OctahedronGeometry } from 'three/webgpu'
import { PI, beam, brass, circle, cos, iron, lantern, shelves, sides, sin, spire, timber } from '../../../province-craft.js'
import { townHouse } from '../../../streetscape.js'
import { atelier, hall } from './halls.js'

const bark=0x543333, lilac=0x916195, plum=0x4b3458, parchment=0xf4d5a6

function vial(k,x,y,z,i){
  k.lathe('glass',[0x9574d3,0x55d6bf,0xe86b86,0xfdb859][(i+4)%4],x,y,z,
    [[.13,0],[.22,.09],[.21,.29],[.082,.4],[.082,.61],[.12,.61],[.12,.68],[.062,.68]],9)
  k.lathe('timber',timber,x,y+.68,z,[[.071,0],[.082,.076],[0,.076]],7)
  k.lathe('metal',brass,x,y+.45,z,[[.088,0],[.088,.082]],9)
}

function bough(k,points,r){
  const curve=new CatmullRomCurve3(points.map(v=>new Vector3(...v)))
  const tube=new TubeGeometry(curve,12,r,7,false)
  k.shape('timber',bark,tube,0,0,0)
  tube.dispose()
}

// A continuous underpass is left below the crosswalk. Each actual stair
// tread is also a landing. The two flights rise north towards the shops.
function branchStreet(at){
  at.block('timber',0x9a6141,0,9.05,20,70,.55,8).deck=true
  at.hit(0,16,46,.2,10.71,9.5)
  at.draw(k=>{
    k.box('timber',bark,0,10.53,16,46,.18,.22,{base:true})
    for(let i=-23;i<=23;i++)k.box('timber',timber,i,9.55,16,.11,1.02,.11)
    for(let i=-70;i<=70;i++)k.box('plain',bark,i*.49,9.598,20,.022,.006,7.95)
    for(const s of sides){
      k.box('metal',brass,0,9.605,20+s*3,68,.012,.076)
      for(let i=0;i<8;i++)k.box('metal',brass,s*(.5+i*2.8),10.71,16,.14,.1,.23)
    }
  },125)
  for(const s of sides){
    const stair=at.at(15*s,24)
    for(let i=0;i<48;i++){
      stair.block('timber',i%2?0x925b39:0x98603e,0,9.2-i*.2,.25+i*.5,4.5,.4,.5).deck=true
    }
    for(const d of sides){
      stair.draw(k=>{
        const x=2.15*d
        beam(k,'timber',bark,[x,10.72,0],[x,1.12,24],.14)
        beam(k,'timber',bark,[x,9.06,0],[x,-.54,24],.45)
        for(let j=0;j<=12;j++)k.box('timber',timber,x,9.03-j*.8,j*2,.17,1.78,.17)
      })
      for(let j=0;j<12;j++)stair.hit(2.15*d,j*2+1,.16,2,10.72-j*.8,8.6-j*.8)
    }
    for(const [x,length] of [[6,12],[26,17]]){
      at.hit(s*x,24,length,.19,10.72,9.55)
      at.draw(k=>{
        k.box('timber',bark,s*x,10.54,24,length,.16,.16,{base:true})
        for(let i=0;i<=length;i++)k.box('timber',timber,s*x+i-length/2,9.6,24,.1,1,.1)
      })
    }
    for(const x of [7,21,33])lantern(at.at(s*x,20,9.6),0,2.95,2.38)
    const house=at.at(s*29,10,9.6)
    const herbarium=atelier(house,s===1?'Moonseed':'Thorn & Thistle',plum,parchment,lilac,vial)
    herbarium.draw(k=>{
      for(const d of sides)for(let j=0;j<6;j++){
        const x=(1.51+j*.62)*d,y=3.42+sin(j*2.14)*.33
        k.box('timber',timber,x,y,-3,.032,4.97-y,.032)
        for(let i=0;i<6;i++){
          const u=sin(i*1.04)*.17
          beam(k,'plain',0x5f8950,[x,y,-3],[x+u,y-.44,-3+cos(i*1.04)*.17],.044)
          k.lathe('plain',j%2?0xecac6a:0xb891ed,x+u,y-.62,-3+cos(i*1.04)*.17,[[0,0],[.076,.1],[.07,.18],[0,.25]],5)
        }
      }
    },72)
    at.block('timber',bark,s*29,8.82,10,13,.78,12).deck=true
    at.draw(k=>{
      bough(k,[[s*39,2,9],[s*33,6,10],[s*27,7,11],[s*22,8,19],[s*11,8,20]],1.52)
      bough(k,[[s*23,0,32],[s*21,4,27],[s*17,7,20],[s*8,7.2,20],[0,7.7,20]],1.32)
    })
    at.disk(s*23,32,1.64,3)
    at.disk(s*39,9,1.65,4)
  }
  at.hit(0,20,42,4,9.25,5.83)
}

function elder(at,size){
  at.tree(0,0,'oak',size)
  at.disk(0,0,size*.39,size*4)
  at.draw(k=>{
    circle(6,(a,i)=>{
      const dx=sin(a),dz=cos(a),r=size*(1.24+.24*cos(i*19))
      bough(k,[[dx*r,-.4,dz*r],[dx*r*.59,.63,dz*r*.59],[dx*.3*size,2.3,dz*.3*size],[0,size*1.48,0]],size*.15)
    })
  },155)
}

function fireflies(site,rand){
  const motes=Array.from({length:196},()=>[
    64*rand()-32,rand()*6,rand()*53-15,rand()*6.28,.31+rand()*.61,
  ])
  site.move((group,mats,{night})=>{
    const light=new MeshBasicMaterial({color:0xffed8a})
    const sparks=new InstancedMesh(new OctahedronGeometry(.059),light,motes.length)
    const matrix=new Matrix4()
    sparks.frustumCulled=false
    group.add(sparks)
    return (t,dt,body,camera)=>{
      group.visible=camera.position.distanceToSquared(group.position)<106**2
      if(!group.visible)return
      for(let i=0;i<motes.length;i++){
        const [x,y,z,phase,speed]=motes[i]
        const a=t*speed+phase
        const size=(.46+night.value)*(.58+.4*sin(a*3.5))
        matrix.makeScale(size,size,size).setPosition(x+cos(a)*1.72,y+.67+sin(a*1.3)*.58,z+sin(a)*2)
        sparks.setMatrixAt(i,matrix)
      }
      sparks.instanceMatrix.needsUpdate=true
    }
  })
}

export function witches(p){
  const base=p.site(-176,-176)
  const library=base.at(0,-36)
  const room=hall(library,{name:'The Root Archive',wall:0x84513d,roof:plum,wood:true,height:9,accent:lilac})
  branchStreet(base)
  fireflies(base.at(0,23),p.rand)
  for(const s of sides){
    for(const [x,z,size] of [[25,34,5],[39,10,5.9],[18,-26,5.2],[22,-52,6.3],[15,63,5],[40,55,4.1],[54,-22,5.8]]){
      elder(base.at(s*x,z),size)
    }
    for(let j=0;j<6;j++){
      const x=s*(46+Math.sin(j*4)*5),z=j*19-62
      if(Math.abs(z)<12||Math.abs(z+22)<9)continue
      townHouse(base.at(x,z,0,-s*PI/2),{w:10,d:9,levels:2,frame:bark,roof:plum,wall:parchment,shutters:lilac})
    }
    for(const z of [-8,-4,0,4,8]){
      room.hit(s*9.63,z,.61,3.87,5.75)
      room.draw(k=>k.at(s*9.63,0,z,-s*PI/2,()=>{
        shelves(k,0,0,3.72,2.8)
        shelves(k,0,2.84,3.72,2.8)
      }),87)
    }
    for(const z of [-13,7,31,51,72])lantern(base,s*4.16,z)
    for(const z of [-43,-25,10,38,58])p.meadow(base.x+s*20,base.z+z,15,14,460,0xce91fa)
    for(let i=0;i<29;i++){
      const x=s*(57+32*p.rand()),z=p.rand()*146-73
      if(Math.abs(z)>6)base.tree(x,z,'oak',1.3+p.rand()*2.5)
    }
    for(const z of [-39,17,42])for(let j=0;j<18;j++){
      const x=s*(6.9+p.rand()*5.63),v=z+p.rand()*7,r=.13+p.rand()*.43
      base.draw(k=>{
        k.lathe('plaster',parchment,x,0,v,[[r*.43,0],[r*.23,r*1.46]],7)
        k.lathe('tile',j%2?0xb74350:0xc98948,x,r*1.18,v,[[0,0],[r,0],[r*.7,r*.51],[0,r*.8]],8)
      },69)
    }
    // Cone-roofed turrets stand above the canopy on forked limbs.
    const turret=base.at(s*29,-38,16)
    turret.disk(0,0,4.6,10,-1)
    turret.draw(k=>{
      bough(k,[[-s*9,-14,10],[-s*7,-6,8],[-s*4,-2,1],[0,-1,0]],2.32)
      k.lathe('timber',bark,0,-1,0,[[3,0],[5,1],[5,1.52],[0,1.52]],14)
      k.lathe('plaster',parchment,0,0,0,[[4,.5],[4,10]],14)
      circle(10,a=>k.at(4*sin(a),0,4*cos(a),a,()=>{
        k.box('timber',bark,0,.4,0,.24,9.7,.24)
        for(const y of [1.6,5.8]){
          k.box('plain',iron,1.13,y,-.16,1.34,2.32,.22)
          k.box('glass',0xd9ab68,1.13,y+.12,-.05,1.1,2.04,.052)
        }
      }))
      spire(k,0,10,0,4.76,18,plum)
    })
  }
}
