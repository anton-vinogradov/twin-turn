import { distance, isOnBoard } from './grid.ts'
import type { BattleSnapshot, LockedPlan, MatchRules, Order, Side } from './types.ts'

// Pure validation can also run before a player confirms a replacement order.
// Occupied cells are legal destinations. Only simultaneous resolution knows who stays.
export function orderIssue(state: BattleSnapshot, rules: MatchRules, side: Side, order: Order) {
  const unit = state.pieces.find(piece => piece.id === order.unitId)
  if (!unit || unit.kind !== 'unit') return 'unknown-unit'
  if (unit.side !== side) return 'wrong-side'

  switch (order.kind) {
    case 'defend':
      return null
    case 'attack': {
      if (!isOnBoard(rules.board, order.target)) return 'off-board'
      const range = distance(unit.cell, order.target)
      return range === 0 || range > rules.attackRange ? 'attack-range' : null
    }
    case 'move': {
      if (order.path[0] !== unit.cell) return 'wrong-start'
      const steps = order.path.length - 1
      if (steps < 1 || steps > rules.moveRange) return 'move-range'
      let previous = unit.cell
      for (const cell of order.path.slice(1)) {
        if (!isOnBoard(rules.board, cell)) return 'off-board'
        if (distance(previous, cell) !== 1) return 'non-adjacent'
        if (state.pieces.some(piece => piece.kind === 'hq' && piece.cell === cell)) return 'barrier'
        previous = cell
      }
      return null
    }
    default:
      return 'unknown-order'
  }
}

export function collectOrders(
  state: BattleSnapshot,
  plans: readonly [LockedPlan, LockedPlan],
  rules: MatchRules,
): ReadonlyMap<string, Order> {
  const sides = new Set(plans.map(plan => plan.side))
  if (plans.length !== 2 || !sides.has('north') || !sides.has('south')) {
    throw new Error('Expected one plan from each side')
  }
  const orders = new Map<string, Order>()
  for (const plan of plans) {
    if (plan.turn !== state.completedTurns + 1) throw new Error('Wrong turn number')
    for (const order of plan.orders) {
      if (orders.has(order.unitId)) throw new Error('Duplicate order for ' + order.unitId)
      const issue = orderIssue(state, rules, plan.side, order)
      if (issue) throw new Error(order.unitId + ': ' + issue)
      orders.set(order.unitId, order)
    }
  }
  return orders
}
