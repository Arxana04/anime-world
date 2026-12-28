// The arch is shallow in the middle for swimming clearance, and springs from
// the masonry of the quays. Physics uses the same spring line as the cut stone.
export const deckY = 1.52
const bed = deckY - .28
const width = 5.6
const step = deckY/8
const run = .59
const archY = x => bed - .029 - 1.16 * (Math.abs(x)/4.76) ** 3
const trim = 0xd8be95, ashlar = 0x978775, deck=0xb6a899, dark=0x665544
export function footbridge(w,z) {
 const {part,box,beam}=w.batch.frame(-32,z)
 const solid=(x,v,a,b,h,low,tag='bridge')=>w.physics.add(x-32,z+v,a,b,h,0,low,tag)
 box(0,deckY-.14,0,width*2,.28,8,deck,5)
 solid(0,0,width*2,8,deckY,bed)
 for(const side of [-1,1]){
   const end=side*3.89
   box(0,deckY+.35,end,11.16,.72,.35,ashlar,7)
   box(0,deckY+.78,end,11.2,.15,.5,trim,7)
   solid(0,end,11.2,.5,deckY+.86,deckY)
   for(const x of [-5.18,5.18]){
     part('round',x,deckY+.51,end,.76,1.06,.75,ashlar,7,1)
     box(x,deckY+1.08,end,.81,.13,.8,trim,7,1)
     solid(x,end,.81,.8,deckY+1.15,deckY)
   }
   // A thin dark joint separates the deck and the carved voussoirs.
   box(0,bed+.021,side*4.004,11.2,.046,.064,dark,7,1)
   for(let j=0;j<7;j++){
     const x=side*(width+run*(j+.5)), y=(7-j)*step
     box(x,y/2-.034,0,run,y+.068,8,deck,5)
     solid(x,0,run,8,y,-.09,'stair')
     box(x+side*(run/2-.039),y-.024,0,.093,.049,7.99,trim,7,1)
     for(const v of [-3.89,3.89]){
       box(x,y+.313,v,run,.635,.35,ashlar,7)
       solid(x,v,run,.41,y+.77,-.06)
     }
   }
   for(const v of [-3.89,3.89]){
     beam(side*width,deckY+.76,v,side*(width+run*7),.76,v,.16,trim,7,1,'box',.44)
     box(side*(width+run*7),.43,v,.55,1.01,.56,ashlar,7)
     box(side*(width+run*7),.99,v,.63,.14,.63,trim,7)
     solid(side*(width+run*7),v,.63,.63,1.06,-.065)
   }
   box(side*5.13,.535,0,.94,1.66,8,ashlar,7)
   solid(side*5.13,0,.94,8,bed,-1.4)
   for(let i=0;i<12;i++){
     const a=i*.39,b=(i+1)*.39
     const low=archY(a),high=archY(b),mid=(low+high)/2
     const rise=Math.atan2(side*(high-low),.39)
     const x=side*(a+b)/2
     // Alternating stones follow the curve, with an unbroken lining inside.
     box(x,(bed+mid)/2+.036,0,.391,bed-mid+.074,7.83,ashlar,7,1)
     const length=Math.hypot(.39,low-high)
     box(x,mid+.032,0,length+.016,.091,7.99,dark,7,1,0,rise)
     for(const v of [-3.994,3.994]){
       box(x,mid+.068,v,length-.009,.176,.151,i%2?trim:deck,7,1,0,rise)
     }
     solid(x,0,.39,8,bed,high-.028)
   }
 }
}
