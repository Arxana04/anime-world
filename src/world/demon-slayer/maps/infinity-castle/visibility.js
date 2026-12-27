import { DynamicDrawUsage, Matrix4, Sphere } from 'three/webgpu'

// The static far halls share geometry and one white instance tint. Keep their
// original transforms immutable so both cameras can select from the full set.
export function hallVisibility(mesh) {
  const matrices = mesh.instanceMatrix
  const source = matrices.array.slice()
  const world = new Matrix4()
  mesh.geometry.computeBoundingSphere()
  const bounds = Array.from({ length: mesh.count }, (_, i) => {
    mesh.getMatrixAt(i, world)
    return new Sphere().copy(mesh.geometry.boundingSphere).applyMatrix4(world)
  })
  matrices.setUsage(DynamicDrawUsage)
  const prior = new Int32Array(mesh.count).fill(-1)
  return (frustum) => {
    let count = 0
    let changed = false
    for (let i = 0; i < bounds.length; i++) {
      if (!frustum.intersectsSphere(bounds[i])) continue
      if (prior[count] !== i) {
        prior[count] = i
        matrices.array.set(source.subarray(i * 16, i * 16 + 16), count * 16)
        changed = true
      }
      count++
    }
    mesh.count = count
    mesh.visible = count > 0
    if (changed) matrices.needsUpdate = true
  }
}
