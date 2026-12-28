// Building parts measured in metres. Streets, furniture and walkable shell
// positions are supplied by the individual regions.
import {Builder} from './jujutsu-kaisen/maps/fitout.js'
import {streetMesh} from './roam-batches.js'
export const {PI,sin,cos}=Math
export const sides=[-1,1], ivory=0xe9ddc4, brass=0xd6a950, iron=0x283744, timber=0x654037, blue=0x346987
export function circle(n,fn){
 for(let i=0;i<n;i++)fn(i*PI*2/n,i)
}
export function arch(k,x,y,z,r,thick,depth,color=ivory,parts=15){
 const angle=PI/parts
 for(let i=0;i<parts;i++){
   const a=(i+.5)*angle,rad=r+thick/2
   k.at(x+rad*cos(a),y+rad*sin(a),z,0,()=>{
     k.box('ashlar',i===(parts-1)/2?0xffe8c2:color,0,-thick/2,0,2*(r+thick)*Math.tan(angle/2)+.012,thick,depth,{base:true})
   },0,a-PI/2)
 }
}
export function ring(k,skin,c,x,y,z,r,width,n=40){
 k.lathe(skin,c,x,y,z,[[r,0],[r-width,0]],n)
}
export function disc(k,skin,color,x,y,z,r,thick=.12,n=28){
 k.at(x,y,z,0,()=>k.lathe(skin,color,0,0,0,[[0,0],[r,0],[r,thick],[0,thick]],n),PI/2)
}
export function spire(k,x,y,z,r,h,roof){
 k.lathe('slate',roof,x,y,z,[[0,0],[r*1.12,0],[r*1.13,.29],[r*.8,h*.18],[r*.37,h*.57],[.11,h]],12)
 k.lathe('metal',brass,x,y+h-.16,z,[[.2,0],[.24,.21],[.17,.38],[.05,1.12],[0,1.26]],10)
}
export function column(k,x,y,z,r,h,color=ivory,n=12){
 k.lathe('ashlar',color,x,y,z,[[r*1.44,0],[r*1.44,.18],[r*1.08,.37],[r*1.24,.41],[r*1.24,.54],[r,.57],[r*.88,h-.58],[r*1.12,h-.48],[r*1.12,h-.31],[r*1.42,h-.21],[r*1.42,h],[0,h]],n)
}
export function casement(k,x,y,z,w,h,sash=ivory,detail=false){
 k.box('plain',iron,x,y-.075,z,w+.17,h+.13,.12)
 k.box('glass',0x425d6d,x,y,z+.054,w,h,.052)
 k.box('ashlar',sash,x,y-.095,z+.09,w+.35,.125,.31)
 k.box('plain',sash,x,y+h*.68,z+.084,w,.052,.048)
 k.box('plain',sash,x,y,z+.088,.057,h,.054)
 if(detail){
   for(const dir of sides)k.box('plain',sash,x+(w+.09)/2*dir,y,z+.086,.102,h,.087)
   k.box('ashlar',sash,x,y+h,z+.09,w+.31,.16,.23)
   k.box('plain',sash,x,y+h*.32,z+.084,w,.037,.044)
 }
}
export function oakDoor(k,x,y,z,width=1.65,h=2.65,c=timber){
 k.box('timber',iron,x,y,z,width+.34,h+.2,.18)
 for(const d of sides){
   const offset=x+d*width/4
   k.box('timber',c,offset,y,z+.1,width/2-.024,h,.13)
   for(const j of [.1,.54])k.box('timber',timber,offset,y+h*j,z+.167,width*.38,h*.35,.033)
   k.box('metal',brass,x+d*.095,y+.91,z+.23,.039,.29,.096)
 }
}
export function lantern(site,x,z,h=3.25){
 site.disk(x,z,.16,h+.56)
 site.lamp(x,0,z)
 site.draw(k=>{
   k.lathe('metal',iron,x,0,z,[[.235,0],[.235,.12],[.153,.25],[.12,.58],[.077,.66],[.058,h-.3],[.22,h-.12],[.24,h]],8)
   k.lathe('glass',0xffde91,x,h,z,[[.19,0],[.27,.48],[0,.48]],6)
   k.lathe('metal',iron,x,h+.48,z,[[.325,0],[.29,.07],[.08,.23],[0,.35]],6)
   for(const d of sides)k.box('metal',brass,x+d*.175,h,z,.027,.49,.028)
 },145)
}
export function banner(site,x,z,h,c,tip=brass){
 site.disk(x,z,.105,h)
 site.draw(k=>{
   k.lathe('metal',iron,x,0,z,[[.19,0],[.19,.24],[.083,.36],[.076,h],[0,h+.24]],8)
   k.box('metal',tip,x,h-.25,z,1.38,.073,.079)
   k.box('cloth',c,x,h-2.9,z+.074,1.08,2.64,.038)
   for(const side of sides)k.box('cloth',tip,x+side*.46,h-2.85,z+.098,.04,2.57,.021)
   k.at(x,h-1.28,z+.109,0,()=>k.box('cloth',tip,0,-.24,0,.48,.48,.028),0,PI/4)
   k.box('cloth',c,x,h-1.43,z+.133,.16,.32,.022)
 })
}
export function pavement(site,x,z,w,d,color=0xbbb3a6,y=.019){
 site.draw(k=>k.box('paving',color,x,y-.15,z,w,.15,d))
}
// Use the same ridge, vertical thickness and overhang as Kit.gable.
// Rotation is about the centre of the footprint, including the eaves.
export function gableLanding(site,w,d,y,h,turn=0,{eave=.45,end=.35,thick=.14}={}){
 const pitch=h/(d*.5)
 const r=site.hit(0,0,w+2*end,d+2*eave,y+h+thick+.08,y-eave*pitch,turn)
 r.deck=true
 r.roof=(u,v)=>site.y+y+h+thick+(Math.abs(v)<.13?.08:-Math.abs(v)*pitch)
 return r
}
export function shop(site,{w=10,d=9,levels=2,wall=ivory,skin='plaster',roof=0x9f4537,wood=false,sign,awning,hearth=true,large=false}={}){
 const h=levels*3.27+.34, peak=Math.min(w,d)*(wood?.44:.29)
 site.block(skin,wall,0,-.16,0,w,h+.16,d)
 gableLanding(site,w,d,h+.095,peak)
 site.draw(k=>{
   k.box('rubble',0x7d736c,0,-.1,0,w+.17,.65,d+.14)
   for(let i=1;i<=levels;i++)k.box(wood?'timber':'ashlar',wood?timber:ivory,0,i*3.27,0,w+.26,.22,d+.24)
   k.gable('tile',roof,0,h+.095,0,w,d,peak,{wall,wallSkin:skin,trim:wood?timber:iron})
   if(hearth){
     k.box('brick',0x934f40,w*.27,h+.33,-.72,.95,peak+.7,.84)
     k.box('ashlar',ivory,w*.27,h+peak+.9,-.72,1.15,.27,1.04)
   }
   for(const s of sides)for(const t of sides) k.box(wood?'timber':'ashlar',wood?timber:ivory,(w-.18)*.5*s,0,d*.5*t,.24,h,.23)
   for(const s of sides)k.at(0,0,s*d/2,s===1?0:PI,()=>{
     const bays=2*Math.max(1,Math.floor((w-2)/6))+1
     for(let l=0;l<levels;l++)for(let i=0;i<bays;i++){
       const u=w*((i+.5)/bays-.5)
       if(l===0&&i===(bays-1)/2&&s===1)oakDoor(k,0,0,.04)
       else casement(k,u,.94+3.27*l,.043,Math.min(w/bays*.53,1.53),1.68,wood?timber:ivory,large&&s===1)
       if(wood&&i)k.box('timber',timber,u-w/bays*.5,3.27*l,.069,.14,3.28,.14)
     }
   })
   if(sign) k.sign(0,3.12,d/2+.22,3.85,.71,sign,'',brass)
 })
 site.draw(k=>{
   for(const s of sides)k.at(s*w/2,0,0,s*PI/2,()=>{
     for(let l=0;l<levels;l++)for(const offset of sides)casement(k,offset*d*.23,l*3.27+.98,.03,1.21,1.62)
     if(wood) for(let j=-1;j<=1;j++)k.box('timber',timber,j*d/4,h,.07,.16,peak*(1-Math.abs(j)*.5),.14)
   })
   if(awning)for(const s of sides)for(let i=0;i<7;i++){
     const x=s*w*.319+(i-3)*.39
     k.box('cloth',i%2?ivory:awning,x,2.92,d/2+.64,.39,.09,1.49,{rx:.25})
     k.box('cloth',i%2?ivory:awning,x,2.59,d/2+1.37,.39,.22,.11)
   }
 },125)
}
export function counter(site,x,z,w=3.4,c=timber){
 site.block('timber',c,x,0,z,w,.94,.76)
 site.draw(k=>{
  k.box('timber',0xad7748,x,.94,z,w+.21,.09,.92)
  for(const a of sides)k.box('metal',brass,x+a*(w/2-.14),.055,z+.38,.07,.8,.066)
 })
}
export function shelves(k,x,z,w=3.5,h=2.45){
 for(const s of sides)k.box('timber',timber,x+s*w/2,0,z,.11,h,.54)
 k.box('timber',0x492d29,x,.02,z-.22,w,h,.08)
 for(let i=0;i<5;i++){
   k.box('timber',timber,x,i*h/5,z,w,.075,.57)
   const n=Math.floor(w/.19)
   for(let j=0;j<n;j++){
     const d=.236+Math.sin(j+i*4)*.087
     k.box('cloth',[0x924339,0x366b68,0xad7348,0x35304f,0x936549][(j*j+i*2)%5],x+w*((j+.5)/n-.5),i*h/5+.075,z+.035,.16,d,.328)
   }
 }
}
export function moving(parent,mats,draw){
 const k=new Builder()
 draw(k)
 const mesh=streetMesh(k,mats)
 mesh.receiveShadow=mesh.castShadow=true
 parent.add(mesh)
 return mesh
}

