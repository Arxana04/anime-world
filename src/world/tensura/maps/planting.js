import {PI,circle,cos,sin,sides} from '../../province-craft.js'
import {random} from '../../../shared/terrain-math.js'

// Keep growth local to each trunk. Vary the leaf length and the turn of
// each rosette without advancing the province's seeded tree scatter.
function rosette(k,x,y,z,scale,turn){
 circle(9,(a,i)=>{
   const length=scale*(.27+.09*sin(i*4.71+turn)),w=length*.21
   const rise=scale*(.19+.12*cos(i*1.7+turn))
   k.at(x,y,z,a+turn,()=>{
     const base=[0,0,0],tip=[0,rise,length],fold=[0,rise*.83+.063*scale,length*.51]
     for(const d of sides){
       const edge=[d*w,rise*.72,length*.52]
       k.face('plain',d<0?0x468045:0x82ad4b,d<0?[edge,tip,fold,base]:[edge,base,fold,tip])
     }
   })
 })
}

export function streetBed(site,phase){
 site.disk(0,0,1.18,.15).deck=true
 site.draw(k=>{
   // The first pair intersects the garden's circular paving at y=.057.
   k.lathe('plain',0x654331,0,0,0,[[1.12,.075],[.86,.127],[0,.15]],20)
   const rim=[[1.18,0],[1.18,.125],[1.155,.15],[1.02,.15],[.99,.12],[.99,.068]]
   circle(20,(a,i)=>k.lathe('ashlar',[0xc2ae96,0xe3d0b1,0xbda88a][i%3],0,0,0,rim,1,{from:a,to:a+PI/10}))
 },120)
 site.draw(k=>{
   circle(13,(a,i)=>{
     const r=.74+.085*cos(i*2.4+phase),x=r*sin(a),z=r*cos(a)
     rosette(k,x,.105,z,.89+.22*sin(phase+i),a+phase)
     if(i%3===0)return
     const h=.29+.12*cos(i*4.3+phase)
     k.box('plain',0x618340,x,.11,z,.018,h,.018)
     const petals=[0xffbc3e,0xffe4af,0xde6558][(phase+i)%3]
     circle(5,t=>k.at(x,h+.11,z,t,()=>{
       k.face('plain',petals,[[0,0,0],[-.038,.017,.052],[0,.024,.092],[.038,.017,.052]])
     }))
     k.lathe('plain',0xe29b28,x,h+.11,z,[[.032,0],[0,.027]],5)
   })
 },60)
}

export function forestFloor(site,size,phase){
 site.draw(k=>{
   circle(6,(angle,i)=>{
     const a=angle+phase,reach=(1.07+.22*sin(i*4+phase))*size
     const w=size*.123,bend=sin(a*7)*w
     k.at(0,0,0,a,()=>{
       const neck=[0,size*.39,.21*size],ridge=[bend,.08*size,.64*reach],tip=[bend*2,-.03,reach]
       for(const side of sides){
         const base=[side*w,-.04,.22*size],edge=[bend+side*w*.61,-.02,.59*reach]
         const color=side<0?0x674931:0x716138
         k.face('timber',color,side<0?[neck,base,edge,ridge]:[neck,ridge,edge,base])
         k.face('timber',color,side<0?[ridge,edge,tip]:[ridge,tip,edge])
       }
     })
     const r=reach*.84
     rosette(k,r*sin(a+.31),-.016,r*cos(a+.31),size*.9,a)
   })
 },85)
}

export function woodlandEdges(site,p){
 for(const s of sides){
   // Keep the crossroads at z=18 open. The meadow renderer samples the
   // terrain and rejects plants inside tree trunks and lamp posts.
   for(const [z,length] of [[-15,57],[33,21]]){
     p.meadow(site.x+s*7.95,site.z+z,6.9,length,length*6,null,1.58)
   }
 }
 site.draw(k=>{
   const rand=random(310)
   for(const s of sides)for(let i=0;i<36;i++){
     const z=i*2.4-42+rand(),x=s*(4.82+rand()*1.84)
     if(Math.abs(z-18)<4.6)continue
     rosette(k,x,-.01,z,1.1+rand()*1.22,rand()*PI)
     for(let j=0;j<7;j++){
       const u=s*(2.22+rand()*3.8),v=z+rand()*1.8
       k.at(u,.008,v,rand()*2*PI,()=>k.face('plain',[0xae7d3d,0x9e9a43,0x977044][j%3],
         [[0,0,-.11],[-.057,.014,.02],[0,.019,.12],[.054,.009,.01]]))
     }
     if(rand()<.51)continue
     for(let j=0;j<3;j++){
       const h=.14+rand()*.23,r=h*.74
       const u=x+s*(j*.46-.57),v=z+.38+rand()*.52
       const tint=i%2?0xb85536:0xdd983a
       k.lathe('plain',0xe5b98a,u,0,v,[[r*.44,0],[r*.27,h]],6)
       k.lathe('plain',tint,u,h-.012,v,[[0,0],[r,0],[r*.81,r*.52],[0,r*.89]],8)
     }
   }
 },85)
}

// Plant these last so adding shade to the streets leaves every old seed intact.
export function streetGroves(p){
 for(const d of sides){
   const verge=p.site(d*18.5,84.75)
   verge.tree(0,0,d===1?'willow':'oak',.86)
   forestFloor(verge,.86,d)
   p.meadow(verge.x,verge.z,4.8,3.2,60,[0xffeaac,0xffad76,0xffffea],1.22)
 }
 for(const d of sides)for(const z of [266,277]){
   const bed=p.site(10*d,z)
   bed.tree(0,0,'oak',.63)
   streetBed(bed,z)
 }
}
