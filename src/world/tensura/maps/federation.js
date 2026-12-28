import {assembly,archive} from './council.js'
import {arena} from './arena.js'
import {streetBed} from './planting.js'
import {townHouse,hipRoof,fenceLine} from '../../streetscape.js'
import {ivory,iron,brass,timber,PI,sides,beam,oakDoor,casement,column,ring,disc,circle,lantern,banner,counter,pavement,shelves} from '../../province-craft.js'
const tile=0x298486,peacock=0x28688f,carmine=0xb34139
function guild(palace){
 pavement(palace,0,0,32,23,0xc5b89d,.052)
 palace.block('plaster',ivory,0,0,-9,27,6,.64)
 palace.block('timber',timber,0,5.93,0,29,.42,19)
 for(const s of sides){
   palace.block('plaster',ivory,13*s,0,0,.65,6,18)
   palace.block('plaster',ivory,9*s,0,8.94,8.4,6,.6)
   palace.draw(k=>{
      for(let i=-1;i<2;i++)casement(k,9*s+2.53*i,1.13,9.27,1.8,3.36,timber,true)
      k.at(5*s,0,9.27,0,()=>column(k,0,0,0,.36,6,0x93633e))
      k.box('timber',timber,13*s,0,9,.56,6.36,.61)
      for(let v=-1;v<=1;v++){
       k.at(s*13.37,0,v*5.44,s*PI/2,()=>casement(k,0,.92,0,3.2,3.12,timber,true))
       k.at(s*12.65,0,v*5.44,-s*PI/2,()=>shelves(k,0,0,4.27,3.64))
      }
   })
   palace.hit(s*12.45,0,1,18,3.63)
   palace.disk(5*s,9.27,.44,6)
   counter(palace,6*s,-3,6.53)
   banner(palace,s*4.28,12,5,peacock)
 }
 palace.draw(k=>{
   k.box('timber',0x78432e,0,4.65,9.26,26.2,.53,.64)
   k.sign(0,5.27,9.59,7.56,1.25,'SILK   EXCHANGE','EASTERN   MERCHANTS',0x5ce9cc)
   k.sign(0,3.1,-8.59,6.53,1.7,'JURA','WEAVERS  •  GUILD',0xb6e5b0)
   for(const s of sides){
     for(let j=-2;j<=2;j++)k.box('timber',0x8d5437,j*4.98,5.65,s*4.6,.31,.34,9.14,{base:true})
     for(let i=-5;i<=5;i++){
       k.box('timber',0xad6642,i*2.6,6.07,s*9.57,.29,.51,2.82,{base:true})
       k.box('metal',brass,i*2.6,6.16,s*10.98,.26,.27,.08)
     }
   }
   for(let i=0;i<3;i++){
     const w=31-i*8.52,d=21.67-i*5.1,h=6.47+i*5.66
     k.hip('tile',i%2?peacock:tile,0,h,0,w,d,4.91,{eave:.47})
     k.box('metal',brass,0,h-.14,0,w+.93,.17,d+.95,{base:true})
     k.box('timber',timber,0,h-.31,0,w+.68,.2,d+.69,{base:true})
     if(i<2){
        const span=w-10.47
        k.box('plaster',ivory,0,h+.92,0,span,4.57,d-8.22)
        for(let j=-2;j<=2;j++)for(const s of sides)
          k.at(j*span*.178,h+2.66,s*(d-8.22)/2,s<0?PI:0,()=>casement(k,0,0,.018,span*.125,1.97,timber))
     }
   }
   k.lathe('metal',brass,0,22.42,0,[[1.42,0],[.78,.71],[.38,1.12],[.58,2.55],[.21,3.14],[0,5.88]],10)
 })
 for(let i=0;i<3;i++){
   const w=31-i*8.52,d=21.67-i*5.1,h=6.47+i*5.66
   const a=w/2+.47,b=d/2+.47
   const roof=palace.hit(0,0,2*a,2*b,h+4.91,h-.33)
   roof.deck=true
   roof.roof=(u,v)=>palace.y+h+4.91*Math.max(0,1-Math.max(Math.abs(v)/b,(Math.abs(u)-a+b)/b))
 }
}
function stall(site,palette,wares){
 const [a,b,c]=palette
 counter(site,0,0,3.42)
 for(const s of sides)site.block('timber',timber,1.63*s,0,-.85,.12,2.86,.12)
 site.draw(k=>{
   for(const s of sides){
     beam(k,'timber',timber,[s*1.63,1.97,-.85],[s*1.63,2.32,.84],.068)
     k.box('metal',brass,s*1.63,1.86,-.85,.157,.13,.157)
   }
   k.box('timber',timber,0,2.23,1.12,3.68,.105,.1)
   for(let j=0;j<8;j++){
     const x=(j-3.5)*.47
     k.box('cloth',j%2?a:ivory,x,2.52,.11,.47,.11,2.39,{rx:.23,base:true})
     k.box('cloth',j%2?a:ivory,x,2.09,1.27,.47,.25,.068)
   }
   for(let j=0;j<3;j++){
      const x=(j-1)*1.08
      k.box('timber',0xc59153,x,1.02,0,1,.096,.73)
      for(const s of sides)k.box('timber',0x91643d,x,1.1,s*.345,.996,.14,.065)
      for(let n=0;n<6;n++){
       const u=x+.32*(n%3-1),v=n<3?-.16:.16
       k.lathe('plain',j===0?a:j===1?b:c,u,1.11,v,[[.07,0],[.14,.13],[.125,.22],[.05,.26],[0,.28]],7)
       k.box('plain',0x537743,u,1.366,v,.044,.066,.04)
      }
   }
   k.sign(0,.63,.45,1.4,.39,wares,'',brass)
 })
}
function entrance(city){
 const gate=city.at(0,93)
 for(const d of sides){
   const tower=gate.at(12*d,0)
   tower.block('ashlar',0xbec3b5,0,0,0,9.2,11.12,10)
   hipRoof(tower,10,11,11.12,5.78,tile,.27,'tile')
   tower.draw(k=>{
     for(const y of [.24,6.88,10.46])k.box('timber',timber,0,y,0,9.66,.48,10.42)
     for(let j=-2;j<=2;j++)casement(k,j*1.7,7.73,5.08,1.1,1.9,timber)
     k.at(0,0,-5,PI,()=>{
       oakDoor(k,0,.04,.1,1.92,2.87)
       for(const s of sides){
         k.box('timber',timber,s*4.31,0,.08,.38,10.67,.38)
         casement(k,s*2.75,1.18,.11,1.16,1.54,timber,true)
         beam(k,'timber',timber,[s*4.31,4.95,.23],[s*2.4,6.93,.23],.25)
       }
       for(let j=-2;j<=2;j++)casement(k,j*1.7,7.73,.08,1.1,1.9,timber)
       k.box('timber',timber,0,3.36,.24,9.47,.24,.56)
       k.box('tile',tile,0,3.67,.02,9.64,.15,1.24,{rx:.29,base:true})
     })
   })
   gate.block('timber',timber,7.38*d,0,0,.73,10.8,9.12)
   gate.block('rubble',0xb7aa92,27*d,0,0,21.32,4,2.31)
   hipRoof(gate.at(27*d,0),21.32,2.5,4,1.3,tile,.2,'tile')
   banner(gate,6.5*d,6.1,7,peacock)
 }
 gate.block('timber',timber,0,7.77,0,16,1.87,8)
 hipRoof(gate,17,9,9.64,3.7,tile,.26,'tile')
 gate.draw(k=>{
   k.sign(0,8.72,4.04,7.91,1.33,'JURA TEMPEST','FEDERATION  •  SOUTH',0x64d5c6)
   k.at(0,8.72,-4.04,PI,()=>k.sign(0,0,0,7.91,1.33,'SOUTH GATE','JURA TEMPEST',0x64d5c6))
   for(const s of sides)for(let i=-3;i<=3;i++){
      const x=i*1.8,z=3*s
      k.lathe('glass',0xf7c675,x,6.6,z,[[.23,0],[.42,.23],[.39,.69],[.19,.87]],9)
      k.box('metal',brass,x,7.42,z,.06,.44,.06)
      k.lathe('metal',iron,x,6.53,z,[[0,0],[.25,0],[.26,.09]],9)
   }
 })
}
function festival(city){
 for(const side of sides){
   // Mark the pedestrian edge with stone courses and recessed drain covers.
   const curb=city.at(6.62*side,55)
   curb.draw(k=>{
     k.box('paving',0xb19c7c,0,-.08,0,.62,.118,64)
     for(const d of sides)k.box('paving',ivory,d*.33,-.08,0,.11,.12,64)
     for(let j=-2;j<=2;j++){
       const z=j*13.92
       k.box('plain',0x392f2b,0,.038,z,.43,.008,.81)
       for(let n=-4;n<=4;n++)k.box('metal',iron,0,.046,z+n*.087,.45,.009,.037)
     }
   },120)
   for(let i=0;i<5;i++){
     const z=19+i*13.92
     const name=(side>0?['Herbalist','Bakery','Saffron','Smithy','Inn']:['Tailor','Tea house','Weavers','Pottery','Spice shop'])[i]
     const store=city.at(side*21,z,0,-side*PI/2)
     townHouse(store,{levels:i%2?3:2,w:13.1,d:11,wall:[0xe8d9bd,0xe2a36d,0xd7e2dd][i%3],frame:i%2?timber:null,smoke:i%2,shutters:i%2?false:tile,
          roof:[peacock,tile,0x548580,carmine][i%4],sign:name,awning:[carmine,peacock,tile][i%3]})
     store.draw(k=>{
       k.box('timber',timber,-4.91,4.91,6.41,.12,.19,2.21)
       for(const d of sides)k.at(-4.91,4.21,7,d*PI/2,()=>k.sign(0,0,.057,1.6,1.22,name,'',0xf4d893))
       k.box('metal',brass,-4.91,4.31,7,.06,1,.073)
     },120)
     // The eastern herb stall sits north of the portal's 5.9 m outer ring.
     const portalSide=side>0&&i===4
     stall(city.at(side*10.47,portalSide?73.15:z+2,0,-side*PI/2),[side>0?0xc44b42:0x5c985b,0xeab549,0xa5446f],['Plums','Apples','Pears','Citrus','Herbs'][i])
     // At z=79 the camera looks west through both lamp rows from the portal.
     lantern(city,side*8.03,i===4?85.1:z+4)
     const bed=city.at(side*10,portalSide?68.3:z-4.08)
     bed.tree(0,0,i%2?'blush':'willow',.745+.048*Math.sin(i*3.7+side))
     streetBed(bed,i*2+side+1)
     banner(city,side*7.82,z,5.69,i%2?peacock:tile)
   }
 }
 for(const z of [19,46.84,74.68])city.draw(k=>{
   for(let j=-6;j<=6;j++){
     const y=4.23+j*j*.028
     k.box('metal',iron,j*1.2,y,z,1.245,.035,.034,{rz:j*.045})
     k.box('cloth',[peacock,carmine,0xf7c95e,0x3f9674][(j+6)%4],j*1.2,y-.6,z,.53,.58,.033)
     disc(k,'metal',brass,j*1.2,y-.29,z+.024,.087,.022,8)
   }
 })
}
function garden(city,p){
 city.draw(k=>{
    k.lathe('paving',0xe3ceb0,0,.043,0,[[24,0],[0,0]],72)
    for(const [r,w,c] of [[21,.6,tile],[20,.13,brass],[15.9,.21,peacock],[11.6,.19,brass],[7.23,.27,tile]])
     ring(k,'paving',c,0,.057,0,r,w,72)
    circle(16,a=>k.at(0,0,0,a,()=>{
      k.box('metal',brass,0,.044,17.93,.21,.026,2.76)
      k.box('tile',tile,0,.044,16.84,.62,.027,.72)
    }))
 })
 // Leave the middle of the circle open so players can see the gate and
 // hall from the central crossing. The four shaded beds flank the axes.
 for(const x of sides)for(const z of sides){
   const plot=city.at(x*7,z*7)
   plot.disk(0,0,4.11,.35)
   plot.draw(k=>{
     k.lathe('ashlar',ivory,0,.044,0,[[4.11,0],[4.17,.34],[3.82,.34],[3.7,.07]],20)
     k.lathe('plain',0x628448,0,.267,0,[[3.88,0],[0,.14]],20)
   })
   plot.tree(.18,.04,'oak',1.27)
   plot.tree(x*1.83,-z*1.82,'willow',.68)
   for(let j=-3;j<=3;j++){
     const edge=plot.at(-x*2.31,j*.73)
     edge.draw(k=>k.lathe('plain',j%2?0x517335:0x77a04e,0,.27,0,[[.61,0],[.7,.57],[.46,.98],[0,1.04]],9))
   }
   p.meadow(plot.x,plot.z,5.4,5.31,160,[0xe6b976,0xe4a281,0xf7f3df],1.69)
   lantern(city,x*12.27,z*11.93,4.15)
 }
 for(const s of sides)for(let j=0;j<4;j++){
   city.tree(12.66*s,-18-j*6.66,j%2?'willow':'oak',1.04)
   lantern(city,s*8.6,-20-j*6.19)
 }
}
const walls=[0xe2b27c,0xdad3be,0xf0debd,0xd2c7b8,0xf2e7d9,0xb9c6bb]
const shingles=[0x953b33,0xab5740,0x655855,0xba593b,0x406a74,0x765953]
function districts(city){
 let lot=0
 const home=(x,z,side,east=false,small=false)=>{
   const i=++lot,a=side*PI/2+.054*Math.sin(i*4.5)
   const shape=city.at(x,z,0,a)
   townHouse(shape,{w:small?8.6:10.46+(i%3)*.23,d:9.23,levels:small?2:2+i%2+(i%7===0?1:0),
    wall:walls[(i*(i%3+1))%6],roof:east?(i%2?0x364f51:0x695442):shingles[(i+Math.floor(i/5))%6],
    frame:east||i%7===0?timber:null,balcony:i%6===0,smoke:i%3===1,shutters:i%4===0?0x5b8470:false})
 }
 for(let j=0;j<5;j++){
   const x=-37.2-j*14.9
   for(let i=0;i<7;i++){
     if(j===4&&i===6||j===2&&i===3)continue
     home(x+Math.sin(4*i+j),16.98+i*12.5+(j%2)*2.02,j%2?-1:1)
   }
 }
 for(let j=0;j<4;j++){
   if(j<3)for(let i=0;i<(j===1?3:2);i++)home(-25.6-j*15.1, -22.66-i*13,1)
   if(j<2)for(let i=0;i<2;i++)home(-39.71-j*14.76,-64.66-i*12.36,1)
 }
 for(let i=0;i<4;i++){
   if(i!==3)home(35.7,18.2+i*12.3,-1)
   if(i<2)home(35.7,69+i*11,-1,false,true)
 }
 for(let i=0;i<6;i++){
   home(51.12+i*12.32,102.56,2)
   if(i!==5)home(55.08+i*12.46,10.86,2,true,true)
 }
 for(let i=0;i<4;i++)home(125,21+i*12.63,-1)
 for(let i=0;i<4;i++){
   if(!i)home(27.4,-36.38,1,true)
   home(44.63,-47.62-i*12.21,1,true)
   home(93.67,-13.98-i*12.27,-1,true)
   if(i<3)home(108,-13.88-i*12.39,1,true)
 }
 for(let i=0;i<4;i++)home(57+i*11.61,-52.95,0,true,true)
}
function westPark(city,p){
 // Steps reach below the free water surface to leave a swim exit.
 const landing=city.at(-55,-53)
 for(let i=0;i<15;i++)landing.block('ashlar',ivory,-.91*i,-11,0,.93,11-.422*i,7.12).deck=true
 for(const d of sides){
   lantern(landing,.12,d*3.78,2.15)
   p.meadow(landing.x-5,landing.z+d*5.5,11.6,2.84,98,[0xf3c054,0xfff7dc,0xd8accc],1.3)
 }
 for(let j=0;j<24;j++){
   const a=j*PI/12
   const shore=-89+31*Math.cos(a),z=-47+40*Math.sin(a)
   if(shore>-63&&z<-28&&z>-66||shore>-86&&z>-23)continue
   // Pull the two eastern crowns back from the houses beside the stairs.
   const x=Math.min(shore,-66)
   city.tree(x,z,j%2?'willow':'oak',shore>-66?1:1.33+Math.sin(j*2)*.31)
   p.meadow(x,z,6,6,160,[0xdfe77d,0xeef3bf],1.12)
 }
 const field=city.at(74,-81)
 for(const d of sides)fenceLine(field.at(0,14*d),19,2.18)
 for(let i=0;i<16;i++){
   const row=field.at(i*2.5-18.75,0)
   row.draw(k=>{
     k.box('plain',i%2?0x885b40:0x634126,0,-.15,0,2.28,.31,25)
     for(let j=0;j<20;j++)k.lathe('plain',i%3?0x788839:0xa0953a,0,.11,-11.4+j*1.19,[[.47,0],[.69,.38],[.52,.69],[0,.8]],6)
   },156)
 }
}
export function capital(p){
 const city=p.site(0,0)
 pavement(city,0,31,31,108,0xd5bc97,.018)
 pavement(city,0,-46,19,83,0xe1cda8,.029)
 pavement(city,0,0,239,12.63,0xdecea8,.023)
 pavement(city,0,93,15,36,0xd2b792,.026)
 pavement(city,54,53,45,8,0xd4ba91,.02)
 assembly(city)
 archive(city.at(32,-20,0,-.47))
 guild(city.at(66,-26))
 entrance(city)
 arena(city.at(82,54))
 festival(city)
 garden(city,p)
 districts(city)
 westPark(city,p)
}
