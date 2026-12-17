import { orderIssue } from '../battle/orders.ts'
import type { BattleSnapshot, Cell, MatchRules, MoveOrder } from '../battle/types.ts'

// South looks up the board. Prefer the side toward the center on a return trip.
function neighbors(cell: Cell, width: number): Cell[] {
  const column = cell.charCodeAt(0)
  const row = Number(cell.slice(1))
  const inward = column - 65 < (width - 1) / 2 ? 1 : -1
  return [
    String.fromCharCode(column) + (row - 1),
    String.fromCharCode(column + inward) + row,
    String.fromCharCode(column - inward) + row,
    String.fromCharCode(column) + (row + 1),
  ]
}

/** Group the first battle's one- and two-step routes by the cell the player taps. */
export function routesFor(
  state: BattleSnapshot,
  unitId: string,
  rules: MatchRules,
): ReadonlyMap<Cell, readonly MoveOrder[]> {
  const routes = new Map<Cell, MoveOrder[]>()
  const unit = state.pieces.find(piece => piece.id === unitId)
  if (!unit) return routes

  function offer(path: Cell[], to: Cell): boolean {
    const order: MoveOrder = { kind: 'move', unitId, path: [...path, to] }
    if (orderIssue(state, rules, 'south', order)) return false
    const choices = routes.get(to)
    if (choices) choices.push(order)
    else routes.set(to, [order])
    return true
  }

  // An occupied intermediate cell may clear. Rank that route lower, but keep it legal.
  const occupied = new Set(state.pieces.map(piece => piece.cell))
  const firstSteps = neighbors(unit.cell, rules.board.width)
  firstSteps.sort((a, b) => Number(occupied.has(a)) - Number(occupied.has(b)))
  for (const first of firstSteps) {
    if (!offer([unit.cell], first) || rules.moveRange < 2) continue
    for (const last of neighbors(first, rules.board.width)) offer([unit.cell, first], last)
  }
  return routes
}
