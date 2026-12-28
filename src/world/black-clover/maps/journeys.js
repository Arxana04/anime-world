import { region } from '../../province.js'
import { people } from '../character/outer.js'
import { landscape, climateBands } from './outer/land.js'
import { heart } from './outer/heart.js'
import { spade } from './outer/spade.js'
import { diamond } from './outer/diamond.js'
import { witches } from './outer/forest.js'

const { PI } = Math
const p = landscape()
heart(p)
witches(p)
spade(p)
diamond(p)

export const stops = [
  ['heart', 'Heart Kingdom', -176, 269, 0, -.097],
  ['springs', 'Hall of Springs', -176, 145, -.26, -.032, 2.12],
  ['pottery', 'River Ceramics', -204, 176, PI/2, .096, 2.12],
  ['falls', 'West Falls', -225, 171, .044, -.231],
  ['witches', 'Witches’ Forest', -176, -120, 0, -.143],
  ['branch', 'Branch Street', -176, -156, 1.41, .067, 31.6],
  ['moonseed', 'Moonseed Apothecary', -147, -163, 0, .053, 31.72],
  ['archive', 'Root Archive', -176, -207, .36, .014, 22.12],
  ['pass', 'Snow Pass', -20, -176, -PI/2, -.095],
  ['spade', 'Spade Kingdom', 176, -88, 0, -.162],
  ['bailey', 'Crown Square', 176, -167, 0, -.194],
  ['winter', 'Winter Court', 176, -205, -.25, -.139, 62.12],
  ['chandler', 'The Chandler', 204, -176, -PI/2, .064, 62.12],
  ['cut', 'Redstone Cut', 176, 69, 0, -.073],
  ['diamond', 'Diamond Kingdom', 176, 249, 0, -.145],
  ['hoist', 'Winding Houses', 176, 210, -.72, -.23],
  ['assay', 'Assay Exchange', 176, 146, .39, .057, 20.12],
  ['lapidary', 'Lapidary', 204, 176, -PI/2, .065, 20.12],
]

export const world = region(p, {
  id:'clover', realm:'black-clover', number:'04', title:'Black Clover • Four Border Roads',
  portal:{x:-176,z:280,yaw:PI}, sky:0x448bba, fog:0xbadedd, density:.00365,
  people, stops, climateBands,
  links:[
    [-176,114,'Follow the forest road','witches'], [-176,-101,'Return to the river','heart'],
    [-162,-176,'Cross the snow pass','spade'], [160,-176,'Walk to the forest','witches'],
    [176,-82,'Descend to the quarries','diamond'], [176,113,'Climb to the winter gate','spade'],
    [159,176,'Visit the springs','heart'], [-160,176,'Travel to the exchange','diamond'],
  ],
})
