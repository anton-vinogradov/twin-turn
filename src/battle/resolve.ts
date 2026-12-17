import { resolveEffects } from './effects.ts'
import { isOnBoard } from './grid.ts'
import { resolveMovement } from './movement.ts'
import { collectOrders } from './orders.ts'
import type { BattleSnapshot, LockedPlan, MatchRules, Piece, TurnResult } from './types.ts'
import { outcomeOf } from './victory.ts'

function checkStart(state: BattleSnapshot, rules: MatchRules): void {
  const { width, height } = rules.board
  const limits = [width, height, rules.moveRange, rules.attackRange, rules.turnLimit]
  if (width > 26 || limits.some(n => !Number.isSafeInteger(n) || n < 1)
    || [rules.damage, rules.defense].some(n => !Number.isSafeInteger(n) || n < 0)) {
    throw new Error('Invalid battle rules')
  }
  if (!Number.isSafeInteger(state.completedTurns) || state.completedTurns < 0) {
    throw new Error('Invalid turn count')
  }
  const ids = new Set<string>()
  const cells = new Set<string>()
  const headquarters = new Set<string>()
  for (const piece of state.pieces) {
    if (!piece.id || ids.has(piece.id)) throw new Error('Duplicate or empty piece ID')
    if (!isOnBoard(rules.board, piece.cell) || cells.has(piece.cell)) throw new Error('Invalid occupancy')
    if (!Number.isSafeInteger(piece.hp) || piece.hp <= 0) throw new Error('Invalid health')
    if (piece.kind === 'hq') {
      if (headquarters.has(piece.side)) throw new Error('Duplicate HQ')
      headquarters.add(piece.side)
    }
    ids.add(piece.id)
    cells.add(piece.cell)
  }
  if (outcomeOf(state, rules.turnLimit).kind !== 'continue') {
    throw new Error('The battle has ended')
  }
}

// Canonical order is for reproducible snapshots and logs only. It never grants priority.
function byId(a: Piece, b: Piece): number {
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0
}

export function resolveTurn(
  state: BattleSnapshot,
  plans: readonly [LockedPlan, LockedPlan],
  rules: MatchRules,
): TurnResult {
  checkStart(state, rules)
  const orders = collectOrders(state, plans, rules)
  const moves = [...orders.values()].filter(order => order.kind === 'move')
  const movement = resolveMovement(rules.board, [...state.pieces].sort(byId), moves)
  const effects = resolveEffects(movement.pieces, orders, rules)
  const next = { completedTurns: state.completedTurns + 1, pieces: effects.pieces }
  return {
    state: next,
    events: [...movement.events, ...effects.events],
    outcome: outcomeOf(next, rules.turnLimit),
  }
}
