import {
  clockText,
  dayMinutes,
  dragMinutes,
  handMinute,
  maxWait,
  pickMinutes,
  sunlight,
  type worldTime,
} from '../shared/clock.js'
import { onRealmExit } from '../shared/realm-life.js'
import { preferences } from './settings.js'
import './world-clock.css'

type Clock = ReturnType<typeof worldTime>
let active: Clock | undefined
let panel: HTMLDialogElement | undefined
let display: HTMLElement | undefined
let frame = 0

export function bindWorldClock(clock: Clock) {
  active = clock
  onRealmExit(() => {
    if (active !== clock) return
    active = undefined
    cancelAnimationFrame(frame)
    panel?.close()
    panel?.remove()
    display?.remove()
    panel = display = undefined
  })
}

const rotation = (minute: number) => `rotate(${minute / 4 - 180})`

// The inner landscape previews the light without touching the live scene.
// Each quarter-hour has a machined tick. The four larger seals are the
// cardinal hours, and the thin diamond marks the departure time.
function face(now: number) {
  const marks = Array.from({ length: 96 }, (_, i) => {
    const hour = (12 + i / 4) % 24
    const degree = i * 3.75
    const a = (degree * Math.PI) / 180
    const label =
      i % 12
        ? ''
        : `<text x="${Math.sin(a) * 158}" y="${-Math.cos(a) * 158 + 6}">${String(hour).padStart(2, '0')}</text>`
    return `<path transform="rotate(${degree})" d="M0 -184v${i % 4 ? 5 : 13}" stroke="${i % 4 ? '#c1cae0' : '#ffe3a6'}" stroke-width="${i % 4 ? 1 : 2}"/>${label}`
  }).join('')
  const stars = Array.from(
    { length: 46 },
    (_, i) =>
      `<circle cx="${Math.sin(182.6 * i) * 118}" cy="${-18 - ((i * 31) % 113)}" r="${i % 5 ? 0.9 : 1.65}"/>`,
  ).join('')
  const rays = Array.from(
    { length: 8 },
    (_, i) => `<path d="M0 -10v-4" transform="rotate(${45 * i})"/>`,
  ).join('')
  return `<svg viewBox="-230 -230 460 460" aria-hidden="true">
  <defs>
    <linearGradient id="wc-air" x2="0" y2="1">
      <stop stop-color="var(--wc-top)"/><stop offset=".61" stop-color="var(--wc-horizon)"/>
      <stop offset="1" stop-color="var(--wc-depth)"/>
    </linearGradient>
    <radialGradient id="wc-halo">
      <stop stop-color="#fff5cd" stop-opacity=".85"/><stop offset="1" stop-color="#ffdfa1" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="wc-view"><circle r="133"/></clipPath>
  </defs>
  <circle r="200" fill="#101b34" fill-opacity=".87" stroke="#daca9c"/>
  <g stroke="#cab786" fill="none">
    <circle r="189"/><circle r="140" opacity=".6"/>
    <path d="M-208 -20A209 209 0 0 1 -20 -208 M20 -208A209 209 0 0 1 208 -20 M208 20A209 209 0 0 1 20 208 M-20 208A209 209 0 0 1 -208 20" opacity=".6"/>
    <g stroke="#ffe3aa" stroke-width="2" stroke-linecap="round">
      <g transform="translate(0 -211)"><circle r="6" fill="#ffde94"/>${rays}</g>
      <path fill="#ffecb5" d="M4 201a11 11 0 1 0 6 15q-17 1-6-15Z"/>
      <path d="M-226 2h29m-24 5h17m-12 5h8m-13-14a9 9 0 0 1 18 0m-9-13v-3"/>
      <path d="M226 2h-29m24 5h-17m12 5h-8m13-14a9 9 0 0 0-18 0" stroke="#ffa37e" fill="#ffa37e"/>
    </g>
  </g>
  <g clip-path="url(#wc-view)">
    <circle r="133" fill="url(#wc-air)"/>
    <g fill="#fff9e3" opacity="var(--wc-stars)">${stars}</g>
    <g data-lamp fill="#fff7da"><circle r="64" fill="url(#wc-halo)"/><circle r="16"/><path d="M3 -16a16 16 0 1 0 12 22Q-5 4 3 -16"/></g>
    <path fill="#fffbef" opacity=".32" d="M-125-66h20q16-13 32-6t22 5h40l-43 4h-56ZM28-30h20q13-7 22-4 20-12 32-4h28v10H49ZM-140-24h35l15-4h9l22 4h40l-58 4h-63Z"/>
    <path fill="var(--wc-ranges)" d="M-150 0l34-19 45 38 42-27 23 18L49-42l9-6 52 49 46-27V57H-144Z"/>
    <path fill="#fff4ec" opacity=".59" d="M26-18l23-24 9-6 25 24-25-15 10 16-11-8-5 12-1-13Z"/>
    <path fill="var(--wc-depth)" opacity=".85" d="M-145-32l56 30 30 8 41 20L5 16l15 6 63-29 33 2 46-23V46H-144Z"/>
    <path fill="#ffe6ae" opacity=".52" d="M-70 47H60l-83 4h61l-14 3H4l18 4h-53l19-4h-39l45-4Z"/>
    <path fill="#101f38" d="M-145-3l54 26 31 6 50 19-57 17 82 22L-145 105ZM160 10l-24-8-34 8-18 16-36 8-28 12 41 5 8 9-66 10-30 11 24 15-98 4v72h270Z"/>
    <path fill="#101f38" d="M-110 32l6-61 8 53h-20l13-39 14 40ZM-99 38l10-44 11 44H-99ZM66 52l10-63 11 61h-18l8-38 13 35ZM94 41l12-75 15 74Z"/>
  </g>
  <circle r="133" stroke="#fae0a1" stroke-width="2" fill="none"/>
  <g text-anchor="middle" fill="#ffedc7" font-size="17" font-weight="700">${marks}</g>
  <g fill="none" transform="${rotation(now)}" stroke-linecap="round">
    <circle data-sweep r="194" pathLength="1440" stroke="#ffe0a4" stroke-width="7" transform="rotate(-90)"/>
    <circle data-extra r="137" pathLength="1440" stroke="#94ffe7" stroke-width="4" transform="rotate(-90)"/>
    <path d="M0-186l-6-9 6-9 6 9Z" fill="#96ffed" stroke="#07293e" stroke-width="2"/>
  </g>
  <g data-needle stroke-linejoin="round" pointer-events="visiblePainted">
    <path d="M0 29l-7-26 7-139 7 139Z" stroke="#142039" stroke-width="4" fill="#ffe3a1"/>
    <path d="M0 19V-114l4 116Z" fill="#99704b"/>
    <path d="M0-175l-13-20 13-19 13 19Z" stroke="#172945" stroke-width="3" fill="#ffe3a1"/>
    <circle cy="-195" r="5" fill="#4f472c"/>
  </g>
  <circle r="12" fill="#1b2942" stroke="#fadd95" stroke-width="3"/><circle r="5" fill="#ffeac3"/>
</svg>`
}

