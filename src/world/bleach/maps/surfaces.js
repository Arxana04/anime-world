// Architecture is batched in world coordinates. Retain references to its
// indexed faces instead of raycasting every building at each flight step.
export function landingSurfaces(meshes) {
  const cells = new Map()
  const cell = (n) => Math.floor(n / 6)
  const key = (i, j) => i * 1024 + j
  const positions = []
  for (const { geometry } of meshes) {
    const p = geometry.attributes.position.array
    const id = positions.push(p) - 1
    const indices = geometry.index.array
    for (let t = 0; t < indices.length; t += 3) {
      const a = indices[t] * 3, b = indices[t + 1] * 3, c = indices[t + 2] * 3
      if (Math.max(p[a + 1], p[b + 1], p[c + 1]) < 0.6) continue
      const dx = p[b] - p[a], dz = p[b + 2] - p[a + 2]
      const ex = p[c] - p[a], ez = p[c + 2] - p[a + 2]
      if (dz * ex - dx * ez < 0.00001) continue
      const x0 = cell(Math.min(p[a], p[b], p[c]))
      const x1 = cell(Math.max(p[a], p[b], p[c]))
      const z0 = cell(Math.min(p[a + 2], p[b + 2], p[c + 2]))
      const z1 = cell(Math.max(p[a + 2], p[b + 2], p[c + 2]))
      for (let i = x0; i <= x1; i++)
        for (let j = z0; j <= z1; j++) {
          const k = key(i, j)
          if (!cells.has(k)) cells.set(k, [])
          cells.get(k).push(id, a, b, c)
        }
    }
  }
  for (const [k, faces] of cells) cells.set(k, Uint32Array.from(faces))

  function height(x, z, ceiling = Infinity) {
    const faces = cells.get(key(cell(x), cell(z)))
    let y = -Infinity
    if (!faces) return y
    for (let i = 0; i < faces.length; i += 4) {
      const p = positions[faces[i]], a = faces[i + 1], b = faces[i + 2], c = faces[i + 3]
      const dx = p[b] - p[a], dz = p[b + 2] - p[a + 2]
      const ex = p[c] - p[a], ez = p[c + 2] - p[a + 2]
      const u = x - p[a], v = z - p[a + 2]
      const det = dz * ex - dx * ez
      const s = v * ex - u * ez, t = u * dz - v * dx
      if (s < -1e-7 || t < -1e-7 || s + t > det + 1e-7) continue
      const h = p[a + 1] + (s * (p[b + 1] - p[a + 1]) + t * (p[c + 1] - p[a + 1])) / det
      if (h > y && h <= ceiling) y = h
    }
    return y
  }

  function supported(x, z, y, ceiling = Infinity) {
    // Reject a lone rail, spire, steep face or a drop under either foot.
    for (const d of [-0.38, 0.38])
      if (Math.abs(height(x + d, z, ceiling) - y) > 0.46 || Math.abs(height(x, z + d, ceiling) - y) > 0.46)
        return false
    return true
  }
  return { height, supported }
}
