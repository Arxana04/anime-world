// The service stair runs north in the lane, then turns east onto the tiles.
// Pin this landmark's seeded pitch so the roof destination remains stable.
export const warehouse = { x: -124, z: -101, rise: 8.73, height: 6.68 }
const treads = 33, tread = .36, landing = 6.42
const start = -92.6, end = start - treads*tread, x = -134.85
const width = 2.12, depth = 2.16, turn = end - depth/2
const oak = 0x69422b, edge = 0xa37243, dark = 0x462f24, iron = 0x413838
export const rooftop = ['roof','Warehouse Rooftops',warehouse.x,turn,-2.42,.235,warehouse.height+warehouse.rise+.365]

export function serviceStair(w) {
 const {box,beam,part} = w.batch.frame()
 const solid = (...a) => w.physics.add(...a)
 const step = landing/treads
 const top = i => i*step
 const at = i => start-i*tread
 function post(u,y,z){
   box(u,.17,z,.32,.44,.32,0xab957b,7)
   box(u,.39,z,.36,.09,.36,0xc4ac8e,7,1)
   box(u,(y+1.49)/2,z,.164,y+.73,.164,dark,1)
   box(u,y+1.14,z,.22,.086,.22,edge,1,1)
   for(const dy of [.16,.87]){
    box(u,y+dy,z,.174,.09,.174,iron,10,2)
    for(const side of [-1,1])part('rod',u+side*.09,y+dy,z,.047,.027,.047,0x978360,10,3,0,Math.PI/2)
   }
   solid(u,z,.18,.18,y+1.18,0,-.08,'post')
 }
 for(let i=0;i<treads;i++){
   const z=at(i+.5),y=top(i+1)
   box(x,y-.065,z,width,.13,tread,i%3?0x89603f:0x966b47,1)
   box(x,y-.157,z+.13,width-.12,.076,.068,dark,1,1)
   box(x,y-.045,z+.174,width+.035,.095,.076,edge,1,1)
   solid(x,z,tread,width,y,Math.PI/2,y-.21,'stair')
 }
 const corners=[0,5,10,15,20,25,29,33]
 for(const side of [-1,1]){
   const u=x+side*(width/2-.075)
   for(const h of [-.22,.46,1.01])
     beam(u,h+.095,start,u,landing+h+.095,end,h<0?.21:h<.6?.083:.125,h>1?edge:oak,1,0)
   for(const [i,k] of corners.entries()){
     const y=top(k), z=at(k)
     post(u,y,z)
     if(!i)continue
     const prev=corners[i-1],pz=at(prev),py=top(prev)
     solid(u,(z+pz)/2,.14,pz-z,y+1.08,0,py-.28,'guard')
     beam(u,py+.18,pz,u,y+.87,z,.078,oak,1,1)
     if(i>=3){
       beam(u,.48,pz,u,y-.39,z,.122,oak,1,1)
       beam(u,.48,z,u,py-.39,pz,.121,oak,1,1)
     }
   }
 }
 // Join the eave at the gutter. Its actual roof collider continues the climb.
 const left=x-width/2,right=warehouse.x-9.39, span=right-left
 const mid=(left+right)/2, back=end-depth
 for(let i=0;i<8;i++)
   box(mid,landing-.071,end-depth*(i+.5)/8,span,.142,depth/8-.005,i%3?0x976f46:0x875d40,1)
 solid(mid,turn,depth,span,landing,Math.PI/2,landing-.34,'stair')
 for(const z of [end-.09,back+.09]){
   box(mid,landing-.24,z,span,.21,.18,dark,1)
   beam(left+.11,landing-1.6,z,mid,landing-.34,z,.148,oak,1,1)
   beam(right-.15,landing-1.55,z,mid,landing-.34,z,.148,oak,1,1)
 }
 const outside=left+.075
 for(const u of [outside,right-.14])post(u,landing,back+.08)
 for(const h of [.46,1.01]){
    const size = h>1?.134:.088
    box(mid,landing+h,back+.08,span,size,size,edge,1,0)
    box(outside,landing+h,turn,size,size,depth,edge,1,0)
 }
 solid(mid,back+.08,span,.16,landing+1.1,0,landing-.1,'guard')
 solid(outside,turn,.16,depth,landing+1.1,0,landing-.1,'guard')
 // A bronze lantern hangs outside the rail, clear of the camera on the turn.
 const lamp=outside-.65
 beam(outside,landing+1.09,back+.08,lamp-.08,landing+1.09,back+.08,.07,iron,10,1)
 beam(outside,landing+.62,back+.08,lamp+.17,landing+1.09,back+.08,.057,iron,10,2)
 part('rod',lamp,landing+.93,back+.08,.031,.32,.031,iron,10,1)
 part('tube',lamp,landing+.53,back+.08,.298,.44,.298,0xffc36d,12,1)
 for(const dy of [.29,.77])part('tube',lamp,landing+dy,back+.08,.389,.068,.389,iron,10,1)
 part('cone',lamp,landing+.85,back+.08,.399,.14,.399,0x986446,10,1)
 for(const dx of [-.113,.113])for(const dz of [-.113,.113])
    box(lamp+dx,landing+.53,back+.08+dz,.029,.46,.029,iron,10,2)
}
