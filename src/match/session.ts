import { orderIssue } from '../battle/orders.ts'
import { resolveTurn } from '../battle/resolve.ts'
import type { BattleSnapshot, LockedPlan, Order, Outcome, Side, TurnResult } from '../battle/types.ts'
import { planBot } from '../bot/planner.ts'
import { createSkirmish, planningMs, skirmishRules as rules } from '../scenarios/skirmish.ts'
import { observeTurn, initialView, type PlayerTurn, type PlayerView } from './vision.ts'

type Phase = 'planning' | 'resolving' | 'finished'
export type MatchMode = 'open' | 'fog'
export type ScanStatus = 'off' | 'available' | 'queued' | 'spent'

// North commits before the player can edit orders. Drafts and the clock stay outside the bot.
export class MatchSession {
  readonly mode: MatchMode
  #battle: BattleSnapshot
  #views: Record<Side, PlayerView>
  #scans: Record<Side, ScanStatus>
  #north: LockedPlan
  #south = new Map<string, Order>()
  #outcome: Outcome = { kind: 'continue' }
  #phase: Phase = 'planning'
  #remainingMs = planningMs

  constructor(mode: MatchMode = 'open', start = createSkirmish()) {
    this.mode = mode
    this.#battle = start
    this.#views = mode === 'fog' ? {
      south: initialView(this.#battle, 'south', rules.board),
      north: initialView(this.#battle, 'north', rules.board),
    } : { south: this.#battle, north: this.#battle }
    const scan = mode === 'fog' ? 'available' : 'off'
    this.#scans = { south: scan, north: scan }
    this.#north = this.#planNorth()
  }

  get state(): PlayerView { return this.#views.south }
  get orders(): readonly Order[] { return [...this.#south.values()] }
  get outcome(): Outcome { return this.#outcome }
  get phase(): Phase { return this.#phase }
  get remainingMs(): number { return this.#remainingMs }
  get scanStatus(): ScanStatus { return this.#scans.south }

  toggleScan(): boolean {
    if (this.#phase !== 'planning' || this.scanStatus === 'off' || this.scanStatus === 'spent') return false
    this.#scans.south = this.scanStatus === 'queued' ? 'available' : 'queued'
    return true
  }

  #planNorth(): LockedPlan {
    const view = this.#views.north
    if (this.#scans.north === 'available' && !view.pieces.some(p => p.side === 'south' && p.kind === 'unit')) {
      this.#scans.north = 'queued'
    }
    return planBot(view, 'north', rules)
  }

  assign(order: Order): boolean {
    if (this.#phase !== 'planning' || orderIssue(this.state, rules, 'south', order)) return false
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

  #observe(side: Side, result: TurnResult): PlayerTurn {
    if (this.mode === 'open') return result
    const scan = this.#scans[side] === 'queued'
    const turn = observeTurn(this.#battle, result, side, rules.board, this.#views[side], scan)
    if (scan) this.#scans[side] = 'spent'
    return turn
  }

  ready(): PlayerTurn | null {
    if (this.#phase !== 'planning') return null
    const south: LockedPlan = {
      side: 'south', turn: this.#battle.completedTurns + 1, orders: this.orders,
    }
    const result = resolveTurn(this.#battle, [south, this.#north], rules)
    // Project the same turn from the same starting board, before advancing either view.
    const player = this.#observe('south', result)
    const bot = this.#observe('north', result)
    this.#views = { south: player.state, north: bot.state }
    this.#battle = result.state
    this.#outcome = result.outcome
    this.#phase = 'resolving'
    return player
  }

  elapse(ms: number): PlayerTurn | null {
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
    this.#north = this.#planNorth()
    this.#remainingMs = planningMs
    this.#phase = 'planning'
  }
}
