import {PI,beam,brass,iron,ivory,oakDoor,disc,ring,sides,timber} from './province-craft.js'

// Hull stations from stern to bow. The steering cabin leaves a one-metre
// gangway on both sides. Put the site origin on the waterline.
export function vessel(site,paint,steamer=false){
 const offsets=[[-11,1.64],[-10.1,2.64],[-8,3.32],[5.6,3.32],[8.34,2.74],[10.47,1.84],[12.63,.142]]
 const height=2.21
 const deck=site.at(0,0,height)
 for(let i=1;i<offsets.length;i++){
   const [a,u]=offsets[i-1],[b,v]=offsets[i]
   const depth=b-a
   const strip=site.hit(0,(a+b)/2,2*Math.max(u,v),depth+.005,height,-2.8)
   strip.deck=true
   strip.roof=(x,z)=>Math.abs(x)<=(u+v)/2+z*(v-u)/depth?site.y+height:-Infinity
   site.draw(k=>{
     k.face('timber',0xb08359,[[-u,height,a],[-v,height,b],[v,height,b],[u,height,a]])
     for(const d of sides){
       for(const [lo,hi,width,top,tint] of [[-2,.22,.58,.86,0x9c4131],[.22,1.74,.86,.99,paint],[1.74,1.94,.99,1.02,ivory],[1.94,height,1.02,1,paint]]){
         const face=[[d*v*width,lo,b],[d*u*width,lo,a],[d*u*top,hi,a],[d*v*top,hi,b]]
         k.face('timber',tint,d>0?face:face.reverse())
       }
       beam(k,'timber',timber,[u*d,height,a],[v*d,height,b],.16)
     }
   })
 }
 site.draw(k=>{
    for(const d of sides){
      const [z,r]=offsets[d===1?offsets.length-1:0]
      k.box('timber',paint,0,-2,z,r*2,4.22,.093)
      for(let i=-3;i<=2;i++){
         k.at(d*3.195,1.32,2*i,d*PI/2,()=>{
           disc(k,'metal',brass,0,0,0,.286,.104,14)
           disc(k,'glass',iron,0,0,.109,.21,.043,14)
         })
      }
      for(const [x,a,b] of [[3.22,-7.9,-2.21],[3.22,1.64,5.49],[1.48,-10.69,-9.33]]){
         const count=Math.ceil((b-a)/1.37)
         for(let j=0;j<=count;j++)k.box('metal',brass,d*x,height,a+j*(b-a)/count,.075,.9,.081)
         for(const y of [.45,.9])k.box('timber',timber,d*x,height+y,(a+b)/2,.12,.096,b-a+.07)
      }
      for(const z of [-8.2,7.13]){
        k.lathe('metal',iron,2.18*d,height,z,[[.36,0],[.33,.1],[.22,.19],[.22,.52],[.29,.57],[.29,.65],[0,.66]],12)
        for(let i=0;i<4;i++)k.lathe('timber',0xb5894e,2.18*d,height+.15+i*.078,z,[[.28,0],[.31,.037],[.27,.08]],14)
      }
    }
 })
 if(steamer){
   deck.block('timber',ivory,0,0,-2.39,3.46,2.89,7.24)
   deck.block('timber',paint,0,2.87,-2.39,4.23,.23,8.02)
   deck.disk(0,-3.21,.69,7.46,3)
   deck.draw(k=>{
     for(const d of sides){
        k.at(0,0,-2.39+d*3.66,d===1?0:PI,()=>{
           if(d===-1)oakDoor(k,0,0,0,1.21,2.32,timber)
           else for(let i=-1;i<=1;i++)k.box('glass',iron,i*1.08,1.35,0,.96,1.19,.08)
           k.box('timber',paint,0,2.61,0,3.52,.15,.175)
        })
        k.at(1.76*d,0,-2.39,d*PI/2,()=>{
          for(let i=-2;i<=2;i++)k.box('glass',iron,1.32*i,1.34,.013,1.21,1.19,.073)
          k.box('timber',timber,0,1.23,.06,7.24,.11,.17)
          k.at(0,.69,.078,0,()=>ring(k,'cloth',0xc4452f,0,0,0,.467,.19,20),PI/2)
        })
        beam(k,'metal',iron,[0,6.65,-3.21],[d*1.72,3.1,-5.87],.056)
     }
     k.lathe('metal',iron,0,3.1,-3.21,[[.86,0],[.79,.24],[.64,.32],[.64,4.02],[.73,4.12],[.74,4.36],[0,4.36]],16)
     k.lathe('metal',0xb84434,0,5.27,-3.21,[[.65,0],[.65,1.21]],16)
     k.lathe('metal',brass,0,3.1,.41,[[.16,0],[.084,2.21],[0,2.37]],10)
     k.box('cloth',paint,-.64,4.52,.41,1.33,.71,.04)
   })
 }else sails(deck,paint)
}
function sails(deck,paint){
 for(const [z,h] of [[3.11,18],[-5.15,12]]){
   deck.disk(0,z,.24,h)
   deck.draw(k=>{
     k.lathe('timber',timber,0,0,z,[[.42,0],[.36,.47],[.22,.57],[.13,h],[0,h]],12)
     for(const d of sides){
       beam(k,'timber',iron,[0,h*.75,z],[d*3.18,.16,z-2.1],.055)
       beam(k,'timber',iron,[0,h*.87,z],[d*3.15,.13,z+.99],.055)
     }
     k.box('cloth',paint,-1.25,h-.93,z,2.54,.85,.041)
     for(const [j,base] of [.26,.6].entries()){
       const a=h*(j?.18:.28),b=h*.27
       k.box('timber',timber,0,h*base+b,z,a*2+.92,.17,.186)
       for(let i=0;i<6;i++){
         const p=i/6,q=(i+1)/6
         const edge=(d,t)=>[d*a*(1-.16*t),h*base+b*t,z+1.35*Math.sin(t*PI)-.12*t]
         const strip=[edge(-1,p),edge(1,p),edge(1,q),edge(-1,q)]
         k.face('cloth',ivory,strip)
         k.face('cloth',ivory,strip.reverse())
         for(const d of sides)beam(k,'cloth',paint,edge(d,p),edge(d,q),.175)
       }
     }
   })
 }
 deck.draw(k=>{
   beam(k,'timber',timber,[0,.38,9.3],[0,2.33,15.41],.28)
   beam(k,'timber',timber,[0,2.18,15.18],[0,16.95,3.11],.054)
   beam(k,'timber',timber,[0,16.95,3.11],[0,11.81,-5.15],.054)
 })
}
