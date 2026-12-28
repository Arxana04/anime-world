import {PI,arch,banner,beam,brass,casement,circle,column,counter,disc,ivory,lantern,ring,shelves,sides,spire,timber} from '../../province-craft.js'
import {panel,hipRoof} from '../../streetscape.js'
const pearl=0xf3efdf,slate=0x617c91,paint=0x437b82,shade=0xa4bbbc,deep=0x214456,roof=0x28586c

function highWindows(site,x,z,angle,n,h=13.3){
 const wall=site.at(x,z,0,angle)
 wall.draw(k=>{
   for(let i=0;i<n;i++){
     const v=(i-(n-1)/2)*3.73
     panel(k,'plain',deep,v,1.21,.06,2.42,h-2.68)
     panel(k,'glass',0x47818a,v,1.36,.081,2.15,h-3.02)
     for(const d of sides)k.box('ashlar',ivory,v+1.29*d,1.16,.169,.234,h-2.19,.32)
     for(const y of [1.16,h-1.66])k.box('ashlar',pearl,v,y,.13,2.98,.26,.51)
     k.box('metal',brass,v,1.36,.097,.082,h-3.02,.089)
     for(let y=3.16;y<h-1.73;y+=2.12)k.box('metal',paint,v,y,.105,2.17,.093,.074)
   }
 })
}
function wing(site){
 site.block('ashlar',pearl,0,-.02,0,12.18,13.46,24.68)
 for(const d of sides){
   highWindows(site,0,12.34*d,d<0?PI:0,3)
   highWindows(site,6.09*d,0,d*PI/2,6)
 }
 site.draw(k=>{
   k.box('ashlar',shade,0,.12,0,12.45,.87,25.12)
   k.box('metal',brass,0,12.67,0,12.56,.22,25.19)
   k.box('ashlar',pearl,0,12.89,0,13.28,.59,25.73)
   k.box('plain',slate,0,13.46,0,11.65,.12,23.66)
 })
 for(const d of sides)for(const s of sides){
   const p=site.at(5.57*d,11.46*s)
   p.block('ashlar',pearl,0,0,0,2.39,16.28,2.42)
   p.draw(k=>{
     for(const h of [.68,11.22,14.44,15.73])k.box('ashlar',shade,0,h,0,2.63,.23,2.68)
     k.box('plain',slate,0,15.96,0,2.58,.26,2.64)
     for(let i=0;i<4;i++)k.at(0,0,0,i*PI/2,()=>{
       k.box('plain',deep,0,12.18,1.21,.56,1.61,.089)
       arch(k,0,13.79,1.24,.31,.13,.16,ivory,7)
     })
   })
 }
}

