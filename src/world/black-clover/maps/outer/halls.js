import { arch, beam, brass, casement, circle, column, counter, disc, iron, ivory, lantern, ring, shelves, sides, timber } from '../../../province-craft.js'
import { hipRoof, panel } from '../../../streetscape.js'

const { PI, cos, sin } = Math
// Both ends are open. Characters returning from the high passes never
// have to detour around a palace or switch to an interior scene.
export function hall(site, { wall, roof, accent, height, name, open=false, wood=false }){
  const skin = wood?'timber':'ashlar'
  site.block('paving',0xc2b7a0,0,-.28,0,22,.4,26).deck=true
  const room = site.at(0,0,.12)
  for(const s of sides){
    const end=room.at(0,12.68*s,0,s===1?0:PI)
    for(const d of sides)end.block(skin,wall,6.85*d,0,0,8.3,height,.64)
    const soffit=u=>4.42+Math.sqrt(Math.max(0,2.72**2-u*u))
    end.hit(0,0,5.4,.65,height,4.42).soffit=u=>room.y+soffit(u)
    end.draw(k=>{
      for(let i=0;i<18;i++){
        const x=.3*i-2.7,y=soffit(x),v=x+.3,h=soffit(v)
        for(const d of sides){
          const z=d*.32
          const corners=[[x,y,z],[v,h,z],[v,height,z],[x,height,z]]
          k.face(skin,wall,d===1?corners:corners.reverse())
        }
        k.face(skin,wall,[[x,y,-.32],[v,h,-.32],[v,h,.32],[x,y,.32]])
      }
      for(const d of sides){
        column(k,d*2.95,0,.43,.34,4.46,wood?timber:ivory)
        casement(k,d*7,1.32,.34,2.5,3.75,wood?timber:ivory,true)
        k.at(d*7,0,-.34,PI,()=>casement(k,0,1.32,0,2.5,3.75,wood?timber:ivory,true))
        k.box(skin,wall,d*10.58,0,.32,.85,height,.53)
        k.box('metal',brass,d*10.58,height-.69,.69,1.04,.34,.51)
        if(height>11)casement(k,d*7,8.3,.34,2.47,5.22,ivory,true)
      }
      arch(k,0,4.42,.45,2.72,.43,.52,wood?0xb78454:ivory)
      for(const d of sides)k.box('metal',brass,d*1.3,5.79,.77,.067,1.23,.07)
      k.sign(0,5.63,.86,4.1,.84,name,'',accent)
    })
    if(!open)room.block(skin,wall,10.74*s,0,0,.52,height,24.72)
    for(const z of [-10,-5,0,5,10]){
      const bay=room.at(10.15*s,z,0,-s*PI/2)
      bay.disk(0,0,.46,height)
      bay.draw(k=>{
        column(k,0,0,0,.42,height,wood?0x563c38:ivory,10)
        if(!open)for(const dir of sides)k.at(0,0,dir===1?-.31:-.88,dir===1?0:PI,()=>{
          const x=(z===10?-1:1)*dir*s
          if(z!==10){
            panel(k,'glass',accent,2.5*x,1.43,.012,2.84,height-2.88)
            for(const f of [-1,0,1])k.box('metal',brass,2.5*x+f*.9,1.34,.054,.069,height-2.76,.081)
            for(let i=2;i<height-1;i+=2)k.box('metal',brass,2.5*x,i,.054,2.92,.084,.09)
          }
        })
      },180)
    }
    for(const z of [-9,0,9]){
      room.disk(s*5.8,z,.49,height)
      room.draw(k=>column(k,s*5.8,0,z,.48,height,wood?0x895b40:ivory))
      room.lamp(s*5.8,0,z,accent,5)
    }
    for(const z of [-15,15])lantern(site,s*4.24,z)
  }
  room.block('timber',0x573f37,0,height,0,22.35,.36,26.35)
  hipRoof(room,22,26,height+.47,wood?11:5,roof,.88)
  room.draw(k=>{
    k.box('cloth',accent,0,.014,0,4.8,.02,25.95)
    for(const s of sides)k.box('cloth',brass,s*2.21,.036,0,.1,.01,25.92)
    for(const z of [-9,0,9]){
      k.box('timber',timber,0,height-.51,z,21,.54,.63,{base:true})
      for(const s of sides)beam(k,'timber',timber,[5.8*s,height-2.75,z],[3.12*s,height-.48,z],.29)
      k.lathe('metal',brass,0,height-3.45,z,[[.13,0],[.065,3]],8)
      k.lathe('metal',brass,0,height-3.44,z,[[1.6,0],[1.6,.19],[1.46,.21],[1.46,0],[1.6,0]],22)
      circle(8,a=>{
        const x=1.53*sin(a),v=z+1.53*cos(a)
        k.lathe('glass',0xffde85,x,height-3.24,v,[[.12,0],[.11,.34],[0,.51]],6)
        beam(k,'metal',brass,[x,height-3.4,v],[0,height-1.76,z],.046)
      })
    }
    ring(k,'metal',brass,0,.057,0,2.1,.065)
    ring(k,'metal',brass,0,.059,0,1.83,.028)
    circle(8,a=>k.at(0,.061,0,a,()=>k.face('metal',ivory,[[0,0,.23],[-.22,0,.9],[0,0,1.7],[.22,0,.9]])))
  })
  return room
}

