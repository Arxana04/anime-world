import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { random } from '../shared/terrain-math.js'
import { grain, skins, relief } from './black-clover/maps/surface-nodes.js'
import { onRealmExit } from '../shared/realm-life.js'

// A continuous, tileable relief on solid foliage. The three channels store
// folded leaf brightness, local tint and a height for fine surface normals.
// Mip levels filter the veins away at distance. No transparent cards.
let texture
export function leafRelief(){
  if(texture)return texture
  const n=256, pixels=new Uint8Array(n*n*4)
  const next=random(34287)
  for(let i=0;i<n*n;i++)pixels.set([66,113,55,255],4*i)
  for(let branch=0;branch<245;branch++){
    const x=next()*n,y=next()*n,a=next()*6.28,hue=next()
    const shade=.4+next()*.42
    for(let pair=0;pair<4;pair++)for(const side of [-1,1]){
      const angle=a+side*(1.04-pair*.125+next()*.32)
      const s=Math.sin(angle),c=Math.cos(angle)
      const len=3.4+next()*3.7, w=len*(.42+next()*.16)
      const cx=Math.round(x+Math.cos(a)*pair*6+c*len)
      const cy=Math.round(y+Math.sin(a)*pair*6+s*len)
      const light=shade+pair*.063+next()*.07
      const r=Math.ceil(len)
      for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){
        const u=(c*i+s*j)/len,v=(c*j-s*i)/w
        const span=Math.abs(u)**1.55+v*v
        if(span>1)continue
        const k=(((cy+j+n)%n)*n+(cx+i+n)%n)*4
        const vein=Math.abs(v)<.108?.13:0
        pixels[k]=Math.min(255,Math.floor((light+vein+.106*v-.11*span)*240))
        pixels[k+1]=Math.floor(228*hue+26*pair/4)
        pixels[k+2]=Math.floor(212-84*span+45*vein)
      }
    }
  }
  const atlas=new T.DataTexture(pixels,n,n)
  atlas.magFilter=T.LinearFilter
  atlas.minFilter=T.LinearMipmapLinearFilter
  atlas.generateMipmaps=true
  atlas.wrapS=atlas.wrapT=T.RepeatWrapping
  atlas.needsUpdate=true
  texture=atlas

  onRealmExit(()=>{
    atlas.dispose()
    texture=undefined
  })
  return atlas
}

// Reuse the same light response for the pine groves, clipped hedges and
// street canopies. Trunks in instanced batches keep a longitudinal grain.
export function canopyMaterial(night){
  const m=new T.MeshStandardNodeMaterial()
  const p=N.positionWorld
  const id=N.attribute('skin','float')
  const color=N.attribute('color','vec3')
  const leaf=N.step(N.abs(id.sub(skins.canopy)),.5)
  const bark=N.step(N.abs(id.sub(skins.timber)),.5)
  const t=leafRelief()
  const u=N.vec2(p.x.add(p.z.mul(.71)),p.y.sub(p.x.mul(.35)).add(p.z.mul(.12)))
  const crown=N.texture(t,u.mul(.445))
  const top=N.texture(t,p.xz.mul(.39))
  const shape=N.mix(crown,top,N.smoothstep(.42,.91,N.abs(N.normalWorld.y)))
  const spot=N.texture(grain(),u.mul(.009)).r
  const grainLine=N.texture(grain(),N.uv().mul(N.vec2(.141,.015))).r
  const wood=grainLine.sub(.5).mul(.72).add(spot.sub(.5).mul(.34))
  const tint=N.mix(N.vec3(.87,.97,1.06),N.vec3(1.14,1.06,.86),shape.g)
  const warmth=shape.r.mul(.94).add(.29).add(spot.sub(.5).mul(.52))
  const foliage=tint.mul(warmth)
  const lit=color.mul(N.mix(N.vec3(1).add(wood.mul(bark)),foliage,leaf))
  const rim=N.dot(N.normalView,N.positionViewDirection).abs().oneMinus().pow(2)
  const beam=N.reference('value','float',night).oneMinus().mul(.8).add(.2)
  m.colorNode=lit
  m.roughnessNode=N.float(.93).sub(leaf.mul(shape.r.mul(.19)))
  m.normalNode=relief(leaf.mul(shape.b).add(wood.mul(bark)),.0048)
  m.emissiveNode=lit.mul(rim.mul(.145).add(.084)).mul(beam).mul(leaf)
  return m
}
