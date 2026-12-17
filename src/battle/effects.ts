import type { BattleEvent, MatchRules, Order, Piece } from './types.ts'

export function resolveEffects(
  pieces: readonly Piece[],
  orders: ReadonlyMap<string, Order>,
  rules: MatchRules,
) {
  const events: BattleEvent[] = []
  const occupants = new Map(pieces.map(piece => [piece.cell, piece]))
  const incoming = new Map<string, number>()

  // All attackers read the same final positions, including any units about to die.
  for (const piece of pieces) {
    if (piece.kind !== 'unit') continue
    const unitId = piece.id
    const order = orders.get(unitId)
    if (!order || order.kind === 'defend') {
      events.push({ kind: order ? 'defended' : 'skipped', unitId, cell: piece.cell })
      continue
    }
    if (order.kind !== 'attack') continue

    const cell = order.target
    const target = occupants.get(cell)
    if (!target || target.side === piece.side) {
      events.push({ kind: 'missed', unitId, cell, reason: target ? 'friendly' : 'empty' })
      continue
    }
    events.push({ kind: 'hit', unitId, cell, targetId: target.id, damage: rules.damage })
    incoming.set(target.id, (incoming.get(target.id) ?? 0) + rules.damage)
  }

  const survivors: Piece[] = []
  for (const piece of pieces) {
    const total = incoming.get(piece.id)
    if (total === undefined) {
      survivors.push(piece)
      continue
    }
    const defending = orders.get(piece.id)?.kind === 'defend'
    const absorbed = defending ? Math.min(total, rules.defense) : 0
    const hpAfter = Math.max(0, piece.hp - (total - absorbed))
    events.push({
      kind: 'damage', targetId: piece.id, cell: piece.cell,
      incoming: total, absorbed, hpBefore: piece.hp, hpAfter,
    })
    if (hpAfter > 0) survivors.push({ ...piece, hp: hpAfter })
  }
  return { pieces: survivors, events }
}
