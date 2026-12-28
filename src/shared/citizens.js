// Morphora studio outfits for the exploration previews. These are residents,
// outside the party roster. Source recipes and the MIT terms are in the study.
export const outfits = [
  ['sumi', .96], ['forge', 1.035], ['lake', 1.015], ['plum', .947],
  ['reed', .99], ['maple', .945], ['juniper', .984], ['shale', 1.055],
  ['cedar', 1.012], ['spruce', .93],
]
const palette={
  ghoul: [0,2,6,4,1,7,3,5,8,9,4],
  titan: [4,5,8,3,1,0,7,2,6,9],
  tempest:[5,4,3,2,0,8,9,6,7,1],
  alchemy:[2,6,1,5,4,3,7,8,9,0],
  academy:[9,8,7,0,2,1,4,6,5,3],
  frieren:[5,3,4,8,6,7,0,1,2,9],
}
export function citizen(world,i,style){
 const order=palette[world.id]
 const num=style??(order?order[i%order.length]:i+Number(world.number))
 const [id,size]=outfits[num%outfits.length]
 return {id:'resident-'+id, size}
}
