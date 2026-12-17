import type { Cell, Piece } from '../battle/types.ts'
import { orderIssue } from '../battle/orders.ts'
import { routesFor } from '../match/paths.ts'
import type { MatchSession } from '../match/session.ts'
import { skirmishRules as rules } from '../scenarios/skirmish.ts'
import { targetOf, type Selection } from './board.ts'

export function nextFighter(match: MatchSession, current?: Piece) {
  const fighters = match.state.pieces.filter(p => p.kind === 'unit' && p.side === 'south')
  const waiting = fighters.filter(p => !match.orders.some(o => o.unitId === p.id))
  const list = waiting.length ? waiting : fighters
  return list[(list.findIndex(p => p.id === current?.id) + 1) % list.length]
}

export function preview(match: MatchSession, selection: Selection, cell: Cell, route = 0): Selection | undefined {
  const { mode, piece } = selection
  const unitId = piece.id
  if (mode === 'move') {
    const choices = routesFor(match.state,unitId,rules).get(cell)
    if (!choices) return
    const index = route % choices.length
    return { piece, mode, route: index, draft: choices[index]! }
  }
  if (mode === 'attack') {
    const draft = { kind: 'attack', unitId, target: cell } as const
    if (!orderIssue(match.state, rules, 'south', draft)) return { piece, mode, draft }
  }
  return undefined
}

export function changeRoute(match: MatchSession, pick: Selection) {
  if (!pick.draft) return pick
  return preview(match,pick,targetOf(pick.draft,pick.piece),(pick.route ?? 0)+1) ?? pick
}
