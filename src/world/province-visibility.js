import * as T from 'three/webgpu'

// The province has one regularly sampled height field. Preserve the shared
// vertex attributes, normals and diagonal at every seam. Only the submitted
// index list changes as a patch passes behind the camera. Land receives
// shadows but never casts them, so the light requires no separate patch list.
export function landPatches(geometry, across, edge=32){
 const cells=across-1
 const buffer=geometry.index
 const points=geometry.attributes.position
 const patches=[]
 const point=new T.Vector3()
 for(let z=0;z<cells;z+=edge)for(let x=0;x<cells;x+=edge){
    const w=Math.min(edge,cells-x),d=Math.min(edge,cells-z)
    const count=w*d*6
    const indices=new buffer.array.constructor(count)
    const bounds=new T.Box3()
    for(let row=0;row<=d;row++){
       const index=(z+row)*across+x
       for(let col=0;col<=w;col++)bounds.expandByPoint(point.fromBufferAttribute(points,index+col))
       if(row===d)continue
       const start=6*((z+row)*cells+x)
       indices.set(buffer.array.subarray(start,start+6*w),row*6*w)
    }
    patches.push({indices,bounds:bounds.expandByScalar(.15),active:true})
 }
 buffer.setUsage(T.DynamicDrawUsage)
 return frustum=>{
    let changed=false
    for(const tile of patches){
       const inside=frustum.intersectsBox(tile.bounds)
       if(tile.active!==inside){
          changed=true
          tile.active=inside
       }
    }
    if(!changed)return
    let count=0
    for(const tile of patches){
       if(!tile.active)continue
       buffer.array.set(tile.indices,count)
       count+=tile.indices.length
    }
    geometry.setDrawRange(0,count)
    if(!count)return
    buffer.clearUpdateRanges()
    buffer.addUpdateRange(0,count)
    buffer.needsUpdate=true
 }
}

export function provinceView(terrain,trees){
 const planes=new T.Frustum(),clip=new T.Matrix4()
 return camera=>{
   clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   planes.setFromProjectionMatrix(clip,camera.coordinateSystem,camera.reversedDepth)
   terrain(planes)
   trees(camera.position,planes)
 }
}

// Trees behind the camera still cast shadows. Move only those trees to a
// second instance list on the sun's layer. Keep the original distance bands
// and use the actual geometry spheres, with space for wind movement.
export function treeVisibility(scene,trees,shapes,material,conifer){
 const views=shapes.map(geometry=>{
   geometry.computeBoundingSphere()
   return [false,true].map(shade=>{
     const mesh=new T.InstancedMesh(geometry,material,trees.length)
     mesh.frustumCulled=false
     mesh.receiveShadow=mesh.castShadow=true
     if(shade)mesh.layers.set(2)
     mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
     mesh.count=0
     scene.add(mesh)
     return mesh
   })
 }).flat()
 const dummy=new T.Object3D()
 const list=trees.map(({x,y,z,angle,size})=>{
   dummy.position.set(x,y-.07,z)
   dummy.rotation.y=angle
   dummy.scale.setScalar(size*(conifer?1:.82))
   dummy.updateMatrix()
   const matrix=dummy.matrix.clone()
   const spheres=shapes.map(g=>{
      const s=g.boundingSphere.clone().applyMatrix4(matrix)
      s.radius+=1.25+size*.33
      return s
   })
   return {x,y,z,matrix,spheres,slot:-1}
 })
 return (eye,planes)=>{
    let changed=false
    for(const tree of list){
      const distance=(tree.x-eye.x)**2+(tree.y-eye.y)**2+(tree.z-eye.z)**2
      const level=distance<54**2?0:1
      const slot=distance>405**2?-1:2*level+(planes.intersectsSphere(tree.spheres[level])?0:1)
      if(slot===tree.slot)continue
      tree.slot=slot
      changed=true
    }
    if(!changed)return
    for(const mesh of views)mesh.count=0
    for(const {slot,matrix} of list){
      if(slot<0)continue
      const mesh=views[slot]
      mesh.setMatrixAt(mesh.count++,matrix)
    }
    for(const mesh of views){
       if(!mesh.count)continue
       mesh.instanceMatrix.clearUpdateRanges()
       mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
       mesh.instanceMatrix.needsUpdate=true
    }
 }
}
