import { isOnBoard } from './grid.ts'
import type { Board, Cell, MovementEvent, MoveOrder, Piece, StopReason } from './types.ts'

interface MovementResult {
  readonly pieces: readonly Piece[]
  readonly events: readonly MovementEvent[]
}

/** Resolve one simultaneous step. Destinations map unit IDs to their next cells. */
export function resolveStep(
  board: Board,
  pieces: readonly Piece[],
  destinations: ReadonlyMap<string, Cell>,
  step = 1,
): MovementResult {
  const occupants = new Map(pieces.map(piece => [piece.cell, piece]))
  const claims = new Map<Cell, number>()
  for (const to of destinations.values()) claims.set(to, (claims.get(to) ?? 0) + 1)

  const stopped = new Map<string, StopReason>()
  const incoming = new Map<Cell, Piece>()
  // Keep the original attempts intact: a contested move can also block a swap.
  for (const piece of pieces) {
    const to = destinations.get(piece.id)
    if (piece.kind === 'hq' || to === undefined) continue
    const occupant = occupants.get(to)
    if (!isOnBoard(board, to)) stopped.set(piece.id, 'boundary')
    else if (occupant?.kind === 'hq') stopped.set(piece.id, 'barrier')
    else if ((claims.get(to) ?? 0) > 1) stopped.set(piece.id, 'contested')
    else if (occupant && destinations.get(occupant.id) === piece.cell) stopped.set(piece.id, 'swap')
    else incoming.set(to, piece)
  }

  // Trace each blockage back through its followers. Uncontested cycles have no blocker.
  const staying = pieces.filter(piece => !destinations.has(piece.id) || stopped.has(piece.id))
  for (const blocker of staying) {
    const follower = incoming.get(blocker.cell)
    if (follower) {
      stopped.set(follower.id, 'occupied')
      staying.push(follower)
    }
  }

  const events: MovementEvent[] = []
  const next = pieces.map(piece => {
    const to = destinations.get(piece.id)
    if (piece.kind === 'hq' || to === undefined) return piece
    const attempt = { unitId: piece.id, step, from: piece.cell, to }
    const reason = stopped.get(piece.id)
    if (reason) {
      events.push({ ...attempt, kind: 'stopped', reason })
      return piece
    }
    events.push({ ...attempt, kind: 'moved' })
    return { ...piece, cell: to }
  })
  events.sort((a, b) => a.unitId < b.unitId ? -1 : a.unitId > b.unitId ? 1 : 0)
  return { pieces: next, events }
}

export function resolveMovement(
  board: Board,
  pieces: readonly Piece[],
  moves: readonly MoveOrder[],
): MovementResult {
  const events: MovementEvent[] = []
  const paths = new Map(moves.map(move => [move.unitId, move.path]))
  let current = pieces
  for (let step = 1; paths.size > 0; step++) {
    const destinations = new Map<string, Cell>()
    for (const [id, path] of paths) {
      const to = path[step]
      if (to !== undefined) destinations.set(id, to)
    }
    if (destinations.size === 0) break
    const result = resolveStep(board, current, destinations, step)
    current = result.pieces
    for (const event of result.events) {
      events.push(event)
      // MOVE-10 A: a failed step cancels the rest of this unit's path.
      if (event.kind === 'stopped') paths.delete(event.unitId)
    }
  }
  return { pieces: current, events }
}
