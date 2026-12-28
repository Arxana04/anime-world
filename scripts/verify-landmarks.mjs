/* global window, localStorage, console, requestAnimationFrame, performance */
import { chromium } from './chrome.mjs'
import {expeditions} from '../src/shared/expeditions.js'
import {realms} from '../src/shared/realm-path.js'
import process from 'node:process'
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'

// Each target is [label, east, south, target elevation, radius, eye height].
// Capture above buildings as well as through the normal third-person camera.
const outer={
 'jujutsu-kaisen':[
  ['tokyo',-168,165,28,98,132],['sendai',168,175,23,85,119],
  ['shrine',-168,-177,18,65,27],['void',168,-186,25,76,41],
 ],
 'solo-leveling':[
   ['gate',0,131,14,79,46],['bridge',0,45,14,105,57],
   ['citadel',0,-106,35,129,89],['falls',-76,46,22,65,46],
 ],
 naruto:[
  ['valley',-220,190,30,96,104],['river',-220,135,51,74,90],['rain',220,220,29,123,82],['port',220,307,5,58,76],
  ['mist',220,-220,25,116,69],['temple',-220,-248,31,62,54],['toads',-220,-218,19,67,65],
 ],
 'one-piece':[
  ['wano',0,258,28,127,77],['dressrosa',-296,-170,28,127,77],['cake',0,-310,28,127,77],
  ['egghead',296,-174,28,127,77],['grove',296,165,28,127,77],['ford',-296,165,27,127,77],['clouds',0,5,106,127,158],
 ],
 'demon-slayer':[
  ['district',156,198,13,82,43],['mansion',-156,162,13,82,43],['wisteria',-156,-153,65,72,102],['mountain',156,-156,65,73,101],
 ],
 'black-clover':[
   ['falls',-210,165,20,74,89],['witches',-176,-176,32,69,97],['spade',176,-182,82,97,115],['diamond',176,176,38,77,68],
 ],
 bleach:[
  ['books',0,227,13,88,38],['hueco',-240,-83,23,113,84],['court',-240,-175,22,57,41],
  ['bell',0,-127,84,113,137],['ice',240,-145,22,110,65],
 ],
 'dragon-ball':[
  ['arena',-240,170,122,91,152],['roots',226,154,145,136,181],['clock',0,-204,20,70,44],
 ],
 'attack-on-titan':[
  ['trost',-220,-160,57,93,106],['cavern',-220,-168,12,42,24],['island',-220,174,24,153,83],
  ['ships',134,198,12,95,56],['marley',260,-25,25,95,65],
 ],
}
const targets=process.env.OUTER?outer:{
 'my-hero-academia':[
   ['school',0,-10,23,111,42],['usj',256,0,21,139,84],
   ['city',0,231,13,129,83],['rescue',256,0,4,46,30],
 ],
 'fullmetal-alchemist':[
   ['command',0,-22,17,129,89],['briggs',0,-256,54,111,142],
   ['resembool',-256,0,7,83,25],['desert',256,256,16,100,44]
 ],
 tensura:[
   ['council',0,-12,8,185,122],['market',0,32,6,54,21],['arena',82,54,14,83,45],['hall',0,-62,14,61,28],
   ['dwargon',0,-256,20,119,47],['cave',-256,-256,26,99,39]
 ],
 frieren:[
   ['capital',0,218,14,163,86],['chapel',-67,226,13,59,33],['mage',0,0,20,147,71],
   ['keep',-256,256,19,100,38],['tomb',256,-266,36,84,126],['port',219,358,6,86,56],['pass',-256,0,41,65,167],
   ['north',-256,-258,8,92,39],['swords',256,247,13,53,32],['clearing',256,199,13,19,17],
   ['ende',134,-373,18,76,42],['refuge',-14,-268,47,19,53],['exam',256,-9,1,51,12],
 ]
}
const out=process.env.SHOTS??'references/landmarks'
const width=Number(process.env.WIDTH??2560)
const origin=process.env.ORIGIN??'http://127.0.0.1:5174'
const sky=process.env.SKY??'day'
const frames=Number(process.env.FRAMES??30)
const errors=[],samples=[]
const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu'],executablePath:process.env.TEST_BROWSER})
await mkdir(out,{recursive:true})
try{
 for(const [slug,targetsHere] of Object.entries(targets)){
   if(process.env.REALM && !process.env.REALM.split(',').includes(slug))continue
   const page=await browser.newPage({viewport:{width,height:Math.round(width*9/16)},deviceScaleFactor:1})
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
   page.on('pageerror',e=>errors.push(e.message))
   await page.addInitScript(([quality,timeOfDay])=>localStorage.setItem('aw:preferences:2',JSON.stringify({version:2,values:{quality,timeOfDay,mouseLook:false}})),[process.env.LEVEL||'ultra',sky])
   const id=Object.keys(expeditions).find(key=>expeditions[key][0]===slug)
   const route=process.env.OUTER?realms[id][4]+'&journey=outer':'realm='+slug
   await page.goto(origin+'/?'+route+'&measure=1',{waitUntil:'domcontentloaded'})
   await page.waitForFunction(()=>window.roamStats?.().id,null,{timeout:90000})
   const info=await page.locator('body>canvas').evaluate(c=>[c.width,c.height,c.dataset.backend,c.dataset.adapter])
   assert.equal(info[0],width)
   console.log(slug,browser.version(),info)
   if(process.env.VIEW!=='third')await page.keyboard.press('v')
   for(const [id,a,b,y,r,h] of targetsHere){
     if(process.env.SITE && !process.env.SITE.split(',').includes(id))continue
     for(const [side,turn] of [['south',0],['east',1],['north',2],['west',3]]){
       const angle=(turn+.24)*Math.PI/2
       const x=a+r*Math.sin(angle),z=b+r*Math.cos(angle)
       const pitch=Math.atan2(h+1.55-y,r)
       const name=[slug,id,side,sky].join('-')
       await page.evaluate(p=>window.roamPose(...p),[x,z,angle,pitch,h,h])
       await page.waitForTimeout(620)
       await page.screenshot({path:out+'/'+name+'.jpg',quality:91})
       const sample=await page.evaluate(async n=>{
         const ms=[]
         let last=await new Promise(requestAnimationFrame)
         for(let i=0;i<n;i++){
           const t=await new Promise(requestAnimationFrame)
           ms.push(t-last)
           last=t
         }
         ms.sort((a,b)=>a-b)
         return {state:window.roamStats(),median:ms[Math.floor(n/2)],p95:ms[Math.floor(.95*n)],max:ms.at(-1),heap:performance.memory?.usedJSHeapSize}
       },frames)
       console.log(name,sample.state.y.toFixed(1),sample.median.toFixed(1),sample.p95.toFixed(1))
       samples.push({name,info,...sample})
       await writeFile(out+'/survey.json',JSON.stringify({browser:browser.version(),errors,samples},null,2))
     }
   }
   await page.close()
 }
 assert.ok(samples.length)
 assert.deepEqual(errors,[])
}finally{await browser.close()}

