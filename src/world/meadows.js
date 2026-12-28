import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import {random} from '../shared/terrain-math.js'

// Tiny folded petals, leaves and bent stems are real geometry. Move only
// the ends in the wind so the root never detaches from its triangle.
function clump(flowers){
 const rand=random(flowers?81:62)
 const points=[],color=[],indices=[]
 const leaf=new T.Color()
 function face(tint,verts){
    const i=points.length/3
    leaf.set(tint)
    for(const [x,y,z] of verts){
     points.push(x,y,z)
     color.push(leaf.r,leaf.g,leaf.b)
    }
    indices.push(i,i+1,i+2)
    if(verts.length===4)indices.push(i,i+2,i+3)
 }
 for(let i=0;i<(flowers?8:15);i++){
   const angle=rand()*6.283,dx=Math.sin(angle),dz=Math.cos(angle),offset=.28*rand()
   const x=dx*offset,z=dz*offset,h=.12+rand()*.22
   const a=dx*.12,b=dz*.12
   const t=rand()>.42?0xa6c756:0x6d9c47
   face(t,[[x-dz*.023,0,z+dx*.023],[x+dz*.023,0,z-dx*.023],[x+a,h,z+b]])
 }
 if(flowers) for(let i=-1;i<2;i++){
   const x=.18*i,z=rand()*.17-.085,h=.25+rand()*.19
   face(0x57773e,[[x-.009,0,z],[x+.007,0,z],[x+.009,h,z],[x-.006,h,z]])
   for(let j=0;j<5;j++){
     const a=j*1.2566,dx=Math.cos(a)*.068,dz=Math.sin(a)*.068
     face(0xffffff,[[x,h,z],[x+dx*.45+dz*.47,h+.007,z+dz*.45-dx*.47],[x+dx,h+.039,z+dz],[x+dx*.45-dz*.47,h+.016,z+dz*.45+dx*.47]])
   }
   face(0xffda5f,[[x-.025,h+.012,z-.013],[x,h+.018,z+.026],[x+.025,h+.012,z-.013]])
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('tint',new T.Float32BufferAttribute(color,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
export function meadows(scene,clock,plan){
 if(!plan.beds.length)return ()=>{}
 const mat=new T.MeshLambertNodeMaterial({side:T.DoubleSide})
 const pos=N.positionLocal
 const t=N.reference('value','float',clock)
 const wind=N.sin(t.mul(1.62).add(pos.x.mul(.29)).add(pos.z.mul(.45)))
 mat.positionNode=pos.add(N.vec3(wind.mul(pos.y).mul(.105),0,0))
 const leaf=N.attribute('tint','vec3')
 mat.colorNode=leaf
 mat.emissiveNode=leaf.mul(.07)
 const rand=random(195)
 const shapes=[clump(false),clump(true)],mix=new T.Color()
 const object=new T.Object3D()
 for(const [x,z,w,d,n,bloom,size] of plan.beds){
   const mesh=new T.InstancedMesh(shapes[bloom?1:0],mat,n)
   let j=0
   for(let i=0;i<n;i++){
     const a=x+(rand()-.5)*w,b=z+(rand()-.5)*d,y=plan.ground(a,b)
     if(y< -1.78||plan.obstacle(a,b,.07,y)>y+.18)continue
     object.position.set(a,y-.023,b)
     object.scale.setScalar((.66+rand()*.73)*size)
     object.rotation.y=rand()*6.283
     object.updateMatrix()
     mesh.setMatrixAt(j,object.matrix)
     const tint=bloom?bloom[Math.floor(rand()*bloom.length)]:0xe2fba2
     mesh.setColorAt(j++,mix.set(tint).multiplyScalar(.7+.52*rand()))
   }
   mesh.count=j
   mesh.receiveShadow=true
   scene.add(mesh)
 }
}
