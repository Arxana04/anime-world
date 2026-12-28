import {sides,PI,cos,sin,iron,ivory,brass,beam,circle,ring,lantern,pavement,moving,outcrop} from '../../province-craft.js'
import {flood,fireDrill,stormDrill} from './weather.js'
const violet=0x746599,deep=0x363952,white=0xdedfeb,lilac=0x9994c1
export const fieldX=256
// Boundaries measured in the plane of the rescue floor. Local +Z is the
// way out. The interior of each dome remains open, including above the steps.
const shells=[
 {x:0,z:0,r:86,h:53,base:13,n:64},
 {x:38,z:-37,r:21.4,h:13.5,base:4.6,n:40,angle:-.78,fire:true},
 {x:31,z:46,r:20.8,h:12.8,base:4.6,n:40,angle:-2.42,storm:true},
]
const bandCount=14
function bands({r,h,base}){
 return Array.from({length:bandCount+1},(_,i)=>{
   const a=PI/2*i/bandCount
   return [r*cos(a),base+h*sin(a)]
 })
}
for(const shell of shells)shell.profile=bands(shell)
function height(shell,x,z){
 const {r,n,angle=0,profile}=shell
 const a=Math.atan2(x,z)-angle
 const b=PI*2/n
 // A meridian is a chord, so intersect its plane before sampling the
 // actual piecewise-linear roof. A sphere test leaves a gap near the eaves.
 const d=Math.hypot(x,z)*cos(a-b*(Math.floor(a/b)+.5))/cos(b/2)
 if(d>r)return -Infinity
 for(let j=1;j<profile.length;j++){
   const [radius,y]=profile[j]
   if(d>=radius){
      const [prev,top]=profile[j-1]
      return 3+y+(top-y)*(d-radius)/(prev-radius)
   }
 }
 return 3+profile.at(-1)[1]
}
export function shellHeight(x,z,index=0){
 const shell=shells[index]
 return height(shell,x-fieldX-shell.x,z-shell.z)
}
export function enclosure(plan){
 function limit(x,z,y,head){
   let value=head?Infinity:-Infinity
   for(const [i,s] of shells.entries()){
     if(Math.abs(x-fieldX-s.x)>s.r||Math.abs(z-s.z)>s.r)continue
     const surface=shellHeight(x,z,i)
     if(!Number.isFinite(surface))continue
     if(head&&y<surface-.21)value=Math.min(value,surface-.21)
     if(!head&&y>=surface-.21)value=Math.max(value,surface)
   }
   return value
 }
 return {
   obstacle(x,z,pad,y=Infinity){return Math.max(plan.obstacle(x,z,pad,y),limit(x,z,y,false))},
   ceiling(x,z,y){return Math.min(plan.ceiling(x,z,y),limit(x,z,y,true))}
 }
}

