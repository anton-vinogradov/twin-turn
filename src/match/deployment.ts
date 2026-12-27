import { createSkirmish, skirmishRules, type Layout } from '../scenarios/skirmish.ts'
import { MatchSession } from './session.ts'
import { initialView, type PlayerView } from './vision.ts'

export type { Layout }

// A repeatable comparison across games. The bot never sees the player's choice.
const rotation: readonly Layout[] = ['tight', 'wide', 'wide', 'tight']

export function botLayout(index: number): Layout {
  if (!Number.isSafeInteger(index) || index < 0) throw new RangeError('Invalid deployment index')
  return rotation[index % rotation.length]!
}

export class Deployment {
  readonly #north: Layout
  #south: Layout = 'wide'
  #session?: MatchSession

  constructor(north: Layout) {
    this.#north = north
  }

  get layout(): Layout { return this.#south }

  select(layout: Layout): void {
    if (!this.#session) this.#south = layout
  }

  get state(): PlayerView {
    // Exclude the opposing squad even if sight range changes in a future trial.
    const draft = createSkirmish({ south: this.#south })
    const pieces = draft.pieces.filter(p => p.side === 'south' || p.kind === 'hq')
    return initialView({ ...draft, pieces }, 'south', skirmishRules.board)
  }

  lock(): MatchSession {
    if (!this.#session) {
      const start = createSkirmish({ north: this.#north, south: this.#south })
      this.#session = new MatchSession('fog', start)
    }
    return this.#session
  }
}
