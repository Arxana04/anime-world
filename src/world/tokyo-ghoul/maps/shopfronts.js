import {streetMesh} from '../../roam-batches.js'
import * as T from 'three/webgpu'
import { Builder, base, ink, steel } from '../../jujutsu-kaisen/maps/fitout.js'
import { broadleaf, bush } from '../../black-clover/maps/trees.js'
import { foliage } from '../../black-clover/maps/surface-nodes.js'
import { random } from '../../../shared/terrain-math.js'
const brass=0xc6934c
const ice=0x9aeaff
const amber=0xff9748
const timber=(k,c,...dims)=>k.box('timber',c,...dims,base)
const metal=(k,c,...dims)=>k.box('metal',c,...dims,base)
const lit=(k,c,...dims)=>k.box('daylight',c,...dims,base)

export const cafes=[[0,0],[-88,88]]
// Fill the gaps between shops, leaving crossings, portals and landmark
// approaches clear. Use one position list for both roots and collision.
const beds=[[-50,-3.52],[-38,-3.52],[-56,-3.52],[-32,-3.52],
 [-55,15.4],[-33,15.4],[13.23,-6.5],[-13.23,-6.5],
 [-100.5,81],[-75.5,81],[77,14.65],[99,14.65]]
for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  if((Math.abs(i)+Math.abs(j))%2===0 || (i===-1&&j===0))continue
  const s=(i+j+8)%4===1?1:-1
  beds.push([i*44,j*44+17.89*s])
}
export function gardens(scene,clock){
 const leaf=foliage(clock)
 const pot=[]
 for (const [x,z] of cafes)for(const s of [-1,1])pot.push([x+10*s,z+7])
 function plant(geo,sites){
   const grove=new T.InstancedMesh(geo,leaf,sites.length)
   for(const [i,[x,z,y,yaw,scale]] of sites.entries()){
     const m=new T.Matrix4().makeRotationY(yaw)
     m.scale(new T.Vector3(scale,scale,scale)).setPosition(x,y,z)
     grove.setMatrixAt(i,m)
   }
   grove.castShadow=grove.receiveShadow=true
   grove.computeBoundingSphere()
   grove.boundingSphere.radius+=.5
   scene.add(grove)
 }
 plant(broadleaf('beech',182,0,[0x163c35,0x407647,0xabb455]),pot.map(([x,z],i)=>[x,z,.86,i*1.8,.78+i*.045]))
 plant(bush(412,0),pot.map(([x,z],i)=>[x,z,.91,i*.81,.72]))
 const rows=[]
 for(const [x,z] of cafes){
   for(const s of [-1,1])for(let i=0;i<5;i++)rows.push([x+s*(9+i*1.39),z+2.55,.42,i*1.91,.78+.12*i])
 }
 plant(bush(914,1),rows)
 const rng=random(9153)
 const avenue=beds.map(([x,z])=>[x,z,.37,rng()*Math.PI*2,.483+.125*rng()])
 plant(broadleaf('beech',321,1,[0x174739,0x477d49,0xbac561]),avenue.slice(0,12))
 plant(broadleaf('beech',1645,2,[0x204735,0x598542,0xcbbe57]),avenue.slice(12))
 plant(bush(924,1),avenue.map(([x,z,y,r])=>[x,z,y,r,.66]))
}
export function sideStreet(k,half,side,seed,accent,h,label){
  const shop=seed%4, trim=shop===1?0x724532:0x20243a
  // Wrap the side building around the block, down to a recessed timber door.
  k.at(side*half,0,0,side*Math.PI/2,()=>{
    metal(k,ink,0,.12,.02,12.7,3.72,.085)
    lit(k,[0xae6b45,0x5781a2,0x634454,0xb68443][shop],0,.55,.092,11.9,2.23,.061)
    for(let i=-6;i<=6;i++)timber(k,trim,i*.99,.44,.19,.093,2.65,.133)
    for(let i=-1;i<2;i++)timber(k,trim,0,1.13+i*.39,.22,12.1,.053,.073)
    timber(k,trim,-1.87,.09,.29,1.96,2.88,.12)
    lit(k,0x453448,-1.86,.81,.37,1.58,1.82,.072)
    metal(k,brass,-1.21,.97,.46,.061,.68,.08)
    k.box('cloth',accent,0,3.06,.56,12.67,.42,1.09,{rx:.14,base:true})
    lit(k,accent,0,3.1,1.097,12.7,.064,.062)
    k.sign(0,3.855,.15,6.1,.971,label,'',accent)
    for(const sign of [-1,1]){
      metal(k,steel,sign*6.27,0,.22,.127,h,.109)
      for(let i=4.31;i<h-1.1;i+=3.18){
       if(shop===2){
        metal(k,0x48465a,sign*3.7,i,.43,4.17,.17,.94)
        metal(k,ink,sign*3.7,i+.94,.85,4.08,.132,.134)
        for(let j=-2;j<=2;j++)metal(k,ink,sign*3.7+j*.96,i,.85,.045,.94,.061)
       }
      }
    }
    if(shop===0||shop===3){
      for(let i=-2;i<=2;i++){
        const x=1.91+i*.99
        metal(k,ink,x,2.51,.74,.039,.63,.039)
        k.lathe('daylight',shop===0?0xff4829:amber,x,1.99,.74,[[.117,0],[.178,.11],[.186,.44],[.113,.54]],9)
        for(const y of [1.96,2.53])metal(k,ink,x,y,.74,.243,.055,.238)
      }
    }
    if(shop===1){
      metal(k,ink,4.3,5,.56,1.56,5.8,1.12)
      lit(k,accent,4.3,5.12,1.13,1.44,5.55,.05)
      for(const [i,c] of [...label.replaceAll(' ','').slice(0,4)].entries())k.sign(4.3,9.87-1.29*i,1.183,1.16,1.15,c,'',accent)
    }
  })
}
function machine(k,tint){
  metal(k,tint,0,0,0,1.14,2.04,.73)
  lit(k,0x97cccf,0,.88,.37,1.04,.99,.028)
  for(let j=0;j<3;j++){
    for(let i=0;i<6;i++){
      const x=(i-2.5)*.152
      k.lathe('metal',[0xd44a28,0x427549,0x334775,0xdac340][(i+j)%4],x,.963+j*.299,.438,[[.061,0],[.061,.19],[.044,.22],[0,.22]],7)
      lit(k,ice,x,.918+j*.299,.497,.081,.02,.04)
    }
    metal(k,ink,0,.937+j*.299,.447,1.02,.035,.11)
  }
  metal(k,ink,0,.21,.386,.69,.23,.091)
  k.sign(-.133,.641,.389,.72,.26,'お 茶','',amber)
  metal(k,ink,.349,.508,.408,.244,.314,.124)
  lit(k,0x43f8ba,.35,.687,.48,.15,.05,.03)
}
function bike(k,c){
 const tire=new T.TorusGeometry(.336,.03,5,20)
 for(const s of [-1,1]){
  const x=s*.59
  k.shape('metal',ink,tire,x,.343,0)
  for(let i=0;i<6;i++)k.box('metal',steel,x,.343,0,.655,.008,.011,{rz:i*Math.PI/6,base:true})
  k.box('metal',c,x,.343,0,.031,.64,.033,{rz:s*.38,base:true})
 }
 k.box('metal',c,-.22,.581,0,.97,.053,.056,{rz:.51,base:true})
 metal(k,c,.012,.807,0,.76,.06,.065)
 metal(k,ink,-.348,.891,0,.26,.066,.16)
 metal(k,steel,.366,.808,0,.048,.31,.048)
 metal(k,ink,.371,1.104,0,.048,.043,.51)
 metal(k,ink,-.12,0,0,.036,.49,.045)
}
function counterSign(k){
 for(const side of [-1,1])k.box('timber',0x754732,0,0,.22*side,.74,1.26,.063,{rx:-side*.167,base:true})
 k.sign(0,.7,.256,.69,.42,'珈 琲','BLEND  ¥480',brass)
 for(const s of [-1,1])timber(k,0xb47841,s*.34,0,.221,.062,1.3,.076)
}
export function pavement(plan){
 for(const [x,z] of beds){
   const b=plan.site(x,z)
   b.box(0,0,1.625,1.47,.5)
   b.box(0,0,.47,.47,5.75)
   b.draw(k=>{
     k.box('brick',0x81584b,0,0,0,1.53,.394,1.4)
     k.box('ashlar',0xb4a993,0,.39,0,1.625,.11,1.47,base)
     k.box('plain',0x45352b,0,.496,0,1.419,.018,1.27,base)
   })
 }
 // A westbound blade from the café forecourt points to the unmarked rooms.
 const blade=plan.site(-8.05,11.57)
 blade.box(0,0,.145,.145,3.36)
 blade.box(0,0,3.17,.15,3.24,2.31)
 blade.draw(k=>{
   metal(k,ink,0,0,0,.145,3.36,.145)
   metal(k,ink,0,2.31,0,3.17,.93,.15)
   for(const y of [.09,.26,2.19,3.28])metal(k,brass,0,y,0,.183,.054,.18)
   metal(k,ink,0,0,0,.241,.31,.23)
   k.sign(0,2.77,.083,3.11,.88,'←  灯り横丁','LANTERN ALLEY     36 m',amber)
   k.sign(0,2.77,-.083,3.11,.88,'灯り横丁  →','LANTERN ALLEY     36 m',amber,Math.PI)
 })
 for(const [x,z] of cafes) {
   const b=plan.site(x,z)
   for(const s of [-1,1]){
     b.box(11.79*s,2.55,7.35,1.34,.5)
     b.box(13*s,9.8,2.22,.68,1.18)
   }
   b.box(2.94,7.73,.88,.61,1.26)
   b.draw(k=>{
     for(const s of [-1,1]){
       k.box('brick',0x8e4841,s*11.79,0,2.55,7.35,.5,1.34)
       k.at(s*13,0,9.8,s*.16,()=>bike(k,s>0?0xce5b43:0xb5bcbb))
       for(let n=0;n<3;n++){
         const u=s*(8.35+n*1.01)
         k.lathe('ashlar',0x834d41,u,0,6.52,[[.209,0],[.271,.47],[.297,.5],[.287,.54],[0,.54]],12)
         for(let i=0;i<10;i++){
           const a=i*2.399
           const w=.04+.015*Math.sin(a)
           k.box('plain',i%3?0x427248:0x8bb053,u,.53,6.52,w,.69,w,{yaw:a,rz:.55+i*.035,base:true})
         }
       }
     }
     k.at(2.94,0,7.73,-.21,()=>counterSign(k))
   })
 }
 const rng=random(738)
 for(const [x,z,yaw] of [[-13.6,11.6,.37],[18.34,29,Math.PI/2],[26.24,2,-Math.PI/2],[18.01,-32,Math.PI/2],[-71,99,-.5],[103,14,.3],[-72,-71,1],[74,-75,.2]]){
   const b=plan.site(x,z)
   b.box(0,0,1.14,.91,2.04,0,yaw)
   b.draw(k=>k.at(0,0,0,yaw,()=>machine(k,rng()>.46?0xac2834:0x416897)))
 }
 // A few exposed utility runs follow the commercial avenue. Tensioned lines
 // sag between real cross-arms, away from the pedestrian head clearance.
 for(const x of [17.95,26.08]){
    const side=x>22?1:-1
    for(let i=-4;i<=4;i++){
      const z=i*44+8*side
      const b=plan.site(x,z)
      b.box(0,0,.28,.28,10.87)
      b.draw(k=>{
       k.lathe('ashlar',0x828591,0,0,0,[[.182,0],[.14,10.88],[0,10.88]],9)
       for(const h of [7.94,10.21]){
         metal(k,ink,0,h,0,2.29,.13,.15)
         for(const a of [-1,0,1]){
           metal(k,steel,a*.98,h+.13,0,.108,.27,.12)
           if(i===4)continue
           const drop=(j)=>.085*j*(10-j)
           for(let j=0;j<10;j++){
             const y0=h+.35-drop(j), y1=h+.35-drop(j+1)
             k.box('metal',ink,a*.98,(y0+y1)/2,2.2+j*4.4,.04,.04,Math.hypot(4.4,y1-y0)+.014,{rx:-Math.atan2(y1-y0,4.4),base:true})
           }
         }
       }
       for(let j=0;j<2;j++)k.lathe('metal',steel,side*.25,6.17+j*.65,0,[[.204,0],[.24,.08],[.24,.44],[.27,.54],[0,.54]],9)
       k.sign(-side*.21,3.53,.24,.88,1.43,'東 京','20',ice)
      })
    }
 }
}

