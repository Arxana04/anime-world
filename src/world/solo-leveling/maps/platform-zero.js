import * as T from 'three/webgpu'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { arch, beam, column, disc, ring } from '../../province-craft.js'
import { random } from '../../../shared/terrain-math.js'
import { solid, vaultLevel, tunnelLevel } from './plan.js'

const {PI,cos,sin} = Math
const walls=0x3e516c, metal=0x1d2c40, porcelain=0xd9ebef, frost=0x61e2ff,
  silver=0x91aab6, amber=0xf3ac39, brass=0xb58b4c, slate=0x172136
const base={base:true}
const sides=[-1,1]
const end=-.44, low=vaultLevel, center=-114
const arches = [57.2,63.43,69.08,76.5]
// The street physically crosses this room. Give all basement solids a
// finite base, leaving the street atlas and its building walls intact.
const buried=(x,z,w,d,top=end,bottom=low-.1)=>solid(x,z,w,d,top,bottom)
buried(46,center,16,5.6,0,end)
buried(68,center,28,28,0,end)
for(const s of sides){
  buried(46,center+s*2.8,16,.32)
  buried(54,center+s*8.4,.58,11.2)
  buried(68,center+s*14,28,.58)
  for(const x of arches)buried(x,center+s*4.78,1.63,1.63)
  for(const x of [60,69,77])buried(x,center+s*12.89,1.46,1.62,low+4.2)
}
buried(82,center,.58,28)
buried(81.19,center,1.38,7.62,low+7.93)
buried(77.63,-114,2.6,2.6,low+.34)
// Match the curved lower soffits when gliding over the track.
for (const x of [57.2,63.43,69.08,76.5]){
  for(let j=-7;j<=7;j++){
    const rise=Math.sqrt(Math.max(0,4.21**2-((Math.abs(j)+.5)*.55)**2))
    buried(x,center+j*.55,.963,.55,end,low+2.98+rise)
  }
}
// Control booth partition, including a real door opening between the jambs.
buried(62, -121,16,.38,low+3.72)
buried(77.6,-121,8.8,.38,low+3.72)
buried(71.6,-121,3.2,.45,low+3.72,low+2.85)
buried(74,-125.67,5.68,1.21,low+1.46)
buried(67.2,-125.29,1.83,1.69,low+2.8)
for(const x of [41.5,46.9,52.35]){
  buried(x,center,.29,5.32,end,-1.64)
  buried(x,center,.17,4.16,-1.64,-3.17)
}

// Draw in street coordinates so stairs and supports share the same metre
// marks used by the player controller, without a second teleport or load.
function serviceTunnel(k){
  k.box('plaster',slate,46,end,center,16,.35,5.6,base)
  for(const s of sides){
    const z=center+s*2.8
    k.box('tile',walls,46,low,z,16,8.16,.32)
    for(const sign of sides) {
      const y=-1.35+.24*sign
      beam(k,'metal',silver,[38,y,center+s*.78],[54,y,center+s*.78],.13)
    }
    for(let i=0;i<9;i++) {
      const x=38.4+i*1.88
      const y=tunnelLevel(x)
      k.box('metal',metal,x,y,z-s*.221,.28,end-y,.19,base)
      k.box('daylight',i%3===1?0x286080:frost,x,y+1.02,z-s*.331,.13,1.61,.061,base)
      k.box('metal',silver,x,y-.08,z-s*.5,.062,1.06,.082)
    }
    for(const [x,u] of [[38,40],[40,46],[46,48],[48,54]]){
      const a=tunnelLevel(x),b=tunnelLevel(u)
      beam(k,'metal',silver,[x,a+.91,z-s*.51],[u,b+.91,z-s*.51],.085)
      beam(k,'metal',metal,[x,a+.12,z-s*.239],[u,b+.12,z-s*.239],.28,.17)
    }
  }
  for(let i=0;i<2;i++){
    const start=38+8*i,y=tunnelLevel(start)
    k.box('tile',0x647589,start+1,y-.32,center,2,.32,5.42)
    for(let j=0;j<10;j++){
      const x=start+2+j*.6
      const h=tunnelLevel(x+.6)
      k.box('paving',i?0x364664:0x50637b,x+.3,h-.33,center,.6,.33,5.4)
      k.box('metal',silver,x+.553,h+.002,center,.078,.014,5.18)
      for(const s of sides){
        k.box('plain',i?0x689ab5:amber,x+.273,h+.008,center+s*1.49,.461,.024,.214)
        k.box('daylight',frost,x+.56,h-.112,center+s*1.49,.09,.063,.211)
      }
    }
  }
  for(const x of [41.5,46.9,52.35]){
    k.box('metal',metal,x,-1.64,center,.29,1.21,5.32,base)
    for(const s of sides){
      k.box('daylight',0x91ffe9,x,-1.68,center+s*1.54,.151,.08,1.64,base)
      k.box('metal',silver,x,-2.87,center+s*1.87,.098,1.3,.128)
    }
    // The beam is well above the player. The suspended rods support a
    // double-sided sign, visible again on the way back to the exit.
    k.box('metal',slate,x,-3.17,center,.162,.71,4.16,base)
    k.sign(x-.097,-2.82,center,4.07,.636,x===41.5?'출입 제한':'0  승강장',x===41.5?'RESTRICTED   ·   238':'PLATFORM   0',frost,-PI/2,'ink')
    k.sign(x+.097,-2.82,center,4.07,.636,'나가는 곳   ↑','WAY OUT   ·   4',amber,PI/2,'subway')
  }
}

