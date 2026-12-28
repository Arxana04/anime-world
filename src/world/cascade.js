import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import {grain} from './black-clover/maps/surface-nodes.js'
import {random} from '../shared/terrain-math.js'

// The origin is the top lip of the fall. Each row advances in time, not
// elevation. The sheet accelerates on the way down. Camera and swimmers
// can approach either side without cutting through a sprite.
export function cascade(at,{width=20,drop=50,reach=10,runUp=0,seed=31,stream=0x8bdedb,crest=0xe5ffff,froth=true}={}){
 at.move((group,mats,{night})=>{
   const rand=random(seed)
   const geometry=new T.PlaneGeometry(1,1,Math.max(8,Math.ceil(width*1.6)),32)
   const {position,uv}=geometry.attributes
   for(let i=0;i<position.count;i++){
      const a=uv.getX(i)-.5,b=1-uv.getY(i)
      const t=.03*b+.97*b*b
      const stripes=Math.sin(a*48+seed)*.17+Math.sin(117*a+1.15)*.086
      position.setXYZ(i,width*a*(1+b*.06),.017-drop*t,reach*b+stripes*b+.09*Math.sin(t*6))
   }
   geometry.computeVertexNormals()
   const clock=N.uniform(0),nightNode=N.reference('value','float',night)
   const uvw=N.vec2(N.uv().x.mul(width),N.uv().y.mul(drop).add(clock.mul(Math.sqrt(4.91*drop))))
   const sample=(x,y)=>N.texture(grain(),uvw.mul(N.vec2(x/256,y/256))).r
   const sheets=sample(1.32,.27).mul(.56).add(sample(5.32,.39).mul(.31)).add(sample(18,1.1).mul(.13))
   const wash=N.uv().y.oneMinus()
   const white=N.smoothstep(.26,.86,sheets.add(wash.pow(7).mul(.26)))
   const flow=new T.MeshStandardNodeMaterial({transparent:true,depthWrite:false,roughness:.39,side:T.DoubleSide})
   const pigment=N.mix(N.color(stream),N.color(crest),white)
   flow.colorNode=pigment
   flow.emissiveNode=pigment.mul(nightNode.mul(-.18).add(.24))
   const strands=N.smoothstep(.012,.055,N.uv().x.min(N.uv().x.oneMinus())).oneMinus()
   flow.opacityNode=white.mul(.3).add(.67).mul(strands.mul(-.55).add(1))
   const sheet=new T.Mesh(geometry,flow)
   sheet.receiveShadow=true
   group.add(sheet)
   if(runUp>0){
     // The leading foam follows the same transverse streaks as the falling
     // sheet. Feather it to nothing upstream so there is no hard seam.
     const rapids=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false})
     const approach=new T.Mesh(new T.PlaneGeometry(width,runUp).rotateX(-Math.PI/2),rapids)
     approach.position.set(0,.022,-runUp*.5)
     const t=N.uv().y
     const velocity=N.vec2(N.uv().x.mul(width),t.mul(runUp).add(clock.mul(Math.sqrt(4.91*drop))))
     const surface=N.texture(grain(),velocity.mul(N.vec2(6/256,1.57/256))).r
     rapids.colorNode=N.mix(N.color(stream),N.color(crest),surface).mul(nightNode.mul(-.78).add(.89))
     rapids.opacityNode=N.smoothstep(.33,.72,surface).mul(t.oneMinus().pow(1.48)).mul(strands.oneMinus()).mul(.82)
     group.add(approach)
   }
   if(froth){
     const radius=Math.max(.07,Math.min(.62,width*.029))
     const n=Math.min(530,Math.ceil(width*14))
     const offset=new Float32Array(n*3)
     for(let j=0;j<offset.length;j++)offset[j]=rand()
     const foam=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false})
     const origin=N.attribute('seed','vec3')
     const life=origin.x.add(clock.mul(origin.y.add(1))).fract()
     const local=N.positionLocal.mul(life.oneMinus().mul(.92).add(.47))
     const height=life.oneMinus().mul(life).mul(origin.x.mul(9).add(16)).mul(radius)
     const centre=N.vec3(origin.y.sub(.5).mul(width*1.14),height.sub(drop).add(.42*radius),origin.z.mul(3).sub(1.8).mul(life.add(.16)).mul(4.2*radius).add(reach))
     foam.positionNode=local.add(centre)
     foam.colorNode=N.color(crest).mul(nightNode.mul(-.7).add(.86))
     foam.opacityNode=life.mul(-.91).add(.92)
     const g=new T.IcosahedronGeometry(radius)
     g.setAttribute('seed',new T.InstancedBufferAttribute(offset,3))
     const bubbles=new T.InstancedMesh(g,foam,n)
     bubbles.boundingSphere=new T.Sphere(new T.Vector3(0,-drop+1,reach),width*.64+7)
     group.add(bubbles)
   }
   return (t,dt,body,camera)=>{
     group.visible=camera.position.distanceToSquared(group.position)<430**2
     if(group.visible)clock.value=t%3600
   }
 })
}

