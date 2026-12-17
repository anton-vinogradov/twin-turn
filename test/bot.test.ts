import assert from 'node:assert/strict'
import { test } from 'node:test'
import { resolveTurn } from '../src/battle/resolve.ts'
import type { BattleSnapshot, LockedPlan, Order, Piece } from '../src/battle/types.ts'
import { planBot } from '../src/bot/planner.ts'
import { createFirstBattle, firstBattleRules as rules } from '../src/scenarios/first-battle.ts'

const attack = (unitId: string, target: string): Order => ({ kind: 'attack', unitId, target })
const move = (unitId: string, ...path: string[]): Order => ({ kind: 'move', unitId, path })
const south = (turn: number, ...orders: Order[]): LockedPlan => ({ side: 'south', turn, orders })

test('one sealed opening plan hits an idle squad and misses a retreating one', () => {
  const view = createFirstBattle()
  const original = structuredClone({ view, rules })
  const plan = planBot(view, 'north', rules)
  assert.deepEqual(plan, { side: 'north', turn: 1, orders: [attack('N1', 'B4'), attack('N2', 'D4')] })

  const wait = resolveTurn(view, [plan, south(1)], rules)
  assert.equal(wait.events.filter(e => e.kind === 'hit').length, 2)
  const retreat = south(1, move('S1', 'B4', 'B5'), move('S2', 'D4', 'D5'))
  const result = resolveTurn(view, [retreat, plan], rules)
  assert.equal(result.events.filter(e => e.kind === 'missed').length, 2)
  assert.deepEqual(planBot(result.state, 'north', rules), {
    side: 'north', turn: 2, orders: [move('N1', 'B2', 'B3'), move('N2', 'D2', 'D3')],
  })

  assert.deepEqual(planBot(view, 'north', rules), plan)
  assert.deepEqual(planBot({ ...view, pieces: view.pieces.toReversed() }, 'north', rules), plan)
  assert.deepEqual({ view, rules }, original)
})

test('the bot eliminates an idle squad on turn two, also after rotation and a side swap', () => {
  const start = createFirstBattle()
  for (const side of ['north', 'south'] as const) {
    let view = side === 'north' ? start : rotateAndSwap(start)
    const idle = side === 'north' ? 'south' : 'north'
    for (const turn of [1, 2]) {
      const bot = planBot(view, side, rules)
      const result = resolveTurn(view, [bot, { side: idle, turn, orders: [] }], rules)
      assert.deepEqual(result.outcome, turn === 1
        ? { kind: 'continue' }
        : { kind: 'win', winner: side, reason: 'squad-eliminated' })
      view = result.state
    }
  }
})

test('a flank wins on turn three while both defenders focus on C3', () => {
  function play(view: BattleSnapshot, human: LockedPlan) {
    return resolveTurn(view, [planBot(view, 'north', rules), human], rules)
  }
  const one = play(createFirstBattle(), south(1, move('S1', 'B4', 'C4', 'C3'), move('S2', 'D4', 'E4', 'E3')))
  assert.equal(one.events.filter(e => e.kind === 'missed').length, 2)
  const two = play(one.state, south(2, attack('S1', 'C1'), move('S2', 'E3', 'E2', 'E1')))
  assert.equal(two.events.filter(e => e.kind === 'hit' && e.cell === 'C3').length, 2)
  assert.ok(!two.state.pieces.some(p => p.id === 'S1'))
  assert.equal(two.state.pieces.find(p => p.id === 'NH')?.hp, 2)
  assert.ok(two.state.pieces.some(p => p.id === 'S2' && p.cell === 'E1' && p.hp === 3))

  const three = play(two.state, south(3, attack('S2', 'C1')))
  assert.equal(three.events.filter(e => e.kind === 'hit' && e.cell === 'E1').length, 1)
  assert.equal(three.state.pieces.find(p => p.id === 'S2')?.hp, 1)
  assert.deepEqual(three.outcome, { kind: 'win', winner: 'south', reason: 'hq-destroyed' })
})

function board(north: string[], south: string[], home = 'C1', goal = 'C5'): BattleSnapshot {
  const pieces: Piece[] = [
    { id: 'NH', kind: 'hq', side: 'north', cell: home, hp: 4 },
    { id: 'SH', kind: 'hq', side: 'south', cell: goal, hp: 4 },
  ]
  north.forEach((cell, i) => pieces.push({ id: 'N' + i, side: 'north', kind: 'unit', cell, hp: 3 }))
  south.forEach((cell, i) => pieces.push({ id: 'S' + i, side: 'south', kind: 'unit', cell, hp: 3 }))
  return { completedTurns: 0, pieces }
}

function rotate(cell: string) {
  const column = 'A'.charCodeAt(0) + 'E'.charCodeAt(0) - cell.charCodeAt(0)
  return String.fromCharCode(column) + (6 - Number(cell.slice(1)))
}

// Keep IDs while swapping sides so an ID prefix cannot stand in for orientation.
function rotateAndSwap(view: BattleSnapshot): BattleSnapshot {
  return { ...view, pieces: view.pieces.toReversed().map(p => ({
    ...p, side: p.side === 'north' ? 'south' : 'north', cell: rotate(p.cell),
  })) }
}

function checkChoice(view: BattleSnapshot, expected: Order) {
  const order = (plan: LockedPlan) => plan.orders.find(o => o.unitId === expected.unitId)
  assert.deepEqual(order(planBot(view, 'north', rules)), expected)
  const opposite = expected.kind === 'attack' ? attack(expected.unitId, rotate(expected.target))
    : expected.kind === 'move' ? move(expected.unitId, ...expected.path.map(rotate)) : expected
  assert.deepEqual(order(planBot(rotateAndSwap(view), 'south', rules)), opposite)
}

test('target priority is HQ, then closest threat to home in range, then screen left and bottom', () => {
  checkChoice(board(['B4'], ['B3']), attack('N0', 'C5'))
  checkChoice(board(['C3'], ['C4', 'D1', 'B2'], 'C1', 'E5'), attack('N0', 'B2'))
  checkChoice(board(['C3'], ['B3', 'D3'], 'C1', 'E5'), attack('N0', 'D3'))
  checkChoice(board(['C3'], ['C4', 'C2'], 'A3', 'E5'), attack('N0', 'C2'))
})

test('a single step must close the distance and avoid every occupied cell, otherwise defend', () => {
  checkChoice(board(['B2'], ['E5']), move('N0', 'B2', 'B3'))
  checkChoice(board(['B2', 'B3'], ['E5']), move('N0', 'B2', 'C2'))
  checkChoice(board(['D2', 'D3'], ['A5']), move('N0', 'D2', 'C2'))
  checkChoice(board(['B4'], ['E5'], 'E1', 'C1'), move('N0', 'B4', 'C4'))
  checkChoice(board(['B4', 'C4'], ['E5'], 'E1', 'C1'), move('N0', 'B4', 'B3'))
  checkChoice(board(['C2', 'C3'], ['E5']), { unitId: 'N0', kind: 'defend' })
})

test('two allies can choose the same free cell and both stop under the ordinary rules', () => {
  const view = board(['B2', 'D2', 'B3', 'D3'], ['E5'])
  const plan = planBot(view, 'north', rules)
  const result = resolveTurn(view, [plan, south(1)], rules)
  const stops = result.events.filter(e => e.kind === 'stopped')
  assert.deepEqual(stops.map(e => [e.unitId, e.to, e.reason]), [
    ['N0', 'C2', 'contested'], ['N1', 'C2', 'contested'],
  ])
})
