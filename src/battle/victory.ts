import type { BattleSnapshot, Outcome, Piece, Side } from './types.ts'

function loss(pieces: readonly Piece[], side: Side) {
  const hasHQ = pieces.some(piece => piece.side === side && piece.kind === 'hq')
  const hasUnits = pieces.some(piece => piece.side === side && piece.kind === 'unit')
  if (!hasHQ && !hasUnits) return 'both'
  if (!hasHQ) return 'hq-destroyed'
  if (!hasUnits) return 'squad-eliminated'
  return null
}

export function outcomeOf(state: BattleSnapshot, turnLimit: number): Outcome {
  const north = loss(state.pieces, 'north')
  const south = loss(state.pieces, 'south')
  if (north && south) return { kind: 'draw', reason: 'simultaneous-capture' }
  if (north) return { kind: 'win', winner: 'south', reason: north }
  if (south) return { kind: 'win', winner: 'north', reason: south }
  if (state.completedTurns >= turnLimit) return { kind: 'draw', reason: 'turn-limit' }
  return { kind: 'continue' }
}
