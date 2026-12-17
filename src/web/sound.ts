// Delay and duration in ms, frequency sweep in Hz, peak gain, optional timbre.
type Tone = readonly [number, number, number, number, number, ('sine' | 'triangle')?]
const score = {
  select: [[0, 60, 554, 660, .055]],
  confirm: [[0, 80, 440, 440, .065], [46, 115, 660, 660, .055]],
  cancel: [[0, 95, 392, 247, .055, 'triangle']],
  ready: [
    [0, 180, 147, 147, .09, 'triangle'], [0, 90, 440, 440, .05],
    [72, 220, 587, 587, .075], [76, 145, 1176, 1174, .016],
  ],
  move: [
    [0, 100, 235, 124, .085, 'triangle'], [10, 160, 290, 390, .046],
    [23, 140, 294, 395, .037],
  ],
  fire: [[0, 105, 1540, 260, .065, 'triangle'], [9, 130, 940, 175, .058]],
  hit: [[0, 42, 680, 180, .07, 'triangle'], [0, 170, 212, 65, .14, 'triangle']],
  shield: [
    [0, 170, 238, 440, .06], [30, 250, 660, 660, .06],
    [36, 230, 664, 664, .035], [42, 160, 990, 990, .017],
  ],
  low: [[0, 85, 494, 494, .06, 'triangle'], [110, 110, 466, 466, .06, 'triangle']],
  win: [
    [0, 390, 294, 294, .08, 'triangle'], [90, 330, 370, 370, .075],
    [180, 360, 440, 440, .07], [290, 560, 587, 587, .075],
  ],
  loss: [
    [0, 250, 349, 349, .07], [125, 270, 294, 294, .075],
    [260, 440, 220, 216, .08, 'triangle'], [260, 510, 147, 143, .075],
  ],
  draw: [[0, 360, 294, 294, .075], [115, 370, 440, 440, .065], [230, 420, 294, 294, .06]],
} as const satisfies Record<string, readonly Tone[]>

type Cue = keyof typeof score

export class SoundFX {
  private context?: AudioContext
  private output: GainNode | undefined
  private enabled = true
  private last = new Map<Cue, number>()
  private gestureTime = 0

  // Call synchronously inside a user gesture, including after app interruptions.
  unlock(): void {
    try {
      if (!this.context || this.context.state === 'closed') {
        const Audio = globalThis.AudioContext
          ?? (globalThis as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        if (!Audio) return
        this.context = new Audio()
        this.output = undefined
        this.last.clear()
      }
      const ctx = this.context
      if (ctx.state === 'running') return
      this.gestureTime = performance.now()
      void ctx.resume().catch(() => {})
      // Prime the device with one silent frame on iOS.
      const silent = ctx.createBufferSource()
      silent.buffer = ctx.createBuffer(1, 1, ctx.sampleRate)
      silent.connect(ctx.destination)
      silent.start()
    } catch { /* Audio is optional. The next gesture can retry. */ }
  }

  setEnabled(value: boolean): void {
    this.enabled = value
    if (value || !this.output) return
    const bus = this.output
    this.output = undefined
    this.last.clear()
    // A fresh bus on re-enable prevents scheduled notes from coming back.
    if (bus.context.state !== 'running') {
      bus.disconnect()
      return
    }
    const now = bus.context.currentTime
    bus.gain.setValueAtTime(bus.gain.value, now)
    bus.gain.linearRampToValueAtTime(0, now + .004)
  }

  play(cue: Cue): void {
    const ctx = this.context
    if (!this.enabled || !ctx || ctx.state === 'closed') return
    if (ctx.state !== 'running' && performance.now() - this.gestureTime > 150) return
    const now = ctx.currentTime
    // Simultaneous moves and impacts share one cue, regardless of unit count.
    const spacing = cue === 'win' || cue === 'loss' || cue === 'draw' ? .5 : .055
    if (now - (this.last.get(cue) ?? -1) < spacing) return
    this.last.set(cue, now)
    try {
      if (!this.output) {
        const bus = ctx.createGain()
        bus.gain.value = .55
        bus.connect(ctx.destination)
        this.output = bus
      }
      const tones: readonly Tone[] = score[cue]
      for (const [delay, length, from, to, peak, wave = 'sine'] of tones) {
        const start = now + delay / 1000
        const end = start + length / 1000
        const voice = ctx.createOscillator()
        const env = ctx.createGain()
        voice.type = wave
        voice.frequency.setValueAtTime(from, start)
        voice.frequency.exponentialRampToValueAtTime(to, start + (end - start) * .45)
        env.gain.setValueAtTime(0, start)
        env.gain.linearRampToValueAtTime(peak, start + .005)
        env.gain.exponentialRampToValueAtTime(.0001, end - .003)
        env.gain.linearRampToValueAtTime(0, end)
        voice.connect(env)
        env.connect(this.output)
        voice.start(start)
        voice.stop(end)
      }
    } catch { /* Keep the game playable if the audio device disappears. */ }
  }
}
