/* global window */
import assert from 'node:assert/strict'
import process from 'node:process'
import console from 'node:console'

export async function checkHoist(p,stats,shot,to){
 const up=to==='summit'
 await p.waitForFunction(()=>{const s=window.roamStats();return s.riding&&s.y>19&&s.y<32})
 await shot(up?'titan-ascent':'titan-descent')
 await p.waitForFunction(()=>!window.roamStats().riding)
 const s=await stats()
 assert.ok(Math.abs(s.y-(up?50:0))<.05 && s.x===24 && (up?s.z<-125:s.z>-118),JSON.stringify(s))
 assert.equal(s.flying,false)
 await shot('titan-arrive-'+to)
}
export async function checkFerry(p, stats, shot, to){
 const out=to==='terminal'
 await p.waitForFunction(()=>{const s=window.roamStats();return s.riding&&s.z>246&&s.z<281&&s.x>26},null,{timeout:30000})
 const current=await stats()
 assert.equal(current.y,.16)
 assert.equal(current.swim,0)
 assert.equal(current.flying,false)
 await shot(out?'ghoul-bound-for-terminal':'ghoul-bound-for-quay')
 await p.waitForFunction(()=>!window.roamStats().riding,null,{timeout:30000})
 const end=await stats()
 assert.ok(Math.abs(end.x-22.7)<.01 && Math.abs(end.z-(out?308:219))<.01 && end.y===.16, JSON.stringify(end))
 await shot('ghoul-arrival-'+to)
}

export async function districtChecks({p,origin,gl,worlds,ready,stats,press,shot,pose,report,save}){
 report.paths=[]
 async function walk(key,condition,timeout=8000){
    await p.keyboard.down(key)
    try{await p.waitForFunction(condition,null,{timeout})}
    catch(e){console.error('walk failed',condition.toString(),await stats());throw e}
    finally{await p.keyboard.up(key)}
 }
 async function mark(label){
   const sample=await stats()
   report.paths.push({label,...sample})
   console.log(label,sample.x.toFixed(1),sample.y.toFixed(2),sample.z.toFixed(1),sample.swim.toFixed(1))
   await shot(label)
   await save()
 }
 for(const w of worlds){
    if(process.env.REALM && process.env.REALM!==w.id)continue
    await p.goto(origin+'/?realm='+w.realm+'&measure'+(gl?'&backend=webgl2':''))
    await ready(w)
    if(w.id==='titan'){
      await pose(24,-116,0,-.09)
      await press('f')
      await checkHoist(p,stats,shot,'summit')
      await press('f')
      await checkHoist(p,stats,shot,'lift')
      await pose(-134.85,-89.2,0,-.08,0)
      await mark('titan-stair-foot')
      await walk('w',()=>window.roamStats().z<-105.42)
      assert.equal((await stats()).y,6.42)
      await mark('titan-stair-landing')
      await walk('d',()=>window.roamStats().x>-124.16)
      assert.ok((await stats()).y>15.15)
      await mark('titan-ridge')
      await walk('a',()=>window.roamStats().x<-134.72)
      assert.equal((await stats()).y,6.42)
      await walk('s',()=>window.roamStats().z>-91)
      assert.equal((await stats()).y,0)
      await mark('titan-stair-return')
      await pose(-2,36,Math.PI/2,.14)
      await walk('w',()=>window.roamStats().x<-10)
      await mark('titan-timber-interior')
      await walk('s',()=>window.roamStats().x>-5)
      await pose(0,143,Math.PI,.16)
      await walk('w',()=>window.roamStats().z>163)
      await mark('titan-beyond-gate')
      await walk('s',()=>window.roamStats().z<145)
      await pose(0,-119,0,.08)
      await walk('w',()=>window.roamStats().z<-138)
      await mark('titan-north')
      await walk('s',()=>window.roamStats().z>-119)
      await pose(-43,30,-Math.PI/2,.1,0)
      await walk('w',()=>window.roamStats().x>-33)
      assert.equal((await stats()).y,1.52)
      await mark('titan-bridge')
      await walk('w',()=>window.roamStats().x>-21)
      await pose(-32,23,Math.PI,.18,-1.13)
      await walk('w',()=>window.roamStats().z>30)
      await mark('titan-under-bridge')
      assert.ok((await stats()).swim>.98)
      await walk('w',()=>window.roamStats().z>36)
      await pose(-26,13.7,Math.PI/2,.16)
      await walk('w',()=>window.roamStats().x<-30)
      await mark('titan-swim')
      await walk('s',()=>window.roamStats().x>-26.1)
      assert.ok((await stats()).y>=0)
      await walk('w',()=>window.roamStats().x<-38)
      assert.ok((await stats()).y>=0)
      await mark('titan-bank')
    }else{
      await pose(22.7,219,Math.PI,.045,.16)
      await press('f')
      await checkFerry(p,stats,shot,'terminal')
      await mark('ghoul-terminal')
      await walk('a',()=>window.roamStats().x>26.93)
      await mark('ghoul-boarding')
      await walk('d',()=>window.roamStats().x<22.9)
      await press('f')
      await checkFerry(p,stats,shot,'pier')
      await mark('ghoul-pier')
      await press('f')
      await p.waitForFunction(()=>window.roamStats().riding&&window.roamStats().z>227)
      await p.evaluate(()=>window.roamTravel('ward'))
      assert.equal((await stats()).riding,false)
      if(process.env.TRIP_ONLY)continue
      await pose(0,11,0,.09)
      await walk('w',()=>window.roamStats().z<2.8)
      await mark('ghoul-doorway')
      await walk('s',()=>window.roamStats().z>10.5)
      await pose(-88,99,0,.09)
      await walk('w',()=>window.roamStats().z<91)
      await mark('ghoul-roastery')
      await walk('s',()=>window.roamStats().z>98)
      await pose(88,14,0,.1)
      await walk('w',()=>window.roamStats().z<4.8)
      await mark('ghoul-office')
      await walk('s',()=>window.roamStats().z>14)
      await pose(154,195,Math.PI,.1)
      await p.keyboard.down('Shift')
      await walk('w',()=>window.roamStats().z>265,18000)
      assert.equal((await stats()).y,10)
      await mark('ghoul-top')
      await walk('s',()=>window.roamStats().z<195,18000)
      await p.keyboard.up('Shift')
      assert.equal((await stats()).swim,0)
      await pose(-43,256,Math.PI,.1,-4)
      await walk('w',()=>window.roamStats().z>266)
      await mark('ghoul-under-bridge')
      await walk('w',()=>window.roamStats().z>274)
      assert.ok((await stats()).swim>.99)
      await pose(22,200,Math.PI,.05)
      await walk('w',()=>window.roamStats().z>226)
      assert.equal((await stats()).swim,0)
      await walk('w',()=>window.roamStats().z>232)
      await mark('ghoul-bay-swim')
      await walk('s',()=>window.roamStats().z<216)
      assert.ok((await stats()).swim>.9)
      await mark('ghoul-under-pier')
    }
 }
}
