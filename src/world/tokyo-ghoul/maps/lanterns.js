import { base, ink, steel, contacts } from '../../jujutsu-kaisen/maps/fitout.js'

const walnut=0x4c2b2a, cedar=0x995732, brass=0xd29852, cream=0xffe6bb
const red=0xad2f36, teal=0x137275, amber=0xffb255
const wood=(k,c,...args)=>k.box('timber',c,...args,base)
const metal=(k,c,...args)=>k.box('metal',c,...args,base)
const light=(k,c,...args)=>k.box('daylight',c,...args,base)
const sides=[-1,1]

// The same local frame places furniture and its footprint on either side of
// the alley. From each back wall, local +Z looks out through the doorway.
function storefront(plan,west){
 const s=west?1:-1
 const site=plan.site(-44-s*9,7)
 return {
   box:(x,z,w,d,h,bottom)=>site.box(s*z,-s*x,d,w,h,bottom),
   draw:fn=>site.draw(k=>k.at(0,0,0,s*Math.PI/2,fn))
 }
}

function lantern(k,x,y,z,color){
 metal(k,ink,x,y+.59,z,.035,.51,.035)
 k.lathe('daylight',color,x,y,z,[[.115,0],[.186,.082],[.204,.27],[.197,.48],[.123,.61]],10)
 for(const h of [0,.582])metal(k,ink,x,y+h,z,.254,.064,.254)
 for(const h of [.136,.454])k.lathe('metal',red,x,y+h,z,[[.203,0],[.203,.018]],10)
}

