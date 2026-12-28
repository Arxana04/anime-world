/* global document, localStorage */
import { chromium } from './chrome.mjs'
import process from 'node:process'
import console from 'node:console'
import {mkdir,writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {realms,passageURL} from '../src/shared/realm-path.js'
import {graphicsFor} from '../src/entry/realm-looks.js'
import {storageKey,version} from '../src/entry/options.js'

const out=process.env.SHOTS||'references/world-time'
const origin=process.env.ORIGIN||'http://127.0.0.1:5174'
const width=+(process.env.WIDTH||1280)
const results={}
const all=process.env.REALMS?.split(',') || Object.keys(realms)
await mkdir(out,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.TEST_BROWSER,channel:'chrome',args:['--enable-gpu']})
try{
 for(const id of all){
  const p=await browser.newPage({viewport:{width,height:width*9/16},deviceScaleFactor:1})
  const errors=results[id]=[]
  p.on('console',m=>{if(m.type()==='error'&&errors.length<5)errors.push(m.text().slice(0,320))})
  p.on('pageerror',e=>errors.push(String(e).slice(0,400)))
  p.setDefaultTimeout(30000)
  await p.addInitScript(([key,v])=>localStorage.setItem(key,JSON.stringify({version:v,values:{quality:'auto',timeOfDay:'morning',mouseLook:false}})),[storageKey,version])
  try{
    await p.goto(origin+'/'+passageURL(id,'male')+'&measure=1',{waitUntil:'domcontentloaded'})
    await p.locator('#launch, #crossing-veil').first().waitFor({state:'detached',timeout:80000})
    await p.waitForFunction(()=>document.querySelector('body>canvas')?.dataset.light)
    await p.waitForTimeout(550)
    const read=()=>p.locator('body>canvas').evaluate(c=>[c.dataset.light,c.dataset.backend,c.width])
    const shot=(label)=>p.screenshot({path:out+'/'+id+'-'+label+'.jpg',quality:86})
    const start=await read()
    console.log(id,'ready',start)
    assert.equal(start[0],'morning')
    assert.equal(start[2],width)
    await shot('morning')
    for(const phase of ['day','sunset','night','cycle']){
      await p.locator('#preferences-toggle').click()
      await p.locator('#tab-display').click()
      await p.locator('#pref-timeOfDay').selectOption(phase)
      assert.equal(await p.locator('#pref-quality').inputValue(),'auto')
      assert.equal(await p.locator('#pref-grading').inputValue(),graphicsFor({id}).grading)
      await p.keyboard.press('Escape')
      if(phase!=='cycle'){
        await p.waitForFunction(q=>document.querySelector('body>canvas')?.dataset.light===q,phase,{timeout:8000})
        await p.waitForTimeout(720)
        await shot(phase)
      }
    }
    assert.equal(await p.evaluate(key=>JSON.parse(localStorage.getItem(key)).values.timeOfDay,storageKey),'cycle')
  }catch(e){errors.push(e.message.slice(0,400));await p.screenshot({path:out+'/'+id+'-fail.jpg'}).catch(()=>{})}
  console.log(id,errors)
  await p.close()
  await writeFile(out+'/errors.json',JSON.stringify(results,null,2))
 }
 assert.deepEqual(Object.values(results).flat(),[])
}finally{await browser.close()}
