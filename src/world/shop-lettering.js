// Painted onto one 512 × 128 atlas tile per message. Use different stocks
// for light boxes, porcelain enamel, embossed plaques and route signs.
const stocks = {
 bronze:['#302926','#ffdf9d','#bd955d'],
 paper:['#efe7cb','#3a2420','#b12e1d'],
 red:['#a5221a','#fff4d8','#ffeab7'],
 ivory:['#ebe7d2','#19292d','#0b6256'],
 clinic:['#e5eee8','#27506a','#b52e30'],
 mint:['#144e43','#eff5e2','#9bb896'],
 coffee:['#31312a','#edd598','#bb9a6b'],
 cinema:['#f1d3a0','#48131d','#99181c'],
 subway:['#19293d','#fafdf7','#5fb346'],
 metro:['#15744d','#f4ffff','#d9ffbe'],
 blue:['#1e427b','#fffaff','#8bcdeb'],
 ink:['#18202c','#e1d9c6','#bfab84'],
 steel:['#667580','#fffdee','#cee4e2'],
 chalk:['#222f31','#f5e4c7','#e99b51'],
 enamel:['#143646','#d5f4fa','#94ccd6'],
 white:['#efecdf','#161f23','#797566'],
}
function paint(ctx,{line,small,stripe,style},tokyo) {
 const custom=stocks[style]
 const narrow=[...line].length===1
 const seed=line.codePointAt(0)+stripe
 const stock=tokyo?['ink','coffee','red','ivory','paper','mint']:['enamel','blue','mint','red','white','ink']
 const service=small&&/EXIT|EMERGENCY|GATE|RETURN|RESTRICTED|ALARM|FLOOR|PLATFORM|TRACK/.test(small)
 const [paper,ink,edge]=custom??(service?stocks.ink:stock.length?stocks[stock[seed%stock.length]]:stocks.ivory)
 const accent=custom?edge:'#'+stripe.toString(16).padStart(6,'0')
 ctx.fillStyle=paper
 ctx.fillRect(0,0,512,128)
 const enamel=ctx.createLinearGradient(0,0,0,128)
 enamel.addColorStop(0,'rgba(0,0,0,.19)')
 enamel.addColorStop(.19,'rgba(255,255,255,.09)')
 enamel.addColorStop(.76,'rgba(255,255,255,.01)')
 enamel.addColorStop(1,'rgba(0,0,0,.12)')
 ctx.fillStyle=enamel
 ctx.fillRect(0,0,512,128)
 ctx.strokeStyle=accent
 ctx.fillStyle=accent
 ctx.lineWidth=2
 if(style==='subway'||style==='metro'){
   ctx.fillRect(0,110,512,10)
 }else if(custom||tokyo){
   ctx.strokeRect(narrow?14:8,7,narrow?484:496,114)
   if(style==='bronze'||style==='coffee'||style==='cinema')ctx.strokeRect(14,12,484,104)
 }else{
   ctx.fillRect(7,6,8,116)
   ctx.fillRect(497,6,8,116)
 }
 ctx.textAlign='center'
 ctx.textBaseline='middle'
 ctx.fillStyle=ink
 const formal=tokyo&&(style==='coffee'||style==='ivory'||style==='bronze'||style==='paper'||(!custom&&seed%3===0))
 const family=formal?'"Hiragino Mincho ProN", "Yu Mincho", serif':tokyo?'"Hiragino Sans", "Yu Gothic", sans-serif':'"Apple SD Gothic Neo", "Malgun Gothic", sans-serif'
 if(narrow){
    ctx.translate(256,67)
    ctx.scale(4,1)
    ctx.font='700 92px '+family
    ctx.fillText(line,0,0,102)
    return
 }
 const font=small?54:75
 ctx.font='700 '+font+'px '+family
 ctx.fillText(line,256,small?46:68,458)
 if(small) {
    ctx.font='600 26px system-ui, sans-serif'
    ctx.fillText(small,256,92,452)
 }
 if(style==='bronze'||style==='ivory'||style==='coffee'){
   ctx.fillStyle=edge
   for(const x of [23,489]) for(const y of [21,107]){
     ctx.beginPath()
     ctx.arc(x,y,2.8,0,Math.PI*2)
     ctx.fill()
   }
 }
}
export const tokyoLettering=(ctx,sign)=>paint(ctx,sign,true)
export const seoulLettering=(ctx,sign)=>paint(ctx,sign,false)