function frontage({draw,box},studio){
 const accent=studio?0x54daca:0xff734e
 const skin=studio?'plaster':'brick',paint=studio?0xe9d2aa:0x8c4641
 const h=studio?8.32:11.54
 box(0,0,12.44,12.44,h,4.28)
 box(-3.5,-3.57,2.69,2.23,h+1.49,h)
 box(0,-5.87,12,.26,4.28)
 box(0,5.87,3,.26,4.28,3.23)
 box(0,6.54,11.97,1.14,3.65,3.31)
 for(const s of sides){
   box(s*5.87,0,.26,12,4.28)
   box(s*3.75,5.87,4.5,.26,4.28)
   box(s*3.47,6.46,2.3,.52,.68)
   box(s*2.23,6.61,.405,.405,3.31,2.15)
 }
 draw(k=>{
   k.box('paving',studio?0x876c59:0x674035,0,-.07,0,12,.093,12)
   k.box(skin,paint,0,0,-5.87,12,4.28,.26)
   k.box(skin,paint,0,4.28,0,12,h-4.46,12,base)
   k.box(skin,paint,0,3.23,5.87,3,1.05,.26,base)
   for(const s of sides){
     k.box(skin,paint,s*5.87,0,0,.26,4.28,11.48)
     k.box(skin,paint,s*3.75,0,5.87,4.5,4.28,.26)
     wood(k,walnut,s*1.51,0,5.87,.18,3.23,.47)
     wood(k,walnut,s*5.66,0,0,.16,1.1,11.52)
     for(let i=-2;i<=2;i++)wood(k,walnut,s*5.61,.02,i*2.73,.19,4.26,.19)
     // Glazed display bays and folded sliding screens.
     wood(k,walnut,s*3.82,.77,6.05,3.1,2.17,.15)
     light(k,studio?0x657675:0xae5640,s*3.82,.94,6.15,2.88,1.86,.07)
     for(let i=-4;i<=4;i++)wood(k,walnut,s*3.82+i*.329,.91,6.2,.056,1.93,.07)
     for(const y of [1.29,2.47])wood(k,walnut,s*3.82,y,6.22,2.98,.077,.08)
     wood(k,cedar,s*3.82,.71,6.21,3.26,.11,.47)
     for(let i=0;i<3;i++)wood(k,cedar,s*(1.72+i*.19),0,6.02,.142,3.18,.19)
     metal(k,brass,s*1.66,1.13,6.13,.046,.5,.076)
     lantern(k,2.23*s,2.15,6.61,studio?cream:0xf0492f)
   }
   for(let i=-2;i<=2;i++)wood(k,walnut,0,4.06,i*2.73,11.47,.22,.22)
   for(let i=-9;i<=9;i++)wood(k,studio?cedar:walnut,i*.61,4.21,0,.585,.06,11.49)
   k.box('cloth',studio?0x275152:0x692633,0,3.46,6.48,11.98,.2,1.2,{rx:.16,base:true})
   wood(k,walnut,0,3.27,6.99,12,.22,.15)
   for(let i=-10;i<=10;i++)metal(k,ink,i*.56,3.16,6.93,.077,.12,.28)
   k.sign(0,3.91,6.13,5.74,.99,studio?'仮 面 工 房':'ヘルタースケルター',
      studio?'HySy   /   ARTMASK STUDIO':'HELTER SKELTER    •    BAR',accent)
   for(let j=0;j<4;j++)k.at(0,0,0,j*Math.PI/2,()=>{
     // Street, alley and roof approaches all see the upper storeys.
     for(let y=4.92;y<h-2;y+=3.22){
       for(const x of [-3.82,0,3.82]){
         wood(k,walnut,x,y,6.025,3.04,2.06,.11)
         k.box('facade',studio?0x728c91:0x617589,x,y+.12,6.11,2.77,1.82,.063)
         for(const dx of [-.69,0,.69])wood(k,walnut,x+dx,y+.1,6.17,.05,1.89,.04)
         wood(k,walnut,x,y+1.63,6.17,2.89,.068,.054)
         k.box('ashlar',0xb49d86,x,y-.06,6.14,3.22,.13,.38,base)
       }
     }
     metal(k,steel,5.66,0,6.082,.105,h,.121)
     if(j===0) return
     for(const x of [-3.47,0,3.47]){
       wood(k,walnut,x,.44,6.045,3.03,2.94,.098)
       light(k,studio?0x8e7d56:0x8b443a,x,1.11,6.126,2.72,2.09,.06)
       for(let i=-3;i<=3;i++)wood(k,walnut,x+i*.35,1.07,6.18,.056,2.19,.076)
       wood(k,walnut,x,2.72,6.22,2.8,.07,.05)
     }
     metal(k,ink,0,3.41,6.23,11.45,.117,.51)
   })
   metal(k,ink,0,h-.23,0,12.44,.207,12.44)
   k.box('paving',0x786f70,0,h-.062,0,11.91,.062,11.91,base)
   metal(k,steel,-3.5,h,-3.57,2.69,1.49,2.23)
   for(let i=0;i<9;i++)metal(k,ink,-3.5,h+.16+.14*i,-2.439,2.46,.083,.068)
   for(const x of [-3,-4])k.lathe('metal',ink,x,h+1.49,-3.57,[[.452,0],[.452,.054],[0,.054]],12)
   for(const s of sides){
     metal(k,steel,s*5.33,.08,6.22,.108,3.27,.115)
     for(let j=0;j<3;j++){
       const x=s*(2.56+j*.91)
       k.lathe('ashlar',j%2?0x914435:0x7b756a,x,0,6.46,
         [[.151,0],[.225,.32],[.24,.336],[.243,.381],[0,.381]],10)
       for(let i=0;i<11;i++){
         const a=i*2.4
         k.box('plain',i%3?0x426546:0x7a9854,x,.374,6.46,.096,.42+.13*Math.sin(a),.047,
           {yaw:a,rz:.21+.093*i,base:true})
       }
     }
   }
 })
}

