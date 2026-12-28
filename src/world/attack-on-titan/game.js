import { roam } from '../roam.js'
import { world } from './maps/index.js'

export const prepare = world.prepare
export const explore = () => roam(world)
