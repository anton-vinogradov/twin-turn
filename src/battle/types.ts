// Canonical board coordinates never change when a player rotates their view.
export type Cell = string
export type Side = 'north' | 'south'

export interface Board {
  readonly width: number
  readonly height: number
}

export interface Piece {
  readonly id: string
  readonly side: Side
  readonly kind: 'unit' | 'hq'
  readonly cell: Cell
  readonly hp: number
}

export interface BattleSnapshot {
  readonly completedTurns: number
  readonly pieces: readonly Piece[]
}

export interface MatchRules {
  readonly board: Board
  readonly moveRange: number
  readonly attackRange: number
  readonly damage: number
  readonly defense: number
  readonly turnLimit: number
}

export interface MoveOrder {
  readonly kind: 'move'
  readonly unitId: string
  /** Includes the starting cell. */
  readonly path: readonly Cell[]
}

export type Order =
  | MoveOrder
  | { readonly kind: 'attack'; readonly unitId: string; readonly target: Cell }
  | { readonly kind: 'defend'; readonly unitId: string }

export interface LockedPlan {
  readonly side: Side
  readonly turn: number
  readonly orders: readonly Order[]
}

export type StopReason = 'boundary' | 'barrier' | 'contested' | 'swap' | 'occupied'

interface Step {
  readonly unitId: string
  readonly step: number
  readonly from: Cell
  readonly to: Cell
}

export type MovementEvent = Step & (
  | { readonly kind: 'moved' }
  | { readonly kind: 'stopped'; readonly reason: StopReason }
)

export type BattleEvent =
  | MovementEvent
  | { readonly kind: 'defended' | 'skipped'; readonly unitId: string; readonly cell: Cell }
  | { readonly kind: 'hit'; readonly unitId: string; readonly cell: Cell; readonly targetId: string; readonly damage: number }
  | { readonly kind: 'missed'; readonly unitId: string; readonly cell: Cell; readonly reason: 'empty' | 'friendly' }
  | {
      readonly kind: 'damage'
      readonly targetId: string
      readonly cell: Cell
      readonly incoming: number
      readonly absorbed: number
      readonly hpBefore: number
      readonly hpAfter: number
    }

export type Outcome =
  | { readonly kind: 'continue' }
  | { readonly kind: 'win'; readonly winner: Side; readonly reason: 'hq-destroyed' | 'squad-eliminated' | 'both' }
  | { readonly kind: 'draw'; readonly reason: 'simultaneous-capture' | 'turn-limit' }

export interface TurnResult {
  readonly state: BattleSnapshot
  readonly events: readonly BattleEvent[]
  readonly outcome: Outcome
}
