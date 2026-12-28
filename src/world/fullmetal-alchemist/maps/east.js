import {PI,sides,circle,arch,column,beam,disc,iron,ivory,pavement,casement,lantern,counter,cos,sin,ring,brass,oakDoor,outcrop} from '../../province-craft.js'
import {panel,townHouse} from '../../streetscape.js'
const limestone=0xe9d7b4,coral=0xc47b58,reed=0xb99051,ochre=0xd3a05d,brick=0xb56248,slate=0x497379
function suburb(at,h,i,shell=false){
 const wall=(shell?[0xc59a76,0xcea685,0xe0b385,0xddb792]:[0xe3be89,0xe8cb9a,0xe5d2a2,0xcea17e])[i%4]
 const w=10+i%3,d=9.75
 at.block('plaster',wall,0,-.21,0,w,h+.21,d)
 at.draw(k=>{
   k.box('ashlar',shell?0x9a7562:0xdeac76,0,-.08,0,w+.15,.47,d+.13)
   for(const s of sides)for(const along of [true,false]){
      const size=along?w:d
      k.at(along?0:w*.5*s,0,along?d*.5*s:0,along?s<0?PI:0:PI*.5*s,()=>{
         k.box('plain',limestone,0,h-.2,.04,size,.29,.3)
         for(let j=-1;j<=1;j++)for(let f=0;f<h-1.91;f+=3.19){
           const x=j*size*.29
           if(j===0&&s>0&&along&&!f)continue
           panel(k,'plain',0x3e3934,x,.81+f,.033,1.02,1.36)
           panel(k,'plain',slate,x,.91+f,.054,.87,1.18)
           k.box('plain',ochre,x,.71+f,.084,1.27,.14,.26)
         }
      })
   }
   oakDoor(k,0,.03,4.94,1.71,2.5,i%2?slate:0x613e31)
 })
 if(shell&&i%3===0){
    for(let j=0;j<4;j++)outcrop(at.at(-4+j*2.4,4.63),1.5,1.22,.4+.5*(j%3),[0xc58455,0xe3ba7b,0xe4c189],i+j,6)
    at.draw(k=>{
      for(const side of sides){
        beam(k,'timber',iron,[1.4*side,h,-.3],[2.2*side,h+1.3,1.6],.18)
        k.box('brick',0x98624e,-side*3.45,h,3,2,.66,.42)
      }
    })
 }else{
   at.draw(k=>{
    for(const s of sides)k.box('plaster',wall,0,h,4.72*s,w,.37,.33)
    if(i%4===0)k.lathe('ashlar',limestone,0,h,0,[[3.04,0],[2.95,1.47],[2.38,2.52],[1.21,3.33],[0,3.56]],14)
   })
   if(i%4===0){
     const dome=at.disk(0,0,3.04,h+3.56,h)
     dome.roof=(u,v)=>at.y+h+3.56*Math.sqrt(Math.max(0,1-(u*u+v*v)/9.25))
   }
 }
}
function streets(site,ruin){
 let i=1
 for(const s of sides){
   for(const u of [21.6,38.35,54.24])for(let j=0;j<6;j++){
     const z=-43+j*15
     if(u>49&&j===0)continue
     const h=ruin?1.8+2.8*(1+cos(j*4.1+s*u)):6.35+3.11*(i%3)
     suburb(site.at(s*u,z,0,-s*PI*.5),h,i++,ruin)
   }
   for(let j=1;j<=3;j++)suburb(site.at(s*(j*14-6),49,0,PI),4+(j%2)*3.14,i++,ruin)
 }
}
function canopy(site,index){
 const fabric=[0xa24940,0x23827f,0xb7792e][index%3]
 for(const d of sides)for(const s of sides){
   site.block('timber',0x725542,s*2.21,0,d*1.14,.11,3.16,.12)
 }
 site.block('timber',0x955a3c,0,.02,.46,4.18,.91,1.01)
 site.draw(k=>{
    for(let j=-4;j<=4;j++)k.box('cloth',j%2?fabric:limestone,.554*j,3.37,0,.56,.09,3.21,{rx:.187,base:true})
    for(let j=-4;j<=4;j++)k.box('cloth',j%2?fabric:limestone,.554*j,2.74,1.46,.56,.374,.092)
    for(let j=0;j<5;j++)for(const z of [.25,.67]){
      const x=-1.54+.76*j
      k.lathe('timber',reed,x,.92,z,[[.19,0],[.28,.23],[0,.24]],8)
      k.lathe('plain',[0x994229,0x5c7f41,0xe3ac21][(index+j)%3],x,1.16,z,[[.24,0],[.15,.081],[0,.108]],8)
    }
 })
}
function altar(site){
 // A real passage between rows of columns reaches the apse. The upper
 // drum is open underneath and has a continuous, landable curved roof.
 const floor=site.at(0,0,.91)
 site.block('paving',ivory,0,-.18,0,27,1.09,27).deck=true
 for(let j=0;j<4;j++)site.block('ashlar',limestone,0,0,13.84+.71*j,18,.804-j*.2,.73).deck=true
 floor.block('plaster',0xede8dc,0,0,-12.01,24,14.3,.96)
 for(const d of sides){
   floor.block('ashlar',0xf6ead5,d*11.57,0,0,.86,14.3,24)
   floor.block('plaster',0xf6ead5,d*7.21,0,7.44,9.56,14.3,.87)
   floor.block('ashlar',ivory,6.51*d,0,11.55,1.24,6.2,1.42)
   for(const z of [-7.1,-1.52,4.1]){
     floor.disk(d*6.56,z,.64,14.29)
     floor.draw(k=>{
       column(k,d*6.56,0,z,.62,14.27,limestone)
       k.at(10.96*d,0,z,-d*PI*.5,()=>{
          k.box('plain',slate,0,2.15,0,3.53,6.12,.21)
          k.box('daylight',0xacd5be,0,2.46,.13,3.21,5.77,.083)
          for(const side of sides)k.box('metal',brass,.68*side,2.38,.21,.094,5.97,.138)
          arch(k,0,8.31,.18,1.77,.31,.4,limestone)
       })
     })
   }
   for(let i=0;i<4;i++){
     const x=(3.52+2.9*i)*d
     floor.disk(x,11,.58,6.67)
     floor.draw(k=>{
        column(k,x,0,11,.56,6.62,ivory)
        casement(k,x,7.61,10.91,1.56,3.93,reed)
        arch(k,x,11.67,10.95,.88,.36,.33,ivory,11)
     })
   }
   floor.block('ashlar',0xe7dcca,7.48*d,6.64,9.09,10.14,6.69,3.67)
   floor.block('ashlar',ivory,7.69*d,6.41,10.1,10.86,.57,4.24)
   floor.lamp(d*6.56,.04,-1.52,0xf5dc83,6)
 }
 floor.block('ashlar',0xece4d1,0,7.62,8.15,5.27,5.72,1.56)
 floor.block('ashlar',ivory,0,13.21,0,25.59,1.64,24.1)
 floor.draw(k=>{
   arch(k,0,4.91,10.73,2.47,.91,3.41,ivory,23)
   k.box('plain',slate,0,9.66,9.1,4.87,2.64,.17)
   disc(k,'metal',brass,0,10.95,9.23,.99,.081)
   k.box('cloth',0x9d3843,0,.035,.62,4.56,.013,23.76)
   k.lathe('tile',0x557675,0,14.82,0,[[10.47,0],[10.21,2.45],[8.38,5.64],[6.14,7.28],[3.26,8.56],[0,9.16]],40)
   k.lathe('metal',brass,0,23.81,0,[[.66,0],[.54,.79],[.16,2.56],[0,2.92]],12)
   ring(k,'metal',brass,0,.079,-6.12,3.21,.17)
   for(const y of [3,7.22])for(let i=-2;i<=2;i++)casement(k,4.62*i,y,-12.53,1.92,2.79,limestone)
 })
 const dome=floor.disk(0,0,10.47,23.98,14.62)
 dome.roof=(u,v)=>floor.y+14.82+9.16*Math.sqrt(Math.max(0,1-(u*u+v*v)/109.63))
 counter(floor,0,-7.94,5.97)
}
export function desert(site,location){
 if(location==='liore'){
   streets(site,false)
   altar(site.at(0,-22))
   pavement(site,0,11,17,50,0xdfb17a)
   for(const d of sides){
     for(let j=0;j<4;j++){
       canopy(site.at(d*10,3+j*8,0,-d*PI/2),j+(d>0?1:0))
       lantern(site,7.67*d,6+j*8,3.68)
     }
   }
 }else if(location==='ishval'){
   streets(site,true)
   for(let j=0;j<15;j++){
      const d=j%2?1:-1
      const side=site.at(d*10,-44+j*5)
      outcrop(side,3.55,3.16,2+2.61*(1+sin(j)),[0x8b543f,0xb96848,0xcf8957],j)
      if(j%3===0)side.draw(k=>{
        k.box('brick',brick,0,0,0,5.67,6.2,.81)
        beam(k,'timber',iron,[-2,7.15,.32],[3.1,3.77,.64],.3)
        for(let i=-1;i<2;i++)k.box('plain',0x50382c,i*1.61,2.43,.47,.85,1.7,.16)
      })
   }
   for(const d of sides){
      townHouse(site.at(d*6,-46),{w:9.85,d:11,wall:coral,levels:2,smoke:false,roof:ochre,pitched:false})
   }
 }else{
   ruins(site)
 }
}
function ruins(site){


 const sand=0xe4bf8e, streak=0x91643c, red=0x965e4c
 function shaft(k,height,cap){
   const r=1.26
   k.lathe('ashlar',sand,0,0,0,[[0,0],[r,0],[r,height-.05],[r-.07,height],[0,height]],24)
   circle(16,(a,j)=>k.at(0,0,0,a,()=>{
     k.box('ashlar',j%2?0xecd2a2:limestone,0,0,r-.1,.396,height+.04,.217)
     if(!cap)k.box('rubble',sand,0,height,r-.15,.37,.08+.29*(1+cos(j*2.39)),.23)
   }))
   for(let h=3.14;h<height;h+=3.14)k.lathe('ashlar',streak,0,h,0,[[1.301,0],[1.301,.058]],32)
   if(cap)k.lathe('ashlar',limestone,0,height,0,[[1.26,0],[1.62,.21],[1.66,.35],[1.42,.44],[1.87,.72],[1.86,.89],[0,.89]],16)
 }
 circle(28,(a,i)=>{
   if(i%7===0)return
   const post=site.at(sin(a)*25,cos(a)*25,0,a),cap=[9,10,11,22,23].includes(i)
   const h=cap?14:1.27+5.34*(1+sin(4.15*i))
   post.disk(0,0,1.84,.52)
   post.disk(0,0,1.29,h+(cap?1.41:.69),.52)
   post.draw(k=>{
     k.lathe('ashlar',red,0,0,0,[[1.91,0],[1.91,.23],[1.67,.29],[1.71,.51],[0,.53]],16)
     k.at(0,.52,0,0,()=>shaft(k,h,cap))
   })
   if(i===9||i===10||i===22)post.block('ashlar',limestone,2.78,15.4,-.32,5.64,1.21,2.52,PI/28)
   if(i%3===0)outcrop(post.at(2.27,3.61),3,2.44,1.2,[streak,sand,limestone],i)
 })
 for(const [x,z,yaw,len,tilt] of [[10.52,-1,.47,13.2,.22],[-16.44,-4.5,.84,8.72,0],[30.1,-17,.35,19,.15],[-38.2,14,2.08,9.34,.18],[-6.37,-35,1.11,16.53,0]]){
   const fallen=site.at(x,z,0,yaw)
   const reach=len*cos(tilt)
   if(tilt)outcrop(fallen.at(0,reach-2),3.2,3.31,(reach-2)*Math.tan(tilt)+.62,[streak,sand,limestone],x)
   fallen.draw(k=>k.at(0,1.21,0,0,()=>shaft(k,len,false),PI/2-tilt))
   const piece=fallen.hit(0,reach*.5,2.56,reach,2.52+len*sin(tilt))
   piece.roof=(u,v)=>site.y+1.21+(v+reach*.5)*Math.tan(tilt)+Math.sqrt(Math.max(0,1.65-u*u))/cos(tilt)
 }
 for(let i=0;i<8;i++){
   const r=6.4+i*3.41
   site.draw(k=>ring(k,'ashlar',i%2?streak:limestone,0,.041,0,r,.21+i*.054,96))
 }
 for(const d of sides){
   site.block('rubble',ochre,d*5.14,-.34,-17.3,3.27,11.67,4.31)
   site.draw(k=>{
     for(let i=0;i<4;i++){
       const y=.72+i*2.48
       k.box('ashlar',limestone,d*5.14,y,-15.11,2.74,2.29,.21)
       k.at(d*5.14,y+1.17,-14.91,0,()=>{
         k.box('ashlar',red,0,-.76,0,1.52,1.52,.23)
         k.box('ashlar',sand,0,-.56,.151,1.12,1.12,.17)
         disc(k,'metal',brass,0,0,.25,.31,.1,8)
       },0,PI/4)
     }
   })
 }
 site.block('ashlar',sand,0,11.32,-17.3,14.7,2.67,4.69)
 site.draw(k=>{
   for(const d of sides)for(let i=0;i<5;i++)beam(k,'ashlar',red,[d*(1+i*.95),11.36,-14.86],[d*(2.62+i*.95),13.98,-14.86],.31,.25)
   disc(k,'metal',brass,0,12.57,-14.97,1.21,.16)
   disc(k,'ashlar',streak,0,12.57,-14.79,.92,.06)
 })
 for(let i=0;i<40;i++){
   const a=2.41*i,r=45+11*sin(4.85*i)
   if(Math.abs(sin(a))<.146)continue
   const ruin=site.at(r*sin(a),r*cos(a),0,a)
   outcrop(ruin,3.63+i%3,3.11,.76+.83*(i%5),[0xb78459,0xd59d63,sand],i)
   if(i%3===1)ruin.block('rubble',sand,0,-.12,0,5.52,4+i%8,2.33)
 }
}
