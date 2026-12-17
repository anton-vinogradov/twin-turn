import { orderIssue } from '../battle/orders.ts'
import { resolveTurn } from '../battle/resolve.ts'
import type { BattleSnapshot, LockedPlan, Order, Outcome, TurnResult } from '../battle/types.ts'
import { planBot } from '../bot/planner.ts'
import { createSkirmish, planningMs, skirmishRules as rules } from '../scenarios/skirmish.ts'

type Phase = 'planning' | 'resolving' | 'finished'

// North commits before the player can edit orders. Drafts and the clock stay outside the bot.
export class MatchSession {
  #state = createSkirmish()
  #north = planBot(this.#state, 'north', rules)
  #south = new Map<string, Order>()
  #outcome: Outcome = { kind: 'continue' }
  #phase: Phase = 'planning'
  #remainingMs = planningMs

  get state(): BattleSnapshot { return this.#state }
  get orders(): readonly Order[] { return [...this.#south.values()] }
  get outcome(): Outcome { return this.#outcome }
  get phase(): Phase { return this.#phase }
  get remainingMs(): number { return this.#remainingMs }

  assign(order: Order): boolean {
    if (this.#phase !== 'planning' || orderIssue(this.#state, rules, 'south', order)) return false
    // Keep the confirmed path even if the player edits the same draft again.
    const confirmed = order.kind === 'move'
      ? { ...order, path: Object.freeze([...order.path]) }
      : { ...order }
    this.#south.set(order.unitId, Object.freeze(confirmed))
    return true
  }

  cancel(unitId: string): boolean {
    return this.#phase === 'planning' && this.#south.delete(unitId)
  }

  ready(): TurnResult | null {
    if (this.#phase !== 'planning') return null
    const south: LockedPlan = {
      side: 'south', turn: this.#state.completedTurns + 1, orders: this.orders,
    }
    const result = resolveTurn(this.#state, [south, this.#north], rules)
    this.#state = result.state
    this.#outcome = result.outcome
    this.#phase = 'resolving'
    return result
  }

  elapse(ms: number): TurnResult | null {
    if (this.#phase !== 'planning' || !Number.isFinite(ms) || ms <= 0) return null
    this.#remainingMs = Math.max(0, this.#remainingMs - ms)
    return this.#remainingMs === 0 ? this.ready() : null
  }

  // The result is already available. Animation time never counts against the next plan.
  finishResolution(): void {
    if (this.#phase !== 'resolving') return
    this.#south.clear()
    if (this.#outcome.kind !== 'continue') {
      this.#phase = 'finished'
      return
    }
    this.#north = planBot(this.#state, 'north', rules)
    this.#remainingMs = planningMs
    this.#phase = 'planning'
  }
}
