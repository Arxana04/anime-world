import { Box3, Vector3 } from 'three/webgpu'
import { concealed } from '../../../render/occlusion.js'
import { buildings, river, plateau } from './route.js'

// Interior transitions use a different scene and never request the mirror.
// Outside, the full-height opaque core ends 1.24 m behind the front porch.
// Shrink the volume to leave the sill, eaves and grazing rays conservative.
const houses = buildings.map(({ x, y, z, w, d, yaw, floors }) => {
  const dx = Math.sin(yaw), dz = Math.cos(yaw)
  const rx = Math.abs(dz) * w/2 + Math.abs(dx)*(d/2-0.62) - 0.03
  const rz = Math.abs(dx) * w/2 + Math.abs(dz)*(d/2-0.62) - 0.03
  x -= 0.62 * dx
  z -= 0.62 * dz
  return new Box3(
    new Vector3(x-rx,y+0.03,z-rz),
    new Vector3(x+rx,y+3.2*floors-0.03,z+rz)
  )
})

// Keep all vertices of the actual strip, including bends between endpoints.
// The ascent above z=53 fades to the shader's canopy reflection.
const reaches = []
for (let z = -150; z < 53; z += 2) {
  const box = new Box3()
  for (let i=0;i<=4;i++) {
    const at = z+i*0.5
    const x = river(at)
    const y = plateau(at)-0.44
    box.expandByPoint(new Vector3(x-5.8,y,at))
    box.expandByPoint(new Vector3(x+5.8,y,at))
  }
  // A wide bend can be hidden by several adjacent houses. Divide only
  // ambiguous reaches into slices, keeping the entire parent box covered.
  box.expandByScalar(0.01)
  const width = (box.max.x-box.min.x)/5
  const slices = Array.from({length:5},(_,i)=>{
    const slice=box.clone()
    slice.min.x=box.min.x+width*i
    slice.max.x=box.min.x+width*(i+1)
    return slice
  })
  reaches.push({box,slices})
}

function visible(box, frustum, eye) {
  if (!frustum.intersectsBox(box)) return false
  for(const wall of houses) if (concealed(box,wall,eye)) return false
  return true
}

export function riverVisible(frustum, eye) {
  for (const {box,slices} of reaches) {
    if (!visible(box,frustum,eye)) continue
    for(const slice of slices) if(visible(slice,frustum,eye)) return true
  }
  return false
}
