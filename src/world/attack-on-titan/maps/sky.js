import * as T from 'three/webgpu'
import { color, mix, dot, uniform, positionLocal, smoothstep, texture, vec2, float } from 'three/tsl'
import { time } from './materials/surfaces.js'
import { noise } from './world/layout.js'
import { seeded } from './core/math.js'

// A small tile of periodic noise gives a continuous moving cloud deck above the
// wall. Sampling along the view ray keeps it still when the camera translates.
function billows(){
  const data=new Uint8Array(256*256)
  for(let z=0;z<256;z++)for(let x=0;x<256;x++){
    const u=x/256,v=z/256
    let f=0
    for(let k=5;k<161;k*=2){
      const a=u*k,b=v*k
      const n=(a)=>(1-v)*noise(a,b)+v*noise(a,b-k)
      f+=((1-u)*n(a)+u*n(a-k))*5/k
    }
    data[z*256+x]=T.MathUtils.clamp(126+101*f,0,255)
  }
  const map=new T.DataTexture(data,256,256,T.RedFormat)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.minFilter=T.LinearMipmapLinearFilter
  map.magFilter=T.LinearFilter
  map.generateMipmaps=map.needsUpdate=true
  return map
}
export function atmosphere(w,sunDir){
  const map=billows()
  const dir=positionLocal.normalize(), h=dir.y.max(0)
  const uv=dir.xz.div(h.add(.09)).mul(.165).add(vec2(time.mul(.0018),time.mul(.0004)))
  const cloud=texture(map,uv).r
  const scattered=smoothstep(.48,.66,cloud).mul(smoothstep(.016,.26,h))
  const light=dot(dir,uniform(sunDir)).max(0)
  const air=mix(color(0xc7dce2),color(0x2678c2),h.sqrt())
  const silver=mix(color(0xb5c6df),color(0xfff9ed),smoothstep(.53,.78,cloud))
  const mat=new T.MeshBasicNodeMaterial({fog:false,side:T.BackSide,depthWrite:false})
  mat.colorNode=mix(air,silver,scattered).add(color(0xffdda7).mul(light.pow(16).mul(.4).add(light.pow(1400).mul(4))))
  const sky=new T.Mesh(new T.SphereGeometry(3400,42,24),mat)
  sky.userData.realmSky=true
  sky.renderOrder=100
  sky.frustumCulled=false
  w.scene.add(sky)
  // Wisps rise from the chimney outlets. All plumes share one soft alpha draw.
  const plume=new T.MeshBasicNodeMaterial({transparent:true,depthWrite:false,color:0xaea9a3})
  const age=positionLocal.y.add(.5)
  plume.opacityNode=float(.17).mul(float(1).sub(positionLocal.length().mul(2).pow(2)).max(0)).mul(float(1).sub(age.mul(.7)))
  const wisps=new T.InstancedMesh(new T.PlaneGeometry(),plume,w.smoke.length*5)
  wisps.frustumCulled=false
  w.scene.add(wisps)
  const r=seeded(412), phases=w.smoke.map(()=>r())
  const p=new T.Object3D()
  return { dispose(){map.dispose()}, update(t){
    sky.position.copy(w.camera.position)
    p.quaternion.copy(w.camera.quaternion)
    let index=0
    for(const [i,base] of w.smoke.entries()){
      if(base.distanceToSquared(sky.position)>185**2)continue
      for(let j=0;j<5;j++){
        const a=(phases[i]+t*.165+j/5)%1
        p.position.copy(base)
        p.position.y+=a*6
        p.position.x+=a*a*3+a*.3*Math.sin(i+t*1.2+j)
        p.position.z+=a*.55*Math.sin(i+a*7)
        p.scale.setScalar((.55+3.2*a)*Math.min(1,(1-a)*5,a*13))
        p.updateMatrix()
        wisps.setMatrixAt(index++,p.matrix)
      }
    }
    wisps.count=index
    wisps.instanceMatrix.needsUpdate=true
  }}
}