function exterior(site){
 const {profile,r,n}=shells[0]
 // The opal shell transmits skylight. It is drawn on its two faces, with
 // no alpha sorting and no dark roof shadow over the training grounds.
 site.move((group,mats)=>{
   const glass=moving(group,mats,k=>{
      k.lathe('plain',0xdce6f2,0,0,0,profile,n)
      k.lathe('daylight',0xbed8f7,0,0,0,profile,n,{inside:true})
   })
   glass.castShadow=glass.receiveShadow=false
   return ()=>{}
 })
 site.draw(k=>{
   for(let i=0;i<bandCount;i++){
     const [radius,y]=profile[i]
     k.lathe('metal',deep,0,y-.135,0,[[radius-.26,0],[radius+.22,0],[radius+.22,.29],[radius-.26,.29],[radius-.26,0]],n)
     const [next,b]=profile[i+1]
     circle(n,(a,j)=>{
       if(i>9&&j%2)return
       if(i>11&&j%4)return
       beam(k,'metal',deep,[radius*sin(a),y,radius*cos(a)],[next*sin(a),b,next*cos(a)],.27,.55)
     })
   }
   k.lathe('metal',violet,0,65.62,0,[[10,0],[10,.6],[6,1.3],[0,1.3]],n)
   k.lathe('daylight',0xffefbf,0,65.12,0,[[8,.15],[0,0]],32,{inside:true})
 })
 circle(n,(a,j)=>{
    const wide=2*r*sin(PI/n),depth=r*cos(PI/n)
    const at=site.at(depth*sin(a),depth*cos(a),0,a)
    if(j===0)return
    at.block('plain',violet,0,-.2,0,wide+.04,13.29,1.27)
    at.draw(k=>{
     for(const d of sides)k.at(0,0,d*.68,d>0?0:PI,()=>{
       k.box('metal',deep,0,1,0,wide-.15,4,.12)
       k.box('glass',0x60869b,0,6.61,.04,wide-.02,4.82,.19)
       for(let i=-2;i<=2;i++)k.box('metal',deep,i*1.62,6.6,.148,.117,4.91,.128)
       for(const s of sides)beam(k,'metal',lilac,[0,.4,.25],[s*wide*.5,5.23,.25],.51,.37)
       for(const y of [0,5.14,11.43])k.box('metal',lilac,0,y,.19,wide+.17,y===0?.81:1.43,.51)
       k.box('daylight',0xffeac4,0,12.01,.49,3.4,.12,.06)
     })
     if(j%4!==0)k.box('metal',0x2e6292,0,13.04,1,wide+.56,.59,4.43,{base:true})
     else k.box('plaster',violet,0,0,1.24,1.68,14.52,2.55)
    })
    if(j%4!==0)at.hit(0,1,wide+.56,4.43,13.63,13.04)
    else at.hit(0,1.24,1.68,2.55,14.52)
 })
 const gate=site.at(0,86)
 for(const s of sides){
   gate.block('metal',white,s*5.1,0,1.7,3,11,6.1)
   gate.draw(k=>{
    beam(k,'metal',deep,[s*3.55,0,4.8],[s*3.55,8,4.8],.26,.45)
    beam(k,'metal',white,[s*6.44,10.6,4.42],[s*11.2,.31,4.42],.85,.89)
    k.box('daylight',0xc7f4ff,s*3.67,.37,4.93,.14,7.26,.14)
   })
   gate.hit(s*5,1.6,2.9,6.4,11)
   for(let i=0;i<5;i++){
     const x=s*(5.4+1.62*i)
     gate.block('metal',deep,x,-.17,8,.19,1.3,.19)
     gate.draw(k=>k.box('daylight',0xffcf7e,x,.86,8,.22,.12,.22))
   }
   lantern(gate,8*s,12,3.71)
 }
 gate.block('metal',white,0,8,1,13,4.9,7.51)
 gate.draw(k=>{
   k.sign(0,10.3,4.82,7.5,2.28,'U. S. J.','DISASTER RESPONSE',brass)
   k.sign(0,10.3,-2.89,5.4,1.54,'EXIT','SOUTH COURT',brass,PI)
   for(let i=0;i<9;i++)k.box('plain',ivory,i*.85-3.4,.071,18,.48,.013,5.23)
 })
}


function trainingRoof(hall,shell){
 const {x,z,angle,r,base,n,profile,fire}=shell
 const site=hall.at(x,z,0,angle)
 const trims=fire?0xcf849a:0x83c4ee,baseColor=fire?0x773748:0x304267
 circle(n,(a,j)=>{
   const w=2*r*sin(PI/n),d=r*cos(PI/n)
   const part=site.at(d*sin(a),d*cos(a),0,a)
   if(j>1&&j<n-1){
     part.block('metal',baseColor,0,-.06,0,w+.014,base+.08,.29)
     part.draw(k=>{
       for(const s of sides){
         beam(k,'metal',trims,[0,.18,s*.22],[w*(j%2?-.5:.5),base-.3,s*.22],.21,.2)
         beam(k,'metal',trims,[0,.18,s*.22],[w*(j%2?.5:-.5),base-.3,s*.22],.21,.2)
       }
     })
   }else{
     part.draw(k=>{
       k.box('daylight',fire?0xff925a:0x83dbee,0,base-.52,.14,w,.12,.52)
       if(j===0)k.sign(0,base-.03,.67,5.84,1.25,fire?'FIRE DRILL':'STORM DRILL','',fire?0xff7b45:0x7dc2ff)
     })
   }
   part.block('metal',trims,0,base-.35,0,w+.12,.59,.95)
 })
 site.draw(k=>{
   for(let i=0;i<n;i++){
     const a=2*PI*i/n
     const sector={from:a,to:a+2*PI/n}
     if(fire){
       k.lathe('metal',i%2?0xbc233c:0x9e2038,0,0,0,profile,1,sector)
       if(i%2===0)k.at(0,0,0,a+PI/n,()=>{
         
         const point=([dx,t])=>[dx*(1-.25*t),base+shell.h*sin(t),r*cos(t)+.173]
         for(let j=0;j<9;j++){
           const y=j*.064,b=(j+1)*.064
           const outline=t=>.79*(1-t/.65)*(.81+.19*sin(t*17))
           const center=t=>.36*sin(t*14+.36)
           k.face('plain',0xffb934,[point([center(y)-outline(y),y]),point([center(y)+outline(y),y]),point([center(b)+outline(b),b]),point([center(b)-outline(b),b])])
         }
       })
     }else{
       for(let j=1;j<profile.length;j++){
         const color=(Math.floor(i/3)+Math.floor((j-1)/3))%2?0x263752:0x607baa
         k.lathe('metal',color,0,0,0,[profile[j-1],profile[j]],1,sector)
       }
     }
     k.lathe('plain',fire?0x41262e:0x223252,0,0,0,profile,1,{...sector,inside:true})
     for(let j=2;j<profile.length;j+=2){
       const [ra,y]=profile[j-2],[rb,b]=profile[j]
       beam(k,'metal',baseColor,[ra*sin(a),y,ra*cos(a)],[rb*sin(a),b,rb*cos(a)],.12,.25)
     }
   }
   k.lathe('metal',trims,0,base+shell.h-.16,0,[[3,0],[3,.29],[0,.4]],36)
 })
 return site
}

