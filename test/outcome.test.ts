import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolveTurn } from '../src/battle/resolve.ts'
import type { BattleSnapshot, Order } from '../src/battle/types.ts'
import { createFirstBattle, firstBattleRules as rules } from '../src/scenarios/first-battle.ts'

function play(state: BattleSnapshot, north: Order[], south: Order[]) {
  const turn = state.completedTurns + 1
  return resolveTurn(state, [{ side: 'north', turn, orders: north }, { side: 'south', turn, orders: south }], rules)
}

test('capture takes precedence over the limit, including two HQs falling together', () => {
  const state = {
    completedTurns: rules.turnLimit - 1,
    pieces: createFirstBattle().pieces.map(piece => piece.kind === 'hq' ? piece : {
      ...piece, cell: piece.cell.slice(0, 1) + (piece.side === 'north' ? 4 : 2),
    }),
  }
  const south: Order[] = [
    { unitId: 'S1', kind: 'attack', target: 'C1' }, { unitId: 'S2', kind: 'attack', target: 'C1' },
  ]
  const both = play(state, [
    { unitId: 'N1', kind: 'attack', target: 'C5' }, { unitId: 'N2', kind: 'attack', target: 'C5' },
  ], south)
  assert.deepEqual(both.outcome, { kind: 'draw', reason: 'simultaneous-capture' })
  assert.ok(both.state.pieces.every(p => p.kind === 'unit'))

  const single = play(state, [
    { unitId: 'N1', kind: 'defend' }, { unitId: 'N2', kind: 'defend' },
  ], south)
  assert.deepEqual(single.outcome, { kind: 'win', winner: 'south', reason: 'hq-destroyed' })
})

test('the last unit can destroy an HQ on the same turn that it dies', () => {
  const state: BattleSnapshot = {
    completedTurns: 0,
    pieces: [
      { id: 'NH', kind: 'hq', side: 'north', cell: 'C1', hp: 2 },
      { id: 'N', kind: 'unit', side: 'north', cell: 'D2', hp: 3 },
      { id: 'S', kind: 'unit', side: 'south', cell: 'C2', hp: 1 },
      { id: 'SH', kind: 'hq', side: 'south', cell: 'C5', hp: 4 },
    ],
  }
  const result = play(state,
    [{ unitId: 'N', kind: 'attack', target: 'C2' }],
    [{ unitId: 'S', kind: 'attack', target: 'C1' }])
  assert.deepEqual(result.outcome, { kind: 'draw', reason: 'simultaneous-capture' })
  assert.throws(() => play(result.state, [], []), /ended/)
})

test('an unchanged position lasts the full turn limit and cannot be advanced further', () => {
  const start = createFirstBattle()
  let state = start
  assert.equal(rules.turnLimit, 12)
  for (let turn = 1; turn <= rules.turnLimit; turn++) {
    const result = play(state, [], [])
    assert.deepEqual(result.state.pieces, start.pieces)
    assert.equal(result.state.completedTurns, turn)
    assert.equal(result.events.filter(e => e.kind === 'skipped').length, 4)
    assert.deepEqual(result.outcome, turn === 12 ? { kind: 'draw', reason: 'turn-limit' } : { kind: 'continue' })
    state = result.state
  }
  assert.throws(() => play(state, [], []), /ended/)
  assert.deepEqual(createFirstBattle(), { completedTurns: 0, pieces: start.pieces })
})
