import { PI, beam, brass, circle, counter, disc, iron, ivory, lantern, moving, outcrop, sides, timber } from '../../../province-craft.js'
import { townHouse } from '../../../streetscape.js'
import { atelier, hall } from './halls.js'

const rust=0xad5238, chalk=0xe3bd8a, ink=0x423737
const bedrock=[0x75433b,0xa76148,0xc58052,0xe2a16b]

function shard(k,x,y,z,i,size=1){
  const colors=[0x48c9c4,0x308795,0x78e3df,0x538aae]
  const radius=.2*size, h=(.53+.11*Math.sin(i*9.3))*size
  function point(a,b,r){return [x+radius*r*Math.sin(a),y+h*b,z+radius*r*Math.cos(a)]}
  circle(5,(a,j)=>{
    const b=a+2*PI/5
    k.face('glass',colors[(j+1)%4],[point(a,0,.7),point(b,0,.7),point(b,.71,1),point(a,.71,1)])
    k.face('daylight',colors[j%4],[point(a,.71,1),point(b,.71,1),point(0,1.32,0)])
  })
}

function windingHouse(at){
  at.block('rubble',ink,0,-.21,0,9.2,3.42,10)
  at.draw(k=>{
    for(const x of sides)for(const z of sides){
      beam(k,'timber',timber,[x*4,3,z*4],[x*2.7,24,z*1.5],.59)
      for(let i=0;i<4;i++){
        const y=3+i*5.1,r=4.1-i*.32,d=4.1-i*.6
        beam(k,'timber',ink,[x*r,y,z*d],[-x*(r-.32),y+5.1,z*(d-.6)],.32)
        beam(k,'timber',ink,[x*r,y,z*d],[x*(r-.32),y+5.1,-z*(d-.6)],.31)
        k.box('metal',iron,x*r,y,z*d,.67,.55,.73)
      }
    }
    k.box('timber',timber,0,23.7,0,9,.62,6.8,{base:true})
    k.hip('tile',rust,0,24.25,0,10,7,3.7)
  })
  at.hit(0,0,8.8,9,24.3,3)
  at.move((group,mats)=>{
    const gear=moving(group,mats,k=>{
      disc(k,'metal',iron,0,0,0,3.26,.42)
      disc(k,'timber',timber,0,0,.43,2.97,.14)
      disc(k,'metal',ink,0,0,.58,2.7,.06)
      circle(24,(a,i)=>k.at(0,0,0,0,()=>{
        k.box('metal',brass,0,3.16,0,.39,.4,.39,{base:true})
        if(i%3===0)k.box('timber',0xbe8755,0,0,.68,.21,2.91,.13)
      },0,a))
      disc(k,'metal',brass,0,0,.71,.63,.23)
    })
    gear.position.set(0,18,3)
    return (t,dt,b,camera)=>{
      group.visible=camera.position.distanceToSquared(group.position)<240**2
      gear.rotation.z=t*.42
    }
  })
}

function bastion(at,h,w){
  at.block('brick',rust,0,0,0,w,h,w)
  at.block('ashlar',chalk,0,h,0,w+1.3,2,w+1.3)
  at.draw(k=>{
    for(let i=0;i<4;i++)k.at(0,0,0,i*PI/2,()=>{
      k.crenels('ashlar',chalk,0,h+2,w/2,w,.96)
      for(const s of sides){
        k.box('ashlar',chalk,s*(w/2-.41),0,w/2,.84,h,.93)
        for(let j=2;j<h-3;j+=5)k.box('glass',iron,s*w*.21,j,w/2,.76,2.34,.15)
      }
      k.at(0,h-3,w/2+.08,0,()=>k.box('metal',brass,0,-1.18,0,2.36,2.36,.15),0,PI/4)
    })
    shard(k,0,h+2,0,w,14)
  })
  at.disk(0,0,2.8,h+12,h+2)
}

