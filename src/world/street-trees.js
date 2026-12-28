import { beam } from './province-craft.js'

// Uneven lobes and small folds on the silhouette, with dark leaves under
// each whorl. These are opaque triangles in the existing district meshes.
const leaf=[0x1e3a2b,0x345438,0x547640,0x75944b,0x91ad59]
export function foliage(k,rand,x,y,z,r,h,season=leaf,steps=7) {
 const top=[x+r*.12,y+h*.79,z-r*.14],root=[x,y-h*.64,z]
 const edge=[]
 for(let i=0;i<steps;i++){
   const a=2*Math.PI*i/steps
   const l=r*(.76+rand()*.39)
   edge.push([x+l*Math.sin(a),y+h*(rand()-.52)*.54,z+l*Math.cos(a)])
 }
 for(let i=0;i<steps;i++){
   const a=edge[i],b=edge[(i+1)%steps]
   k.face('plain',season[2+Math.floor(rand()*3)],[a,b,top])
   k.face('plain',season[rand()>.4?1:0],[b,a,root])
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
