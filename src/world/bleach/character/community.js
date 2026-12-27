import { barracks, districts, footing } from '../maps/plan.js'

export const greetings = {
  guard: 'Gate watch · Follow the broad avenue to Sōkyoku Hill.',
  patrol: 'Patrol · All four gates lead out to Rukongai.',
  officer: 'Duty officer · The division halls circle the hill.',
  medic: 'Field medic · The Fourth Division takes patients here.',
  researcher: 'Technician · Keep clear of the sample cases, please.',
  courier: 'Courier · I carry the morning reports between divisions.',
  archivist: 'Archivist · The council keeps its records here.',
  attendant: 'Garden keeper · The bridge is the dry way across.',
  instructor: 'Instructor · Keep your stance low and your eyes forward.',
  student: 'Trainee · Another hundred practice cuts before supper!',
  warden: 'Warden · The high bridge leads to the prison terrace.',
  guide: 'Gate attendant · The raised gateway is straight ahead.',
  merchant: 'Merchant · I trade dyed cloth from the inner districts.',
  porter: 'Porter · A full basket feels heavier on the road home.',
  weaver: 'Weaver · I wash the thread before I dye it.',
  elder: 'Elder · Follow the paths inward to reach the city gates.',
  gardener: 'Grower · The soil is softer out beyond the city.',
  vendor: 'Tea seller · Take a rest by the well.',
}

export const locals = []
function post(id, role, x, z, yaw = 0, dx = 0, dz = 0) {
  locals.push({ id, role, x, z, yaw, dx, dz, y: footing(x, z) })
}
for (let i = 0; i < 4; i++) {
  const yaw = (i * Math.PI) / 2,
    x = Math.sin(yaw),
    z = Math.cos(yaw)
  post('soul' + i, 'guard', -400 * x, -400 * z, yaw)
  post('watch-' + i, 'guard', 5 * z - 415 * x, -5 * x - 415 * z, yaw + Math.PI)
  post('avenue-' + i, 'patrol', -6 * z - 370 * x, 6 * x - 370 * z, yaw, 12 * x, 12 * z)
  post('road-' + i, 'courier', 5 * z - 200 * x, -5 * x - 200 * z, yaw, 10 * x, 10 * z)
}
for (const b of barracks) {
  const x = Number(b.gate === 'e') - Number(b.gate === 'w')
  const z = Number(b.gate === 's') - Number(b.gate === 'n')
  const yaw = Math.atan2(x, z)
  const role = b.number === 4 ? 'medic' : b.number === 12 ? 'researcher' : 'officer'
  post('soul' + (3 + b.number), role, b.x + 29 * x + 3 * z, b.z + 29 * z - 3 * x, yaw)
  post(
    'division-' + b.number,
    role === 'officer' ? 'patrol' : role,
    b.x + 32 * x - 7 * z,
    b.z + 32 * z + 7 * x,
    yaw,
    3 * z,
    -3 * x,
  )
}
post('soul17', 'archivist', -87, -131, Math.PI / 2)
post('soul18', 'archivist', -87, -140, Math.PI / 2, 0, 2)
post('soul19', 'attendant', 139, 108)
post('manor', 'attendant', 87, 137, -Math.PI / 2)
post('academy', 'instructor', -173, 303, Math.PI)
for (let i = 0; i < 4; i++) post('class-' + i, 'student', -168 + i * 1.5, 304, Math.PI)
post('tower', 'warden', -101, 48)
post('hill', 'warden', -5, 87, 0, 0, 5)
post('summit', 'guard', 6, 12)
post('crossing', 'guide', 153, -91)
post('gateway', 'guide', 145, -92, 0, 2, 0)
const trades = ['merchant', 'porter', 'weaver', 'elder', 'gardener', 'vendor']
districts.forEach((d, i) => {
  post(
    i % 4 === 0 ? 'soul' + (20 + i / 4) : 'yard-' + d.id,
    trades[i % 6],
    d.x + 6,
    d.z + 6,
    d.a,
    3,
    0,
  )
  post('well-' + d.id, trades[(i + 3) % 6], d.x - 6, d.z - 6, 0)
})
