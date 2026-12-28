import * as T from 'three/webgpu'
import {random} from '../../../../shared/terrain-math.js'

const {sin,cos,PI,hypot}=Math

// Each drifting petal has a bent keel and two lobes. Keep the phase anchored
// to the region clock so returning to a grove never restarts the shower.
function shower(site,width,depth,height,colors,seed,count,speed){
 site.move(group=>{
  const rand=random(seed),geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute([
   0,0,-.076, -.041,.012,.031, -.024,.021,.059, 0,.004,.045,
   .024,.021,.059, .041,.012,.031, 0,-.01,.012,
  ],3))
  geometry.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6])
  geometry.computeVertexNormals()
  const mat=new T.MeshLambertNodeMaterial({side:T.DoubleSide,emissive:colors[0],emissiveIntensity:.15})
  const petals=new T.InstancedMesh(geometry,mat,count)
  const transform=new T.Object3D(),tint=new T.Color()
  const list=Array.from({length:count},(_,i)=>{
   petals.setColorAt(i,tint.set(colors[i%colors.length]))
   return [(rand()-.5)*width,(rand()-.5)*depth,rand(),rand()*.6+.71,.42+.87*rand()]
  })
  petals.instanceMatrix.setUsage(T.DynamicDrawUsage)
  petals.boundingSphere=new T.Sphere(new T.Vector3(0,height*.5,0),hypot(width,depth,height)*.5+4)
  group.add(petals)
  return (time,dt,body,camera)=>{
   petals.visible=camera.position.distanceToSquared(group.position)<(96+petals.boundingSphere.radius)**2
   if(!petals.visible)return
   list.forEach(([x,z,phase,drift,scale],i)=>{
    const t=time*drift+phase*45,f=(phase+time*speed*drift/height)%1
    transform.position.set(x+1.28*sin(t)+f*2,.12+height*(1-f)+.1*sin(t*3),z+cos(t*1.29))
    transform.rotation.set(t*3,phase*PI+t*1.68,sin(t*2))
    transform.scale.setScalar(scale*Math.min(1,f*12,(1-f)*17))
    transform.updateMatrix()
    petals.setMatrixAt(i,transform.matrix)
   })
   petals.instanceMatrix.needsUpdate=true
  }
 })
}
export function weather(p){
 shower(p.site(-156,-121),14,43,4.68,[0xe7bcff,0xac89e2,0xffebff],304,283,.59)
 shower(p.site(-156,168),42,44,8,[0xffdbe9,0xffb0cc,0xfff6ee],653,227,.73)
 shower(p.site(156,168),13,122,9,[0xffb057,0xcc3a21,0xe99232],312,173,.96)
 shower(p.site(156,-137),12,53,9,[0xd4efed,0x92b7af,0xd1e3f1],391,101,.31)
}
