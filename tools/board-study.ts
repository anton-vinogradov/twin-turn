// Run with node tools/board-study.ts. Isolated openings, no changes to the playable skirmish.
import { distance } from '../src/battle/grid.ts'
import { resolveTurn } from '../src/battle/resolve.ts'
import type { BattleSnapshot, Board, Order, Piece } from '../src/battle/types.ts'
import { planBot } from '../src/bot/planner.ts'
import { routesFor } from '../src/match/paths.ts'
import { initialView, observeTurn } from '../src/match/vision.ts'
import { createSkirmish, skirmishRules } from '../src/scenarios/skirmish.ts'

function deploy({ width, height }: Board): BattleSnapshot {
  const middle = String.fromCharCode(65 + (width - 1) / 2)
  const right = String.fromCharCode(65 + width - 2)
  const cells: Record<string, string> = {
    NH: middle + 1, N1: 'B2', N2: middle + 3, N3: right + 2,
    SH: middle + height, S1: 'B' + (height - 1), S2: middle + (height - 2), S3: right + (height - 1),
  }
  return { completedTurns: 0, pieces: createSkirmish().pieces.map(p => ({ ...p, cell: cells[p.id]! })) }
}

// South advances straight ahead until it can fire at the nearest visible target.
// North uses the browser bot, including its opening scan. South saves the scan.
function advance(board: Board, pace: number) {
  const rules = { ...skirmishRules, board }
  let state = deploy(board)
  let south = initialView(state, 'south', board)
  let north = initialView(state, 'north', board)
  let contact: number | undefined
  let damage: number | undefined

  function order(unit: Piece): Order {
    const unitId = unit.id
    const range = (p: Piece) => distance(p.cell, unit.cell)
    const target = south.pieces.filter(p => p.side === 'north' && range(p) <= rules.attackRange)
      .sort((a,b) => range(a) - range(b))[0]
    if (target) return { kind: 'attack', unitId, target: target.cell }
    const routes = routesFor(south, unitId, rules)
    for (let steps = pace; steps > 0; steps--) {
      const row = Number(unit.cell.slice(1)) - steps
      const path = routes.get(unit.cell.charAt(0) + row)?.[0]
      if (path) return path
    }
    return { kind: 'defend', unitId }
  }

  for (let turn = 1; turn <= rules.turnLimit; turn++) {
    const orders = south.pieces.filter(p => p.kind === 'unit' && p.side === 'south').map(order)
    const result = resolveTurn(state, [{ side: 'south', turn, orders }, planBot(north, 'north', rules)], rules)
    const visible = observeTurn(state, result, 'south', board, south, false)
    north = observeTurn(state, result, 'north', board, north, turn === 1).state
    south = visible.state
    state = result.state
    if (visible.events.some(e => e.kind === 'spotted')) contact ??= turn
    if (result.events.some(e => e.kind === 'damage' && e.hpBefore > e.hpAfter)) damage ??= turn
    if ((contact && damage) || result.outcome.kind !== 'continue') break
  }
  return [contact ?? '–', damage ?? '–'].join('/')
}

const sizes = [[7,7],[7,10],[9,10],[9,11],[9,12],[9,14],[11,16]] as const
console.log('First sighting / first damage by turn, South moving one or two steps')
console.table(sizes.map(([width, height]) => {
  const board = { width, height }
  return { board: width+'×'+height, walk: advance(board, 1), rush: advance(board, 2) }
}))