// Convex lacquer shells, tapered chins and contrasting inlaid brows. Each
// column is independently painted so the two tiers can be read up close.
function mask(k,x,y,z,i){
 const color=[cream,red,teal,0x343449,0xeca841][i%5]
 const mark=i%5===0?red:cream
 k.at(x,y,z,0,()=>{
   const edge=[[-.16,.206],[.16,.206],[.21,.03],[.129,-.174],[0,-.261],[-.129,-.174],[-.21,.03]]
   for(const [j,[a,b]] of edge.entries()){
     const [c,d]=edge[(j+1)%edge.length]
     const p=[a,b,.029],q=[c,d,.029]
     k.face('plain',color,[q,p,[a*.63,b*.63,.135],[c*.63,d*.63,.135]])
     k.face('plain',color,[[c*.63,d*.63,.135],[a*.63,b*.63,.135],[0,0,.17]])
     k.face('metal',brass,[[c,d,-.055],[a,b,-.055],p,q])
   }
   for(const s of sides){
     const a=s*(i%2?.26:-.22)
     k.box('metal',0x171422,s*.082,.018,.16,.109,.032,.023,{rz:a,base:true})
     k.box('plain',mark,s*.097,.081,.149,.125,.018,.02,{rz:a,base:true})
     k.box('plain',mark,s*.117,-.071,.147,.016,.061,.015,{rz:-s*.52,base:true})
     if(i%3!==1)k.box('metal',i%3?brass:color,s*.141,.142,.008,.083,.17,.089,{rz:-s*.35,base:true})
   }
   metal(k,brass,0,-.122,.154,.083,.016,.016)
   k.box('metal',brass,0,.105,.149,.054,.054,.015,{rz:Math.PI/4,base:true})
 })
}

function studio({draw,box}){
 box(0,-5.4,10.8,.68,3.73)
 for(const s of sides){
   box(3.28*s,-.62,2.44,1.18,.97)
   box(5.32*s,2.36,.77,3.26,2.36)
 }
 draw(k=>{
   wood(k,walnut,0,.03,-5.49,10.83,3.68,.46)
   k.box('cloth',0x233b40,0,.87,-5.21,10.61,2.7,.138)
   for(let i=-5;i<=5;i++){
     wood(k,cedar,i*.938,0,-5.18,.093,.82,.08)
     metal(k,brass,i*.938,.57,-5.12,.204,.035,.053)
   }
   for(let j=0;j<2;j++){
     const y=1.51+j*1.02
     wood(k,cedar,0,y-.35,-5.15,10.75,.094,.3)
     light(k,amber,0,y-.389,-5,10.69,.037,.032)
     for(let i=-6;i<=6;i++){
       mask(k,i*.79,y,-5.1,i+6+j*3)
       metal(k,brass,i*.79,y-.309,-4.99,.239,.038,.061)
     }
   }
   k.sign(0,3.31,-5.031,3.77,.64,'面   /   HySy','',0x56bbc1)
   for(const s of sides){
     const x=s*3.28
     for(const a of sides)for(const b of sides)wood(k,walnut,x+a*1.02,0,-.62+b*.44,.13,.86,.13)
     wood(k,cedar,x,.86,-.62,2.44,.11,1.18)
     k.box('cloth',0x436266,x,.972,-.44,1.38,.016,.68)
     wood(k,walnut,x,.982,-.52,.51,.064,.3)
     metal(k,brass,x,1.04,-.52,.034,.55,.035)
     mask(k,x,1.51,-.457,s>0?2:0)
     for(let j=0;j<6;j++){
       const u=x-.82+j*.317
       k.lathe('plain',[red,teal,cream,ink,brass,cedar][j],u,.97,-1,[[.112,0],[.1,.19],[.092,.206],[0,.206]],8)
       metal(k,brass,u,1.101,-.901,.097,.037,.014)
     }
     for(let j=0;j<5;j++)k.box('timber',walnut,x+.87,.98,-.3,.014,.38,.014,{rz:(j-2)*.24,base:true})
     k.lathe('metal',brass,x+.87,.97,-.3,[[.08,0],[.119,.205]],10)
     wood(k,walnut,s*5.34,0,2.36,.77,2.36,3.26)
     for(let j=0;j<6;j++)for(let i=0;i<4;i++){
       const y=.084+j*.38,z=1.19+i*.78
       wood(k,(i+j)%2?cedar:0xb67147,s*4.934,y,z,.08,.331,.733)
       metal(k,brass,s*4.876,y+.16,z,.06,.069,.22)
     }
     k.at(s*5.481,2.19,-2.64,-s*Math.PI/2,()=>{
       wood(k,cedar,0,-.96,0,3.38,1.92,.144)
       k.box('cloth',0x2c434b,0,-.84,.091,3.15,1.68,.076)
       for(let j=-1;j<=1;j++)mask(k,j*.84,.16,.191,j+2)
       k.sign(0,-.468,.154,2.39,.4,'試 作   /   STUDIES','',brass)
     })
     for(const z of [-.62,2.41]){
       k.lathe('metal',teal,x,2.65,z,[[.38,0],[.322,.13],[.13,.26],[.023,.39],[.014,1.55]],12)
       k.lathe('daylight',cream,x,2.65,z,[[0,-.07],[.345,0]],12)
     }
   }
 })
}

