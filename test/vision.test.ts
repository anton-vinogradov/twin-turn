import assert from 'node:assert/strict'
import { test } from 'node:test'
import { planBot } from '../src/bot/planner.ts'
import { routesFor } from '../src/match/paths.ts'
import { resolveTurn } from '../src/battle/resolve.ts'
import type { BattleSnapshot, Cell, Order, Piece, Side } from '../src/battle/types.ts'
import { observeTurn, initialView, type PlayerView } from '../src/match/vision.ts'
import { createSkirmish, skirmishRules as rules } from '../src/scenarios/skirmish.ts'

const { board } = rules
function unit(id: string, cell: Cell, hp = 3): Piece {
  return { id, side: id.startsWith('S') ? 'south' : 'north', kind: 'unit', cell, hp }
}
function setup(...units: Piece[]): BattleSnapshot {
  return {
    completedTurns: 0,
    pieces: [
      { id: 'NH', side: 'north', kind: 'hq', cell: 'A1', hp: 4 },
      { id: 'SH', side: 'south', kind: 'hq', cell: 'A7', hp: 4 },
      ...units,
    ],
  }
}
function move(unitId: string, ...path: Cell[]): Order { return { kind: 'move', unitId, path } }
function attack(unitId: string, target: Cell): Order { return { kind: 'attack', unitId, target } }

function play(
  start: BattleSnapshot, south: Order[], north: Order[], previous?: PlayerView, scan = false, side: Side = 'south',
) {
  const turn = start.completedTurns + 1
  const result = resolveTurn(start, [{ side: 'south', orders: south, turn }, { side: 'north', orders: north, turn }], rules)
  const view = observeTurn(start, result, side, board, previous ?? initialView(start, side, board), scan)
  return { full: result.state, view }
}

test('each side gets a local 3 × 3 view and both HQs, without sight around the opposite HQ', () => {
  const start = createSkirmish()
  for (const side of ['north', 'south'] as const) {
    const view = initialView(start, side, board)
    assert.deepEqual(view.pieces, start.pieces.filter(p => p.kind === 'hq' || p.side === side))
    assert.deepEqual(view.fog?.explored, view.fog?.visible)
    assert.deepEqual(view.fog?.memory, [])
  }
  const corner = initialView(setup(unit('S1', 'G7'), unit('N1', 'B2')), 'south', board)
  assert.deepEqual(corner.fog?.visible, ['A1', 'A6', 'B6', 'F6', 'G6', 'A7', 'B7', 'F7', 'G7'])
})

test('a different hidden enemy changes neither the sealed plan nor route previews', () => {
  const opening = createSkirmish()
  const shift = (id: string, cell: string) => ({
    ...opening, pieces: opening.pieces.map(p => p.id === id ? { ...p, cell } : p),
  })
  const north = initialView(opening, 'north', board)
  const hidden = initialView(shift('S2', 'D6'), 'north', board)
  assert.deepEqual(planBot(north, 'north', rules), planBot(hidden, 'north', rules))
  assert.notDeepEqual(planBot(north, 'north', rules), planBot(opening, 'north', rules))
  const south = initialView(opening, 'south', board)
  const moved = initialView(shift('N2', 'C3'), 'south', board)
  assert.deepEqual(south, moved)
  assert.deepEqual(routesFor(south, 'S2', rules), routesFor(moved, 'S2', rules))
})

test('an entirely hidden route leaves no trace in playback, targeting information or history', () => {
  const a = setup(unit('S1', 'D5'), unit('N1', 'C2'))
  const b = setup(unit('S1', 'D5'), unit('N1', 'F3'))
  assert.deepEqual(initialView(a, 'south', board), initialView(b, 'south', board))
  const idle = play(a, [], []).view
  assert.deepEqual(idle, play(b, [], [move('N1', 'F3', 'F2', 'E2')]).view)
  assert.deepEqual(idle.steps, [])
  assert.deepEqual(idle, play(b, [], [attack('N1', 'E4')]).view)
})

test('one visible arrival looks the same after one or two steps in the fog', () => {
  const arrive = (...path: Cell[]) => {
    const start = setup(unit('S1', 'D5'), unit('N1', path[0]!))
    return play(start, [], [move('N1', ...path)]).view
  }
  assert.deepEqual(arrive('C3', 'C4'), arrive('C2', 'C3', 'C4'))
})

