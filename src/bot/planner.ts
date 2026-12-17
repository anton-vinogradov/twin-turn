import { distance, isOnBoard } from '../battle/grid.ts'
import type { BattleSnapshot, Cell, LockedPlan, MatchRules, Order, Side } from '../battle/types.ts'

// Coordinates stay fixed. For North, forward increases the row and left increases the column.
function steps(cell: Cell, side: Side): Cell[] {
  const column = cell.charCodeAt(0)
  const row = Number(cell.slice(1))
  const direction = side === 'north' ? 1 : -1
  return [
    String.fromCharCode(column) + (row + direction),
    String.fromCharCode(column + direction) + row,
    String.fromCharCode(column - direction) + row,
    String.fromCharCode(column) + (row - direction),
  ]
}

/** Plan from the bot's opening view alone. Both HQs are public in this scenario. */
export function planBot(view: BattleSnapshot, side: Side, rules: MatchRules): LockedPlan {
  const home = view.pieces.find(p => p.kind === 'hq' && p.side === side)
  const goal = view.pieces.find(p => p.kind === 'hq' && p.side !== side)
  if (!home || !goal) throw new Error('The first bot requires both HQ positions')

  const occupied = new Set(view.pieces.map(p => p.cell))
  const threats = view.pieces.filter(p => p.kind === 'unit' && p.side !== side)
  threats.sort((a, b) => {
    const priority = distance(a.cell, home.cell) - distance(b.cell, home.cell)
    if (priority) return priority
    // South sees A on the left and high row numbers at the bottom. North sees the reverse.
    const left = a.cell.charCodeAt(0) - b.cell.charCodeAt(0)
    const bottom = Number(b.cell.slice(1)) - Number(a.cell.slice(1))
    return side === 'south' ? left || bottom : -(left || bottom)
  })

  const units = view.pieces.filter(p => p.kind === 'unit' && p.side === side)
  units.sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  const orders = units.map(({ id: unitId, cell }): Order => {
    const remaining = distance(cell, goal.cell)
    if (remaining <= rules.attackRange) return { kind: 'attack', unitId, target: goal.cell }
    const enemy = threats.find(p => distance(cell, p.cell) <= rules.attackRange)
    if (enemy) return { kind: 'attack', unitId, target: enemy.cell }

    // No reservations. Two allies can choose the same destination.
    const next = steps(cell, side).find(to =>
      isOnBoard(rules.board, to) && !occupied.has(to) && distance(to, goal.cell) < remaining)
    if (next) return { kind: 'move', unitId, path: [cell, next] }
    return { kind: 'defend', unitId }
  })
  return { side, turn: view.completedTurns + 1, orders }
}