// The lock uses the same 24-hour face as the traveler clock. Parent the
// moving brass index to the static chamber so both are culled together.
export function sundial(tunnel){
  const hand = new Builder()
  hand.box('metal',brass,0,1.018,0,.188,2.72,.083,base)
  hand.box('daylight',0xffd77b,0,.914,.053,.087,3.152,.075,base)
  for(const s of sides){
    beam(hand,'daylight',0xffdda4,[0,2.122,.041],[s*.232,2.42,.041],.079)
    beam(hand,'daylight',0xffdda4,[s*.232,2.42,.041],[0,2.938,.041],.079)
  }
  const needle=new T.Mesh(hand.build(),tunnel.material)
  needle.position.set(80.52,low+3.96,center)
  needle.rotation.order='YXZ'
  needle.rotation.y=-PI/2
  tunnel.add(needle)
  return hour=>{needle.rotation.z=PI-hour*PI/12}
}

function seal(k){
  k.at(81.54,low+3.96,center,-PI/2,()=>{
    disc(k,'rock',0x232843,0,0,0,3.8,.49,48)
    disc(k,'metal',brass,0,0,.48,3.44,.106,48)
    disc(k,'slate',0x0c2037,0,0,.58,3.32,.09,48)
    for(const r of [1.14,2.48,3.17]){
      k.at(0,0,.693,0,()=>ring(k,'daylight',frost,0,0,0,r,.056,52),PI/2)
    }
    for(let i=0;i<24;i++){
      const a=i*PI/12
      k.at(0,0,.722,0,()=>{
        const tall=i%3===0
        const a=tall?.115:.051
        k.box('daylight',tall?0xfad67b:0x6cadf3,0,2.69,0,a,.31,.079,base)
        if(tall){
          for(const s of sides)beam(k,'metal',brass,[0,1.02,0],[s*.517,1.71,0],.128)
          for(const s of sides)beam(k,'daylight',0x2aa7ff,[s*.517,1.71,.019],[0,2.35,.019],.078)
        }
      },0,-a)
    }
    // A split brass needle set into the center of the stone lock.
    disc(k,'metal',brass,0,0,.71,.98,.11,18)
    disc(k,'daylight',0x4cceff,0,0,.83,.78,.05,18)
    disc(k,'metal',slate,0,0,.893,.59,.031,18)
    disc(k,'daylight',porcelain,0,0,.96,.121,.171,14)
  })
  k.lathe('ashlar',walls,77.63,low,center,[[1.46,0],[1.46,.12],[1.28,.19],[1.28,.33],[0,.33]],18)
  k.lathe('daylight',frost,77.63,low,center,[[1.29,.197],[1.29,.25]],18)
  ring(k,'metal',brass,77.63,low+.346,center,1.21,.066,28)
}

