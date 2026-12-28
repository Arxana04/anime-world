// Session-local until the campaign has unlocked the sixth ring.
export function investigation() {
  let stage = 0
  return {
    get stage() {
      return stage
    },
    visit(id) {
      if (id === 'bell') {
        if (!stage) return 'A knotted ribbon hangs here. Ask the elder in front of the farmhouse.'
        if (stage === 1) stage = 2
        return stage === 2
          ? 'The ribbon slips free. Return to the elder with the news.'
          : 'The bell sounds across the hollow.'
      }
      if (id !== 'elder') return
      if (stage === 0) stage = 1
      if (stage === 1)
        return 'Our bell fell silent. Follow the east wall of this house to the bell behind it.'
      if (stage === 2) {
        stage = 3
        return 'I heard it! The path to Tokyo High leads north from the bell.'
      }
      return 'The sound reaches us again. Safe travels.'
    },
  }
}
