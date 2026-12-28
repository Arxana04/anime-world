import assert from 'node:assert/strict'
import test from 'node:test'
import {daySeconds,hours,sunlight,worldTime} from '../src/shared/clock.js'
import {readFileSync} from 'node:fs'

test('the solar day follows a full revolution and pauses without drift',()=>{
 const c=worldTime({timeOfDay:'cycle'},12)
 assert.equal(c.step(0).name,'day')
 assert.equal(c.step(daySeconds/2).night,1)
 assert.equal(c.step(0).hour,0)
 assert.equal(c.step(daySeconds/2).hour,12)
 for(const [name,hour] of Object.entries(hours)){
   const sample=sunlight(hour)
   assert.equal(sample.name,name)
   assert.deepEqual(sample,sunlight(hour+24))
   assert.deepEqual(sample,sunlight(hour-24))
 }
 assert.ok(sunlight(hours.morning).twilight>0)
 assert.ok(sunlight(hours.sunset).twilight>sunlight(hours.morning).twilight)
 for(let i=1;i<=2400;i++){
   const s=sunlight(i/100)
   for(const key of ['twilight','night','glow','morning']){
    assert.ok(s[key]>=0&&s[key]<=1)
    assert.ok(Math.abs(s[key]-sunlight(i/100-.01)[key])<.011)
   }
 }
})
test('query overrides, local toggles and live preferences never advance a saved day',()=>{
 const settings={timeOfDay:'cycle'}
 const timer=worldTime(settings,8,'night')
 assert.equal(timer.step(2,14).hour,23)
 settings.timeOfDay='morning'
 timer.step(0)
 assert.equal(timer.step(.8).hour,2.875)
 assert.equal(timer.step(.8).hour,6.75)
 timer.set('sunset',true)
 assert.equal(timer.step(4,22).name,'sunset')
 timer.set('__proto__')
 assert.equal(timer.mode,'sunset')
 assert.equal(settings.timeOfDay,'morning')
 settings.timeOfDay='cycle'
 assert.equal(timer.step(0,22).hour,17.75)
 assert.ok(Math.abs(timer.step(2,22.3).hour-22.3)<1e-9)
 assert.equal(timer.local,false)
 assert.equal(worldTime({},5,'constructor').mode,'cycle')
})
test('each independent environment participates in the lighting setting',()=>{
 for(const file of ['naruto/main','naruto/maps/sand/game','one-piece/game','demon-slayer/game','demon-slayer/infinity-castle','black-clover/game','bleach/game','jujutsu-kaisen/game','roam']){
    const code=readFileSync('src/world/'+file+'.js','utf8')
    assert.match(code,/render\/lighting-cycle.js/,file)
    assert.match(code,/\.step\(dt|daylight\.tick\(dt/,file)
 }
})
