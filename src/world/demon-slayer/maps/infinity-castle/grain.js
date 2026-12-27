import * as T from 'three/webgpu'
import * as N from 'three/tsl'
import { onRealmExit } from '../../../../shared/realm-life.js'

// MaterialX's two-coordinate lookup3 finalizer (Three MaterialXNoise).
// Cache the integer lattice, never the interpolated noise. Even magnified
// paper fibres retain their continuous derivatives at cell boundaries.
function gradient(x, y) {
  const rotate = (v, k) => (v << k) | (v >>> (32 - k))
  const seed = 0xdeadbeef + 8 + 13
  let a = seed + x, b = seed + y, c = seed
  c = (c ^ b) - rotate(b, 14)
  a = (a ^ c) - rotate(c, 11)
  b = (b ^ a) - rotate(a, 25)
  c = (c ^ b) - rotate(b, 16)
  a = (a ^ c) - rotate(c, 4)
  b = (b ^ a) - rotate(a, 14)
  const h = ((c ^ b) - rotate(b, 24)) & 7
  const u = h & 1 ? -1 : 1
  const v = h & 2 ? -2 : 2
  return h < 4 ? (u + 2) * 8 + v + 2 : (v + 2) * 8 + u + 2
}

const side = 512
export function gradientTable() {
  const data = new Uint8Array(side * side * 4)
  // RGBA holds lower left, lower right, upper left and upper right.
  for (let i = 0; i < side * side; i++) {
    const x = i % side
    const y = Math.floor(i / side)
    const code = gradient(x - side / 2, y - side / 2)
    const left = (x + side - 1) % side
    const prev = ((y + side - 1) % side) * side
    data[4 * i] = code
    data[4 * (y * side + left) + 1] = code
    data[4 * (prev + x) + 2] = code
    data[4 * (prev + left) + 3] = code
  }
  return new T.DataTexture(data, side, side)
}

let lattice
export function grain2D(p) {
  if (!lattice) {
    lattice = gradientTable()
    lattice.wrapS = lattice.wrapT = T.RepeatWrapping
    lattice.needsUpdate = true
    onRealmExit(() => {
      lattice.dispose()
      lattice = null
    })
  }
  const uv = p.floor().add(side / 2 + 0.5).div(side)
  const code = N.texture(lattice, uv).mul(255).round().toVar()
  const high = code.div(8).floor().toVar()
  const dx = high.sub(2)
  const dy = code.sub(high.mul(8)).sub(2)
  const f = p.fract().toVar()
  const t = f.mul(f).mul(f).mul(f.mul(f.mul(6).sub(15)).add(10)).toVar()
  const g = f.x.sub(N.vec4(0, 1, 0, 1)).mul(dx).add(f.y.sub(N.vec4(0, 0, 1, 1)).mul(dy)).toVar()
  const row = N.mix(g.xz, g.yw, t.x)
  return N.mix(row.x, row.y, t.y).mul(0.6616)
}