// Frames and the tinted panes move together. The pocket doors in the office
// translate. Each café door swings inward about its own outside stile.
export function entries(plan) {
  return [...cafes.map(([x,z])=>[x,z+5.87,1.295,2.94]),[88,8.9,2.46,3.45]].map(([x,z,r,h],i)=>{
   const col=plan.site(x,z).box(0,0,2*r,.14,h)
   return {x,z,r,h,sliding:i===2,col}
  })
}
export function doors(scene,doorways,materials){
 const panes=new T.MeshStandardMaterial({color:0x94cdec,roughness:.12,metalness:.38,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide})
 const groups=doorways.map(({x,z,h,r,sliding,col})=>{
   col.open=false
   const sides=[-1,1].map(s=>{
    const k=new Builder(), panel=new T.Group()
    const c=sliding?steel:0x542820, mid=-s*r/2
    for(const u of [-1,1])timber(k,c,mid+u*(r/2-.046),.031,0,.092,h-.031,.12)
    for(const y of [.027,h-.12])timber(k,c,mid,y,0,r,.116,.12)
    if(!sliding){
      timber(k,c,mid,.129,0,r-.12,.551,.085)
      timber(k,0x7c402e,mid,.211,0,r-.239,.35,.12)
      for(const y of [.67,2.36])timber(k,c,mid,y,0,r,.074,.11)
      for(const u of [-1,0,1])timber(k,c,mid+u*.265,2.42,0,.03,h-2.52,.042)
    }
    for(const f of [-1,1])metal(k,brass,mid-s*(r/2-.147),1.12,f*.094,.045,.49,.065)
    const frame=streetMesh(k,materials)
    panel.add(frame)
    const pane=new T.Mesh(new T.PlaneGeometry(r-.16,h-(sliding?.2:.78)),panes)
    pane.position.set(mid,(h+(sliding?0:.58))/2,0)
    panel.add(pane)
    scene.add(panel)
    panel.position.set(x+s*r,0,z)
    return {panel,s}
   })
   return {x,z,h,r,col,sliding,sides,openness:0}
 })
 return (dt,body)=>{
   for(const door of groups){
     const {x,z,h,r,col,sliding,sides}=door
     const near=Math.abs(body.x-x)<r+1.35 && Math.abs(body.z-z)<(col.open?4.1:3.4) && body.y<h && body.y>-1
     const a=door.openness=T.MathUtils.damp(door.openness,Number(near),10,dt)
     col.open=a>.73
     for(const {panel,s} of sides){
       if(sliding)panel.position.x=x+s*r*(1+a)
       else panel.rotation.y=-s*1.51*a
     }
   }
 }
}
