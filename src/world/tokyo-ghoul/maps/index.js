import * as N from 'three/tsl'
import { skins } from '../../black-clover/maps/surface-nodes.js'
import { alleyContacts } from './lanterns.js'
import {freightDuel} from '../character/foreman.js'
import { ferryMotion, lane, onLaunch, platform, quay } from './ferry.js'
import { launch } from './launch.js'
import {gardens,doors,entries} from './shopfronts.js'
import { Builder } from '../../jujutsu-kaisen/maps/fitout.js'
import { streetMaterials, streetMesh } from '../../roam-batches.js'
import { district } from './streets.js'
import { stops, people, links, floor, water, layout } from './plan.js'
import { nightscape } from './night.js'

const plan = district()
const doorways=entries(plan)
const pilot=ferryMotion()
const ferry=layout()
launch(ferry.site(0,0))
const position=pilot.state
function nearHull(x,z){
 return Math.abs(x-lane)<5 && Math.abs(z-position.z)<12
}
function support(x,z,y=Infinity){
 if (y>=platform-.44 && onLaunch(x,z,position.z))return platform
 return floor(x,z,y)
}
function obstacle(x,z,pad=.32,y=Infinity){
 const top=plan.obstacle(x,z,pad,y)
 if(!nearHull(x,z))return top
 const hull=onLaunch(x,z,position.z) && y>=-3.62?platform:-Infinity
 return Math.max(top,hull,ferry.obstacle(x-lane,z-position.z,pad,y))
}
function ceiling(x,z,y){
 const roof=plan.ceiling(x,z,y)
 if(!nearHull(x,z))return roof
 const hull=onLaunch(x,z,position.z) && y< -3.62?-3.62:Infinity
 return Math.min(roof,hull,ferry.ceiling(x-lane,z-position.z,y))
}

function build(scene, clock, {night,camera}) {
  const materials = streetMaterials(night)
  // Exterior neon and paper lanterns stay legible after the daylight
  // window shader fades. Only this ward uses the same channel for both.
  const light=N.step(N.abs(N.attribute('skin','float').sub(skins.daylight)),.5)
  const neon=N.attribute('color','vec3').mul(light).mul(N.reference('value','float',night)).mul(.87)
  for(const m of [materials.smooth,materials.detailed])m.emissiveNode=m.emissiveNode.add(neon)
  const signs = new Builder()
  for(const kit of plan.batches()){
    const mesh = streetMesh(kit, materials)
    mesh.receiveShadow=mesh.castShadow=true
    mesh.userData.fixedBatch = true
    scene.add(mesh)
    signs.signs.push(...kit.signs)
  }
  scene.add(signs.placards())
  pilot.arrive({x:22,z:quay})
  const boat=ferry.batches().next().value
  const hull=streetMesh(boat,materials)
  hull.name='Seaside • commuter launch'
  hull.receiveShadow=true
  hull.add(boat.placards())
  hull.position.set(lane,0,position.z)
  scene.add(hull)
  gardens(scene,clock)
  alleyContacts(scene)
  const open=doors(scene,doorways,materials)
  const sky=nightscape(scene,clock,signs.signs,camera,position,night)
  return {
    encounter:hit=>freightDuel(scene,hit),
    transport:pilot.transport,
    arrive:pilot.arrive,
    update(t,dt,body,camera){
      hull.position.z=position.z
      open(dt,body)
      sky.update(t,dt,body,camera)
    },
    dispose:sky.dispose,
    reflectionHeight:sky.reflectionHeight
  }
}
export const world = {
  id:'ghoul', realm:'tokyo-ghoul', number:'11',title:'Tokyo Ghoul',half:390,
  fly:true, stops,links,people,portal:{x:22,z:42,yaw:Math.PI},
  areaName({x,y,z}){
    if(y>4.28||Math.abs(z-7)>=5.81)return
    if(Math.abs(x+53)<5.81)return 'HySy ArtMask Studio'
    if(Math.abs(x+35)<5.81)return 'Helter Skelter'
  },
  floor:support,water,obstacle,ceiling, drawMap:plan.drawMap,build,
  sky:0x273655,fog:0x4d506c,density:.007,sun:0xbacbff,power:1.45,ambient:1.2
}