function mineRail(track,offset){
  track.draw(k=>{
    for(let i=0;i<77;i++){
      k.box('timber',timber,0,-.04,i*1.1,2.28,.12,.32)
      for(const d of sides)k.box('metal',iron,d*.92,.08,i*1.1,.11,.045,.11)
    }
    for(const d of sides){
      k.box('metal',iron,d*.71,.08,41.8,.13,.106,84.1)
      k.box('metal',0xb8a699,d*.71,.186,41.8,.16,.026,84.1)
    }
  },134)
  for(const z of [offset,offset+4.6,offset+9.2]){
    const cart=track.at(0,z)
    cart.hit(0,0,1.94,3.5,2.04)
    cart.draw(k=>{
      k.box('timber',timber,0,.83,0,1.85,.17,3.25,{base:true})
      for(const d of sides){
        k.box('timber',0x9b6039,d*.86,1,0,.12,.83,3.2)
        k.box('timber',0x9b6039,0,1,d*1.54,1.63,.83,.12)
        k.box('metal',iron,d*.86,1.82,0,.16,.08,3.34)
        for(const x of sides){
          k.box('metal',iron,d*.91,.91,x*1.46,.134,.93,.161)
          k.at(d*.63,.54,x,PI*d/2,()=>{
            disc(k,'metal',iron,0,0,0,.34,.17,12)
            disc(k,'metal',brass,0,0,.18,.11,.12,8)
          })
        }
      }
      for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)shard(k,j*.47,1.4,i*.54,i+j,1.17+.23*Math.cos(j+i))
    })
  }
}

export function diamond(p){
  const base=p.site(176,176)
  const assay=hall(base.at(0,-36),{name:'Assay Exchange',height:9,roof:ink,wall:chalk,accent:rust})
  atelier(base.at(31,0,0,-PI/2),'Lapidary',rust,chalk,0x367f87,shard)
  for(const s of sides){
    mineRail(base.at(s*7,-9),s===1?49:63)
    windingHouse(base.at(s*22,24))
    bastion(base.at(s*19,-34),27,12)
    bastion(base.at(s*14,-54),38,10)
    for(let i=0;i<8;i++){
      const z=i*18-67
      if(i===4)continue
      outcrop(base.at(s*(68+p.rand()*8),z,-2),13+p.rand()*9,17,23+p.rand()*31,bedrock,i+s)
      outcrop(base.at(s*58,z),8,9,9+p.rand()*12,bedrock,i)
    }
    for(const z of [-15,5,31,51,71])lantern(base,s*5.4,z)
    for(let i=0;i<26;i++){
      const x=s*(10.8+p.rand()*14),z=69+p.rand()*9,r=.34+p.rand()*.89
      outcrop(base.at(x,z),r,r*.84,r*(.61+p.rand()),bedrock,i,6)
    }
    for(const z of [-54,-36,-17,15,32,51])for(const x of [33,45]){
      townHouse(base.at(s*x,z,0,-s*PI/2),{w:11,d:9,levels:1+Math.floor(p.rand()*3),wall:x===33?ivory:chalk,roof:rust,pitched:z%2===0,awning:z===15?rust:null})
    }
    for(const z of [43,59])townHouse(base.at(s*16,z,0,-s*PI/2),{w:13,d:11,levels:2,brick:true,wall:chalk,roof:ink,shutters:rust})
    for(const z of [-12,11,25]){
      const load=base.at(s*10,z)
      load.block('timber',timber,0,0,0,3.53,1.3,2.5)
      load.draw(k=>{
        for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++)shard(k,i*.63,1.29,j*.71,i+j,1.52)
        for(const d of sides)k.box('metal',iron,d*1.41,0,0,.17,1.34,2.58)
      },130)
    }
    for(const z of [-4.5,4.5]){
      const bench=assay.at(s*5.8,z)
      counter(bench,0,0,4.93)
      bench.draw(k=>{
        for(let i=0;i<6;i++)shard(k,(i-2.5)*.7,1.03,0,i)
        for(const d of sides){
          k.lathe('metal',brass,d*2,1.03,0,[[.13,0],[.04,.21],[.04,.93],[.36,1.05]],8)
          k.lathe('glass',0xffe494,d*2,2.08,0,[[.28,0],[.22,.35],[0,.46]],8)
        }
      })
    }
  }
  // Hoist cables sag between the drum houses. Sample the same parabola at
  // both ends of each segment so the joints stay continuous.
  base.draw(k=>{
    const point=(x,z)=>[x,14+4*(x/22)**2,z]
    for(const z of [22,26])for(let x=-22;x<22;x+=2)beam(k,'metal',iron,point(x,z),point(x+2,z),.098)
    for(const x of [-12,6,15]){
      const y=point(x,22)[1]
      for(const s of sides)beam(k,'metal',iron,[x,y,22],[x+s*1.05,y-2,22],.084)
      k.box('metal',iron,x,y-3.5,22,2.27,1.5,1.9,{base:true})
      for(let i=-1;i<=1;i++)shard(k,x+i*.61,y-2,22,i,1.53)
    }
  })
}