function record(k,x,y,z,label){
 k.at(x,y,z,0,()=>{
   k.lathe('plain',0x151523,0,0,0,[[.33,0],[.33,.017],[0,.017]],20)
   k.lathe('plain',label,0,.019,0,[[.103,0],[0,0]],12)
   metal(k,steel,0,.02,0,.015,.037,.015)
 },Math.PI/2)
}

function listeningBar({draw,box}){
 box(0,-5.34,10.89,.78,3.99)
 box(0,-2.46,8.34,1.24,1.13)
 for(const s of sides){
   for(let j=0;j<3;j++)box(s*(.94+j*1.31),-1.06,.62,.62,.78)
   box(5.21*s,2.41,.93,4.06,1.29)
   for(const z of [1.32,3.59])box(s*4.07,z,1.14,1.14,.73)
 }
 draw(k=>{
   wood(k,walnut,0,0,-5.49,10.89,3.93,.5)
   light(k,0xb16637,0,.88,-5.21,7.6,2.46,.075)
   for(let j=0;j<4;j++){
     const y=.87+j*.622
     wood(k,cedar,0,y,-5.29,7.71,.069,.59)
     light(k,amber,0,y-.04,-4.99,7.59,.04,.036)
     for(let i=-12;i<=12;i++){
       if((i+14*j+2)%7===0)continue
       const n=i+12+j*11, h=.19+.023*(n%5)
       const x=i*.289
       k.lathe('metal',[teal,0x713023,0x344d38,0xcc8040,0x573544][n%5],x,y+.069,-5.091,
         [[.092,0],[.092,h],[.044,h+.062],[.033,h+.178],[0,h+.178]],7)
       k.box('plain',n%3===0?red:cream,x,y+.139,-4.997,.126,.103,.022)
       metal(k,brass,x,y+h+.227,-5.091,.067,.042,.072)
     }
   }
   // A continuous foot rail wraps the walnut counter. Space at either end
   // leads behind it, past the turntable and down the back aisle.
   wood(k,walnut,0,0,-2.46,8.09,1.01,1.1)
   wood(k,cedar,0,1.01,-2.46,8.34,.12,1.24)
   metal(k,brass,0,1.03,-1.834,8.32,.032,.015)
   for(let i=-16;i<=16;i++)wood(k,cedar,i*.243,.055,-1.89,.065,.89,.046)
   metal(k,brass,0,.245,-1.687,7.99,.043,.043)
   for(let i=-3;i<=3;i++)metal(k,brass,i*1.286,.239,-1.79,.048,.055,.23)
   wood(k,walnut,-3.37,1.13,-2.49,1.2,.11,.93)
   k.at(-3.47,1.24,-2.49,0,()=>record(k,0,0,0,red),-Math.PI/2)
   metal(k,steel,-2.991,1.24,-2.74,.059,.18,.059)
   k.box('metal',steel,-2.991,1.40,-2.74,.034,.027,.59,{yaw:-.44,base:true})
   for(const s of sides){
     const x=s*4.63
     wood(k,cedar,x,0,-5.27,1.35,3.71,.61)
     k.box('cloth',ink,x,1.43,-4.947,1.18,2.12,.058)
     for(const [y,r] of [[2.06,.49],[3.04,.241]]){
       k.at(x,y,-4.901,0,()=>{
         k.lathe('metal',brass,0,0,0,[[r,0],[r,.05],[r*.91,.06]],16)
         k.lathe('plain',0x232335,0,0,0,[[r*.91,.06],[r*.34,0],[0,.089]],16)
       },Math.PI/2)
     }
     k.at(s*5.466,2.32,-2.48,-s*Math.PI/2,()=>{
       wood(k,walnut,0,-1.12,0,3.77,2.22,.21)
       for(let n=-1;n<=1;n++){
         const px=n*1.205
         k.box('cloth',n===0?red:teal,px,-.51,.124,1.07,1.07,.071)
         record(k,px,0,.181,cream)
       }
       k.sign(0,.84,.141,3.24,.346,'S I D E   A     /     33  RPM','',amber)
     })
     for(let j=0;j<3;j++){
       const u=s*(.94+j*1.31)
       if(!(s<0&&j===2)){
         k.lathe('metal',brass,u,1.13,-2.14,[[.124,0],[.124,.015],[0,.015]],10)
         k.lathe('plain',0xc3b59b,u,1.145,-2.14,[[.071,0],[.084,.173],[.075,.171],[.073,.128]],10)
         k.lathe('plain',0x532326,u,1.277,-2.14,[[.073,0],[0,0]],10)
       }
       k.lathe('metal',brass,u,0,-1.06,[[.29,0],[.241,.057],[.062,.107],[.055,.64],[.29,.66]],12)
       k.lathe('cloth',0x8e2937,u,.66,-1.06,[[.297,0],[.326,.079],[.286,.121],[0,.121]],12)
       k.lathe('metal',brass,u,2.47,-2.46,[[.215,0],[.195,.34],[.035,.39],[.014,1.59]],12)
       k.lathe('daylight',amber,u,2.47,-2.46,[[0,-.086],[.207,0]],12)
     }
     k.box('cloth',0x661e33,5.21*s,0,2.41,.93,.51,4.06)
     k.box('cloth',0x842a38,5.44*s,.51,2.41,.38,.78,4.06)
     for(let i=-6;i<=6;i++)metal(k,brass,s*5.251,.88,2.41+i*.298,.019,.044,.044)
     for(const z of [1.32,3.59]){
       k.lathe('metal',brass,s*4.07,0,z,[[.32,0],[.087,.081],[.074,.66]],12)
       k.lathe('timber',cedar,s*4.07,.66,z,[[.56,0],[.56,.074],[0,.074]],16)
       k.at(s*5.48,2.42,z,-s*Math.PI/2,()=>{
         wood(k,brass,0,-.533,0,1.07,1.07,.138)
         k.box('cloth',s>0?red:teal,0,-.48,.078,.96,.96,.048)
         record(k,0,0,.111,cream)
       })
     }
   }
   k.sign(0,3.55,-4.941,5.36,.85,'HELTER  SKELTER','夜 の レ コ ー ド',amber)
 })
}

