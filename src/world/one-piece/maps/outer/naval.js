import { vessel } from '../../../harbour.js'
import { PI, beam, brass, disc, ivory, ring, sides } from '../../../province-craft.js'

const navy = 0x163463
// A tide compass cut from triangles, mirrored onto the two faces of each
// flag. The little bronze hub is proud of the fabric at grazing angles.
export function windRose(k,x,y,z,r,paint=ivory) {
  k.at(x,y,z,0,()=>{
    const p=(i,d)=>[r*d*Math.sin(i*PI/8),r*d*Math.cos(i*PI/8),0]
    k.at(0,0,-.008,0,()=>ring(k,'cloth',paint,0,0,0,r*.76,r*.075,32),PI/2)
    for(let i=0;i<16;i+=2){
      const tip=p(i,i%4?.65:1)
      k.face('cloth',paint,[[0,0,0],tip,p(i-1,.24)])
      k.face('cloth',brass,[[0,0,0],p(i+1,.24),tip])
    }
    disc(k,'metal',brass,0,0,.012,r*.151,.044,12)
  })
}

export function harbor(s) {
  for(const d of sides) {
    // These hulls, unlike the permanent pier, stay offshore. The supplied
    // vessel helper contains the walkable deck and mast collisions.
    vessel(s.at(d*26,117,-2-s.y,-d*.35),navy,false)
    vessel(s.at(d*48,104,-2-s.y,-d*.53),0x883136,false)
    const wing=s.at(d*19,-28)
    wing.draw(k=>{
      for(const [x,z,yaw] of [[0,10.58,0],[d*8.08,0,d*PI/2]]) {
        k.at(x,0,z,yaw,()=>{
          for (const y of [3,9,15]){
            k.box('ashlar',0xa6b9ca,0,y-.46,0,15.85,.49,.49)
            for(let i=-2;i<=2;i++){
              k.box('glass',navy,2.8*i,y,.031,1.61,2.7,.14)
              k.box('metal',ivory,2.8*i,y,.15,.115,2.7,.14)
            }
          }
          k.box('tile',navy,0,18.38,.05,16.51,.64,1.12)
          for(let i=-3;i<=3;i++)k.box('ashlar',ivory,i*2.39,19,0,1.33,.88,.86)
        })
      }
    })
    const post=s.at(d*22,-23,19)
    post.disk(0,0,.22,14)
    post.draw(k=>{
      k.lathe('metal',navy,0,0,0,[[.39,0],[.32,2],[.18,14],[0,14]],10)
      for(const a of [0,PI])k.at(0,10,0,a,()=>windRose(k,4*d*(a?-1:1),1.39,.095,1.15,navy))
      k.box('cloth',ivory,4*d,10,0,8,2.8,.096,{base:true})
      for(const j of [0,1])k.box('cloth',navy,4*d,10.12+2.41*j,0,8,.15,.14)
      beam(k,'metal',brass,[0,0,d*4],[0,9,0],.1)
    })
  }
  s.draw(k=>{
    k.box('ashlar',ivory,0,9,-37.72,21,15,.95)
    for(const y of [9,23.6,28.4])k.box('tile',navy,0,y,-37.22,21.98,.53,1.46)
    windRose(k,0,17.4,-37.15,5.31,navy)
    for(const d of sides) {
      k.box('metal',navy,d*7.79,11.75,-37.13,4.23,9.77,.31)
      k.sign(d*7.79,16.65,-36.95,3.9,5.4,d<0?'海':'港','',brass)
    }
    // A small signal gallery over the main stone gate.
    for(let i=-20;i<=20;i++)k.box('metal',navy,i*.5,29,-37.88,.12,.85,.12)
    k.box('metal',brass,0,29.82,-37.88,20.24,.18,.18)
  })
}
