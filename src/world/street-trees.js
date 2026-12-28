import { Color, Vector3 } from 'three/webgpu'
import { beam } from './province-craft.js'

// Each whorl is closed, so a crown stays full when seen from a balcony.
// Share the rim's normal and tint across adjacent triangles. A few pointed
// tips extend beyond the main volume without another draw or material.
const leaf=[0x1e3a2b,0x345438,0x547640,0x75944b,0x91ad59]
const swatch=new Color()
export function foliage(k,rand,x,y,z,r,h,season=leaf,steps=7) {
  const edge=[],normals=[],tones=[]
  for(let i=0;i<steps;i++){
    const a=2*Math.PI*i/steps
    const l=r*(.76+rand()*.39)
    const height=h*(rand()-.52)*.54
    const u=Math.sin(a),v=Math.cos(a)
    edge.push([x+l*u,y+height,z+l*v])
    normals.push(new Vector3(u,.18+height/h,v).transformDirection(k.m))
  }
  for(let i=0;i<steps;i++) {
    // Retain the previous number of seeded samples so nearby trees and
    // street furniture do not move when only the shading changes.
    const t=rand()*.55+rand()*.45
    tones.push(swatch.set(season[t>.78?3:t>.23?2:1]).clone())
  }
  const up=new Vector3(0,1,0).transformDirection(k.m)
  const top=[x+r*.12,y+h*.79,z-r*.14],root=[x,y-h*.64,z]
  function side(a,b,p,c,normal){
    const offset=k.normal.length
    k.face('canopy',c,[edge[a],edge[b],p])
    normals[a].toArray(k.normal,offset)
    normals[b].toArray(k.normal,offset+3)
    normal.toArray(k.normal,offset+6)
    tones[a].toArray(k.rgb,offset)
    tones[b].toArray(k.rgb,offset+3)
  }
  const down=up.clone().negate()
  for(let i=0;i<steps;i++){
    const j=(i+1)%steps
    side(i,j,top,season[4],up)
    side(j,i,root,season[0],down)
    if(r>.42&&i%3===1){
      const a=edge[i],b=edge[j]
      const point=[a[0]+(a[0]-x)*.38,a[1]-.14*h,a[2]+(a[2]-z)*.38]
      const join=[a[0]*.67+b[0]*.33,a[1]*.67+b[1]*.33,a[2]*.67+b[2]*.33]
      k.face('canopy',season[3],[a,point,join])
      k.face('canopy',season[1],[a,join,point])
    }
  }
}
export function streetTree(k,rand,x,y,z,h,season=leaf) {
 const r=h*.019
 k.lathe('timber',0x594239,x,y,z,[[r*1.83,0],[r*1.22,h*.075],[r,h*.32],[r*.58,h*.65],[0,h*.82]],7)
 for(let j=0;j<7;j++){
   const a=j*2.4+rand()*.41,l=h*(.15+.07*rand())*(1-j/11)
   const dx=Math.sin(a),dz=Math.cos(a)
   const b=[x+dx*l*.54,y+h*(.5+j*.038),z+dz*l*.54]
   const c=[x+dx*l,b[1]+h*(.09+rand()*.08),z+dz*l]
   beam(k,'timber',0x543c31,[x,b[1]-.126*h,z],b,r*.85)
   beam(k,'timber',0x543c31,b,c,r*.5)
   foliage(k,rand,...c,h*.146,h*.19,season)
   for(let m=0;m<4;m++){
     const t=a+m*1.832
     foliage(k,rand,c[0]+Math.sin(t)*h*.108,c[1]+h*(.14*rand()-.05),
       c[2]+Math.cos(t)*h*.108,h*(.052+.063*rand()),h*.11,season,5)
   }
 }
 foliage(k,rand,x,y+h*.89,z,h*.157,h*.188,season)
}

export function hedge(k,rand,x,z,w,d,y,h){
 const count=Math.ceil(w/.43),rows=Math.max(1,Math.ceil(d/.63))
 k.box('plain',0x233e2e,x,y,z,w-.11,h*.76,d-.09)
 for(let j=0;j<count;j++)for(let i=0;i<rows;i++){
   const u=x+w*((j+.5)/count-.5),v=z+d*((i+.5)/rows-.5)
   foliage(k,rand,u,y+h*(.55+.17*rand()),v,.39,h*.58,leaf,6)
 }
}
