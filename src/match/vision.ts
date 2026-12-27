import type {
  BattleSnapshot, BattleEvent, Board, Cell, MovementEvent, Outcome, Piece, Side, TurnResult,
} from '../battle/types.ts'

interface Contact {
  readonly id: string
  readonly cell: Cell
  readonly turn: number
}

export interface PlayerView extends BattleSnapshot {
  readonly fog?: {
    readonly visible: readonly Cell[]
    readonly explored: readonly Cell[]
    readonly memory: readonly Contact[]
    readonly scanTurn?: number
  }
}

export type PlayerEvent = BattleEvent
  | { readonly kind: 'spotted' | 'lost' | 'unconfirmed'; readonly unitId: string; readonly cell: Cell }
  | { readonly kind: 'interrupted'; readonly unitId: string; readonly from: Cell; readonly to: Cell; readonly step: number }

export interface SightStep {
  readonly step: number
  readonly state: PlayerView
}

export interface PlayerTurn {
  readonly state: PlayerView
  readonly events: readonly PlayerEvent[]
  readonly outcome: Outcome
  readonly steps?: readonly SightStep[]
  readonly firing?: PlayerView
  readonly scanned?: boolean
}

// Provisional value for the 3 × 3 sight square in docs/balance.md.
const sightRadius = 1

function inSight(cell: Cell, piece: Piece) {
  return Math.abs(cell.charCodeAt(0) - piece.cell.charCodeAt(0)) <= sightRadius
    && Math.abs(Number(cell.slice(1)) - Number(piece.cell.slice(1))) <= sightRadius
}

function viewOf(
  state: BattleSnapshot, side: Side, board: Board, previous?: PlayerView,
  scan = false, deaths: ReadonlySet<string> = new Set(),
): PlayerView {
  const { completedTurns, pieces } = state
  const observers = pieces.filter(p => p.side === side)
  const headquarters = pieces.filter(p => p.kind === 'hq').map(p => p.cell)
  const visible = new Set<Cell>()
  for (let row = 1; row <= board.height; row++) {
    for (let col = 0; col < board.width; col++) {
      const cell = String.fromCharCode(65 + col) + row
      if (scan || headquarters.includes(cell) || observers.some(p => inSight(cell, p))) visible.add(cell)
    }
  }

  const seen = pieces.filter(p => visible.has(p.cell))
  const explored = new Set(previous?.fog?.explored)
  for (const cell of visible) explored.add(cell)

  // Keep old sightings even if the unseen unit has since died. Only observed facts erase them.
  const contacts = [...(previous?.fog?.memory ?? [])]
  if (previous) {
    for (const p of previous.pieces) {
      if (p.side !== side && p.kind === 'unit') {
        contacts.push({ id: p.id, cell: p.cell, turn: previous.completedTurns })
      }
    }
  }
  const memory = contacts.filter(c => !visible.has(c.cell) && !deaths.has(c.id) && !seen.some(p => p.id === c.id))
  return {
    completedTurns, pieces: seen,
    fog: { visible: [...visible], explored: [...explored], memory, ...(scan ? { scanTurn: completedTurns } : {}) },
  }
}

export function initialView(state: BattleSnapshot, side: Side, board: Board): PlayerView {
  return viewOf(state, side, board)
}

function hasUnit(view: PlayerView, id: string) {
  return view.pieces.some(p => p.id === id)
}

function contactsChanged(
  before: PlayerView, after: PlayerView, side: Side, deaths: ReadonlySet<string> = new Set(),
): PlayerEvent[] {
  const events: PlayerEvent[] = []
  for (const p of before.pieces) {
    if (p.side !== side && p.kind === 'unit' && !deaths.has(p.id) && !hasUnit(after, p.id)) {
      events.push({ kind: 'lost', unitId: p.id, cell: p.cell })
    }
  }
  for (const p of after.pieces) {
    if (p.side !== side && p.kind === 'unit' && !hasUnit(before, p.id)) {
      events.push({ kind: 'spotted', unitId: p.id, cell: p.cell })
    }
  }
  return events
}