// Place a beam between two points, including the flanges underneath.
// The local Y axis of a Kit box runs from its base to its top.
export function beam(k,skin,color,[x,y,z],[u,v,w],width,depth=width){
 const dx=u-x,dy=v-y,dz=w-z
 const span=Math.hypot(dx,dz),length=Math.hypot(span,dy)
 if(length<.0001)return
 k.box(skin,color,x,y,z,width,length,depth,{yaw:Math.atan2(dx,dz),rx:Math.atan2(span,dy),base:true})
}

// Faceted rock, with a separate profile on each radial. The lighter top and
// the two tones on the split edges give a ledge a clear outline at a distance.
export function outcrop(site,rx,rz,h,colors,phase=0,n=9){
 const rings=[]
 for(const [j,[q,f]] of [[1.05,-.04],[.84,.38],[.49,.83],[.22,1]].entries()){
   const points=[]
   circle(n,(a,i)=>{
    const r=q*(.94+.105*cos(i*7.17+phase+j*.61))
    const y=j===0?-.4:h*(f+(j===3?0:.089*sin(i*4.2+phase+j*.21)))
    points.push([rx*(r*sin(a)+.09*f*sin(phase)),y,rz*(r*cos(a)+.07*f*cos(phase))])
   })
   rings.push(points)
 }
 const rock=site.disk(0,0,Math.max(rx,rz)*1.16,h,-.45)
 // Query the same faces as the visible crag. This also avoids broad invisible
 // shoulders where a thin shard rises next to a path.
 const faces=[]
 for(let j=1;j<rings.length;j++)for(let i=0;i<n;i++){
   const next=(i+1)%n,a=rings[j-1],b=rings[j]
   faces.push([a[i],a[next],b[i]],[b[i],a[next],b[next]])
 }
 for(let i=0;i<n;i++)faces.push([rings[3][i],rings[3][(i+1)%n],[0,h,0]])
 rock.roof=(x,z)=>{
   let high=-Infinity
   for(const [[a,b,c],[d,e,f],[g,l,m]] of faces){
     const det=(d-a)*(m-c)-(f-c)*(g-a)
     if(Math.abs(det)<.0001)continue
     const u=((x-a)*(m-c)-(z-c)*(g-a))/det,v=((z-c)*(d-a)-(x-a)*(f-c))/det
     if(u>=-.0001&&v>=-.0001&&u+v<=1.0001)high=Math.max(high,b+u*(e-b)+v*(l-b))
   }
   return high+site.y
 }
 site.draw(k=>{
   for(let i=0;i<faces.length;i++){
     const index=i>=n*6?colors.length-1:Math.min(colors.length-1,Math.floor(i/(n*2))+((i+Math.floor(phase))%5===0?1:0))
     k.face('rock',colors[index],faces[i])
   }
 })
 return rock
}

