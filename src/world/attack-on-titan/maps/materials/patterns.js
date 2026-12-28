const { floor, sin, cos, min, max } = Math
const TAU = Math.PI * 2
const clamp = (n, lo, hi) => min(hi,max(lo,n))
const lerp = (a,b,t) => (1-t)*a+t*b
export const periods = [1, 2, 4, 16, 3.2, 4, 9, 3.6, 25, 2, 2, 3, 1, 1, 5]
export const N = 512
function noise(rnd) {
  const values = Float32Array.from({ length: N * N }, () => rnd(-1, 1))
  return (u, v, n, m = n) => {
    u *= n
    v *= m
    const i = floor(u),
      j = floor(v),
      a = i % n,
      b = (i + 1) % n,
      c = (j % m) * N,
      d = ((j + 1) % m) * N
    let x = u - i,
      y = v - j
    x = x * x * (3 - 2 * x)
    y = y * y * (3 - 2 * y)
    return lerp(lerp(values[c + a], values[c + b], x), lerp(values[d + a], values[d + b], x), y)
  }
}
export function patterns() {
  // Match the owner's original random stream, including its position at the
  // start of house placement, on the worker and synchronous fallback paths.
  let seed = 845
  function rnd(a,b){
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
    return a + (b-a) * seed / 4294967296
  }
  const data = new Uint8Array(N * N * 4 * periods.length),
    f = noise(rnd)
  for (let layer = 0; layer < periods.length; layer++) {
    const ht = new Float32Array(N * N)
    const rows = [0, 0, 0, 13, 10, 19, 0, 12][layer]
    const cols = [0, 0, 0, 6, 14, 12, 0, 6][layer]
    const stones = Array.from({ length: rows || 0 }, () =>
      Array.from({ length: cols }, () => [rnd(-0.16, 0.13), rnd(-0.16, 0.16), rnd(0.005, 0.028)]),
    )
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const i = x + N * y,
          o = (i + layer * N * N) * 4,
          u = x / N,
          v = y / N
        const base = f(u, v, 4),
          grain = rnd(-1, 1),
          grit = f(u, v, 90),
          dust = f(u, v, 24)
        const mottled = base * 0.12 + dust * 0.09 + grit * 0.07 + grain * 0.043
        let a = 0.87 + mottled,
          h = grit * 0.16 + grain * 0.13,
          r = 0.86 + grain * 0.03
        if (rows) {
          const tile = layer === 4,
            cobble = layer === 5
          const jitter = tile ? 0 : cobble ? 0.049 : 0.023
          const yy = (v + 1) * rows + jitter * (grit + dust),
            row = floor(yy),
            sy = yy - row
          let xx = (u + 1) * cols + (row % 2) * 0.5 + jitter * (grit + base)
          let col = floor(xx),
            sx = xx - col,
            arr = stones[row % rows]
          if (!tile) {
            if (sx < arr[col % cols][1]) col--
            else if (sx >= 1 + arr[(col + 1) % cols][1]) col++
            const l = arr[col % cols][1],
              rr = arr[(col + 1) % cols][1]
            sx = (xx - col - l) / (1 + rr - l)
          }
          const cell = arr[col % cols]
          const dx = min(sx, 1 - sx),
            dy = min(sy, 1 - sy),
            k = cobble ? 0.145 : 0.068
          const edge = clamp(
            (min(dx * (tile ? 1 : 1.7), dy) - cell[2] - max(0, 0.14 - dx - dy) * 0.43) / k,
            0,
            1,
          )
          a = (0.84 + cell[0] + mottled) * (tile ? 0.5 + 0.5 * edge : 0.44 + 0.56 * edge)
          h += edge * 2.7 + cell[0] * 2
          if (tile) {
            h += cos((sx - 0.5) * TAU) * 1.95 - 3.4 * sy
            a *= 1 - 0.17 * sy + 0.07 * sin(TAU * sx)
            r = 0.72 + grit * 0.12
          } else {
            h += 0.6 * dust + 0.32 * grit
            a -= 0.115 * max(0, f(u, v, 30, 3) + dust * 0.47)
          }
        } else if (layer === 1) {
          const g = u + 0.018 * f(u, v, 8, 2) + 0.0025 * sin(v * TAU * 7)
          const veins = sin(TAU * 54 * g + f(u, v, 80, 8) * 2) + 0.5 * f(u, v, 200, 6)
          a = 0.77 + veins * 0.077 + f(u, v, 48, 2) * 0.15 + grain * 0.07
          h += veins * 0.38
        } else if (layer === 6 || layer === 8) {
          a = 0.82 + mottled * 1.7 + f(u, v, 9) * 0.08
          h += grit * 0.62 + grain * 0.24
        } else if (layer === 9) {
          a = 0.73 + 0.15 * f(u, v, 4, 1)
          h *= 0.02
          r = 0.12
        } else if (layer === 10) {
          r = 0.36 + 0.17 * mottled
        } else if (layer === 11) {
          a = 0.81 + grit * 0.2 + dust * 0.21 + grain * 0.13
          h += grit * 0.38
        } else if (layer === 14) {
          h = f(u, v, 12, 44) + f(u, v, 5, 10) * 1.3
          r = 0.15
          a = 0.87 + grit * 0.1
        } else if (layer !== 2) {
          a = 0.97 + grain * 0.035
          h *= 0.12
        }
        data[o] = clamp(a * 255, 0, 255)
        ht[i] = h
        data[o + 3] = clamp(r * 255, 0, 255)
      }
    for (let y = 0; y < N; y++)
      for (let x = 0; x < N; x++) {
        const o = (x + N * (y + layer * N)) * 4
        const dx = ht[((x + N - 1) % N) + y * N] - ht[((x + 1) % N) + y * N],
          dy = ht[x + ((y + N - 1) % N) * N] - ht[x + ((y + 1) % N) * N]
        const l = 127 / Math.hypot(dx, dy, 3.25)
        data[o + 1] = 128 + dx * l
        data[o + 2] = 128 + dy * l
      }
  }
  return {data,seed}
}
