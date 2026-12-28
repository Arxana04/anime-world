import test from 'node:test'
import assert from 'node:assert/strict'
import {
  stops,
  blocked,
  slide,
  footing,
  bridges,
  plots,
  nearest,
} from '../src/world/jujutsu-kaisen/maps/plan.js'
import { investigation } from '../src/world/jujutsu-kaisen/character/investigation.js'
import { passageURL, destinations } from '../src/shared/realm-path.js'

test('Sixth realm follows Bleach and every atlas stop is reachable from the yard', () => {
  assert.equal(destinations('bleach')[0], 'jjk')
  assert.match(passageURL('jjk', 'female'), /realm=jujutsu-kaisen&gate=jjk&traveler=female/)
  const todo = [[0, 12]],
    seen = new Set(['0,12'])
  for (const [x, z] of todo) {
    for (const [u, v] of [
      [x + 1, z],
      [x - 1, z],
      [x, z + 1],
      [x, z - 1],
    ]) {
      // Bound the search, since swimming can continue indefinitely.
      if (Math.abs(u) > 225 || Math.abs(v) > 225) continue
      const key = [u, v].join()
      if (seen.has(key) || blocked(u, v) || blocked((x + u) / 2, (z + v) / 2)) continue
      seen.add(key)
      todo.push([u, v])
    }
  }
  assert.equal(new Set(stops.map((s) => s[0])).size, stops.length)
  for (const stop of stops) {
    const [id, , x, z] = stop
    assert.ok(seen.has([x, z].join()), id)
    assert.equal(nearest(x, z), stop)
    assert.equal(footing(x, z), 0)
  }
})
function walk(x, z, u, v) {
  const [a, b] = slide(x, z, u - x, v - z)
  assert.ok(Math.hypot(a - u, b - v) < 0.001, [x, z, u, v, a, b].join())
}
test('Farmhouses have walkable thresholds and solid walls even during dashes', () => {
  for (const { x, z, yaw } of plots) {
    const side = yaw ? -1 : 1
    walk(x, z + side * 7, x, z)
    walk(x, z, x, z + side * 7)
    assert.equal(footing(x, z), 0.35)
    assert.ok(slide(x, z, 18, 0)[0] < x + 5)
    assert.ok(Math.abs(slide(x + 2, z + side * 7, 0, -12 * side)[1] - z) > 4)
  }
  const route = [
    [0, 8],
    [6.5, 8],
    [6.5, -13],
    [0, -13],
  ]
  for (let i = 1; i < route.length; i++) {
    walk(...route[i - 1], ...route[i])
    walk(...route[i], ...route[i - 1])
  }
})
test('Bridge rails stop walkers while both riverbanks and the old sea edge allow swimming', () => {
  for (const z of bridges) {
    walk(35, z, 56, z)
    walk(56, z, 35, z)
    assert.ok(slide(45, z, 0, 20)[1] < z + 4)
  }
  walk(0, 12, 102, 12)
  walk(102, 12, 0, 12)
  walk(37, 0, 56, 0)
  walk(56, 0, 37, 0)
  walk(0, 98, 0, 130)
  walk(0, 130, 0, 98)
  assert.ok(footing(45, 0) < -2)
  assert.ok(footing(0, 130) < -2)
})
test('An early bell visit and repeated testimony cannot skip or duplicate the investigation', () => {
  const q = investigation()
  for (const [id, n] of [
    ['bell', 0],
    ['elder', 1],
    ['elder', 1],
    ['bell', 2],
    ['bell', 2],
    ['elder', 3],
    ['elder', 3],
    ['bell', 3],
  ]) {
    assert.ok(q.visit(id))
    assert.equal(q.stage, n)
  }
  assert.equal(investigation().stage, 0)
})
test('The station platform is open in both directions and stops at the carriage', () => {
  walk(102, 1, 102, -12)
  walk(102, -12, 102, 1)
  assert.ok(slide(102, -12, 0, -10)[1] > -15)
  assert.ok(slide(110, 1, 0, -14)[1] > -6)
  assert.ok(slide(102, -11, 10, 0)[0] < 108)
})
test('Steps to Tokyo High rise in four walkable increments', () => {
  walk(0, -48, 0, -71)
  for (let i = 0; i < 4; i++) assert.equal(footing(0, -58.1 - i * 0.44), 0.14 * (i + 1))
  assert.equal(footing(4, -66), 0)
})
