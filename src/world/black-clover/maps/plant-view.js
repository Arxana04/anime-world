import { Frustum, Matrix4, Quaternion, Sphere, Vector3 } from 'three/webgpu'

// A meadow covers the full disk around the traveler. Only part of that
// disk is visible in a shoulder camera. Keep the immutable planting order
// separate from the GPU prefix so turns never regenerate a single plant.
// Shadow casters remain untouched even when behind the camera.
export function plantView(meshes) {
  const eye=new Vector3(), rotation=new Quaternion(), lens=new Matrix4()
  const frustum=new Frustum(), transform=new Matrix4(), sphere=new Sphere()
  const patches=meshes.filter(mesh=>!mesh.castShadow).map(mesh=>{
    if(!mesh.geometry.boundingSphere)mesh.geometry.computeBoundingSphere()
    const {instanceMatrix:matrix,instanceColor:color}=mesh
    return {
      mesh, matrix, color, count:0,
      source:new Float32Array(matrix.array.length),
      tint:color ? new Float32Array(color.array.length) : null,
      centers:new Float32Array(matrix.count*4),
    }
  })
  let dirty=true
  function capture() {
    dirty=true
    for(const p of patches){
      const {mesh,matrix,color,source,tint,centers}=p
      const n=p.count=mesh.visible?mesh.count:0
      source.set(matrix.array.subarray(0,n*16))
      if(tint)tint.set(color.array.subarray(0,n*3))
      for(let i=0;i<n;i++){
        transform.fromArray(source,i*16)
        sphere.copy(mesh.geometry.boundingSphere).applyMatrix4(transform)
        sphere.center.toArray(centers,i*4)
        centers[i*4+3]=sphere.radius
      }
    }
  }
  function show(camera) {
    if(!dirty && eye.distanceToSquared(camera.position)<.64 &&
       Math.abs(rotation.dot(camera.quaternion))>.99985 && lens.equals(camera.projectionMatrix)) return
    dirty=false
    eye.copy(camera.position)
    rotation.copy(camera.quaternion)
    lens.copy(camera.projectionMatrix)
    frustum.setFromProjectionMatrix(transform.multiplyMatrices(lens,camera.matrixWorldInverse),camera.coordinateSystem,camera.reversedDepth)
    const planes=frustum.planes
    for(const {mesh,count,centers,matrix,source,tint,color} of patches) {
      let total=0
      plants:for(let i=0;i<count;i++){
        const x=centers[i*4], y=centers[i*4+1], z=centers[i*4+2]
        const a=x-eye.x,b=y-eye.y,c=z-eye.z
        // The margin includes 80 cm of camera movement, two degrees of
        // rotation, and displacement of the leaf tips by the wind.
        const margin=centers[i*4+3]*1.12+1.2+.037*Math.sqrt(a*a+b*b+c*c)
        for(let j=0;j<6;j++){
          const {normal,constant}=planes[j]
          if(normal.x*x+normal.y*y+normal.z*z+constant < -margin)continue plants
        }
        for(let k=0;k<16;k++)matrix.array[total*16+k]=source[i*16+k]
        if(tint)for(let k=0;k<3;k++)color.array[total*3+k]=tint[i*3+k]
        total++
      }
      mesh.count=total
      mesh.visible=total>0
      if(!total)continue
      for(const buffer of [matrix,color]){
        if(!buffer)continue
        buffer.clearUpdateRanges()
        buffer.addUpdateRange(0,total*buffer.itemSize)
        buffer.needsUpdate=true
      }
    }
  }
  return {capture,show}
}
