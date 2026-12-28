import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three/webgpu'
import {landPatches,treeVisibility,provinceView} from '../src/world/province-visibility.js'
import {streetMesh,streetMaterials} from '../src/world/roam-batches.js'
import {Builder} from '../src/world/jujutsu-kaisen/maps/fitout.js'
import {skins} from '../src/world/black-clover/maps/surface-nodes.js'

test('Every visible patch keeps the uncut terrain triangles and shares the original normals',()=>{
 const g=new T.PlaneGeometry(31,31,31,31).rotateX(-Math.PI/2)
 const before=[...g.index.array],normals=g.attributes.normal
 const update=landPatches(g,32,6)
 const triples=array=>{
   const set=[]
   for(let j=0;j<array.length;j+=3)set.push(array.slice(j,j+3).join('/'))
   return set.sort()
 }
 update({intersectsBox:box=>box.max.x>0})
 assert.ok(g.drawRange.count<before.length&&g.drawRange.count>=before.length/2)
 const half=triples([...g.index.array].slice(0,g.drawRange.count))
 assert.deepEqual(half,triples(before).filter(key=>key.split('/').every(i=>g.attributes.position.getX(+i)>=-3.5)))
 update({intersectsBox:()=>false})
 assert.equal(g.drawRange.count,0)
 update({intersectsBox:()=>true})
 assert.deepEqual(triples([...g.index.array]),triples(before))
 assert.equal(g.attributes.normal,normals)
 g.dispose()
})
test('Rotating the view swaps tree instances between view and shadow lists, including at the LOD threshold',()=>{
 const camera=new T.PerspectiveCamera(55,16/9,.1,700),scene=new T.Scene()
 const shapes=[new T.BoxGeometry(3,8,3),new T.BoxGeometry(3,8,3)]
 const trees=[-90,-12,16,101,501].map(z=>({x:0,y:0,z,size:1,angle:0}))
 const m=new T.MeshBasicMaterial()
 const update=provinceView(()=>{},treeVisibility(scene,trees,shapes,m,true))
 for(const mode of [T.WebGPUCoordinateSystem,T.WebGLCoordinateSystem]){
   camera.coordinateSystem=mode
   camera.updateProjectionMatrix()
   for(const dir of [-1,1,-1]){
     camera.lookAt(0,0,dir)
     camera.updateMatrixWorld()
     update(camera)
     for(const mesh of scene.children){
        assert.equal(mesh.count,1)
        const matrix=new T.Matrix4()
        mesh.getMatrixAt(0,matrix)
        const z=matrix.elements[14]
        assert.equal(mesh.layers.isEnabled(0),Math.sign(z)===dir)
        if(!mesh.layers.isEnabled(0))assert.ok(mesh.layers.isEnabled(2))
        assert.ok(mesh.castShadow)
        assert.equal(mesh.geometry===shapes[0],Math.abs(z)<54)
     }
   }
 }
 shapes.forEach(g=>g.dispose())
 m.dispose()
})
test('Mixed cliffs, windows and plain panels retain their own vertex attributes and shaders',()=>{
 const kit=new Builder()
 for(const [i,s] of ['ashlar','rock','metal','facade','rock','brick'].entries())kit.box(s,0x656565,i*2,0,0,1,1,1)
 const mats=streetMaterials({value:0})
 const {geometry,material}=streetMesh(kit,mats)
 assert.deepEqual(material,[mats.smooth,mats.detailed,mats.glass,mats.rock])
 assert.equal(geometry.index.count,kit.indices.length)
 for(const {materialIndex:i,start,count} of geometry.groups){
   const ids=[[skins.metal],[skins.ashlar,skins.brick],[skins.facade],[skins.rock]][i]
   for(let j=start;j<start+count;j++)assert.ok(ids.includes(kit.skin[geometry.index.getX(j)]))
 }
 geometry.dispose()
 material.forEach(m=>m.dispose())
})
