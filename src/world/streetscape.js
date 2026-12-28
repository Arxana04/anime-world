// A roofed plot in the old town. All distances are metres. Blank back
// faces are visible from neighbouring streets, so give them real windows too.
import {PI,sides,iron,ivory,brass,timber,beam,oakDoor} from './province-craft.js'
const {floor,abs,max,min}=Math

export function panel(k,skin,color,x,y,z,w,h){
 k.face(skin,color,[[x-w/2,y,z],[x+w/2,y,z],[x+w/2,y+h,z],[x-w/2,y+h,z]])
}

export function hipRoof(site,w,d,y,h,shade,over=.4,skin='slate'){
 const a=w/2+over,b=d/2+over,r=max(0,w-d)*.5
 site.draw(k=>{
   k.hip(skin,shade,0,y,0,w,d,h,{eave:over})
   k.box('timber',0x594138,0,y-.19,0,a*2,.19,b*2,{base:true})
 })
 const roof=site.hit(0,0,a*2,b*2,y+h,y-.19)
 roof.deck=true
 roof.roof=(u,v)=>site.y+y+h*max(0,1-max(abs(v)/b,(abs(u)-r)/(a-r)))
 return roof
}
export function townHouse(site,{w=12,d=10,levels=3,wall=0xd4b290,roof=0xa0503f,frame,shutters=false,brick=false,pitched=true,balcony=false,awning,sign,door=true,smoke=true,storey=3.15}={}){
 const h=levels*storey+.12,rise=min(d,w)*(frame?.46:.29)
 site.block(brick?'brick':'plaster',wall,0,-.28,0,w,h+.28,d)
 if(pitched)hipRoof(site,w,d,h,rise,roof,.41,brick?'slate':'tile')
 else site.block('plain',roof,0,h-.19,0,w+.31,.34,d+.31)
 site.draw(k=>{
   k.box('rubble',0x8c7e70,0,-.13,0,w+.1,.63,d+.12)
   for(const s of sides)for(const side of [true,false]){
     const width=side?d:w,front=!side&&s>0
     k.at(side?w*s/2:0,0,side?0:d*s/2,side?s*PI/2:s>0?0:PI,()=>{
       const n=max(2,floor(width/2.83))
       for(let i=0;i<levels;i++){
         for(let j=0;j<n;j++){
           const x=(j+.5-n*.5)*width/n
           if(door&&front&&!i&&abs(x)<1.9)continue
           const y=storey*i+.91,glass=(i*13+j+levels)%6===1?0x62625d:0x304459
           panel(k,'plain',frame??0x8e7565,x,y-.12,.017,1.43,1.84)
           panel(k,'glass',glass,x,y,.034,1.12,1.56)
         }
       }
       if(frame)for(let j=0;j<=n;j++)k.box('timber',frame,(j-n*.5)*(width-.15)/n,.37,.052,.16,h-.37,.17)
     })
   }
   for(let i=1;i<=levels;i++)k.box(frame?'timber':'plain',frame??0xe8d5b7,0,i*storey-.16,0,w+.22,.221,d+.22)
   if(door)oakDoor(k,0,.04,d/2+.088,1.64,2.54,frame??timber)
   if(sign)k.sign(0,2.85,d/2+.32,min(w*.71,5.2),.94,sign,'',brass)
 })
 if(pitched&&smoke){
   const vent=site.hit(w*.31,-.95,.98,.98,h+rise+.71,h-.09)
   vent.deck=true
   site.draw(k=>{
      k.box('brick',brick?0x8b483d:0xb88969,w*.31,h,-.95,.82,rise+.55,.82)
      k.box('plain',ivory,w*.31,h+rise+.49,-.95,1.01,.22,1.01)
      panel(k,'plain',iron,w*.31,h+rise+.17,-.533,.51,.2)
   })
 }
 site.draw(k=>{
  const shade=frame??0xb4987e
  for(const s of sides)k.at(0,0,s*d/2,s===1?0:PI,()=>{
   const n=max(2,floor(w/2.83))
   for(let i=0;i<levels;i++){
     for(let j=0;j<n;j++){
       const x=(j+.5-n*.5)*w/n
       if(door&&s>0&&!i&&abs(x)<1.9)continue
       const y=storey*i+.91
       k.box('plain',shade,x,y-.18,.08,1.53,.137,.3)
       panel(k,'plain',ivory,x,y,.061,.058,1.56)
       panel(k,'plain',ivory,x,y+.94,.069,1.14,.049)
       if(shutters)for(const d of sides)k.box('timber',shutters,x+d*.89,y-.06,.075,.42,1.69,.087)
     }
   }
   if(frame)for(let i=1;i<levels;i++)for(const wing of sides){
     const x=wing*(w*.5-.15)
     beam(k,'timber',shade,[x,i*storey+.27,.084],[x-wing*1.47,i*storey+2.86,.089],.137)
   }
  })
  if(awning)for(let i=-4;i<=4;i++)for(const s of sides){
    const x=s*(w*.31+i*.373)
    k.box('cloth',i%2?awning:ivory,x,2.77,d*.5+.7,.38,.098,1.6,{rx:.296,base:true})
    k.box('cloth',i%2?awning:ivory,x,2.12,d*.5+1.48,.38,.27,.11)
  }
 },93)
 if(balcony&&levels>1){
   const z=d/2+.66
   site.block('timber',shadeWood,0,storey-.19,z,w*.7,.27,1.43).deck=true
   site.hit(0,z+.66,w*.7,.14,storey+1.03,storey)
   site.draw(k=>{
      k.box('timber',shadeWood,0,storey+.95,z+.66,w*.7,.1,.14)
      for(let j=-8;j<=8;j++)k.box('metal',iron,j*w*.043,storey,z+.66,.054,1,.065)
      for(const s of sides)beam(k,'timber',shadeWood,[s*w*.24,storey-1,z-.68],[s*w*.24,storey-.18,z+.57],.17)
   })
 }
}
const shadeWood=0x5d3b31

export function fenceLine(at,n,gap,wood=timber,x=0){
 at.hit(x,0,n*gap,.154,1.19)
 at.draw(k=>{
   for(let j=0;j<=n;j++)k.box('timber',wood,x+(j-n/2)*gap,-.17,0,.154,1.41,.16)
   for(const y of [.42,.93])k.box('timber',wood,x,y,.05,n*gap,.162,.074)
 })
}

