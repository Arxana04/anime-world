import test from 'node:test'
import assert from 'node:assert/strict'
import { URLSearchParams } from 'node:url'
import { realms, passageURL } from '../src/shared/realm-path.js'
import { expeditions, expeditionURL } from '../src/shared/expeditions.js'
import {
  change, defaults, graphicsKeys, matchPreset, persist, presets, resolve, restore, sanitize,
} from '../src/entry/options.js'
import {
  atDestination, destination, destinationName, directed, graphicsFor,
} from '../src/entry/realm-looks.js'

const where = (url) => destination(new URLSearchParams(url))
const pick = (v, key) => change(v, 'quality', key)
const auto = pick(defaults, 'auto')
const directedFields = (v) => Object.fromEntries([...directed].map((k) => [k, v[k]]))

function check(place, title) {
  const look = graphicsFor(place)
  assert.ok(look, title + ' requires its own art direction')
  assert.equal(destinationName(place), title)
  for (const [key, value] of Object.entries(look)) assert.equal(sanitize(key, value), value, title + ' · ' + key)
  const current = atDestination(auto, place)
  for (const [k, v] of Object.entries(look)) assert.equal(current[k], v)
  const q = resolve(current)
  assert.ok(q.cinematic && q.haze && q.occlusion && q.softShadows)
  assert.deepEqual([q.samples, q.scale, q.shadowSize, q.view], [8, 1, 4096, 2])
  assert.equal(q.grading >= 0, true)
  assert.equal(q.motionBlur || q.depthOfField, false)
  for (const key of ['characterDetail', 'foliage', 'shadows']) assert.equal(current[key], 'ultra')
  assert.equal(current.quality, 'auto')
  return current
}

test('Auto covers every direct title, gate, island landing and atlas destination', () => {
  assert.deepEqual(where(''), { id: 'leaf', outer: false })
  assert.deepEqual(where('realm=ghoul'), { id: 'ghoul', outer: false })
  assert.deepEqual(where('realm=constructor&journey=outer'), { id: 'leaf', outer: false })
  for (const [id, [title, , , , search]] of Object.entries(realms)) {
    const byGate = where(passageURL(id, 'female'))
    assert.deepEqual(byGate, { id, outer: false })
    if (!['enies', 'ocean'].includes(id)) assert.deepEqual(where(search), byGate)
    const local = check(byGate, title)
    if (!Object.hasOwn(expeditions, id)) continue
    const trip = expeditionURL(id, new URLSearchParams(search), 'female')
    const there = where(trip)
    assert.deepEqual(there, { id, outer: true })
    const remote = check(there, expeditions[id][1])
    assert.notDeepEqual(directedFields(local), directedFields(remote))
    const back = where(expeditionURL(id, new URLSearchParams(trip), 'female'))
    assert.deepEqual(atDestination(auto, back), local)
  }
})

test('Live color and reflection settings never pollute the saved selection', () => {
  const values = {
    ...defaults, steady:true, flashes:false, timeOfDay:'night', volume:15, exposure:75,
    grading:'warm dusk', fov:67, bleachReflections:false, castleReflections:false,
    jjkReflections:false, subtitles:135, mouseLook:false,
  }
  const choice = pick(values, 'auto')
  const before = globalThis.structuredClone(choice)
  let record
  const storage = { getItem: () => record, setItem: (key, value) => { record = value } }
  for (const id of ['castle', 'bleach', 'jjk', 'titan', 'water', 'enies', 'castle']) {
    const applied = atDestination(choice, { id, outer:false })
    assert.equal(applied.jjkReflections && applied.bleachReflections && applied.castleReflections,true)
    for (const key of ['steady','flashes','volume','timeOfDay','fov','subtitles','mouseLook'])
      assert.equal(applied[key], values[key])
    assert.deepEqual(before, choice)
    assert.ok(persist(storage, choice))
    assert.deepEqual(atDestination(restore(storage), {id}), applied)
  }
  const returned = pick(choice,'ultra')
  for (const k of ['exposure','grading','bleachReflections','castleReflections','jjkReflections'])
    assert.equal(returned[k],values[k])
})

test('Manual edits freeze the current look. Auto is only enabled explicitly', () => {
  const now = atDestination(auto, {id:'castle'})
  for (const key of new Set([...graphicsKeys, ...directed])) {
    const value = typeof now[key] === 'boolean' ? !now[key] : defaults[key]
    const manual = change(now, key, value)
    assert.equal(manual.quality, 'custom',key)
    assert.equal(atDestination(manual, {id:'water'}),manual)
  }
  assert.equal(matchPreset(auto),'custom')
  for (const k of ['steady','timeOfDay','mouseLook','fov','showFps','hudScale'])
    assert.equal(change(now,k,defaults[k]).quality,'auto')
  for (const preset of Object.keys(presets).filter(k=>k!=='auto')) {
    const v = pick(defaults,preset)
    assert.equal(atDestination(v,{id:'leaf',outer:true}),v)
  }
})
