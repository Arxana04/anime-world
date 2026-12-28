import { Color } from 'three/webgpu'
import { province, segment } from '../../../province-plan.js'
import { mountainStone, ridges } from '../../../orography.js'
import { outcrop, sides, lantern } from '../../../province-craft.js'
import { naturalArch } from '../../../strata.js'
import { weatherBands } from '../../../weather-bands.js'
import { lerp, smooth } from '../../../../shared/terrain-math.js'

const { abs, min } = Math
const peaks = ridges([
  [-187, -308, 156, 121, 93], [-326, -196, 121, 190, 116], [-329, -26, 135, 132, 84],
  [-296, 94, 145, 153, 152], [-205, 44, 141, 137, 139], [-54, 73, 126, 139, 92],
  [-315, 308, 148, 148, 124], [-133, 348, 167, 102, 82], [12, 288, 146, 132, 137],
  [52, 179, 81, 138, 118], [193, 320, 176, 136, 147], [333, 288, 153, 146, 118],
  [320, 134, 136, 166, 139], [247, 49, 151, 87, 116], [106, 35, 94, 94, 87],
  [26, -31, 109, 146, 162], [343, -54, 157, 162, 161], [306, -239, 175, 213, 210],
  [179, -335, 183, 149, 241], [46, -296, 144, 171, 202], [-47, -251, 134, 113, 118],
])
const frost = mountainStone(58, 0x657289, 0xe1edf4)
const clay = new Color(0xb46f52), woodland = new Color(0x375842)
const east = x => smooth(x, -91, 91)
const north = z => 1 - smooth(z, -81, 81)
const southRoad = x => lerp(2, 20, east(x))
const northRoad = x => lerp(22, 62, east(x))

export const climateBands = weatherBands([
  {weight:(x,z)=>(1-east(x))*north(z), haze:0x87a8a0, sky:0x477796, clouds:0xd5f0ca,
    sun:0xffefc3, density:.0068, ambient:.84, power:.84},
  {weight:(x,z)=>east(x)*north(z), haze:0xc6d4ea, sky:0x647aa6, clouds:0xeaf3fd,
    sun:0xdbe7ff, density:.0042, power:.8},
  {weight:(x,z)=>east(x)*(1-north(z)), haze:0xe7baa3, sky:0x5383ac, clouds:0xffe7cb,
    sun:0xffdcad, density:.0038},
])

export function landscape(){
  const p = province({
    seed:4539, rough:21, fieldColor:0x66884a,
    pads:[[-176,176,2,111,0x71ac67],[176,176,20,109,0xc48e67],
          [-176,-176,22,110,0x476745],[176,-176,62,109,0xe7edf3]],
    trails:[[-176,283,-176,-245],[176,265,176,-245],[-245,176,246,176],[-244,-176,245,-176]],
    pools:[[-176,240,98,19],[-234,135,24,28],[-118,135,24,28],[-322,232,74,54],[-65,244,42,47],[-279,-145,28,42]],
    relief:(x,z,h)=>peaks(x,z,h+29*north(z)),
    excavate(x,z,h){
      // Keep the climbs continuous even where a trail cuts across a peak.
      const d=min(segment(abs(x),z,176,-245,176,283),segment(x,abs(z),-245,176,246,176))
      return lerp(lerp(southRoad(x),northRoad(x),north(z)),h,smooth(d,11,62))
    },
    tint(c,x,z,y,rise){
      const e=east(x), n=north(z)
      c.lerp(woodland,(1-e)*n*.46)
      c.lerp(clay,e*(1-n)*(.3+.64*smooth(rise,.16,1.1)))
      if(n*e>.4)frost(c,x,z,y)
      if(x>73&&z>0)c.lerp(clay,smooth(x,73,140)*smooth(z,0,77)*.43)
      if(rise>1)c.multiplyScalar(.78)
      return .87-.66*n*e
    },
    climate:(x,z)=>x>0?(z<0?'fir':null):z<0?'oak':'willow',
  })
  naturalArch(p.site(176,49),{width:13,depth:14,height:21,clear:9,rock:0x744432,wall:0xb36347,cap:0xd39465})
  naturalArch(p.site(0,-176,42,Math.PI/2),{width:13,depth:13,height:19,clear:11})
  p.forest(4700)
  // Break up the rectangular spring lines of each arch with scree and
  // eroded buttresses. Keep the portal itself and the walking lane clear.
  for(const [x,z,yaw,rock] of [
    [176,49,0,[0x7f4138,0xb35e3d,0xcc744a,0xe1a366]],
    [0,-176,Math.PI/2,[0x484c62,0x646b82,0xb4c3dc,0xf4f7ff]],
  ]){
    const at=p.site(x,z,p.ground(x,z),yaw)
    for(const side of sides){
      for(const [u,v,r,h] of [[15,3,8,25],[21,-7,9,32],[12,-10,6,13],[11,9,5,9],[18,13,7,15],[20,-19,7,10]]){
        const a=at.X(side*u,v),b=at.Z(side*u,v)
        outcrop(p.site(a,b,p.ground(a,b)-4),r,r*1.52,h+side*2,rock,v)
      }
      for(let i=0;i<28;i++){
        const u=side*(5.3+p.rand()*5.7),v=(p.rand()-.5)*50,r=.24+p.rand()*.72
        outcrop(p.site(at.X(u,v),at.Z(u,v)),r,r*.86,r*(.47+p.rand()),rock,i,6)
      }
      for(const v of [-16,16])lantern(p.site(at.X(side*4.9,v),at.Z(side*4.9,v)),0,0)
    }
  }
  return p
}