// Smaller side streets have their own accessible workshops. The door and
// supporting floor rotate with the furnishings and the exterior awning.
export function atelier(site, name, roof, wall, accent, wares){
  site.block('timber',0x976746,0,-.21,0,12,.33,12).deck=true
  const room=site.at(0,0,.12)
  room.block('plaster',wall,0,0,-5.8,12,5,.4)
  for(const s of sides){
    room.block('plaster',wall,5.8*s,0,0,.4,5,11.2)
    room.block('plaster',wall,3.85*s,0,5.8,4.3,5,.4)
    room.draw(k=>{
      casement(k,s*3.83,1.14,6.05,1.94,1.94,timber,true)
      k.at(s*3.83,0,5.58,PI,()=>casement(k,0,1.14,0,1.94,1.94,timber))
      for(const d of sides)k.box('timber',timber,s*5.84,0,d*5.84,.43,5.2,.43)
      k.box('timber',timber,s*1.76,0,6,.24,3.6,.26)
      beam(k,'timber',timber,[s*5.73,2.29,6],[s*5.73,3.71,7.58],.17)
      k.at(5.49*s,0,0,-s*PI/2,()=>casement(k,0,1.24,0,2.4,2,timber,true))
    })
  }
  room.block('timber',timber,0,3.46,5.8,3.4,1.54,.4)
  hipRoof(room,12,12,5.1,4.35,roof,.66)
  counter(room,0,-2,6.1)
  room.hit(0,-5.17,8,.63,2.62)
  room.draw(k=>{
    for(const s of sides)shelves(k,2.03*s,-5.15,3.95)
    for(let i=-6;i<=6;i++)k.box('cloth',i%2?accent:ivory,i*.88,3.99,6.89,.88,.1,2.1,{rx:.19,base:true})
    k.sign(0,3.84,8,4.8,.93,name,'',accent)
    k.box('cloth',accent,0,.021,1.4,4,.03,4.9)
    for(let i=-3;i<=3;i++)wares(k,i*.79,1.03,-2,i)
    disc(k,'metal',brass,0,3.47,-5.52,.88)
    disc(k,'plain',iron,0,3.47,-5.36,.73)
  },150)
  for(const s of sides){
    const wallBay=room.at(6*s,0,0,s*PI/2)
    wallBay.draw(k=>{
      for(const x of [-2.44,2.44]){
        casement(k,x,1.22,.08,2.12,2.21,timber,true)
        k.box('timber',timber,x,3.58,.24,2.83,.13,.77,{rx:.16,base:true})
        for(const d of sides)k.box('timber',timber,x+d*1.29,1.16,.19,.38,2.17,.14)
      }
      for(const h of [0,4.47])k.box('timber',timber,0,h,0,12,.34,.34)
      for(const x of [-5,0,5])k.box('timber',timber,x,0,.1,.38,4.92,.26)
    })
    const bench=room.at(s*4.88,.94,0,-s*PI/2)
    counter(bench,0,0,5.3)
    bench.draw(k=>{
      for(let j=-2;j<=2;j++)wares(k,j*.9,1.03,0,j)
      for(const d of sides){
        k.box('timber',timber,d*2.43,1,-.27,.16,2.34,.21)
        beam(k,'timber',timber,[d*2.43,2.66,-.26],[d*1.86,3.2,-.26],.11)
      }
      k.box('timber',timber,0,3.19,-.27,5.15,.17,.26,{base:true})
    },95)
  }
  room.draw(k=>{
    for(const s of sides){
      k.box('cloth',brass,s*1.83,.054,1.4,.071,.011,4.81)
      k.box('cloth',brass,0,.054,1.4+s*2.21,3.74,.011,.07)
      k.box('timber',timber,s*5.44,0,-5.44,.31,4.95,.31)
      k.box('timber',timber,s*5.52,0,0,.17,.45,11.12)
      for(const x of [1,3.8]){
        beam(k,'timber',timber,[s*5.41,3.25,x],[s*4,4.62,x],.19)
        k.box('timber',timber,0,4.53,x,11.21,.44,.28,{base:true})
      }
      const x=3.46*s
      k.lathe('metal',brass,x,3.44,1,[[.14,0],[.17,.27],[.064,.39],[.064,1.18]],8)
      k.lathe('glass',0xffd595,x,2.83,1,[[.16,0],[.38,.24],[.36,.51],[.12,.72]],9)
      k.lathe('metal',iron,x,2.74,1,[[.09,0],[.25,.12],[.12,.17]],8)
    }
    k.at(0,3.47,-5.18,0,()=>k.box('metal',brass,0,-.34,0,.68,.68,.081),0,PI/4)
    k.box('metal',brass,0,3.44,-5.16,3.34,.066,.067)
    for(let i=-4;i<=4;i++)k.box('metal',brass,i*.36,-.003,-1.578,.05,.82,.029)
    ring(k,'metal',brass,0,.071,1.4,1.59,.035)
    ring(k,'metal',brass,0,.071,1.4,1.34,.017)
  },117)
  room.lamp(0,0,0,0xffc783,6)
  for(const d of sides)lantern(site,d*5.35,8)
  return room
}
