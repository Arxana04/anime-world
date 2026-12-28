import { patterns } from './patterns.js'
const result = patterns()
self.postMessage(result,[result.data.buffer])
