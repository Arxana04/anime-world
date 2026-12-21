import { loadStudio, studioModel, driveStudio } from '../../../../shared/studio/model.js'
import Naruto from './Naruto.json' with { type: 'json' }
import Neji from './Neji.json' with { type: 'json' }
import Kakashi from './Kakashi.json' with { type: 'json' }
import Sakura from './Sakura.json' with { type: 'json' }
import Itachi from './Itachi.json' with { type: 'json' }
import Hinata from './Hinata.json' with { type: 'json' }
const entries = await Promise.all([
  loadStudio(new URL('./Naruto.glb', import.meta.url), Naruto),
  loadStudio(new URL('./Neji.glb', import.meta.url), Neji),
  loadStudio(new URL('./Kakashi.glb', import.meta.url), Kakashi),
  loadStudio(new URL('./Sakura.glb', import.meta.url), Sakura),
  loadStudio(new URL('./Itachi.glb', import.meta.url), Itachi),
  loadStudio(new URL('./Hinata.glb', import.meta.url), Hinata),
])
const presets = Object.fromEntries(
  ['Naruto', 'Neji', 'Kakashi', 'Sakura', 'Itachi', 'Hinata'].map((name, i) => [name, entries[i]]),
)
export function studioCharacter(name) {
  return studioModel(presets[name])
}
export function bindCharacter(rig, name) {
  return driveStudio(rig, studioCharacter(name))
}
