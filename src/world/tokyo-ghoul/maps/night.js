import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { grain } from '../../black-clover/maps/surface-nodes.js'
import { lane } from './ferry.js'
import { shore, ground } from './plan.js'

// The same sign transforms place the pools of neon on the street below. A
// single low frequency map makes the cost independent of the number of shops.
function illumination(signs){
 const canvas=document.createElement('canvas')
 const dim=canvas.width=canvas.height=1536
 const ctx=canvas.getContext('2d')
 ctx.scale(dim/512,dim/512)
 ctx.translate(256,256)
 ctx.fillStyle='#000'
 ctx.fillRect(-256,-256,512,512)
 ctx.globalCompositeOperation='lighter'
 function lamp(x,z,color,r){
   const fill=ctx.createRadialGradient(x,z,0,x,z,r)
   const tint='#'+color.toString(16).padStart(6,'0')
   fill.addColorStop(0,tint+'d6')
   fill.addColorStop(.34,tint+'6a')
   fill.addColorStop(1,tint+'00')
   ctx.fillStyle=fill
   ctx.fillRect(x-r,z-r,r*2,r*2)
 }
 for(const {m,stripe,w} of signs){
   const e=m.elements
   if(e[13]<0 || w<2)continue
   // Keep indoor shelf labels from illuminating the lane through a wall.
   // Opposing shopfronts are six metres apart here instead of an avenue.
   if(Math.abs(e[12]+44)<16 && e[14]>0 && e[14]<16){
     if(Math.abs(e[12]+44)>3 || e[13]<3.5 || e[10]<-.9)continue
     ctx.globalAlpha=.54
     lamp(e[12]+e[8]*.58,e[14]+e[10]*.6,stripe,5.72)
     ctx.globalAlpha=1
   }else lamp(e[12]+e[8]*1.3,e[14]+e[10]*1.3,stripe,Math.min(15,6+w))
 }
 for(const [x,z,c] of [[0,7,0xff9942],[-88,95,0xfda670],[88,12,0x66bbff],[-88,-72,0xeb3249],[88,-77,0xfd3914]]){
   for(const s of [-1,1])lamp(x+s*4,z,c,11)
 }
 const map=new T.CanvasTexture(canvas)
 map.flipY=false
 map.colorSpace=T.SRGBColorSpace
 return map
}