export function lanternAlley(plan){
 const west=storefront(plan,true),east=storefront(plan,false)
 frontage(west,true)
 frontage(east,false)
 studio(west)
 listeningBar(east)
 courtyard(plan)
 const lane=plan.site(-44,7)
 for(const s of sides){
   lane.box(2.83*s,8.07,.33,.34,5.07)
   lane.box(2.73*s,5.51,.83,1.12,3.71,1.91)
   lane.box(0,s*4.92,4.64,.41,4.42,3.29)
   lane.box(s*1.86,0,.08,10.46,3.84,3.78)
   for(const j of [-2,-1,1,2])lane.box(s*1.86,j*2.42,.41,.41,3.78,2.69)
 }
 lane.box(0,8.07,6.42,.42,5.08,3.72)
 lane.draw(k=>{
   for(const s of sides){
     wood(k,walnut,s*2.83,0,8.07,.33,5.07,.34)
     metal(k,brass,s*2.83,.06,8.07,.4,.49,.42)
     metal(k,ink,s*2.83,2.84,6.99,.094,.11,2.22)
     // Projecting enamel blades read from both approaches.
     const x=s*2.73
     const c=s<0?0x56d5bf:0xf55638
     metal(k,ink,x,1.91,5.51,.83,1.8,1.12)
     for(const face of sides)for(let i=0;i<2;i++)
       k.sign(x,3.19-i*.78,5.51+.581*face,.737,.793,(s<0?'仮面':'酒場')[i],'',c,face>0?0:Math.PI)
     for(const j of [-2,-1,1,2])lantern(k,s*1.86,2.69,j*2.42,j%2?cream:0xf74928)
   }
   wood(k,walnut,0,3.72,8.07,6.42,1.25,.42)
   metal(k,ink,0,4.96,8.07,6.64,.117,.68)
   k.sign(0,4.32,8.308,5.41,1.01,'灯 り 横 丁','LANTERN ALLEY',amber)
   k.sign(0,4.32,7.832,5.41,1.01,'二 十 区','20TH WARD    •    ANTEIKU  ←',amber,Math.PI)
   for(const j of sides){
     metal(k,ink,0,4.37,j*4.92,6.19,.056,.056)
     for(let i=-3;i<=3;i++)lantern(k,i*.698,3.29,j*4.92,(i+j)%2?0xf74928:cream)
   }
   for(const s of sides){
     metal(k,ink,s*1.86,3.78,0,.064,.057,10.46)
     for(const z of [-4.91,4.91])metal(k,ink,s*1.86,3.78,z,.04,.59,.04)
   }
 })
}