test('an enemy can cross the edge twice in one turn, with both hidden endpoints omitted', () => {
  const start = setup(unit('S1', 'D5'), unit('N1', 'C3'))
  const { view } = play(start, [], [move('N1', 'C3', 'C4', 'B4')])
  assert.deepEqual(view.events, [
    { kind: 'spotted', unitId: 'N1', cell: 'C4' },
    { kind: 'lost', unitId: 'N1', cell: 'C4' },
    { kind: 'skipped', unitId: 'S1', cell: 'D5' },
  ])
  assert.deepEqual(view.steps?.map(s => s.state.pieces.find(p => p.id === 'N1')?.cell), ['C4', undefined])
  assert.deepEqual(view.state.fog?.memory, []) // The last cell is visibly empty now.
  assert.doesNotMatch(JSON.stringify(view), /"C3"|"B4"/)
})

test('memory has the last known cell and turn only, until the cell is checked again', () => {
  const start = setup(unit('S1', 'D5'), unit('N1', 'E4'))
  const first = play(start, [move('S1', 'D5', 'D6', 'D7')], [move('N1', 'E4', 'E3')])
  const marker = [{ id: 'N1', cell: 'E4', turn: 0 }]
  assert.deepEqual(first.view.state.fog?.memory, marker)
  assert.ok(first.view.state.fog?.explored.includes('E4'))
  assert.equal(first.view.state.fog?.visible.includes('E4'), false)
  const second = play(first.full, [move('S1', 'D7', 'D6', 'D5')], [], first.view.state)
  assert.deepEqual(second.view.steps?.[0]?.state.fog?.memory, marker)
  assert.deepEqual(second.view.state.fog?.memory, [])
  assert.deepEqual(first.view.state.fog?.memory, marker)
  assert.equal(second.view.state.fog?.explored.includes('G7'), false)
})

test('reacquiring a unit removes its old marker even if the old cell is still hidden', () => {
  const start = setup(unit('S1', 'D5'), unit('N1', 'D3'))
  const scan = play(start, [], [], undefined, true)
  const next = play(scan.full, [], [move('N1', 'D3', 'D4')], scan.view.state)
  assert.deepEqual(next.view.steps?.[0]?.state.fog?.memory, [{ id: 'N1', cell: 'D3', turn: 1 }])
  assert.deepEqual(next.view.state.fog?.memory, [])
  assert.equal(next.view.state.fog?.visible.includes('D3'), false)
  assert.ok(next.view.events.some(e => e.kind === 'spotted' && e.cell === 'D4'))
})

test('a blind shot at a hidden unit, empty cell or shield gives the same feedback', () => {
  const shoot = [attack('S1', 'D3')]
  const hit = setup(unit('S1', 'D5'), unit('N1', 'D3'))
  const miss = setup(unit('S1', 'D5'), unit('N1', 'C3'))
  const { view, full } = play(hit, shoot, [])
  assert.equal(full.pieces.find(p => p.id === 'N1')?.hp, 1)
  assert.deepEqual(view.events, [{ kind: 'unconfirmed', unitId: 'S1', cell: 'D3' }])
  assert.deepEqual(view, play(miss, shoot, []).view)
  assert.deepEqual(view, play(hit, shoot, [{ kind: 'defend', unitId: 'N1' }]).view)
  assert.doesNotMatch(JSON.stringify(view), /"N1"/)
})

test('a hit from outside vision reports damage without the shooter, for both sides', () => {
  const start = setup(unit('S1', 'D5'), unit('N1', 'D3'))
  for (const side of ['north', 'south'] as const) {
    const { view } = play(start, [attack('S1', 'D3')], [attack('N1', 'D5')], undefined, false, side)
    const damage = view.events.filter(e => e.kind === 'damage')
    assert.equal(damage.length, 1)
    assert.equal(damage[0]?.targetId, side === 'south' ? 'S1' : 'N1')
    assert.equal(damage[0]?.hpAfter, 1)
    assert.doesNotMatch(JSON.stringify(view), side === 'south' ? /"N1"/ : /"S1"/)
  }
})