function centre(hall){
 hall.draw(k=>{
   k.lathe('paving',0xd3957d,0,.042,0,[[17,0],[0,0]],64)
   for(const [r,tint,w] of [[15,0xe8d4bf,.26],[12,0xb26559,2],[10,0xe2d8b7,.4],[5,0xbd6954,.19]]){
     ring(k,'plain',tint,0,.067,0,r,w,64)
   }
   for(let i=0;i<4;i++){
     const from=PI/2*i+.26,to=PI/2*(i+1)-.26
     const edge={from,to}
     k.lathe('ashlar',0x92615b,0,.052,0,[[5.7,0],[5.7,.58],[5.52,.65],[4.47,.65],[4.47,0]],18,edge)
     k.lathe('plain',0x588c51,0,.63,0,[[5.38,0],[5.11,.47],[4.72,.48],[4.55,0]],18,edge)
   }
   k.lathe('ashlar',white,0,.051,0,[[3.24,0],[3.46,.5],[3.21,.62],[2.97,.62],[2.96,.39]],48)
   k.lathe('glass',0x3bbbce,0,.47,0,[[3.19,0],[0,0]],48)
   k.lathe('ashlar',white,0,.47,0,[[.84,0],[.81,.32],[.4,.54],[.26,1.4],[.56,1.68],[.8,1.76]],22)
   k.lathe('metal',0x2c7082,0,3.33,0,Array.from({length:21},(_,i)=>[1.25*sin(PI*i/20),-1.25*cos(PI*i/20)]),30)
   for(let i=0;i<3;i++)k.at(0,3.33,0,i*PI/3,()=>{
     k.lathe('metal',brass,0,0,0,[[1.41,-.057],[1.41,.057],[1.33,.057],[1.33,-.057],[1.41,-.057]],40)
   },PI/2,.35)
   circle(16,a=>k.at(0,0,0,a,()=>{
      for(let j=0;j<8;j++){
        const p=t=>[0,2.01+.91*sin(t*PI)-t*1.56,.8+t*1.79]
        beam(k,'daylight',0x6cdee8,p(j/8),p((j+1)/8),.044,.056)
      }
   }))
 })
 hall.disk(0,0,3.33,.66)
 hall.disk(0,0,1.22,4.63)
 for(let i=0;i<4;i++)for(let j=0;j<7;j++){
   const a=i*PI/2+.33+j*.15
   hall.hit(5.1*sin(a),5.1*cos(a),.86,1.14,1.2,0,a)
 }
 hall.lamp(0,.06,0,0x53c5dc,6)
 for(const [x,z,w,d] of [[0,48,15,73],[0,-27,11,33],[-24,0,30,11],[23,0,25,10]]){
   pavement(hall,x,z,w,d,0xd39a81,.025)
 }
 for(const [x,z,a,l] of [[15,12,.61,26],[-15,-16,.78,33],[15,-16,-.79,33],[-17,17,-.76,34]]){
   pavement(hall.at(x,z,0,a),0,0,9,l,0xcd8b77,.031)
 }
 // A broad raised viewing deck with a staircase on both sides. The steps
 // are solid to the floor and allow walking across the building in one trip.
 hall.block('paving',0xb2a588,0,0,57,15,6,9).deck=true
 for(let j=0;j<24;j++)for(const s of sides){
   const h=6-j*.25,z=57+s*(4.84+j*.66)
   hall.block('ashlar',0xab9887,0,-.15,z,14.8,h+.15,.663).deck=true
   hall.draw(k=>{
     k.box('plain',0xe1c9aa,0,h+.002,z+s*.279,14.77,.017,.087)
     if(j%3===0)for(const d of sides)k.box('metal',deep,7.14*d,h,z,.08,1.16,.081)
   })
 }
 for(const s of sides){
   hall.block('metal',lilac,s*7.27,6,57,.22,1.11,9)
   hall.draw(k=>{
     for(const d of sides)beam(k,'metal',deep,[s*7.14,7.16,57+d*4.5],[s*7.14,1.2,57+d*20.35],.111)
   })
   for(const z of [23,34,46,57,68])lantern(hall,s*8.29,z,3.4)
 }
}


