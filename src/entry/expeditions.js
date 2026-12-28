import {expeditions,expeditionPath,inProvince,expeditionURL} from '../shared/expeditions.js'
import {realms} from '../shared/realm-path.js'
import './expeditions.css'

// Vite keeps one dynamic import per map. The normal launch, settings and
// portal warm-up never evaluate unvisited terrain or generate its buffers.
const maps=import.meta.glob('../world/*/maps/journeys.js')
export function provinceLoader(id,query){
 const load=maps[expeditionPath(id)]
 if(!load||!inProvince(id,query))return
 return async()=>{
   const [{world},{roam}]=await Promise.all([load(),import('../world/roam.js')])
   if(world.id!==id)throw new Error('Mismatched province '+id)
   return {province:true,explore:()=>roam(world)}
 }
}

export function mountExpedition(id,transfer){
 if(!maps[expeditionPath(id)])return
 const back=inProvince(id,new URLSearchParams(location.search))
 const area=document.querySelector('#ridge-atlas .map-head')??document.querySelector(
   id==='leaf'?'#atlas .map-pages':'#sea-atlas .atlas-tabs')
 if(!area||area.querySelector('.expedition'))return
 const button=document.createElement('button')
 button.type='button'
 button.className='expedition'
 button.dataset.journey=back?'home':'outer'
 button.textContent=back?'← '+realms[id][0]:expeditions[id][1]+' →'
 if(area.classList.contains('map-head'))area.insertBefore(button,area.querySelector('.resume'))
 else area.append(button)
 button.onclick=()=>{
   if(button.disabled)return
   button.disabled=true
   const current=new URLSearchParams(location.search)
   const slot=document.body.dataset.traveler??current.get('traveler')
   const destination=expeditionURL(id,current,slot)
   button.closest('dialog')?.close()
   document.exitPointerLock?.()
   transfer(destination)
 }
}
