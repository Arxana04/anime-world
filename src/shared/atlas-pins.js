// Separate numbered buttons on a dense chart, keeping the underlying
// position available for the leader, current location and travel itself.
// All measurements use the sheet's own metres, independent of CSS scale.
export function atlasPins(stops, half) {
  const gap = half * 0.136
  const pins = []
  for (const [, , x, z] of stops) {
    let px = x,
      pz = z
    // Try the true position first. The golden angle samples successive
    // rings without favouring any one street or side of a tower.
    for (let i = 0; i < 600; i++) {
      const r = gap * 0.24 * Math.sqrt(i)
      px = x + r * Math.cos(i * 2.399963)
      pz = z + r * Math.sin(i * 2.399963)
      if (Math.max(Math.abs(px), Math.abs(pz)) > half - gap * 0.55) continue
      if (pins.every(([a, b]) => Math.hypot(px - a, pz - b) >= gap)) break
    }
    pins.push([px, pz])
  }
  return pins
}
export function tracePins(ctx, stops, pins, half) {
  ctx.save()
  ctx.lineCap = 'round'
  for (const [i, [x, z]] of pins.entries()) {
    const [, , a, b] = stops[i]
    if (a === x && b === z) continue
    ctx.beginPath()
    ctx.moveTo(x, z)
    ctx.lineTo(a, b)
    ctx.lineWidth = half * 0.011
    ctx.strokeStyle = '#182335'
    ctx.stroke()
    ctx.lineWidth = half * 0.004
    ctx.strokeStyle = '#f5d48f'
    ctx.stroke()
    ctx.fillStyle = '#ffe5a2'
    ctx.beginPath()
    ctx.arc(a, b, half * 0.009, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()
}
