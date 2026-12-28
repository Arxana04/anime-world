import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Frustum, Matrix4 } from 'three/webgpu'
import { riverVisible } from '../src/world/demon-slayer/maps/water-visibility.js'

function seesRiver(x,y,z,yaw=0,pitch=.21) {
 const v=new PerspectiveCamera(55,16/9,.1,380)
 v.position.set(x,y,z)
 v.rotation.set(-pitch,yaw,0,'YXZ')
 v.updateMatrixWorld()
 const clip=new Matrix4().multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse)
 return riverVisible(new Frustum().setFromProjectionMatrix(clip,v.coordinateSystem),v.position)
}
test('opaque house rows occlude the river without hiding an overhead view or either bank',()=>{
 for (let z of [42.94,39,34,29,21]) assert.equal(seesRiver(0,2.12,z),false)
 assert.equal(seesRiver(0,22,38,0,.46),true)
 assert.equal(seesRiver(25,2,15,-Math.PI/2),true)
 assert.equal(seesRiver(39,2,-17,Math.PI/2),true)
 assert.equal(seesRiver(31,2,0),true)
 assert.equal(seesRiver(0,2.12,42,Math.PI/2),false)
})