function showPassage(clock: Clock) {
  const readout = document.createElement('output')
  readout.id = 'clock-passage'
  readout.setAttribute('aria-live', 'off')
  document.body.append(readout)
  display = readout
  function show() {
    if (!clock.waiting || clock !== active) {
      readout.remove()
      display = undefined
      return
    }
    const label = clockText(clock.minute)
    if (readout.textContent !== label) readout.textContent = label
    frame = requestAnimationFrame(show)
  }
  show()
}

export const menuKey = (event: KeyboardEvent) =>
  !event.ctrlKey &&
  !event.metaKey &&
  !event.altKey &&
  (event.code === 'Backquote' || event.key === '~' || event.key === '`')

export function currentWorldTime() {
  return active ? clockText(active.minute) : undefined
}

export function openWorldClock(onCancel: () => void) {
  const clock = active
  if (!clock || panel || clock.waiting) return onCancel()
  const now = clock.minute
  let wait = 60
  window.dispatchEvent(new Event('blur'))
  document.exitPointerLock?.()
  const dialog = document.createElement('dialog')
  panel = dialog
  dialog.id = 'world-clock'
  dialog.setAttribute('aria-labelledby', 'wc-heading')
  dialog.innerHTML = `<button type="button" class="wc-close" aria-label="Cancel" title="Cancel (Esc)">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
    </button>
    <div class="wc-layout">
      <div class="wc-details">
        <h2 id="wc-heading">World Clock</h2>
        <div class="wc-divider"></div>
        <div class="wc-readings">
          <div><span>Current time</span><b>${clockText(now)}</b></div>
          <svg viewBox="0 0 42 20" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true"><path d="M0 10h40L30 2m10 8-10 8"/></svg>
          <div><span>Wait until</span><b data-time></b></div>
        </div>
        <p data-phase></p>
        <div class="wc-nudge">
          <button data-step="-15" aria-label="Subtract 15 minutes">−15 min</button>
          <button data-step="15" aria-label="Add 15 minutes">+15 min</button>
          <button data-step="1440" aria-label="Add one day">+1 day</button>
        </div>
      </div>
      <div class="wc-dial" tabindex="0" role="slider" aria-label="Wait until" aria-describedby="wc-tip" aria-valuemin="0" aria-valuemax="${maxWait}">${face(now)}</div>
      <div class="wc-controls">
        <button data-confirm><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5l10 7L3 19zm10 0 10 7-10 7z"/></svg>Wait <span data-duration></span></button>
        <p id="wc-tip">Drag the hand or use the arrow keys</p>
      </div>
    </div>`
  const get = <T extends Element = HTMLElement>(selector: string) =>
    dialog.querySelector<T>(selector)!
  const dial = get('.wc-dial')
  const confirm = get<HTMLButtonElement>('[data-confirm]')
  const steps = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[data-step]'))
  const hand = get('[data-needle]'),
    lamp = get('[data-lamp]')
  function update(minutes: number) {
    wait = Math.min(maxWait, Math.max(0, minutes))
    const end = now + wait
    const minute = end % dayMinutes
    const day = ['Today', 'Tomorrow', 'Day after tomorrow'][Math.floor(end / dayMinutes)]
    const h = minute / 60
    const phase = sunlight(h)
    const name = phase.name[0].toUpperCase() + phase.name.slice(1)
    get('[data-time]').textContent = clockText(minute)
    get('[data-phase]').textContent = day + ' · ' + name
    get('[data-duration]').textContent =
      (wait >= 60 ? Math.floor(wait / 60) + 'h ' : '') +
      (wait % 60 || !wait ? (wait % 60) + 'm' : '')
    dial.setAttribute('aria-valuenow', String(wait))
    dial.setAttribute('aria-valuetext', day + ' ' + clockText(minute))
    confirm.disabled = !wait
    for (const button of steps) {
      const by = Number(button.dataset.step)
      button.disabled = by < 0 ? !wait : by === dayMinutes ? wait + by > maxWait : wait === maxWait
    }
    hand.setAttribute('transform', rotation(minute))
    get('[data-sweep]').setAttribute('stroke-dasharray', Math.min(wait, dayMinutes) + ' 1441')
    get('[data-extra]').setAttribute('stroke-dasharray', Math.max(0, wait - dayMinutes) + ' 1441')
    const { night, glow, elevation } = phase
    const tone = (sky: string, warm: string, dark: string) =>
      `color-mix(in srgb, color-mix(in srgb, ${sky}, ${warm} ${glow * 100}%), ${dark} ${night * 100}%)`
    dial.style.setProperty('--wc-top', tone('#3985c6', '#685c9b', '#0d1938'))
    dial.style.setProperty('--wc-horizon', tone('#fdfbf2', '#ffc277', '#698dc9'))
    dial.style.setProperty('--wc-depth', tone('#3888a4', '#874569', '#16264a'))
    dial.style.setProperty('--wc-ranges', tone('#81aec9', '#ba736c', '#415884'))
    dial.style.setProperty('--wc-stars', String(night))
    const moon = night > 0.7
    lamp.setAttribute(
      'transform',
      `translate(${Math.sin(((h - 12) * Math.PI) / 12) * (moon ? -1 : 1) * 85} ${-Math.abs(elevation) * 68 - 14})`,
    )
    lamp.lastElementChild!.setAttribute('display', moon ? 'inline' : 'none')
    lamp.children[1].setAttribute('display', moon ? 'none' : 'inline')
  }
  function close(accept = false) {
    if (!dialog.open) return
    if (accept && !wait) return
    window.removeEventListener('keydown', key, true)
    dialog.close()
    dialog.remove()
    panel = undefined
    if (!accept) {
      onCancel()
      return
    }
    if (
      clock?.wait(
        wait,
        preferences.steady || matchMedia('(prefers-reduced-motion: reduce)').matches,
      )
    )
      showPassage(clock)
  }
  function key(e: KeyboardEvent) {
    e.stopImmediatePropagation()
    if (e.key === 'Tab') return
    if (e.key === 'Escape' || menuKey(e)) {
      e.preventDefault()
      if (!e.repeat) close()
      return
    }
    if (e.target instanceof HTMLButtonElement && ['Enter', ' '].includes(e.key)) return
    const offsets: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowUp: 15,
      ArrowDown: -15,
      PageUp: 60,
      PageDown: -60,
      Home: -wait,
      End: maxWait - wait,
    }
    if (e.key in offsets) {
      e.preventDefault()
      update(wait + offsets[e.key])
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (!e.repeat) close(true)
    }
  }
  let last: number | undefined
  function pick(e: PointerEvent, grip = false) {
    const box = dial.getBoundingClientRect()
    const x = e.clientX - box.left - box.width / 2,
      y = e.clientY - box.top - box.height / 2
    if (Math.hypot(x, y) < box.width * 0.08) {
      // There is no direction at the hub. Reacquire on the next valid point.
      last = undefined
      return
    }
    const angle = handMinute(x, y)
    // A grab anywhere on the painted hand starts relative motion. Tapping
    // an adjacent tick selects its minute even within a few pixels of it.
    if (!grip) {
      const next =
        last === undefined ? pickMinutes(now, wait, angle) : dragMinutes(wait, last, angle)
      if (next !== wait) update(next)
    }
    last = angle
  }
  dial.onpointerdown = (e) => {
    if (e.button !== 0 || !e.isPrimary) return
    e.preventDefault()
    dial.focus({ preventScroll: true })
    dial.setPointerCapture(e.pointerId)
    last = undefined
    pick(e, e.target instanceof Element && !!e.target.closest('[data-needle]'))
  }
  dial.onpointermove = (e) => {
    if (dial.hasPointerCapture(e.pointerId)) pick(e)
  }
  for (const button of steps) button.onclick = () => update(wait + Number(button.dataset.step))
  get('.wc-close').onclick = () => close()
  confirm.onclick = () => close(true)
  dialog.oncancel = (e) => {
    e.preventDefault()
    close()
  }
  dialog.onclose = () => window.removeEventListener('keydown', key, true)
  document.body.append(dialog)
  update(wait)
  dialog.showModal()
  dial.focus({ preventScroll: true })
  window.addEventListener('keydown', key, true)
}
