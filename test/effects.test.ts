import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolveTurn } from '../src/battle/resolve.ts'
import { createFirstBattle, firstBattleRules as rules } from '../src/scenarios/first-battle.ts'

test('an attack misses both vacated cells and friendly units', () => {
  const result = resolveTurn(createFirstBattle(), [
    { side: 'north', turn: 1, orders: [
      { unitId: 'N1', kind: 'attack', target: 'B4' },
      { unitId: 'N2', kind: 'attack', target: 'B2' },
    ] },
    { side: 'south', turn: 1, orders: [{ unitId: 'S1', kind: 'move', path: ['B4', 'B5'] }] },
  ], rules)
  assert.deepEqual(result.events.filter(e => e.kind === 'missed'), [
    { kind: 'missed', unitId: 'N1', cell: 'B4', reason: 'empty' },
    { kind: 'missed', unitId: 'N2', cell: 'B2', reason: 'friendly' },
  ])
  assert.ok(!result.events.some(e => e.kind === 'damage'))
})

test('attack the actual position after a stop, ignoring an intervening piece', () => {
  const start = createFirstBattle()
  const pieces = start.pieces.map(p => p.id === 'N2' ? { ...p, cell: 'B3' } : p)
  const result = resolveTurn({ ...start, pieces }, [
    { side: 'north', turn: 1, orders: [{ unitId: 'N1', kind: 'attack', target: 'B4' }] },
    { side: 'south', turn: 1, orders: [{ unitId: 'S1', kind: 'move', path: ['B4', 'B3', 'C3'] }] },
  ], rules)
  assert.equal(result.state.pieces.find(p => p.id === 'S1')?.hp, 1)
  assert.equal(result.state.pieces.find(p => p.id === 'N2')?.hp, 3)
})

test('a defense can absorb the whole hit, never heals, and expires after one turn', () => {
  const defended = resolveTurn(createFirstBattle(), [
    { side: 'north', turn: 1, orders: [{ unitId: 'N1', kind: 'defend' }] },
    { side: 'south', turn: 1, orders: [{ unitId: 'S1', kind: 'attack', target: 'B2' }] },
  ], { ...rules, defense: 5 })
  assert.deepEqual(defended.events.find(e => e.kind === 'damage'), {
    kind: 'damage', targetId: 'N1', cell: 'B2', incoming: 2, absorbed: 2, hpBefore: 3, hpAfter: 3,
  })
  const exposed = resolveTurn(defended.state, [
    { side: 'north', turn: 2, orders: [] },
    { side: 'south', turn: 2, orders: [{ unitId: 'S1', kind: 'attack', target: 'B2' }] },
  ], { ...rules, defense: 5 })
  assert.equal(exposed.state.pieces.find(p => p.id === 'N1')?.hp, 1)
})