// Back-to-back courtyard homes leave a public path between them to the north
// avenue. The gable edge and ridge share a support profile with the slate.
function courtyard(plan){
 for(const s of sides){
   const site=plan.site(-44+s*8.95,-12)
   site.box(0,0,12.9,7.8,6.82)
   site.box(0,0,13.6,8.7,8.64,6.63).roof=(_,z)=>8.64-Math.abs(z)*1.68/3.9+(Math.abs(z)<.13?.08:0)
   site.box(0,5.15,3.42,.6,.54)
   site.draw(k=>{
     k.box('plaster',s<0?0xb9a68c:0xbd9177,0,0,0,12.9,6.82,7.8)
     k.gable('slate',ink,0,6.82,0,12.9,7.8,1.68,{wall:0xd6bca5,trim:walnut})
     for(let j=0;j<4;j++)k.at(0,0,0,j*Math.PI/2,()=>{
       const end=j%2, d=end?6.45:3.9,w=end?7.8:12.9
       wood(k,walnut,0,.02,d+.056,w,1.01,.116)
       wood(k,walnut,0,3.36,d+.078,w,.23,.167)
       for(let n=end?-1:-2;n<=(end?1:2);n++){
         const x=n*2.51
         wood(k,walnut,x+1.218,0,d+.036,.146,6.82,.143)
         for(const y of [1.08,4.12]){
           wood(k,walnut,x,y,d+.066,2.12,1.97,.17)
           light(k,n===s?0xdb9654:0x746658,x,y+.11,d+.164,1.89,1.75,.054)
           for(let i=-2;i<=2;i++)wood(k,walnut,x+i*.311,y+.08,d+.211,.042,1.78,.044)
           wood(k,walnut,x,y+1.51,d+.227,1.99,.062,.067)
         }
       }
     })
     for(let j=0;j<4;j++)wood(k,cedar,0,.465,4.931+j*.15,3.42,.074,.134)
     for(const x of [-1.34,1.34])metal(k,ink,x,0,5.15,.109,.47,.6)
   })
 }
}


// The buildings shade these rooms completely, so a directional shadow
// cannot ground the small pieces of furniture. Batch their diffuse contacts.
export function alleyContacts(scene){
 const items=[]
 const add=(x,z,w,d)=>items.push({x,z,w,d})
 for(const s of sides){
   for(const a of sides)for(let j=0;j<3;j++)add(-44+a*2.54,7+s*(2.56+j*.91),.35,.35)
   add(-53.62,7+s*3.28,1.26,2.61)
   add(-37.41,7+s*5.21,4.04,.97)
   for(let j=0;j<3;j++)add(-33.94,7+s*(.94+j*1.31),.55,.55)
   for(const z of [1.32,3.59])add(-35-z,7+s*4.07,.89,.89)
   add(-50.64,7+s*5.34,3.4,.84)
 }
 add(-32.54,7,1.31,8.39)
 add(-58.35,7,.78,10.89)
 add(-29.66,7,.84,10.89)
 contacts(scene,{items})
}
