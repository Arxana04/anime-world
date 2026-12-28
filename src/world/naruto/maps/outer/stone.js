import {sin,cos,PI,sides,beam,disc} from '../../../province-craft.js'

// An irregular closed volume. A different section on each side lets the
// sculpted cheek, breastplate and overhanging lip read in profile.
export function oval(k,c,x,y,z,rx,ry,rz,skin='rock',n=12,rings=7){
 const point=(i,j)=>{
   const a=2*PI*i/n,b=PI*(j/rings-.5),r=cos(b)
   return [x+rx*sin(a)*r,y+ry*sin(b),z+rz*cos(a)*r]
 }
 for(let j=0;j<rings;j++)for(let i=0;i<n;i++){
    const a=point(i,j),b=point(i+1,j),g=point(i+1,j+1),d=point(i,j+1)
    k.face(skin,c,j===0?[a,g,d]:j===rings-1?[a,b,g]:[a,b,g,d])
 }
}

const green=0x607263,slate=0x434f4b,light=0x92a188,deep=0x293832
export function sentinel(at,east){
 const armor=east?0x788570:0x68796c
 // The plinth, boots, torso, shoulder plates and crest are real supports.
 at.disk(0,0,16.73,5,-6.5)
 for(const d of sides){
   at.hit(5.64*d,1.03,8.77,13.7,9.6,4)
   at.hit(d*5,0,8.1,8.31,25.69,7)
   at.hit(d*9.43,0,6.26,11.94,46,32.13)
   at.hit(d*9.63,7.06,4.43,12.73,34.75,30)
   at.hit(d*5.51,12.1,4.81,5.09,36.3,30.02)
 }
 at.hit(0,0,15.6,11.92,42.6,16.23)
 at.disk(0,0,5.76,54.1,42.52)
 const crown=at.disk(0,0,6.18,59.2,52.21)
 crown.deck=true
 crown.roof=(x,z)=>at.y+54.07+5.04*Math.sqrt(Math.max(0,1-(x*x+z*z)/39.44))
 at.disk(0,11.9,.78,70,4.57)
 at.draw(k=>{
    k.lathe('rock',slate,0,-7,0,[[17,0],[17,8.02],[15.56,9.71],[14.35,9.95],[14.29,12],[0,12]],16)
    for(const d of sides){
       const x=d*5.13
       k.box('rock',green,x,4.7,1.17,8.21,3.42,14.03)
       oval(k,light,x,7.26,3.78,4.29,2.23,4.72)
       beam(k,'rock',green,[x,7,0],[4.91*d,24,-.82],7.61,8.35)
       oval(k,armor,x,14.71,3,3.82,4.26,2.63)
       for(let j=0;j<3;j++)k.box('rock',slate,x,9.97+j*1.22,.12,7.91,.55,8.83)
       beam(k,'rock',green,[d*8.31,41.87,0],[d*11.02,30.29,1.98],4.91,6.62)
       beam(k,'rock',green,[d*10.93,30.52,1.98],[d*5.22,33.56,12.41],4.22,5.82)
       oval(k,green,d*3.46,33.4,11.72,3.98,2.97,2.97)
       for(let j=0;j<4;j++){
         beam(k,'rock',armor,[.34*d,31.43+j*.94,13.77],[d*3.68,31.24+j*1.01,13.87],.89,1.31)
         const px=d*(9.44+.55*j)
         k.box('rock',j%2?green:armor,px,42.56-j*1.69,.25,6.81,2.45,12.43,{rz:-d*.16})
         k.box('rock',light,px,42.84-j*1.69,6.56,6.87,.23,.17,{rz:-d*.16})
       }
    }
    k.lathe('rock',green,0,18.1,0,[[11.6,0],[10.72,4.27],[8.1,9.42],[7.48,14.69],[9.33,23.39],[6.28,25.57],[0,25.57]],14)
    for(let j=0;j<7;j++){
       const r=[11.56,10.77,9.6,8.57,8.21,8.77,9.19][j]
       k.lathe('rock',j%2?armor:green,0,18.21+j*3.28,0,[[r+.27,0],[r+.37,.21],[r,3.01],[r-.38,3.22]],16)
    }
    k.lathe('rock',slate,0,38.42,0,[[9.28,0],[10.08,1.08],[9.47,2.68],[6,5.14],[4.81,5.17],[4.83,8.32]],16)
    // Faceted animal masks and distinct shell/spire crowns. These sentries
    // have no actor likeness, hair, costume, or character insignia.
    oval(k,green,0,50,0,5.48,7.48,5.7)
    oval(k,armor,0,54.11,-.75,6.41,5.05,6.01)
    for(const d of sides){
       k.box('rock',deep,d*2.29,50.68,4.83,3.12,.84,.69,{rz:d*.23})
       k.box('rock',light,d*2.16,51.54,5.21,4.76,.91,1.47,{rz:d*.23})
       for(let j=0;j<3;j++)beam(k,'rock',slate,[.61*d,48.52-j*1.06,5.31],[d*(4.26-j*.24),49.77-j*1.01,4.05],.33,.58)
       if(east)beam(k,'rock',green,[3.79*d,55.2,-1.8],[7.33*d,62.31,-3.03],2.73,2.24)
       else oval(k,slate,4.97*d,52.11,-.95,2.09,5.13,4.42)
       disc(k,'rock',light,d*1.71,40.82,9.28,.92,.29,8)
    }
    k.box('rock',light,0,47.08,5.41,.82,5.52,1.22)
    if(!east)for(let i=0;i<6;i++)k.box('rock',light,0,57.12,-4.93+1.68*i,1.51,2.53+3.87*sin(i*.59),1.86)
    k.lathe('rock',slate,0,4.59,11.91,[[1,0],[.75,.85],[.74,53.7],[1.13,54.53],[.86,55.13],[0,55.13]],10)
    k.lathe('rock',light,0,59.7,11.91,[[0,0],[1.88,1.82],[1.56,4.23],[0,10.32]],6)
    for(let j=0;j<4;j++)k.lathe('rock',light,0,53+j*1.17,11.91,[[.71,0],[.94,.11],[.83,.63],[.73,.72]],10)
 })
 if(!east)at.hit(0,-.71,1.44,9.84,63.39,57).deck=true
 else for(const d of sides)at.hit(d*5.79,-2.29,3.49,2.5,62.43,55)
}