test('a fighter spotted during movement can fire visibly before the observer dies', () => {
  const start = setup(unit('S1', 'B5', 1), unit('S2', 'G7'), unit('N1', 'C3'))
  const { view } = play(start, [move('S1', 'B5', 'B4', 'B3')], [attack('N1', 'B3')])
  assert.deepEqual(view.events.map(e => e.kind), ['moved', 'spotted', 'moved', 'hit', 'skipped', 'damage', 'lost'])
  assert.ok(view.firing?.pieces.some(p => p.id === 'N1'))
  assert.deepEqual(view.state.fog?.memory, [{ id: 'N1', cell: 'C3', turn: 1 }])
})

test('a visible death clears a contact even if its only observer dies at the same time', () => {
  const start = setup(unit('S1', 'D5', 1), unit('N1', 'D4', 1), unit('N2', 'G2'), unit('S2', 'G7'))
  const { view } = play(start, [attack('S1', 'D4')], [attack('N1', 'D5')])
  assert.deepEqual(view.state.fog?.memory, [])
  assert.equal(view.events.filter(e => e.kind === 'damage').length, 2)
  assert.equal(view.events.some(e => e.kind === 'lost'), false)
})

test('only visible contenders explain a blocked move, with no view beyond that step', () => {
  const walk = [move('S1', 'D5', 'D4', 'C4')]
  const hidden = setup(unit('S1', 'D5'), unit('N1', 'D3'))
  const { view } = play(hidden, walk, [move('N1', 'D3', 'D4')])
  assert.deepEqual(view.events, [{ kind: 'interrupted', unitId: 'S1', from: 'D5', to: 'D4', step: 1 }])
  assert.equal(view.state.fog?.explored.includes('B4'), false)
  assert.doesNotMatch(JSON.stringify(view), /"N1"|"D3"/)
  const visible = setup(unit('S1', 'D5'), unit('N1', 'C4'))
  const contested = play(visible, walk, [move('N1', 'C4', 'D4')]).view
  assert.equal(contested.events.filter(e => e.kind === 'stopped' && e.reason === 'contested').length, 2)
  const extra = setup(unit('S1', 'D5'), unit('N1', 'C4'), unit('N2', 'D3'))
  assert.deepEqual(play(extra, walk, [move('N1', 'C4', 'D4'), move('N2', 'D3', 'D4')]).view, contested)
})

test('a scan sees only the final survivors, expires before movement and never revises earlier frames', () => {
  const start = setup(unit('S1', 'D5'), unit('N1', 'D3', 1), unit('N2', 'F3'))
  const shot = [attack('S1', 'D3')]
  const path = [move('N2', 'F3', 'F2', 'E2')]
  const { view, full } = play(start, shot, path, undefined, true)
  const plain = play(start, shot, path).view
  assert.deepEqual(view.steps, plain.steps)
  assert.deepEqual(view.firing, plain.firing)
  assert.deepEqual(view.events, [...plain.events, { kind: 'spotted', unitId: 'N2', cell: 'E2' }])
  assert.equal(view.state.fog?.visible.length, 49)
  assert.equal(view.state.fog?.scanTurn, 1)
  assert.deepEqual(view.state.pieces, full.pieces)
  const next = play(full, [], [move('N2', 'E2', 'F2')], view.state)
  assert.deepEqual(next.view.steps?.map(s => s.step), [0])
  assert.deepEqual(next.view.firing?.fog?.memory, [{ id: 'N2', cell: 'E2', turn: 1 }])
  assert.equal(next.view.state.fog?.scanTurn, undefined)
  assert.equal(next.view.state.fog?.explored.length, 49)
  assert.equal(next.view.events.some(e => e.kind === 'lost' || e.kind === 'moved'), false)
})

test('even a hidden death cannot erase the last sighting when a blind attack lands', () => {
  const start = setup(unit('S1', 'D5'), unit('N1', 'D3', 1), unit('N2', 'G2'))
  const scan = play(start, [], [], undefined, true)
  const hit = play(scan.full, [attack('S1', 'D3')], [], scan.view.state)
  const miss = play(scan.full, [attack('S1', 'D3')], [move('N1', 'D3', 'C3')], scan.view.state)
  assert.equal(hit.full.pieces.some(p => p.id === 'N1'), false)
  assert.deepEqual(hit.view, miss.view)
  assert.deepEqual(hit.view.state.fog?.memory, scan.view.state.pieces
    .filter(p => p.side === 'north' && p.kind === 'unit').map(p => ({ id: p.id, cell: p.cell, turn: 1 })))
})
