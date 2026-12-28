/* global window, document, URL, localStorage, requestAnimationFrame, performance */
import { chromium } from './chrome.mjs'
import { expeditions } from '../src/shared/expeditions.js'
import { graphicsFor,destinationName } from '../src/entry/realm-looks.js'
import { realms } from '../src/shared/realm-path.js'
import { mkdir,writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
import process from 'node:process'
import console from 'node:console'

const output=process.env.SHOTS??'references/expeditions'
const origin=process.env.ORIGIN??'http://127.0.0.1:4321'
const mobile=process.argv.includes('--touch')
const gl=process.argv.includes('--gl')
const quick=process.argv.includes('--quick')
const history=process.argv.includes('--history')
const viewport=mobile?{width:844,height:390}:{width:2560,height:1440}
const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu'],executablePath:process.env.TEST_BROWSER})
const quality=process.env.LEVEL??'ultra'
const report={browser:browser.version(),viewport,quality,mobile,errors:[],trips:[]}
await mkdir(output,{recursive:true})
async function save(){
 await writeFile(output+'/results.json',JSON.stringify(report,null,2))
}
try{
 for(const id of process.env.REALMS?.split(',')??Object.keys(expeditions)){
    const [slug]=expeditions[id]
    const {world}=await import('../src/world/'+slug+'/maps/journeys.js')
    const page=await browser.newPage({viewport,deviceScaleFactor:1,hasTouch:mobile})
    const trip={id,samples:[]}
    report.trips.push(trip)
    const click=async selector=>{
       const button=page.locator(selector).first()
       await button.waitFor({state:'visible'})
       if(mobile)await button.tap()
       else await button.click()
    }
    const shot=async name=>{
       await page.waitForTimeout(185)
       await page.screenshot({path:output+'/'+id+'-'+name+'.jpg',quality:90})
    }
    async function ready(outer){
       await page.locator('#launch').waitFor({state:'detached',timeout:100000})
       await page.locator('#crossing-veil').waitFor({state:'detached',timeout:100000})
       const canvas=page.locator('body>canvas:visible').first()
       await canvas.waitFor()
       const info=await canvas.evaluate(c=>[c.width,c.height,c.dataset.backend,c.dataset.adapter])
       if(!mobile)assert.deepEqual(info.slice(0,2),[2560,1440])
       if(gl)assert.equal(info[2],'webgl2')
       if(outer)trip.info=info
       assert.equal(new URL(page.url()).searchParams.get('journey')==='outer',outer)
       await page.waitForTimeout(370)
       if (quality === 'auto') {
         const place = {id,outer}
         const note = await page.locator('#preferences .auto-look').textContent()
         assert.ok(note.includes(destinationName(place)), note+' missing '+destinationName(place))
         const values=graphicsFor(place)
         for (const key of ['exposure','grading','bloom','sharpen']) {
           const value=await page.locator('#pref-'+key).inputValue()
           assert.equal(value,String(values[key]),key+' at '+note)
         }
         assert.equal(await page.locator('#pref-quality').inputValue(),'auto')
       }
    }
    async function map(outer){
       if(mobile)await click('.explorer .map:visible, .map:visible, #mini:visible')
       else await page.keyboard.press('m')
       const button='[data-journey="'+(outer?'home':'outer')+'"]'
       await page.locator(button).first().waitFor({state:'visible'})
       await shot(outer?'atlas':'home')
       return button
    }
    async function cross(button,outer){
       await click(button)
       await page.waitForURL(u=>(u.searchParams.get('journey')==='outer')===outer,{timeout:90000})
       await ready(outer)
    }
    async function move(label){
      await page.waitForTimeout(350)
      await page.keyboard.down('w')
      const sample=await page.evaluate(async count=>{
        const times=[]
        for(let i=0;i<=count;i++)times.push(await new Promise(requestAnimationFrame))
        const spans=times.slice(1).map((t,i)=>t-times[i]).sort((a,b)=>a-b)
        const pct=f=>+spans[Math.floor((count-1)*f)].toFixed(2)
        return {median:pct(.5),p95:pct(.95),max:pct(1),over20:spans.filter(x=>x>20).length,heap:performance.memory?.usedJSHeapSize/1e6,state:window.roamStats?.()}
      },Number(process.env.FRAMES??90))
      await page.keyboard.up('w')
      trip.samples.push({label,...sample})
      console.log(id,label,sample.median,sample.p95,sample.max)
    }
    await page.addInitScript(quality=>localStorage.setItem('aw:preferences:2',JSON.stringify({version:2,values:{quality,mouseLook:false}})),quality)
    page.on('pageerror',e=>report.errors.push([id,e.message]))
    page.on('console',m=>{if(m.type()==='error'||m.text().includes('passage error'))report.errors.push([id,m.text().slice(0,300)])})
    page.setDefaultTimeout(12000)
    try{
      await page.goto(origin+'/?'+realms[id][4]+'&measure=1&traveler=female'+(gl?'&backend=webgl2':''),{waitUntil:'domcontentloaded'})
      await ready(false)
      await page.evaluate(()=>window.sameTrip=true)
      await cross(await map(false),true)
      assert.equal(await page.evaluate(()=>window.sameTrip),true)
      assert.equal(await page.evaluate(()=>document.body.dataset.traveler),'female')
      console.log('entered',id,trip.info)
      for(const [index,[stop,,x,z]] of world.stops.entries()){
        if(quick&&index!==1&&index!==world.stops.length-1)continue
        if(mobile)await click('.map:visible')
        else await page.keyboard.press('m')
        await click('#ridge-atlas [data-stop="'+stop+'"]')
        await page.waitForURL(u=>u.searchParams.get('stop')===stop)
        const state=await page.evaluate(()=>window.roamStats?.())
        if(state){
           assert.equal(state.x,x,stop)
           assert.equal(state.z,z,stop)
        }
        await shot(stop)
        if(!mobile)await move(stop)
      }
      await cross(await map(true),false)
      assert.equal(await page.evaluate(()=>window.sameTrip),true)
      await shot('return')
      if(history){
        await page.goBack({waitUntil:'domcontentloaded'})
        await page.locator('#ridge-atlas [data-stop="'+world.stops.at(-1)[0]+'"]').waitFor({state:'attached',timeout:90000})
        await ready(true)
        await page.reload({waitUntil:'domcontentloaded'})
        await ready(true)
        assert.equal(new URL(page.url()).searchParams.get('stop'),world.stops.at(-1)[0])
        await page.goForward({waitUntil:'domcontentloaded'})
        await page.waitForTimeout(350)
        await ready(false)
      }
      console.log('returned',id)
    }catch(e){
      await shot('error').catch(()=>{})
      console.error(page.url(),e.message.slice(0,450))
      report.errors.push([id,e.message.slice(0,350)])
    }finally{
      await page.close()
      await save()
    }
 }
 assert.deepEqual(report.errors,[])
}finally{
 await save()
 await browser.close()
}