function clerestory(site){
 const drum=site.at(0,-1.12,17.6)
 drum.disk(0,0,9.62,4.77)
 const cap=drum.disk(0,0,9.81,10.32,4.74)
 cap.roof=(u,v)=>drum.y+4.74+5.58*Math.sqrt(Math.max(0,1-(u*u+v*v)/96.236))
 drum.draw(k=>{
    k.lathe('ashlar',pearl,0,0,0,[[9.75,0],[9.15,.23],[9.15,4.07],[9.68,4.19],[9.82,4.65],[0,4.67]],32)
    circle(24,a=>k.at(0,0,0,a,()=>{
      casement(k,0,.68,9.12,1.16,2.26,paint)
      arch(k,0,2.91,9.15,.66,.17,.21,shade,7)
    }))
    k.lathe('slate',roof,0,4.61,0,[[9.83,0],[9.66,1.32],[8.44,2.84],[6.95,3.96],[4.39,5.1],[1.46,5.65],[0,5.71]],32)
    circle(16,a=>k.at(0,4.64,0,a,()=>{
       const points=[[9.81,0],[9.68,1.32],[8.47,2.84],[6.98,3.96],[4.42,5.1],[1.46,5.65]]
       for(let i=1;i<points.length;i++)beam(k,'metal',brass,[0,points[i-1][1],points[i-1][0]],[0,points[i][1],points[i][0]],.085)
    }))
    k.lathe('metal',brass,0,10.2,0,[[1.43,0],[1.39,.44],[.44,.56],[.52,1.37],[.17,1.68],[0,3.62]],16)
 })
}
function dais(at){
 at.block('timber',timber,0,.07,-6,15,.31,3.83).deck=true
 for(const d of sides){
    counter(at,d*6.74,-4.56,4.56)
    for(const z of [-7,-2,3,8]){
       at.hit(d*13.69,z,.97,4.71,3.98)
       at.draw(k=>k.at(d*13.97,0,z,-d*PI/2,()=>shelves(k,0,0,4.52,3.96)))
       at.lamp(11*d,0,z,0xfedd9b,4.43)
    }
 }
 at.draw(k=>{
   k.sign(0,4.53,-11.04,8.27,2.03,'JURA TEMPEST','COUNCIL OF DELEGATES',0xb5e9e3)
   k.box('cloth',paint,0,.027,3.94,4.35,.051,16.12)
   for(const d of sides)k.box('cloth',brass,2.04*d,.078,3.94,.09,.023,16.12)
   for(let j=-5;j<=5;j++){
      const x=j*2.41
      k.box('timber',timber,x,8.22,.05,.43,.45,22.88,{base:true})
      if(j%2)continue
      for(const z of [-6,1,8]){
        k.lathe('metal',brass,x,6.25,z,[[.33,0],[.55,.19],[.54,.31],[.063,.57],[.061,2]],10)
        k.lathe('glass',0xffefbb,x,5.97,z,[[0,0],[.53,.26],[.53,.55]],12)
      }
   }
   for(let j=-1;j<=1;j++){
     k.at(j*3.38,0,-6.44,0,()=>{
       k.box('timber',timber,0,.38,0,1.44,.57,1.15)
       k.box('cloth',paint,0,.93,0,1.36,.165,1.18)
       k.box('timber',timber,0,.96,-.51,1.49,1.49,.24)
       k.box('cloth',paint,0,1.09,-.37,1.28,1.23,.09)
       for(const d of sides)k.box('metal',brass,d*.704,.88,-.01,.112,.51,1.12)
     })
   }
 })
 for(let j=-1;j<=1;j++)at.hit(j*3.38,-6.44,1.48,1.16,2.45)
}
export function assembly(city){
 const foot=city.at(0,-62)
 foot.block('ashlar',shade,0,-.26,0,58.63,1.37,34.4).deck=true
 for(let j=0;j<6;j++)foot.block('ashlar',j%2?pearl:ivory,0,-.046,17.55+j*.68,31.12-j*.37,1.006-j*.16,.697).deck=true
 const site=foot.at(0,0,1.11)
 site.block('ashlar',pearl,0,0,-11.69,30,8.84,.91)
 site.block('ashlar',pearl,0,8.66,0,30.12,8.94,24.4)
 site.block('ashlar',ivory,0,15.21,13.34,32.36,2.98,7.28)
 site.block('paving',shade,0,17.59,0,31.68,.39,24.74)
 for(const d of sides){
   wing(site.at(21.23*d,-1))
   site.block('ashlar',pearl,d*14.76,0,0,.82,8.82,23.87)
   site.block('ashlar',pearl,d*10.54,0,11.76,9.11,8.82,.91)
   banner(foot,d*16,21,8.31,paint)
   for(let j=0;j<3;j++){
     const x=d*(3.94+4.41*j)
     site.disk(x,15.16,.84,15.27)
     site.draw(k=>{
       column(k,x,0,15.16,.84,15.23,pearl,16)
       for(const h of [.6,13.74])k.lathe('metal',brass,x,h,15.16,[[.91,0],[.91,.18]],16)
     })
   }
   highWindows(site,d*9.96,12.22,0,3,15.19)
 }
 highWindows(site,0,-12.2,PI,7,16.31)
 site.draw(k=>{
    for(const y of [15.31,17.75])k.box('ashlar',pearl,0,y,13.76,32.74,.55,7.46)
    k.box('metal',brass,0,16.05,17.029,31.83,.15,.11)
    for(let i=-13;i<=13;i++)k.box('ashlar',shade,i*1.17,17.18,17.09,.43,.57,.46)
    k.box('plain',paint,0,15.92,17.22,12.8,1.24,.17)
    k.sign(0,16.56,17.33,12.37,1.21,'FEDERATION   HALL','',0xffe5b1)
    disc(k,'metal',paint,0,11.96,12.2,2.56,.2,24)
    for(let j=0;j<4;j++)k.at(0,11.96,12.41+j*.024,0,()=>ring(k,'metal',brass,0,0,0,2.42-j*.53,.096,32),PI/2)
    circle(8,a=>k.at(0,11.96,12.52,0,()=>k.box('metal',brass,0,.25,0,.086,1.94,.06),0,a))
 })
 clerestory(site)
 dais(site)
}
export function archive(site){
 for(const d of sides){
   const tower=site.at(d*7.71,0)
   tower.block('ashlar',pearl,0,0,0,4.12,19.88,5.35)
   const h=tower.disk(0,0,3,26.83,19.8)
   h.roof=(u,v)=>tower.y+19.87+6.96*Math.max(0,1-Math.hypot(u,v)/3)
   tower.draw(k=>{
     for(const height of [1.41,11.62,16.4,19.27])k.box('ashlar',shade,0,height,0,4.36,.32,5.66)
     spire(k,0,19.8,0,2.71,7,slate)
     for(const s of sides)k.at(0,0,s*2.69,s<0?PI:0,()=>{
       for(const y of [3.31,7.87,12.97,16.81])casement(k,0,y,0,1.13,2.68,slate)
       for(const e of sides)k.box('ashlar',pearl,e*1.68,0,.04,.28,19.7,.58)
     })
   })
   site.block('ashlar',pearl,d*4.96,0,0,1.54,12.36,3.63)
 }
 site.block('ashlar',ivory,0,10.16,0,11.44,6.3,3.84)
 hipRoof(site,11.96,4.85,16.46,1.6,slate)
 site.draw(k=>{
    for(const d of sides)k.at(0,0,1.96*d,d<0?PI:0,()=>{
      arch(k,0,6,.12,4.21,.87,.63,pearl,19)
      disc(k,'metal',brass,0,13.71,0,2.04)
      disc(k,'plain',deep,0,13.71,.14,1.87,.14)
      beam(k,'metal',ivory,[0,13.71,.34],[.4,15.02,.34],.129)
      beam(k,'metal',ivory,[0,13.71,.35],[-.78,13.12,.35],.119)
    })
 })
 for(const d of sides)lantern(site,5.86*d,4.29)
}
