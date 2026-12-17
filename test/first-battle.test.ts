import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolveTurn } from '../src/battle/resolve.ts'
import type { BattleSnapshot, LockedPlan, Order, TurnResult } from '../src/battle/types.ts'
import { createFirstBattle, firstBattleRules as rules, recordedPlans } from '../src/scenarios/first-battle.ts'

function positions({ state }: TurnResult) {
  return Object.fromEntries(state.pieces.map(p => [p.id, [p.cell, p.hp]]))
}

test('the four recorded turns preserve identity and account for every casualty', () => {
  const opening = createFirstBattle()
  const original = structuredClone({ opening, recordedPlans, rules })
  const one = resolveTurn(opening, recordedPlans[0], rules)
  assert.deepEqual(positions(one), {
    N1: ['B2', 3], N2: ['D2', 3], NH: ['C1', 4], S1: ['B4', 3], S2: ['C3', 3], SH: ['C5', 4],
  })
  assert.deepEqual(one.events.filter(e => e.kind === 'stopped'), [
    { kind: 'stopped', step: 1, unitId: 'N1', from: 'B2', to: 'B3', reason: 'contested' },
    { kind: 'stopped', step: 1, unitId: 'S1', from: 'B4', to: 'B3', reason: 'contested' },
  ])

  const two = resolveTurn(one.state, recordedPlans[1], rules)
  assert.deepEqual(positions(two), {
    N1: ['B2', 1], N2: ['D2', 3], NH: ['C1', 4], S1: ['B4', 3], S2: ['C3', 1], SH: ['C5', 4],
  })
  assert.deepEqual(two.events.filter(e => e.kind === 'damage'), [
    { kind: 'damage', targetId: 'N1', cell: 'B2', incoming: 2, absorbed: 0, hpBefore: 3, hpAfter: 1 },
    { kind: 'damage', targetId: 'S2', cell: 'C3', incoming: 4, absorbed: 2, hpBefore: 3, hpAfter: 1 },
  ])

  const three = resolveTurn(two.state, recordedPlans[2], rules)
  assert.deepEqual(positions(three), {
    N2: ['D2', 3], NH: ['C1', 2], S1: ['B4', 1], SH: ['C5', 4],
  })
  assert.deepEqual(three.events.filter(e => e.kind === 'hit').map(e => [e.unitId, e.targetId]), [
    ['N1', 'S1'], ['N2', 'S2'], ['S1', 'N1'], ['S2', 'NH'],
  ])
  for (const turn of [one, two, three]) assert.deepEqual(turn.outcome, { kind: 'continue' })

  const four = resolveTurn(three.state, recordedPlans[3], rules)
  assert.deepEqual(positions(four), { N2: ['D2', 3], NH: ['C1', 2], SH: ['C5', 4] })
  assert.deepEqual(four.events.find(e => e.kind === 'hit'), {
    kind: 'hit', unitId: 'N2', cell: 'C3', targetId: 'S1', damage: 2,
  })
  assert.equal(four.state.completedTurns, 4)
  assert.deepEqual(four.outcome, { kind: 'win', winner: 'north', reason: 'squad-eliminated' })
  assert.deepEqual({ opening, recordedPlans, rules }, original)
  assert.deepEqual(createFirstBattle(), original.opening)
})

// Preserve IDs so we can compare the whole event stream after rotating back.
function rotate(cell: string) {
  return String.fromCharCode('A'.charCodeAt(0) + 'E'.charCodeAt(0) - cell.charCodeAt(0)) + (6 - Number(cell[1]))
}

function flip(side: 'north' | 'south') {
  return side === 'north' ? 'south' : 'north'
}

function rotateState(state: BattleSnapshot): BattleSnapshot {
  return { ...state, pieces: state.pieces.map(p => ({ ...p, side: flip(p.side), cell: rotate(p.cell) })) }
}

function rotatePlan(plan: LockedPlan): LockedPlan {
  return { ...plan, side: flip(plan.side), orders: plan.orders.map((order): Order => {
    if (order.kind === 'move') return { ...order, path: order.path.map(rotate) }
    if (order.kind === 'attack') return { ...order, target: rotate(order.target) }
    return order
  }) }
}

test('swapping sides and reversing submission and processing order preserve events and outcomes', () => {
  let state = createFirstBattle()
  for (const [south, north] of recordedPlans) {
    const expected = resolveTurn(state, [south, north], rules)
    const reverse = (plan: LockedPlan) => ({ ...plan, orders: plan.orders.toReversed() })
    assert.deepEqual(resolveTurn(state, [north, south], rules), expected)
    assert.deepEqual(resolveTurn({ ...state, pieces: state.pieces.toReversed() },
      [reverse(south), reverse(north)], rules), expected)

    const result = resolveTurn(rotateState(state), [rotatePlan(south), rotatePlan(north)], rules)
    const { outcome } = result
    assert.deepEqual({
      state: rotateState(result.state),
      events: result.events.map(e => 'cell' in e
        ? { ...e, cell: rotate(e.cell) }
        : { ...e, from: rotate(e.from), to: rotate(e.to) }),
      outcome: outcome.kind === 'win' ? { ...outcome, winner: flip(outcome.winner) } : outcome,
    }, expected)
    state = expected.state
  }
})
