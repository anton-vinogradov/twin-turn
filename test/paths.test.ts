import assert from 'node:assert/strict'
import { test } from 'node:test'
import { orderIssue } from '../src/battle/orders.ts'
import type { BattleSnapshot, Cell, MoveOrder } from '../src/battle/types.ts'
import { routesFor } from '../src/match/paths.ts'
import { createFirstBattle, firstBattleRules as rules } from '../src/scenarios/first-battle.ts'
import { createSkirmish, skirmishRules } from '../src/scenarios/skirmish.ts'

test('the 7 × 7 skirmish gives all three southern units routes around their HQ', () => {
  const state = createSkirmish()
  const left = routesFor(state, 'S1', skirmishRules)
  const center = routesFor(state, 'S2', skirmishRules)
  const right = routesFor(state, 'S3', skirmishRules)
  assert.deepEqual(left.get('A5')?.map(order => order.path), [
    ['B6', 'B5', 'A5'], ['B6', 'A6', 'A5'],
  ])
  assert.deepEqual(right.get('G5')?.map(order => order.path), [
    ['F6', 'F5', 'G5'], ['F6', 'G6', 'G5'],
  ])
  assert.deepEqual(center.get('D6')?.map(order => order.path), [['D5', 'D6']])
  assert.equal(center.has('D7'), false)
  assert.equal(right.has('F8'), false)
})

function relocate(unitId: string, cell: Cell): BattleSnapshot {
  const state = createFirstBattle()
  return { ...state, pieces: state.pieces.map(p => p.id === unitId ? { ...p, cell } : p) }
}

test('both opening flank routes in docs/bot.md are selectable after the forward-first routes', () => {
  const state = createFirstBattle()
  const left = routesFor(state, 'S1', rules)
  const right = routesFor(state, 'S2', rules)
  assert.deepEqual(left.get('C3')?.map(order => order.path), [
    ['B4', 'B3', 'C3'], ['B4', 'C4', 'C3'],
  ])
  assert.deepEqual(right.get('E3')?.map(order => order.path), [
    ['D4', 'D3', 'E3'], ['D4', 'E4', 'E3'],
  ])
  assert.deepEqual(routesFor(relocate('S2', 'E3'), 'S2', rules).get('E1'), [
    { kind: 'move', unitId: 'S2', path: ['E3', 'E2', 'E1'] },
  ])
})

test('a clear route comes first, but occupied cells are legal for both steps', () => {
  const state = relocate('N2', 'D3')
  const routes = routesFor(state, 'S2', rules)
  assert.deepEqual(routes.get('E3')?.map(order => order.path), [
    ['D4', 'E4', 'E3'], ['D4', 'D3', 'E3'],
  ])
  assert.deepEqual(routes.get('D3')?.map(order => order.path), [['D4', 'D3']])
  assert.deepEqual(routes.get('B4')?.map(order => order.path), [['D4', 'C4', 'B4']])
  assert.deepEqual(routesFor({ ...state, pieces: state.pieces.toReversed() }, 'S2', rules), routes)
})

test('return trips include every legal direction, with mirrored lateral preferences', () => {
  const state = createFirstBattle()
  assert.deepEqual(routesFor(state, 'S1', rules).get('B4')?.map(order => order.path), [
    ['B4', 'B3', 'B4'], ['B4', 'C4', 'B4'], ['B4', 'A4', 'B4'], ['B4', 'B5', 'B4'],
  ])
  assert.deepEqual(routesFor(state, 'S2', rules).get('D4')?.map(order => order.path), [
    ['D4', 'D3', 'D4'], ['D4', 'C4', 'D4'], ['D4', 'E4', 'D4'], ['D4', 'D5', 'D4'],
  ])
})

test('routes cannot end at or cross an HQ, even when the other path is occupied', () => {
  const routes = routesFor(relocate('S1', 'C4'), 'S1', rules)
  assert.equal(routes.has('C5'), false)
  assert.deepEqual(routes.get('D5')?.map(order => order.path), [['C4', 'D4', 'D5']])
  const north = routesFor(relocate('S1', 'C2'), 'S1', rules)
  assert.equal(north.has('C1'), false)
  assert.deepEqual(north.get('D1')?.map(order => order.path), [['C2', 'D2', 'D1']])
})

test('only South units get moves, bounded by the board and move range', () => {
  const state = relocate('S1', 'A1')
  for (const id of ['N1', 'SH', 'NH', 'unknown']) assert.equal(routesFor(state, id, rules).size, 0)
  const routes = routesFor(state, 'S1', { ...rules, moveRange: 1 })
  assert.deepEqual([...routes.keys()].sort(), ['A2', 'B1'])
})

test('each legal opening path appears exactly once under its final cell', () => {
  const state = createFirstBattle()
  const original = structuredClone(state)
  const board = Array.from({ length: rules.board.width }, (_, i) =>
    Array.from({ length: rules.board.height }, (_, j) => String.fromCharCode(65 + i) + (j + 1)),
  ).flat()
  for (const { id, cell } of state.pieces) {
    if (id !== 'S1' && id !== 'S2') continue
    const expected: string[] = []
    for (const first of board) {
      for (const last of [undefined, ...board]) {
        const path = last === undefined ? [cell, first] : [cell, first, last]
        const move: MoveOrder = { kind: 'move', unitId: id, path }
        if (!orderIssue(state, rules, 'south', move)) expected.push(path.join(' '))
      }
    }
    const actual: string[] = []
    for (const [target, moves] of routesFor(state, id, rules)) {
      for (const move of moves) {
        assert.equal(move.unitId, id)
        assert.equal(move.path.at(-1), target)
        actual.push(move.path.join(' '))
      }
    }
    assert.deepEqual(actual.sort(), expected.sort())
  }
  assert.deepEqual(state, original)
})
