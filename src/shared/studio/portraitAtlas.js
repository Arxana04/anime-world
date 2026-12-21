// Morphora Studio • portraitAtlas.ts
import * as T from 'three'
// Atlas coordinates are in 1024-unit UV space. Painting the source UVs keeps
// markings bound to the same cheek vertices through sculpting and animation.
export function portraitAtlas(mat, c) {
  const source = mat.map
  if (!source?.image || typeof document === 'undefined') return
  const ref = (key) => c.slots.accessories.find((a) => a.assetId === 'cast_male_naruto_' + key)
  const lineFor = (left) =>
    c.slots.accessories.find(
      (a) => a.assetId === 'cast_male_itachi_' + (left ? 'leftLine' : 'rightLine'),
    )
  const black = c.slots.accessories.find((a) => a.assetId === 'cast_male_itachi_brows')
  const pirate = c.slots.eyes?.assetId === 'cast_male_luffy_eyes'
  const grin = c.slots.face?.assetId === 'cast_male_luffy_face'
  const neji = c.slots.eyes?.assetId === 'cast_male_neji_eyes'
  const ovalFace = c.slots.face?.assetId === 'cast_male_neji_face'
  const fine = c.slots.accessories.find((a) => a.assetId === 'cast_male_neji_brows')
  const expression = ovalFace ? (c.slots.face?.design?.pose ?? 0) : 0
  const pearl = c.slots.eyes?.assetId === 'cast_female_hinata_eyes'
  const soft = c.slots.face?.assetId === 'cast_female_hinata_face'
  const arch = c.slots.accessories.find((a) => a.assetId === 'cast_female_hinata_brows')
  const raven = c.slots.eyes?.assetId === 'cast_male_itachi_eyes'
  const oval = c.slots.face?.assetId === 'cast_male_itachi_face'
  const silver = c.slots.accessories.find((a) => a.assetId === 'cast_male_kakashi_brows')
  const marks = ref('whiskers'),
    brows = black ?? silver ?? ref('brows'),
    eyes = c.slots.eyes
  const narrow = eyes?.assetId === 'cast_male_kakashi_eyes' && c.sharedLook?.recipe !== 'kakashi@2'
  const adult =
    c.slots.face?.assetId === 'cast_male_kakashi_face' && c.sharedLook?.recipe !== 'kakashi@2'
  const sculpt = c.slots.face?.assetId === 'cast_male_naruto_face'
  const aperture =
    pirate || neji || pearl || raven || narrow || eyes?.assetId === 'cast_male_naruto_eyes'
  if (
    !grin &&
    !fine &&
    !ovalFace &&
    !soft &&
    !arch &&
    !oval &&
    !lineFor(true) &&
    !lineFor(false) &&
    !marks &&
    !brows &&
    !sculpt &&
    !aperture &&
    !adult
  )
    return
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const image = source.image
  ctx.drawImage(image, 0, 0, 1024, 1024)
  const skin = 'rgb(' + Array.from(ctx.getImageData(502, 78, 1, 1).data.slice(0, 3)).join(',') + ')'
  const focused = c.slots.face?.expression === 'focused'
  const path = (d, color, stroke = 0) => {
    const curve = new Path2D(d)
    if (stroke) {
      ctx.lineWidth = stroke
      ctx.strokeStyle = color
      ctx.stroke(curve)
    } else {
      ctx.fillStyle = color
      ctx.fill(curve)
    }
  }
  const second = c.sharedLook?.recipe === 'luffy@2'
  const pose = second ? Math.round((c.slots.face?.design?.pose ?? 0) * 7) : 0
  const stern = focused || pose >= 5
  if (grin && second) {
    ctx.fillStyle = skin
    ctx.fillRect(270, 461, 484, 340)
    path('M505 436 Q499 491 477 527 L520 554 L498 522 Z', '#ba7055')
    path('M488 533 Q497 529 504 539 M520 539 Q529 531 537 535', '#763e31', 4)
    path('M520 507 l-3 10 M530 510 l-3 8', '#8e4935', 2)
    const open = c.slots.face?.design?.open ?? 0
    if (pose === 1) {
      const smile = 'M285 605 Q512 653 739 605 Q705 765 512 765 Q319 765 285 605Z'
      path(smile, '#fffdf8')
      path(smile, '#502324', 8)
      path('M309 670 Q512 725 715 670', '#ba9184', 3)
      for (let x = 380; x <= 644; x += 66) path('M' + x + ' 642v29 M' + x + ' 715v26', '#e5c7bb', 2)
    } else if ((pose >= 2 && pose <= 4) || open > 0.03) {
      ctx.save()
      ctx.translate(512, 665)
      ctx.scale(pose === 3 ? 0.55 : 1, pose >= 2 && pose <= 4 ? 1 : open)
      const mouth =
        pose === 2
          ? 'M-218 -72 Q0 -28 218 -72 Q175 112 0 112 Q-175 112 -218 -72Z'
          : 'M-178 37 Q-149 -102 0 -98 Q149 -102 178 37 Q185 108 0 108 Q-185 108 -178 37Z'
      path(mouth, '#491823')
      path(mouth, '#3b1820', 10)
      ctx.clip(new Path2D(mouth))
      path('M-233 -113H233V-36 Q0 -9 -233 -36Z', '#fffaf1')
      path('M-175 126Q0 -15 175 126Z', '#e67569')
      path('M-194 63Q0 112 194 63V125H-194Z', '#fffaf1')
      ctx.restore()
    } else {
      path(
        pose === 5
          ? 'M342 679 Q512 683 682 655'
          : pose === 6
            ? 'M330 703 Q512 609 694 703'
            : stern
              ? 'M361 674 Q512 657 663 674'
              : 'M304 631 Q512 717 720 631',
        '#432021',
        8,
      )
      path('M453 719 Q512 727 571 719 Q512 745 453 719', '#bf7256')
    }
    const stitch = c.slots.accessories.find((item) => item.assetId === 'cast_male_luffy_leftLine')
    if (stitch) {
      ctx.save()
      ctx.translate(705, 492)
      ctx.scale(1 + 0.35 * (stitch.design?.length ?? 0), 1)
      path('M-78 -5 Q0 21 83 -23 M-35 -20 L-20 22 M32 -25 L54 10', stitch.tint ?? '#622322', 11)
      ctx.restore()
    }
  } else if (grin) {
    ctx.fillStyle = skin
    ctx.fillRect(270, 461, 484, 340)
    path('M509 470L493 530L522 539', '#ba6b50', 5)
    const smile = 'M295 616 Q512 680 729 616 Q654 754 512 755 Q370 754 295 616Z'
    path(smile, '#fff8ed')
    path(smile, '#46201d', 8)
    path('M332 667 Q512 713 692 667', '#b48375', 3)
    path('M631 477 Q704 512 781 466 M682 474l-6 30 M731 469l6 30', '#783827', 6)
  }
  if (ovalFace) {
    ctx.fillStyle = skin
    ctx.fillRect(378, 458, 268, 312)
    path('M476 538 Q512 546 548 538 L512 554Z', '#ce927c')
    path('M480 540 Q493 536 502 545 M522 545 Q531 536 544 540', '#925d50', 2.8)
    const corner = expression === 0.5 ? 696 : expression === 1 ? 680 : 686
    path(
      'M416 ' +
        corner +
        ' Q471 673 512 680 Q553 673 608 ' +
        corner +
        ' Q559 681 512 687 Q465 681 416 ' +
        corner,
      '#5c3430',
    )
    path('M468 709 Q512 717 556 709 Q512 735 468 709', '#d59984')
  }
  if (soft) {
    ctx.fillStyle = skin
    ctx.fillRect(382, 466, 260, 309)
    path('M506 465 Q475 527 491 540 L508 551 Q499 529 506 465', '#dfab96')
    path('M488 537 Q497 535 503 544 M522 544 Q527 537 535 538', '#925c50', 2.6)
    const y = focused ? 688 : 665
    path('M412 ' + y + ' Q510 700 612 ' + y + ' Q515 712 412 ' + y, '#643d39')
    path('M475 717 Q512 724 549 717 Q512 735 475 717', '#ce8875')
  }
  if (oval) {
    ctx.fillStyle = skin
    ctx.fillRect(426, 460, 172, 310)
    path('M467 536Q510 552 557 536L513 557Z', '#ce917b')
    path('M473 540 Q484 534 496 544 M528 544 Q541 534 551 540', '#834b3d', 3)
    path('M403 687Q482 670 512 679Q544 670 621 687Q554 679 512 684Q471 679 403 687', '#532f2a')
    path('M466 710Q511 716 558 710Q515 731 466 710', '#b9755e')
  }
  if (adult) {
    ctx.fillStyle = skin
    ctx.fillRect(426, 460, 172, 310)
    path('M489 543Q513 539 534 543L513 559Z', '#d6947f')
    path('M504 476Q489 516 499 532 M493 541Q498 537 503 543 M520 543Q526 537 531 540', '#986659', 3)
    path('M428 691Q489 682 512 687Q568 684 596 691Q514 695 428 691', '#623d37')
    path('M476 719Q512 727 546 719Q514 735 476 719', '#c5806d')
  }
  if (sculpt) {
    ctx.fillStyle = skin
    ctx.fillRect(429, 463, 166, 312)
    path('M488 543 Q510 536 535 543 L513 563Z', '#d38e76')
    path(
      'M504 482 Q493 498 501 517 Q500 497 504 482 M490 539 Q500 534 504 544 M519 543 Q526 536 533 539',
      '#945442',
    )
    const y = focused ? 689 : 669
    path(
      'M406 ' + y + ' Q470 692 512 690 Q563 692 618 ' + y + ' Q555 700 512 699 Q460 700 406 ' + y,
      '#6d3d36',
    )
    path('M478 722 Q512 731 546 722 Q514 738 478 722', '#ce8670')
  }
  for (const mirror of [false, true]) {
    ctx.save()
    if (mirror) {
      ctx.translate(1024, 0)
      ctx.scale(-1, 1)
    }
    ctx.fillStyle = skin
    if (fine) {
      ctx.fillRect(144, 148, 330, 119)
      const y = 251 + 15 * (fine.design?.angle ?? 0) + (focused || expression > 0 ? 17 : 0)
      path(
        'M192 187 Q312 183 416 ' + (y - 20) + ' L450 ' + y + ' Q312 191 192 196Z',
        fine.tint ?? '#392723',
      )
    }
    if (arch) {
      ctx.fillRect(140, 143, 338, 115)
      path(
        focused
          ? 'M173 220Q306 171 439 251Q295 191 173 220'
          : 'M169 238 Q334 145 435 218 L403 206 Q317 179 169 238',
        arch.tint ?? '#2b222e',
      )
    }
    if (raven) ctx.fillRect(142, 277, 326, 194)
    if (brows) {
      ctx.fillRect(151, 168, 323, 108)
      const y = focused ? 287 : 256
      const d =
        'M184 218 Q279 183 408 ' +
        (y - 31) +
        ' L458 ' +
        y +
        ' Q451 ' +
        (y + 8) +
        ' 414 ' +
        (y - 6) +
        ' Q263 198 184 224Z'
      if (black) {
        path(
          'M193 209 Q293 198 427 256 L453 279 L420 266 Q283 216 193 218',
          black.tint ?? '#25202a',
        )
      } else if (silver) {
        const curve =
          'M184 239 Q306 190 441 ' +
          (focused ? 277 : 249) +
          ' L444 ' +
          (focused ? 288 : 262) +
          ' Q304 212 184 239Z'
        path(curve, silver.tint ?? '#958e99')
        path(curve, '#574d57', 2)
      } else {
        path(d, brows.tint ?? '#bd8429')
        path(d, '#734b2c', 3)
      }
    }
    const line = lineFor(mirror)
    if (line) {
      const v = (k) => line.design?.[k] ?? 0
      ctx.save()
      ctx.translate(20 * v('position'), 0)
      ctx.globalAlpha = 0.72 + 0.28 * v('intensity')
      const bend = 450 + 30 * v('curve'),
        end = 567 + 60 * v('length')
      path(
        'M464 353 Q484 382 464 409 Q' +
          bend +
          ' 432 363 ' +
          end +
          ' Q' +
          (bend - 10) +
          ' 432 457 406 Q476 383 464 353',
        line.tint ?? '#855344',
      )
      ctx.restore()
    }
    if (marks) {
      const v = (k) => marks.design?.[k] ?? 0
      ctx.fillStyle = skin
      ctx.fillRect(195, 426, 73, 33)
      for (let i = 0; i < 3; i++) {
        const y = 476 + i * (58 + 13 * v('spacing')),
          tip = y + (i * 36 - 4) + v('angle') * 20
        const end = 197 + i * 12 - 26 * v('length'),
          w = 7 + 3 * v('width')
        path(
          'M351 ' +
            y +
            ' Q268 ' +
            (y - 4) +
            ' ' +
            end +
            ' ' +
            tip +
            ' Q261 ' +
            (y + w + 2) +
            ' 351 ' +
            y,
          marks.tint ?? '#784533',
        )
      }
    }
    ctx.restore()
  }
  const texture = source.clone()
  texture.source = new T.Source(canvas)
  texture.needsUpdate = true
  mat.map = texture
  // Keep the resting expression intact when speech ends.
  let lips
  let last = ''
  const paint = (left, right) => {
    const state = [left, right, eyes?.open || 0, eyes?.power || 0].join(':')
    if (!eyes || !aperture || state === last) return
    last = state
    if (lips) ctx.putImageData(lips, 380, 630)
    if (eyes.open && !narrow) {
      lips ??= ctx.getImageData(380, 630, 264, 128)
      ctx.fillStyle = skin
      ctx.fillRect(385, 647, 254, 96)
      ctx.fillStyle = '#632739'
      ctx.beginPath()
      ctx.ellipse(512, 686, 91 - 23 * eyes.open, 4 + 41 * eyes.open, 0, 0, Math.PI * 2)
      ctx.fill()
    }
    const d = (k) => (k === 'iris' && eyes.power ? 1 : (eyes?.design?.[k] ?? 0))
    for (const mirror of [false, true]) {
      const blink =
        pirate && second
          ? Math.max(
              mirror ? left : right,
              d(mirror ? 'closeLeft' : 'closeRight'),
              pose === 1 || pose === 2 ? 1 : 0,
            )
          : neji
            ? Math.max(mirror ? left : right, d(mirror ? 'closeLeft' : 'closeRight'))
            : mirror
              ? left
              : right
      ctx.save()
      if (mirror) {
        ctx.translate(1024, 0)
        ctx.scale(-1, 1)
      }
      ctx.fillStyle = skin
      ctx.fillRect(158, 280, lineFor(mirror) ? 299 : 306, 146)
      if (pirate && second) {
        ctx.fillStyle = skin
        ctx.fillRect(142, 153, 333, 310)
        path(
          pose === 1 || pose === 2
            ? 'M174 203Q315 137 441 233Q307 155 174 203'
            : pose === 3
              ? 'M164 209Q280 120 459 207Q280 145 164 209'
              : stern
                ? 'M166 194 Q324 209 458 289 L445 300 Q343 236 166 194'
                : 'M161 172 Q306 203 459 263 L448 273 Q302 211 161 172',
          '#241720',
        )
        ctx.translate(320, 349)
        ctx.scale(eyes.eyeWidth ?? 1, eyes.eyeHeight ?? 1)
        // Both lids meet on the same curve. The iris retains its diameter
        // while the opening clips it, even during independent winks.
        const top = [],
          base = []
        for (let i = 0; i <= 64; i++) {
          const u = i / 32 - 1,
            x = 114 * u,
            arch = Math.pow(1 - u * u, 0.62)
          const close = (pose === 1 || pose === 2 ? -52 : 29) * (1 - u * u) + 6 * u
          top.push([
            x,
            T.MathUtils.lerp(
              6 * u -
                ((pose === 6 ? 43 : stern ? 60 : 99) + d('upper') * 16) * arch * (1 - 0.08 * u),
              close,
              blink,
            ),
          ])
          base.push([x, T.MathUtils.lerp(6 * u + (94 + d('lower') * 14) * arch, close, blink)])
        }
        const trace = (rows) => rows.map(([x, y]) => x + ' ' + y).join(' L')
        if (blink < 0.995) {
          const mask = new Path2D('M' + trace(top) + ' L' + trace(base.slice().reverse()) + 'Z')
          ctx.save()
          ctx.clip(mask)
          const white = ctx.createLinearGradient(0, -95, 0, 90)
          white.addColorStop(0, '#c3adbd')
          white.addColorStop(0.27, '#f9edee')
          white.addColorStop(1, '#fff7f4')
          ctx.fillStyle = white
          ctx.fillRect(-116, -110, 232, 220)
          ctx.beginPath()
          ctx.arc(
            10 + (mirror ? -1 : 1) * (d('gaze') * 50 + d(mirror ? 'left' : 'right') * 25),
            -5 + d('vertical') * 35,
            (pose === 3 ? 22 : pose === 6 ? 25 : 34) + 9 * d('radius'),
            0,
            Math.PI * 2,
          )
          ctx.fillStyle = eyes.tint ?? '#15101a'
          ctx.fill()
          ctx.restore()
          path('M' + trace(base.slice(3, -3)), '#26161e', 4.2)
        }
        const lash = top.map(([x, y], i) => [
          x,
          y - (11 + 4 * d('stroke')) * Math.sin((Math.PI * i) / 64) ** 0.55,
        ])
        path('M' + trace(top) + ' L' + trace(lash.reverse()) + 'Z', '#1a111a')
        ctx.restore()
        continue
      }
      if (pirate) {
        ctx.fillStyle = skin
        ctx.fillRect(147, 175, 324, 285)
        path('M174 195 Q302 201 434 273 Q291 223 174 211Z', '#241a1b')
        ctx.translate(327, 350)
        ctx.scale(eyes.eyeWidth ?? 1, (eyes.eyeHeight ?? 1) * (1 - blink))
        if (blink > 0.97) {
          ctx.restore()
          path(mirror ? 'M585 350Q690 390 810 350' : 'M214 350Q334 390 439 350', '#331b1b', 7)
          continue
        }
        ctx.beginPath()
        ctx.ellipse(0, 0, 109, 91, 0, 0, Math.PI * 2)
        ctx.fillStyle = '#fffaf5'
        ctx.fill()
        ctx.strokeStyle = '#261921'
        ctx.lineWidth = 6
        ctx.stroke()
        ctx.clip()
        ctx.beginPath()
        ctx.arc(
          7 + (mirror ? -1 : 1) * d('gaze') * 50,
          d('vertical') * 35,
          34 + 9 * d('radius'),
          0,
          Math.PI * 2,
        )
        ctx.fillStyle = '#16121b'
        ctx.fill()
        ctx.restore()
        continue
      }
      if (neji) {
        ctx.fillRect(142, 267, 325, 191)
        const width = 119 * (eyes.eyeWidth ?? 1)
        const h = (eyes.eyeHeight ?? 1) * (focused ? 0.84 : expression === 1 ? 0.91 : 1)
        const gaze = d('gaze') + d(mirror ? 'left' : 'right') * 0.46
        ctx.save()
        ctx.translate(331, 353)
        ctx.scale(width / 112, 1)
        if (d('iris') > 0.5) {
          ctx.save()
          ctx.globalAlpha = 0.75 * (eyes.design?.veins ?? 1)
          path(
            'M-103 5 L-127 20 -145 17 -164 39 -180 42 M-123 18 L-129 43 -153 55 -151 75 M-91 26 L-104 48 -118 51 -129 79 -153 96 M-117 52 L-107 77 -118 95',
            '#a97670',
            2.8,
          )
          ctx.restore()
        }
        const top = new Path2D(),
          lower = new Path2D(),
          opening = new Path2D()
        for (let i = 0; i <= 64; i++) {
          const u = i / 32 - 1,
            k = 1 - u * u,
            x = u * 112
          const closed = 12 * u + 27 * k
          const y = T.MathUtils.lerp(
            22 * u - h * (49 + 12 * d('upper')) * Math.pow(k, 0.72) * (1 + 0.45 * u),
            closed,
            blink,
          )
          for (const p of [top, opening]) i ? p.lineTo(x, y) : p.moveTo(x, y)
        }
        for (let i = 64; i >= 0; i--) {
          const u = i / 32 - 1,
            k = 1 - u * u,
            x = u * 112
          const y = T.MathUtils.lerp(
            22 * u + h * (47 + 10 * d('lower')) * Math.pow(k, 0.77) * (1 - 0.55 * u),
            12 * u + 27 * k,
            blink,
          )
          opening.lineTo(x, y)
          i === 64 ? lower.moveTo(x, y) : lower.lineTo(x, y)
        }
        if (blink < 0.999) {
          ctx.save()
          ctx.clip(opening)
          ctx.fillStyle = '#fff9f5'
          ctx.fill(opening)
          ctx.translate(4 + (mirror ? -1 : 1) * gaze * 42, 27 * d('vertical'))
          const r = 61 + 11 * d('radius')
          ctx.beginPath()
          ctx.arc(0, 0, r, 0, Math.PI * 2)
          ctx.fillStyle = eyes.tint ?? '#D6D1E8'
          ctx.fill()
          ctx.strokeStyle = '#524055'
          ctx.lineWidth = 4
          ctx.stroke()
          ctx.clip()
          path('M-74 -70H74V-7Q0 -49 -74 -7Z', '#58415f45')
          ctx.beginPath()
          ctx.arc(mirror ? 20 : -20, -16, 4, 0, Math.PI * 2)
          ctx.fillStyle = '#fff9'
          ctx.fill()
          ctx.restore()
          ctx.strokeStyle = '#422e35'
          ctx.lineWidth = 3
          ctx.stroke(lower)
        }
        ctx.strokeStyle = '#21171c'
        ctx.lineWidth = 9 + 3 * d('stroke')
        ctx.stroke(top)
        ctx.restore()
        ctx.restore()
        continue
      }
      if (pearl) {
        ctx.fillRect(143, 258, 338, 205)
        path('M219 312 Q326 253 422 322', '#674a4d', 3)
        if (d('iris') > 0.5) {
          path(
            'M222 350 L197 339 179 350 148 317 M195 339 L187 309 163 294 M223 390 L203 395 190 418 156 426 M191 418 L186 442 171 453',
            '#b08790',
            3,
          )
        }
      }
      if (raven) {
        path('M210 303 Q344 266 438 343', '#794437', 3)
        path('M212 384 L193 394 L216 374 M226 392 L209 401 L231 386', '#30202a')
      }
      if (narrow) {
        ctx.fillRect(168, 421, 270, 44)
        path('M222 312 Q351 231 432 318', '#674239', 4)
        path('M386 422 Q432 400 454 394 Q439 414 386 422', '#b67863')
      }
      const x = 331,
        half = (raven ? 116 : narrow ? 120 : 114) * (eyes.eyeWidth ?? 1),
        h = eyes.eyeHeight ?? 1
      // A shallow, flatter upper arch leaves the iris tucked under the lid.
      const lidLine = (u) =>
        pearl ? 351 + 12 * u : raven ? 354 + 16 * u : 354 + (narrow ? 8 : 5) * u
      const top = new Path2D(),
        opening = new Path2D(),
        lower = new Path2D()
      for (let i = 0; i <= 64; i++) {
        const t = i / 64,
          u = 2 * t - 1,
          a = Math.pow(1 - u * u, 0.68),
          px = x + half * u
        const line = lidLine(u),
          seam = line + 31 * a
        const py = pearl
          ? T.MathUtils.lerp(
              line - Math.pow(a, 0.76) * h * ((focused ? 37 : 46) + 14 * d('upper')),
              seam,
              blink,
            )
          : raven
            ? T.MathUtils.lerp(
                line - a * h * ((focused ? 36 : 44) + 14 * d('upper')) * (1 + 0.38 * u),
                seam,
                blink,
              )
            : T.MathUtils.lerp(
                line -
                  (narrow ? 1 - u ** 4 : a) *
                    h *
                    ((narrow ? (focused ? 22 : 29) : focused ? 52 : 58) + d('upper') * 14),
                seam,
                blink,
              )
        if (i === 0) {
          top.moveTo(px, py)
          opening.moveTo(px, py)
        } else {
          top.lineTo(px, py)
          opening.lineTo(px, py)
        }
      }
      for (let i = 64; i >= 0; i--) {
        const t = i / 64,
          u = t * 2 - 1,
          a = 1 - u * u,
          px = x + half * u,
          line = lidLine(u)
        const py = pearl
          ? T.MathUtils.lerp(
              line + Math.pow(a, 0.59) * h * (48 + 13 * d('lower')) * (1 - 0.44 * u),
              line + 31 * Math.pow(a, 0.68),
              blink,
            )
          : raven
            ? T.MathUtils.lerp(
                line + Math.pow(a, 0.68) * h * (36 + 12 * d('lower')) * (1 - 0.53 * u),
                line + 31 * Math.pow(a, 0.68),
                blink,
              )
            : T.MathUtils.lerp(
                line +
                  (narrow ? Math.pow(a, 0.7) * (1 - 0.19 * u) : a) *
                    h *
                    ((narrow ? 69 : 61) + 13 * d('lower')),
                line + 31 * Math.pow(a, 0.68),
                blink,
              )
        opening.lineTo(px, py)
        if (i === (narrow ? 60 : 55)) lower.moveTo(px, py)
        else if (i < (narrow ? 60 : 55)) lower.lineTo(px, py)
      }
      opening.closePath()
      if (blink < 0.999) {
        ctx.save()
        ctx.clip(opening)
        ctx.fillStyle = narrow ? '#f6f9f8' : '#fffbf5'
        ctx.fill(opening)
        const gaze = d('gaze') + d(mirror ? 'left' : 'right') * 0.45
        ctx.translate(
          (raven ? 330 : 337) + (mirror ? -1 : 1) * gaze * 40,
          (raven ? 344 : narrow ? 350 : 355) + 29 * d('vertical'),
        )
        const r = (pearl ? 48 : raven ? 47 : narrow ? 41 : 54) + 10 * d('radius')
        ctx.scale(r / 54, (r / 54) * 1.09)
        const disk = (x, y, r, col) => {
          ctx.fillStyle = col
          ctx.beginPath()
          ctx.arc(x, y, r, 0, 2 * Math.PI)
          ctx.fill()
        }
        if (pearl) {
          disk(0, 0, 55, '#53465e')
          disk(0, 0, 51, eyes.tint ?? '#d5c8e6')
          path('M-51 0 A51 51 0 0 1 51 0 Q0 -51 -51 0', '#a98cad99')
          disk(0, 0, (d('iris') > 0.5 ? 10 : 6) + 4 * d('pupil'), '#b2a1c6')
          disk(mirror ? 18 : -18, -18, 5, '#f6effc')
        } else if (raven) {
          const mode = d('iris')
          disk(0, 0, 54, '#1a101a')
          disk(0, 0, 48, mode < -0.5 ? '#413540' : (eyes.tint ?? '#b32a32'))
          if (mode >= -0.5) {
            ctx.strokeStyle = '#601421'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.arc(0, 0, 31, 0, 2 * Math.PI)
            ctx.stroke()
            for (let j = 0; j < 3; j++) {
              if (mode > 0.5)
                path('M-8 -6 Q-13 -36 25 -47 C5 -34 8 -10 18 4 Q8 20 -8 -6Z', '#170f19')
              else {
                disk(0, -31, 6, '#210f18')
                path('M0 -37 Q15 -38 15 -25 Q10 -32 2 -26Z', '#210f18')
              }
              ctx.rotate((2 * Math.PI) / 3)
            }
          }
          disk(0, 0, 13 + 6 * d('pupil'), '#160f16')
          disk(mirror ? 24 : -24, -16, 3, '#ffdbd5')
        } else if (narrow) {
          const marked = (mirror || eyes.power) && eyes.leftIris === 'sharingan'
          disk(0, 0, 54, '#171420')
          disk(0, 0, 47, marked ? '#bb2332' : (eyes.tint ?? '#69333d'))
          if (marked) {
            ctx.strokeStyle = '#42131c'
            ctx.lineWidth = 2
            ctx.beginPath()
            ctx.arc(0, 0, 31, 0, 2 * Math.PI)
            ctx.stroke()
            for (let i = 0; i < 3; i++) {
              disk(0, -31, 7, '#1b1219')
              path('M0 -38Q18 -39 17 -25Q13 -32 1 -25Z', '#1b1219')
              ctx.rotate((Math.PI * 2) / 3)
            }
          }
          if (!marked) path('M-47 0 A47 47 0 0 1 47 0 Q0 -12 -47 0', '#260f1e99')
          disk(0, 0, 20 + 7 * d('pupil'), '#130e16')
          disk(mirror ? 34 : -34, -2, 6, '#fffaf6')
        } else {
          disk(0, 0, 54, '#142339')
          disk(0, 0, 46, eyes.tint ?? '#4983B9')
          path('M-46 0 A46 46 0 0 1 46 0 Q0 -25 -46 0', '#18294790')
          path('M-39 15 Q0 44 39 15 Q0 70 -39 15', '#93caef99')
          disk(0, 0, 14 + d('pupil') * 6, '#12223b')
          disk(mirror ? 19 : -19, -19, 7, '#ffffff')
        }
        ctx.restore()
        ctx.strokeStyle = pearl ? '#372737' : raven ? '#28131c' : narrow ? '#33252a' : '#523429'
        ctx.lineWidth = raven ? 4.5 : narrow ? 4 : 2.6
        ctx.stroke(lower)
      }
      if (pearl) {
        ctx.save()
        ctx.translate(x - half, 339)
        ctx.scale(half / 114, (1 - blink) * h * 0.73)
        path('M-28 -23 Q-8 -14 17 -31 L4 -39 Q33 -27 62 -45 L11 6 L20 42 Z', '#251c29')
        path('M19 77 Q25 66 34 70 M39 82 Q44 72 51 76', '#352331', 3)
        ctx.restore()
      }
      ctx.strokeStyle = narrow ? '#100d14' : '#211b22'
      ctx.lineWidth =
        (blink > 0.95 ? 5 : pearl ? 13 : raven ? 12 : narrow ? 14 : 9) + 3 * d('stroke')
      ctx.stroke(top)
      ctx.restore()
    }
    texture.needsUpdate = true
  }
  paint(0, 0)
  return {
    paint,
    aperture,
    release() {
      mat.map = source
      texture.dispose()
    },
  }
}