function signalRoom(k){
  for(const [x,w] of [[62,16],[77.6,8.8]]){
    k.box('ashlar',walls,x,low,-121,w,3.72,.38)
    k.box('metal',brass,x,low+3.46,-121,w,.159,.502,base)
    for(let j=1;j<=Math.floor(w/2);j++){
      const a=x+(j-.5)*2-w/2
      k.box('metal',metal,a,low+1.02,-120.79,1.79,1.59,.079)
      k.box('plain',0x284963,a,low+1.15,-120.74,1.59,1.33,.036)
      k.box('metal',silver,a,low+1.08,-120.706,.046,1.47,.081)
    }
  }
  k.box('metal',slate,71.6,low+2.85,-121,3.2,.87,.45,base)
  k.sign(71.6,low+3.295,-120.755,3.08,.794,'신호실','SIGNAL ROOM',amber,0,'ink')
  k.box('metal',walls,74,low,-125.67,5.68,1.42,1.21)
  k.box('metal',metal,74,low+1.36,-125.67,5.78,.1,1.26)
  for(let i=-2;i<=2;i++){
    const x=74+1.056*i
    k.box('metal',slate,x,low+1.46,-125.87,.934,.742,.231)
    k.box('daylight',i===1?0x653a42:0x2d9186,x,low+1.54,-125.74,.809,.529,.04)
    for(let j=0;j<4;j++){
      k.box('plain',0x204854,x-.173+j*.074,low+1.588,-125.706,.041,.212+.176*sin(2*j-i),.04)
      k.box('daylight',j===2?amber:frost,x-.321+.22*j,low+1.464,-125.28,.116,.052,.125)
    }
  }
  k.box('metal',metal,67.2,low,-125.29,1.83,2.8,1.69)
  for(let j=0;j<9;j++){
    k.box('metal',silver,67.2,low+.28+j*.26,-124.421,1.68,.19,.095)
    k.box('daylight',j===5?amber:0x38968d,67.84,low+.31+j*.26,-124.36,.17,.095,.04)
  }
}

export function platformZero(k){
  serviceTunnel(k)
  k.box('plaster',0x1e2c41,68,end,center,28,.35,28,base)
  k.box('paving',0x384555,68,low-.36,center,28,.36,28)
  k.box('ashlar',walls,82,low,center,.58,end-low,28)
  for(const s of sides){
    k.box('ashlar',walls,68,low,center+s*14,28,end-low,.58)
    k.box('ashlar',walls,54,low,center+s*8.4,.58,end-low,11.2)
    k.box('metal',brass,68,low+.063,center+s*1.357,27.7,.056,.093,base)
    k.box('daylight',0x488eea,68,low+.057,center+s*1.66,27.67,.027,.085)
    for(const x of arches){
      column(k,x,low,center+s*4.78,.57,end-low,0x526880)
      k.lathe('daylight',0x419ab5,x,low,center+s*4.78,[[.69,2.06],[.69,2.21]],12)
    }
    const rand=random(8031+s)
    for(const x of [60,69,77]){
      k.box('rock',0x23394e,x,low,center+s*12.89,1.46,4.2,1.62)
      for(let n=0;n<9;n++){
        const a=rand()*PI*2,r=.47*rand()
        const length=1.4+rand()*3.1
        k.at(x+r*cos(a),low,center+s*12.02+r*sin(a),a,()=>{
          k.lathe('daylight',n%3?0x2879af:0x65cdd3,0,0,0,[[.186,0],[.23,length*.72],[0,length]],5)
        },r)
      }
    }
  }
  for(let j=-15;j<16;j++){
    const x=66+j*.786
    k.box('timber',0x222238,x,low-.003,center,.214,.066,3.512)
    if(j%5===0)for(const s of sides) k.box('daylight',0x3586aa,x,low+.01,center+s*3.08,.614,.046,.22)
  }
  for(const x of arches)k.at(x,low,center,-PI/2,()=>{
    arch(k,0,2.98,0,4.21,.57,.961,0x4b576b,21)
    for(const s of sides){
      k.box('metal',brass,s*4.78,4.238,0,1.383,.25,1.388,base)
      k.box('daylight',frost,s*4.158,2.371,0,.376,.992,.193,base)
    }
    k.box('metal',metal,0,7.484,0,10.65,.52,1.148,base)
    k.box('metal',brass,0,7.18,0,.684,.37,1.25,base)
    k.box('daylight',0xf9c579,0,7.155,0,.44,.041,.82,base)
  })
  seal(k)
  signalRoom(k)
}