function movementEvents(
  attempts: readonly MovementEvent[], before: PlayerView, after: PlayerView, side: Side,
): PlayerEvent[] {
  const events: PlayerEvent[] = []
  for (const move of attempts) {
    const { unitId, from, to, step } = move
    const unit = before.pieces.find(p => p.id === unitId)
    // Crossing the edge of vision yields just the visible endpoint via contactsChanged.
    if (!unit || !hasUnit(after, unitId)) continue
    if (move.kind === 'moved') {
      events.push(move)
      continue
    }
    if (unit.side !== side && !before.fog?.visible.includes(to)) continue
    const known = move.reason === 'contested'
      ? attempts.some(other => other.unitId !== unitId && other.to === to && hasUnit(before, other.unitId))
      : move.reason === 'boundary' || before.pieces.some(p => p.cell === to)
    if (known) events.push(move)
    else if (unit.side === side) events.push({ kind: 'interrupted', unitId, from, to, step })
  }
  return [...events, ...contactsChanged(before, after, side)]
}

function effectEvents(events: readonly BattleEvent[], firing: PlayerView, side: Side): PlayerEvent[] {
  const observed: PlayerEvent[] = []
  for (const event of events) {
    if (event.kind === 'moved' || event.kind === 'stopped') continue
    if (event.kind === 'damage') {
      if (hasUnit(firing, event.targetId)) observed.push(event)
      continue
    }
    const actor = firing.pieces.find(p => p.id === event.unitId)
    if (!actor) continue
    if (firing.fog?.visible.includes(event.cell)) observed.push(event)
    else if (actor.side === side) observed.push({ kind: 'unconfirmed', unitId: actor.id, cell: event.cell })
  }
  return observed
}

// Reconstruct actual positions from the resolver's events. Never resolve a filtered board.
export function observeTurn(
  start: BattleSnapshot, result: TurnResult, side: Side, board: Board, previous: PlayerView, scan: boolean,
): PlayerTurn {
  const steps: SightStep[] = []
  const events: PlayerEvent[] = []
  const completedTurns = result.state.completedTurns
  let pieces = start.pieces
  let view = previous
  if (previous.fog?.scanTurn !== undefined) {
    view = viewOf(start, side, board, previous)
    steps.push({ step: 0, state: view })
  }

  const moves = result.events.filter((e): e is MovementEvent => e.kind === 'moved' || e.kind === 'stopped')
  let frame = 0
  for (const step of new Set(moves.map(move => move.step))) {
    // A wholly hidden step must leave neither a pause nor a gap in the frame numbers.
    const attempts = moves.filter(move => move.step === step).map(move => ({ ...move, step: frame + 1 }))
    pieces = pieces.map(piece => {
      const move = attempts.find(m => m.unitId === piece.id)
      return move?.kind === 'moved' ? { ...piece, cell: move.to } : piece
    })
    const after = viewOf({ pieces, completedTurns }, side, board, view)
    const changes = movementEvents(attempts, view, after, side)
    if (!changes.length) continue
    frame++
    steps.push({ step: frame, state: after })
    events.push(...changes)
    view = after
  }

  const firing = viewOf({ pieces, completedTurns }, side, board, view)
  const effects = effectEvents(result.events, firing, side)
  events.push(...effects)
  const deaths = new Set<string>()
  for (const e of effects) if (e.kind === 'damage' && e.hpAfter === 0) deaths.add(e.targetId)

  // A scan reveals the survivors after both plans resolve. It cannot change earlier frames.
  const state = viewOf(result.state, side, board, firing, scan, deaths)
  events.push(...contactsChanged(firing, state, side, deaths))
  return { state, events, outcome: result.outcome, steps, firing, scanned: scan }
}
