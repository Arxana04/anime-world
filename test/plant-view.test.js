import test from 'node:test'
import assert from 'node:assert/strict'
import { BoxGeometry, Color, InstancedMesh, Matrix4, MeshBasicMaterial, PerspectiveCamera, Scene } from 'three'
import { plantView } from '../src/world/black-clover/maps/plant-view.js'
import { buildForest } from '../src/world/demon-slayer/maps/forest.js'
import { ground, clear } from '../src/world/demon-slayer/maps/route.js'

test('Orbits preserve every visible Clover planting, color and shadow caster', () => {
  const patch = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), 4)
  const shadow = new InstancedMesh(patch.geometry,patch.material,4)
  shadow.castShadow=true
  const m=new Matrix4()
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2
    patch.setMatrixAt(i,m.makeTranslation(Math.sin(a)*50,0,-Math.cos(a)*50))
    patch.setColorAt(i,new Color(i+1,.2,.5))
  }
  const before=patch.instanceMatrix.array.slice()
  const camera = new PerspectiveCamera(49,1,.1,500)
  const view = plantView([shadow,patch])
  view.capture()
  for(let j=0;j<8;j++){
    const i=j%4
    camera.rotation.y=-i*Math.PI/2
    camera.updateMatrixWorld()
    view.show(camera)
    assert.equal(shadow.count,4)
    assert.equal(patch.count,1)
    const version=patch.instanceMatrix.version
    assert.equal(patch.instanceColor.array[0],i+1)
    assert.deepEqual(patch.instanceMatrix.array.slice(0,16),before.slice(i*16,i*16+16))
    view.show(camera)
    assert.equal(patch.instanceMatrix.version,version)
  }
  patch.visible=false
  view.capture()
  view.show(camera)
  assert.equal(patch.count,0)
  patch.visible=true
  patch.count=1
  patch.setMatrixAt(0,m.makeTranslation(-5,0,0))
  view.capture()
  view.show(camera)
  assert.equal(patch.count,1)
})

test('Swordsmith retains the exact close shadow transforms through a 180 degree turn',()=>{
  const scene=new Scene(), camera=new PerspectiveCamera(54,1,.1,500)
  const update=buildForest(scene,ground,clear,camera)
  camera.position.set(0,ground(0,0)+1.8,0)
  const collect=angle=>{
    camera.rotation.y=angle
    camera.updateMatrixWorld()
    update(1,0)
    const casters=[], hidden=[]
    for(const m of scene.children){
      if(!m.castShadow)continue
      assert.ok(m.count<=m.instanceMatrix.count)
      for(let i=0;i<m.count;i++){
        const v=m.instanceMatrix.array.subarray(i*16,i*16+16)
        if(Math.hypot(v[12],v[14])>=39.9)continue
        const key=m.geometry.id+' '+v.join(',')
        casters.push(key)
        if(m.layers.mask===4)hidden.push(key)
      }
    }
    return {casters:casters.sort(),hidden:hidden.sort()}
  }
  const a=collect(0),b=collect(Math.PI)
  assert.ok(a.hidden.length>0&&b.hidden.length>0)
  assert.notDeepEqual(a.hidden,b.hidden)
  assert.deepEqual(a.casters,b.casters)
  assert.deepEqual(collect(0),a)
})