function coastline(){
 const axis=[-700,-222,-shore,-192,0,192,shore,222,700]
 const pos=[],index=[]
 const n=axis.length
 for(const [i,z] of axis.entries())for(const [j,x] of axis.entries()){
    pos.push(x,ground(x,z),z)
    const k=i*n+j
    if(i && j){
      // On the four corners split the plane along the seam of the two banks.
      if(x+axis[j-1]>0 !== z+axis[i-1]>0)index.push(k-n-1,k-1,k-n,k-n,k-1,k)
      else index.push(k-n-1,k-1,k,k-n-1,k,k-n)
    }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setIndex(index)
 geometry.computeVertexNormals()
 return geometry
}

export function nightscape(scene,clock,signs,camera,ferry,night){
 const dark=N.reference('value','float',night)
 const t=N.reference('value','float',clock)
 const p=N.positionWorld.xz
 const noise=uv=>N.texture(grain(),uv).r
 const view=N.positionWorld.sub(N.cameraPosition).normalize()
 const sky=new T.MeshBasicNodeMaterial({fog:false,side:T.BackSide,depthWrite:false})
 const q=view.xz.div(view.y.max(.04)).mul(.029).add(N.vec2(t.mul(.00043),0))
 const cloud=noise(q).mul(.63).add(noise(q.mul(3.1)).mul(.37))
 const moon=view.dot(N.vec3(.27,.48,-.83).normalize()).max(0)
 const gradient=N.mix(N.color(0x956682),N.color(0x101a3b),N.smoothstep(.01,.54,view.y))
 sky.colorNode=N.mix(gradient,N.color(0x384366),N.smoothstep(.28,.8,cloud).mul(N.smoothstep(.01,.3,view.y)))
   .add(N.color(0xc2dcff).mul(moon.pow(44).mul(.32).add(N.smoothstep(.9986,.99885,moon).mul(2.2))))
 const dome=new T.Mesh(new T.SphereGeometry(3600,32,20), sky)
 dome.userData.realmSky=true
  dome.renderOrder=75
 scene.add(dome)
 const map=illumination(signs)
 const solid=new T.MeshStandardNodeMaterial()
 const road=p.div(44).fract().sub(.5).abs().mul(44)
 const border=N.min(road.x,road.y), other=N.max(road.x,road.y)
 const curb=N.smoothstep(3.12,3.22,border)
 const salt=noise(p.mul(.21))
 const pools=noise(p.mul(.0021)).mul(.64).add(noise(p.mul(.013)).mul(.36))
 const damp=N.smoothstep(.33,.68,pools)
 const stone=N.smoothstep(0,.032,N.min(p.x.fract(),p.y.fract()))
 const foot=N.mix(N.color(0x283349),N.color(0x525573),stone)
 const zebra=N.smoothstep(2.86,2.93,border).oneMinus().mul(N.smoothstep(.06,.14,other.sub(4.7).abs().sub(.89)).oneMinus())
 const city=N.max(p.x.abs(),p.y.abs())
 const painted=N.smoothstep(189,191,city).oneMinus()
 const stripe=border.div(.77).fract()
 const paint=zebra.mul(N.smoothstep(.21,.25,stripe)).add(
   N.smoothstep(.039,.066,border).oneMinus().mul(N.smoothstep(6.95,7.05,other)).mul(N.step(.38,other.div(3.8).fract())))
 const asphalt=N.mix(N.color(0x172033),foot,curb)
 const stonework=N.mix(asphalt,N.color(0xbcb4b5),paint.mul(painted))
 solid.colorNode=stonework.mul(salt.mul(.4).add(.77))
 solid.roughnessNode=N.mix(.81,.2,damp)
 solid.metalnessNode=damp.mul(.18)
 const lit=(at)=>N.texture(map,at.div(512).add(.5)).rgb
 const reflection=p.add(view.xz.mul(4.4).div(view.y.abs().add(.31)))
 const smear=lit(reflection.add(salt.sub(.5).mul(2.2)))
 // Wet stone reflects the actual moving traveller and signs. Small
 // variations in the film break up the reflected image close to the lens.
 const mirror=N.reflector({resolutionScale:.5,bounces:false})
 mirror.target.rotation.x=-Math.PI/2
 scene.add(mirror.target)
 const ripple=noise(p.mul(.068)).sub(.5)
 mirror.uvNode=N.screenUV.flipX().add(N.vec2(salt.sub(.5).mul(.0023),ripple.mul(.017))).clamp(.002,.998)
 const fresnel=N.pow(N.abs(view.y).oneMinus(),3)
 const tint=lit(p).mul(.31).add(smear.mul(damp.mul(.28)).mul(salt.add(.32)))
 const intensity=damp.mul(.63).add(.06).mul(fresnel.mul(.63).add(.42))
 // Reflected sign colour loses contrast in daylight while specular pools
 // still pick up sky, silhouettes and the moving traveller.
 solid.emissiveNode=tint.mul(dark.mul(.87).add(.13))
   .add(mirror.rgb.clamp(0,2).mul(intensity).mul(dark.mul(.29).add(.71)))
 const lights=[-2.35,2.35].map(x=>{
   const light=new T.PointLight(0xffb663,14,8,2)
   light.position.set(x,2.31,-1.77)
   scene.add(light)
   return light
 })
 const mesh=new T.Mesh(coastline(),solid)
 mesh.receiveShadow=true
 scene.add(mesh)

 // One pass follows the surface in front of the viewer. Keep both
 // receivers out of its virtual camera to prevent texture feedback.
 const sea=N.uniform(0)
 const boat=N.uniform(new T.Vector2())
 const water=new T.MeshStandardNodeMaterial({roughness:.19,metalness:.26})
 const broad=noise(p.mul(N.vec2(.0024,.017)).add(N.vec2(0,t.mul(.0016))))
 const chop=noise(p.mul(N.vec2(.007,.042)).add(N.vec2(t.mul(.0011),0)))
 const wave=broad.add(chop).mul(.5)
 const swell=p.y.mul(3.3).sub(t.mul(1.6)).add(broad.mul(9)).sin().mul(.38)
 const ripples=N.vec2(chop.sub(.5).mul(.015),wave.sub(.5).add(swell).mul(.047))
 const glimmer=mirror.sample(N.screenUV.flipX().add(ripples).clamp(.002,.998)).rgb.clamp(0,3)
 const look=N.abs(view.y).oneMinus()
 const impact=p.x.sub(lane).abs()
 const stern=boat.x.sub(p.y).mul(boat.y.sign())
 const tail=stern.sub(7).max(0)
 const swellWidth=impact.sub(tail.mul(.28).add(3.12)).abs()
 const speed=N.smoothstep(0,7,boat.y.abs())
 const wake=N.smoothstep(.13,2.2,swellWidth).oneMinus()
   .mul(N.smoothstep(-9,-6,stern)).mul(N.smoothstep(8,43,stern).oneMinus()).mul(speed)
 const foam=wake.mul(N.smoothstep(.25,.68,chop.add(broad.mul(.18))))
 water.colorNode=N.mix(
   N.mix(N.color(0x1d5061),N.color(0x39778c),wave),
   N.mix(N.color(0x0e1931),N.color(0x24355a),wave),dark)
 water.emissiveNode=glimmer.mul(look.mul(.4).add(.34)).mul(sea)
   .add(N.color(0x799cca).mul(wave.pow(5)).mul(look))
   .add(N.color(0x98e3fa).mul(foam).mul(.75))
 // The shore descends 1 m for every 4 m. Cut out its dry interior.
 const coastlineRadius=(shore+1.8*4-.05)*Math.SQRT2
 const bay=new T.Mesh(new T.RingGeometry(coastlineRadius,4300,4,1,Math.PI/4).rotateX(-Math.PI/2),water)
 bay.position.y=-1.8
 scene.add(bay)
 camera.layers.enable(3)
 mirror.reflector.getVirtualCamera(camera).layers.disable(3)
 mesh.layers.set(3)
 bay.layers.set(3)
 return {
   reflectionHeight:()=>mirror.target.position.y,
   update(t,dt,body,camera){
     dome.position.copy(camera.position)
     bay.visible=mesh.visible=body.y>-4
     const distance=Math.max(Math.abs(camera.position.x),Math.abs(camera.position.z))
     sea.value=T.MathUtils.smoothstep(distance,179,206)
     mirror.target.position.y=-1.8*sea.value
     boat.value.set(ferry.z,ferry.speed)
     // One pair of practicals serves four rooms. While walking across
     // the lane each light stays at its own counter until out of view.
     const alley=Math.abs(body.x+44)<21 && Math.abs(body.z-7)<17
     const second=body.z-body.x>88
     for(const [i,light] of lights.entries()){
        if(alley){
          light.position.set(i?-31.78:-55.21,2.73,7)
          light.color.setHex(i?0xff9953:0xffdfaa)
          light.distance=9
          light.intensity=29
        }else{
          light.position.set((second?-88:0)+(i?2.35:-2.35),2.31,(second?88:0)-1.77)
          light.color.setHex(0xffb663)
          light.distance=8
          light.intensity=14
        }
     }
   },
   dispose(){mirror.dispose();map.dispose()}
 }
}
