import assert from 'node:assert/strict'
import { test } from 'node:test'
import { orderIssue } from '../src/battle/orders.ts'
import { resolveTurn } from '../src/battle/resolve.ts'
import type { Order } from '../src/battle/types.ts'
import { createFirstBattle, firstBattleRules as rules, recordedPlans } from '../src/scenarios/first-battle.ts'

test('validate only known movement constraints before lock-in', () => {
  const opening = createFirstBattle()
  const check = (...path: string[]) =>
    orderIssue(opening, rules, 'south', { unitId: 'S1', kind: 'move', path })
  assert.equal(check('A4', 'B4'), 'wrong-start')
  assert.equal(check('B4'), 'move-range')
  assert.equal(check('B4', 'A4', 'A3', 'A2'), 'move-range')
  assert.equal(check('B4', 'A3'), 'non-adjacent')
  assert.equal(check('B4', 'B4'), 'non-adjacent')
  assert.equal(check('B4', 'B5', 'B6'), 'off-board')
  assert.equal(check('B4', 'B5', 'C5'), 'barrier')
  assert.equal(check('B4', 'C4', 'D4'), null) // occupied by an ally
  assert.equal(check('B4', 'B3', 'B2'), null) // occupied by an enemy
  assert.equal(check('B4', 'B3', 'B4'), null) // two steps can return to the start
})

test('attack range counts horizontal plus vertical distance, irrespective of occupancy', () => {
  const opening = createFirstBattle()
  const check = (target: string) => orderIssue(opening, rules, 'south', { unitId: 'S1', kind: 'attack', target })
  assert.equal(check('B4'), 'attack-range')
  assert.equal(check('C2'), 'attack-range')
  assert.equal(check('B6'), 'off-board')
  assert.equal(check('B04'), 'off-board')
  assert.equal(check('C3'), null)
  assert.equal(check('D4'), null)
})

test('an invalid locked plan rejects the turn without changing the last good input', () => {
  const state = createFirstBattle()
  const [south, north] = recordedPlans[0]
  const tryOrder = (...orders: Order[]) => resolveTurn(state, [{ ...south, orders }, north], rules)
  const expected = resolveTurn(state, [south, north], rules)
  assert.throws(() => tryOrder({ unitId: 'S1', kind: 'attack', target: 'A1' }), /attack-range/)
  assert.throws(() => tryOrder({ unitId: 'SH', kind: 'defend' }), /unknown-unit/)
  assert.throws(() => tryOrder({ unitId: 'N1', kind: 'defend' }), /wrong-side/)
  assert.throws(() => tryOrder({ unitId: 'S1', kind: 'defend' }, { unitId: 'S1', kind: 'defend' }), /Duplicate/)
  assert.throws(() => resolveTurn(state, [north, north], rules), /each side/)
  assert.throws(() => resolveTurn(state, recordedPlans[1], rules), /turn number/)
  assert.deepEqual(resolveTurn(state, [south, north], rules), expected)
})

test('invalid starting positions are rejected before movement', () => {
  const state = createFirstBattle()
  const extra = state.pieces[0]
  assert.ok(extra)
  const resolve = (p: typeof extra) =>
    resolveTurn({ ...state, pieces: [...state.pieces, p] }, recordedPlans[0], rules)
  assert.throws(() => resolve({ ...extra, cell: 'A2' }), /piece ID/)
  assert.throws(() => resolve({ ...extra, id: 'other' }), /occupancy/)
  assert.throws(() => resolve({ ...extra, id: 'other', cell: 'A2', hp: 0 }), /health/)
})

test('invalid battle parameters cannot give a side extra health or fractional steps', () => {
  for (const change of [{ damage: -2 }, { defense: -1 }, { moveRange: 1.5 }, { turnLimit: 0 }]) {
    assert.throws(() => resolveTurn(createFirstBattle(), recordedPlans[0], { ...rules, ...change }), /rules/)
  }
})
