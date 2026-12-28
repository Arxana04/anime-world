import {PI,sides,arch,beam,brass,banner,casement,counter,disc,ivory,iron,lantern,pavement,shelves,timber} from '../../province-craft.js'
import {hipRoof,townHouse} from '../../streetscape.js'
import {gableEnd} from './capital.js'
const stone=0xcac1ab,buff=0xf2e7ce,clay=0x9e4d36,blue=0x445164,wine=0x7f2734

function northHouse(at){
 at.block('ashlar',buff,0,5.31,0,15.62,18.54,14.38)
 hipRoof(at,16.64,14.85,23.85,10.53,clay)
 for(const d of sides){
    at.block('ashlar',stone,7.36*d,0,0,.86,5.42,14.31)
    at.block('ashlar',stone,4.98*d,0,6.88,4.22,5.39,.64)
    at.draw(k=>{
       k.at(d*6.84,0,0,-d*PI/2,()=>shelves(k,0,.11,6.08,3.91))
       for(const s of sides)k.at(0,0,7.28*s,s>0?0:PI,()=>{
          k.box('ashlar',ivory,6.94*d,5.35,0,.73,18.24,.74)
          for(let j=0;j<2;j++){
             const x=(1.48+j*3.06)*d
             for(const y of [7.71,14.27,19.27]){
                casement(k,x,y,0,1.47,2.53,blue)
                arch(k,x,y+2.49,0,.84,.23,.41,ivory,9)
             }
          }
       })
    })
 }
 at.block('ashlar',stone,0,0,-6.88,14.67,5.39,.69)
 at.draw(k=>{
    for(const h of [5.31,12.81,17.89,23.15])k.box('ashlar',buff,0,h,0,16.01,.42,14.87)
    for(const x of [-4.81,0,4.81])k.box('timber',timber,x,4.91,0,.24,.51,14.71,{base:true})
    k.box('cloth',wine,0,.013,0,4.76,.084,12.97)
    k.box('cloth',wine,0,1,-6.44,3.12,4.36,.08)
    disc(k,'metal',brass,0,3.45,-6.39,.82,.12,6)
    k.sign(0,6.34,7.56,6.18,.91,'GRANAT KEEP','',0xffcf7a)
 })
 counter(at,0,-2.18,4.65)
}
function corridor(at,span){
 // Arcaded lower walk with a projecting timber gallery.
 const n=Math.round(span/5.9),step=span/n
 at.block('plaster',buff,0,6.29,0,span,4.19,4.28)
 hipRoof(at,span,5.02,10.48,3.32,clay)
 for(let j=0;j<=n;j++){
   const x=(j-n/2)*step
   at.block('ashlar',stone,x,0,0,.89,6.41,4.14)
   if(j===n)continue
   const b=x+step/2
   at.draw(k=>{
     for(const d of sides)k.at(b,0,2.22*d,d===1?0:PI,()=>{
        arch(k,0,3.83,0,step*.5-.47,.42,.72,stone,11)
        casement(k,0,7.42,0,1.76,1.84,timber)
        k.box('timber',timber,step*.5,6.32,0,.22,4.11,.26)
        for(const s of sides)beam(k,'timber',timber,[s*step*.5,7.21,.065],[s*1.46,9.94,.065],.14)
     })
   })
 }
 at.draw(k=>{
   for(const h of [6.38,9.97])k.box('timber',timber,0,h,0,span,.27,4.75)
 })
}
function gate(at,wide,high,shade,sign){
 for(const d of sides){
   at.block('rubble',stone,(wide*.5+1.14)*d,0,0,2.38,high,5.11)
   banner(at,(wide*.5+1.11)*d,3.17,6.15,wine)
 }
 at.block('ashlar',stone,0,6.67,0,wide,high-6.66,5.13)
 hipRoof(at,wide+4.81,5.73,high,2.47,shade)
 at.draw(k=>{
   for(const d of sides)k.at(0,0,d*2.63,d>0?0:PI,()=>{
      arch(k,0,6.82-wide/2,0,wide*.5,.53,.55,ivory,17)
      k.box('timber',timber,0,high-.51,.1,wide+4.82,.45,.64)
      for(let j=-2;j<=2;j++)k.box('plain',iron,1.76*j,high-2.81,.06,.57,1.54,.14)
   })
   k.sign(0,7.77,2.82,5.54,.89,sign,'',brass)
 })
}
export function domain(p,belfry){
 const town=p.site(-256,256,9)
 const hold=town.at(0,-34)
 // Four unequal round roofs and the square keep enclose a planted court.
 northHouse(hold.at(0,-19))
 gate(hold.at(0,19),8,13.74,clay,'NORTH   COURT')
 for(const d of sides){
   for(const z of [19,-19])belfry(hold.at(25*d,z),z===19&&d===-1?6.76:5.28,z===19?20.25:24.82,clay,buff)
   corridor(hold.at(24.93*d,0,0,PI/2*d),33.39)
   corridor(hold.at(15.21*d,-19),15.14)
   hold.block('rubble',stone,14.78*d,0,19,16.72,9.51,4.21)
   hold.draw(k=>k.crenels('ashlar',stone,14.78*d,9.51,19,16.72,4.21))
   for(const v of [-9,1.72,12.17]){
      const plot=hold.at(12.43*d,v)
      plot.block('ashlar',stone,0,0,0,8.42,.38,6.31)
      plot.tree(0,0,'oak',1.12)
      plot.draw(k=>k.box('plain',0x6a883f,0,.29,0,7.97,.16,5.84))
      lantern(hold,d*6.81,v,3.1)
   }
   const walk=town.at(0,-5.22)
   walk.block('ashlar',stone,d*4.41,-1.27,0,.63,2.49,15.19)
   walk.draw(k=>{
      for(const z of [-4.4,3.3])k.at(d*4.47,-3.76,z,d*PI/2,()=>arch(k,0,0,0,3.04,.45,.96,buff,13))
   })
 }
 const span=town.at(0,-5.22)
 span.block('paving',0xc3b7a4,0,-.91,0,8.64,1.02,15.21).deck=true
 for(const z of [-12.18,-5.73,1.47])span.block('rubble',stone,0,-10,z,8.31,9.17,1.33)
 pavement(hold,0,1,48,34,0xc2b090)
 pavement(town,0,24,111,42,0xc4ac90)
 for(const d of sides){
   for(let j=0;j<4;j++){
     const z=7.63+j*10.54
     gableEnd(town.at(d*14,z,0,-d*PI/2),j+(d>0?2:0),9.61,10.51,j%2+2)
     banner(town,d*6.94,z,5.16,wine)
     lantern(town,d*6.94,z+3.42)
   }
   for(let i=0;i<3;i++)for(let j=0;j<4;j++){
     const x=d*(28.3+13.91*i),z=7.62+j*10.39
     townHouse(town.at(x,z,0,i%2?d*PI*.5:-d*PI*.5),{w:9.38,d:10.28,levels:j%2+2,frame:timber,wall:[0xaf794c,0xe9c994,0xd3a186,0xca9976][j],roof:j%3?clay:blue,smoke:i%2})
   }
   for(let i=0;i<3;i++){
     gableEnd(town.at(d*47.29,-8.74-i*14.24,0,-d*PI/2),i+1,10.39,11.8)
     town.tree(56*d,-8.14-i*12.62,'oak',1.14)
   }
   town.block('rubble',stone,d*35.51,-.41,49,58.39,12.41,4)
   town.block('rubble',stone,d*64.27,-.32,-10,3.23,12.29,118)
   town.block('rubble',stone,d*32.61,-.18,-69,65.33,12.21,3.17)
   town.draw(k=>{
     k.crenels('ashlar',stone,d*35.51,12,49,58.39,4.04)
     k.crenels('ashlar',stone,d*64.27,12,-10,3.29,118)
     k.crenels('ashlar',stone,d*32.61,12,-69,65.33,3.19)
   })
   belfry(town.at(10.6*d,49),4.15,17,blue)
   for(let i=0;i<=3;i++)belfry(town.at(d*64,-69+i*39.31),3.63,16.17,blue)
 }
 gate(town.at(0,49),8.37,12.01,blue,'GRANAT')
}