function wreckage(hall){
 // Floors break at different heights. The visual and walkable top of every
 // tilted slab use the same normal. Leave a corridor down the centre.
 for(const [x,z,a,tilt,floors] of [[-53,30,.34,.22,4],[-33,44,-.4,-.16,3],[-32,19,.13,-.21,4],[-56,14,.58,.18,2],[-45,54,1.18,-.27,3]]){
    const house=hall.at(x,z,0,a)
    const h=3.42*floors
    const volume=house.block('plaster',0x655961,0,-.25,0,9.95,h-1,7.97)
    house.draw(k=>{
      for(const s of sides)k.at(s*5,0,0,s*PI/2,()=>{
        for(let f=0;f<floors;f++){
          for(let j=-1;j<=1;j++){
            const x=2.49*j,y=.21+f*3.42
            k.box('metal',0x241f33,x,y,.06,2.16,1.93,.16)
            if((f+j)%2)k.box('glass',0x4e5b6a,x,y+.08,.153,2.01,1.72,.06)
            k.box('metal',0x302838,x-.54,y,.22,.071,1.89,.096)
            if(f+j>1)beam(k,'metal',iron,[x-1,y+.31,.234],[x+.81,y+1.56,.234],.08)
          }
          k.box('plaster',0xb9af9f,0,1.96+3.42*f,.15,8.39,.27,.44)
        }
        for(let i=0;i<7;i++){
          const x=cos(4.69*i)*3.66,y=h-1.5-i*.37
          beam(k,'metal',0x3e353b,[x,y,.36],[x+sin(i*3.8)*1.49,y-1.9,.46],.067,.052)
        }
      })
    })
    for(let j=1;j<=floors;j++){
      const shift=-j*.33*tilt
      house.draw(k=>{
        k.at(shift,j*3.42-1,0,0,()=>{
           k.box('plaster',0xb0a59c,0,0,0,12.8,.48,9.73,{base:true})
           for(let f=-2;f<=2;f++)for(const d of sides){
             k.box('metal',deep,f*2.24,-2.58,4.09*d,1.75,2.24,.214,{base:true})
             k.box('glass',0x515768,f*2.24,-2.46,4.21*d,1.52,2.01,.067)
             if((j+f)%2===0)beam(k,'metal',0x673e32,[f*2.24-.7,-2.5,4.26*d],[f*2.24+.72,-.21,4.26*d],.095)
           }
           if(j===floors)for(let q=0;q<8;q++)k.box('metal',iron,-5.6+q*.23,.43,2.8,.07,.7+.51*sin(q),.07,{rz:q*.17})
        },0,tilt)
      })
    }
    volume.roof=(u)=>house.y+Math.max(h-1.25,h-1+.48/cos(tilt)+(u+floors*.33*tilt)*Math.tan(tilt))
    const roof=house.hit(-floors*.33*tilt,0,12.8*cos(tilt),9.73,h+1.7,h-2.91)
    roof.roof=u=>house.y+h-1+.48/cos(tilt)+u*Math.tan(tilt)
    roof.deck=true
    for(let j=0;j<6;j++)outcrop(house.at(-5+j*1.9,5.21+sin(j)),1.35,1.3,.5+.88*(j%3),[0x786f6b,0x9d8f84,0xbcaea3],j,6)
 }
}
function damage(hall){
 const site=hall.at(-41,32)
 site.draw(k=>{
   beam(k,'metal',0x546672,[0,-.5,0],[-2.38,9.8,1.77],.42,.42)
   for(let i=0;i<3;i++){
     const x=-1.9-.17*i,y=8+i*.68,z=1.47+i*.12
     beam(k,'metal',deep,[x,y,z-2],[x,y,z+2],.14)
     for(const d of sides)k.box('plain',ivory,x,y,z+d*1.73,.25,.36,.19)
     const sag=t=>[x+(13-x)*t,y-4.73*t-2.6*sin(t*PI),z+1.6-i*.31+3*t]
     for(let j=0;j<8;j++)beam(k,'plain',iron,sag(j/8),sag((j+1)/8),.041)
   }
 })
 for(let i=0;i<26;i++){
   const px=sin(i*5.6)*5.91,pz=cos(i*2.41)*4.8
   outcrop(site.at(px,pz),.41+.6*sin(i)**2,.7,.23+.56*cos(i)**2,[0x504c4b,0x716360,0x908479],i,6)
 }
}
function terrain(hall){
 const violetRock=[0x604954,0x765861,0x97716c,0xc8a28a],earth=[0x9d7149,0xbe9555,0xcfa962,0xe0bf79]
 for(let j=0;j<22;j++){
   const a=j*2.4,x=-19+sin(a)*(j%3===0?10:25),z=-51+cos(a)*12
   const scale=9+3*cos(5*a)
   outcrop(hall.at(x,z),scale,scale*.9,12+24*(.5+.5*sin(j*3.93))*(1-Math.abs(z+51)*.05),violetRock,j,8)
 }
 for(let j=0;j<14;j++)outcrop(hall.at(-55+13*cos(j*2.44),-15+sin(j*2.44)*16),9.2,9.25,5+j*.92,earth,j+.6)
 hall.draw(k=>{
   k.at(-55,6,-17,.56,()=>{
     k.box('plaster',0xe9dcaf,0,0,0,12,11,9)
     k.gable('slate',0x626577,0,11,0,12,9,3.3,{wall:ivory,wallSkin:'plaster',trim:deep})
     for(let f=0;f<3;f++)for(let i=-2;i<=2;i++)
       k.box('glass',0x37435c,i*2.29,1+f*3.48,4.62,1.26,2.1,.25)
   },.13,-.35)
 })
}
export function rescue(p){
 const hall=p.site(fieldX,0)
 exterior(hall)
 centre(hall)
 fireDrill(trainingRoof(hall,shells[1]))
 stormDrill(trainingRoof(hall,shells[2]))
 wreckage(hall)
 damage(hall)
 terrain(hall)
 flood(hall.at(48,4))
 for(const [x,z,label] of [[-11,12,'COLLAPSE'],[-11,-10,'LANDSLIDE'],[-7,-21,'MOUNTAIN'],[14,-9,'FIRE'],[15,8,'FLOOD'],[10,24,'STORM']]){
   const sign=hall.at(x,z,0,Math.atan2(-x,10-z))
   sign.disk(0,0,.09,2.7)
   sign.draw(k=>{
     k.box('metal',deep,0,0,0,.132,2.69,.12)
     k.box('metal',violet,0,1.93,0,3.64,.93,.21)
     k.sign(0,2.4,.12,3.49,.78,label,'',brass)
   })
 }
 for(const [x,z] of [[-17,38],[-18,32],[-22,33],[-19,45],[-13,45],[12,63],[15,65],[46,28],[54,28],[20,14],[19,18],[-13,-23],[1,-34],[9,-46],[65,-32],[69,-28],[-41,3],[-35,7]]){
    hall.tree(x,z,'oak',.79+p.rand()*.37)
    p.meadow(fieldX+x,z,7,5,156,[0xfdf1d1,0xdf99a9],1.38)
 }
 pavement(hall,0,99,35,27,0xb6a99d,.054)
 for(const s of sides)for(let i=0;i<9;i++){
   const a=.26+i*.17
   hall.tree(s*97*sin(a),97*cos(a),'willow',1.08)
 }
}

