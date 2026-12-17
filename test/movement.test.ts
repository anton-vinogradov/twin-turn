import assert from 'node:assert/strict'
import { test } from 'node:test'
import { distance } from '../src/battle/grid.ts'
import { resolveMovement, resolveStep } from '../src/battle/movement.ts'
import type { Cell, MoveOrder, Piece, Side } from '../src/battle/types.ts'

const board = { width: 5, height: 5 }

// For these examples a unit keeps its starting cell as its ID throughout the turn.
function unit(cell: Cell, side: Side = 'north'): Piece {
  return { id: cell, cell, kind: 'unit', side, hp: 3 }
}

function move(start: Cell, ...path: Cell[]): MoveOrder {
  return { kind: 'move', unitId: start, path: [start, ...path] }
}

test('MOVE-01 to MOVE-03: a three-way contest blocks a follower but not a distant unit', () => {
  const pieces = [
    unit('C4', 'south'), unit('C5', 'south'), unit('B3'), unit('D3'), unit('A1'),
  ]
  const orders = [
    move('C4', 'C3'), move('C5', 'C4'), move('B3', 'C3'), move('D3', 'C3'), move('A1', 'A2'),
  ]
  const inputs = structuredClone({ pieces, orders })
  const result = resolveMovement(board, pieces, orders)
  assert.deepEqual({ pieces, orders }, inputs)
  assert.deepEqual(result.pieces.map(p => p.cell), ['C4', 'C5', 'B3', 'D3', 'A2'])
  assert.deepEqual(result.events, [
    { kind: 'moved', unitId: 'A1', step: 1, from: 'A1', to: 'A2' },
    { kind: 'stopped', unitId: 'B3', step: 1, from: 'B3', to: 'C3', reason: 'contested' },
    { kind: 'stopped', unitId: 'C4', step: 1, from: 'C4', to: 'C3', reason: 'contested' },
    { kind: 'stopped', unitId: 'C5', step: 1, from: 'C5', to: 'C4', reason: 'occupied' },
    { kind: 'stopped', unitId: 'D3', step: 1, from: 'D3', to: 'C3', reason: 'contested' },
  ])
  assert.deepEqual(resolveMovement(board, pieces, orders.toReversed()), result)
  assert.deepEqual(resolveMovement(board, pieces.toReversed(), orders), {
    pieces: result.pieces.toReversed(), events: result.events,
  })
})

test('MOVE-01: an occupant may leave a contested cell', () => {
  const pieces = [unit('C4'), unit('B3'), unit('C3', 'south')]
  const orders = [move('C4', 'C3'), move('B3', 'C3'), move('C3', 'D3')]
  const result = resolveMovement(board, pieces, orders)
  assert.deepEqual(result.pieces.map(p => p.cell), ['C4', 'B3', 'D3'])
})

test('MOVE-02: a stationary unit stops the entire line without generating its own event', () => {
  const pieces = [unit('A3'), unit('B3'), unit('C3'), unit('D3')]
  const orders = [move('A3', 'B3'), move('B3', 'C3'), move('C3', 'D3')]
  const result = resolveMovement(board, pieces, orders)
  assert.deepEqual(result.pieces, pieces)
  assert.deepEqual(result.events.map(event => event.unitId), ['A3', 'B3', 'C3'])
  assert.ok(result.events.every(event => event.kind === 'stopped' && event.reason === 'occupied'))
  assert.deepEqual(resolveMovement(board, pieces, []), { pieces, events: [] })
})

test('MOVE-04: both units stop in a swap, and a contest takes precedence over a swap', () => {
  const pieces = [unit('C4'), unit('C3', 'south')]
  const swap = [move('C4', 'C3'), move('C3', 'C4')]
  const result = resolveMovement(board, pieces, swap)
  assert.deepEqual(result.pieces, pieces)
  assert.equal(result.events.length, 2)
  assert.ok(result.events.every(event => event.kind === 'stopped' && event.reason === 'swap'))

  const overlap = resolveMovement(board, [...pieces, unit('B3')], [...swap, move('B3', 'C3')])
  assert.deepEqual(overlap.events, [
    { kind: 'stopped', unitId: 'B3', step: 1, from: 'B3', to: 'C3', reason: 'contested' },
    { kind: 'stopped', unitId: 'C3', step: 1, from: 'C3', to: 'C4', reason: 'swap' },
    { kind: 'stopped', unitId: 'C4', step: 1, from: 'C4', to: 'C3', reason: 'contested' },
  ])
})

test('MOVE-05 and MOVE-06: the whole line advances into vacated cells', () => {
  const pieces = [unit('A3'), unit('B3', 'south'), unit('C3')]
  const orders = [move('A3', 'B3'), move('B3', 'C3'), move('C3', 'D3')]
  const result = resolveMovement(board, pieces, orders)
  assert.deepEqual(result.pieces.map(p => p.cell), ['B3', 'C3', 'D3'])
  assert.ok(result.events.every(event => event.kind === 'moved'))
})

test('MOVE-07: four units can rotate together in a closed loop', () => {
  const pieces = [unit('B2'), unit('C2'), unit('C3'), unit('B3')]
  const orders = [move('B2', 'C2'), move('C2', 'C3'), move('C3', 'B3'), move('B3', 'B2')]
  const result = resolveMovement(board, pieces, orders)
  assert.deepEqual(result.pieces.map(p => p.cell), ['C2', 'C3', 'B3', 'B2'])
})

test('MOVE-08: two paths cross on different steps, with events sorted by step then ID', () => {
  const pieces = [unit('C5', 'south'), unit('B3')]
  const orders = [move('C5', 'C4', 'C3'), move('B3', 'C3', 'D3')]
  const result = resolveMovement(board, pieces, orders)
  assert.deepEqual(result.pieces.map(p => p.cell), ['C3', 'D3'])
  assert.deepEqual(result.events, [
    { kind: 'moved', unitId: 'B3', step: 1, from: 'B3', to: 'C3' },
    { kind: 'moved', unitId: 'C5', step: 1, from: 'C5', to: 'C4' },
    { kind: 'moved', unitId: 'B3', step: 2, from: 'C3', to: 'D3' },
    { kind: 'moved', unitId: 'C5', step: 2, from: 'C4', to: 'C3' },
  ])
})

test('MOVE-09: the board edge and HQ block direct step attempts before contests', () => {
  const hq: Piece = { kind: 'hq', id: 'HQ', side: 'south', hp: 4, cell: 'B2' }
  const pieces = [unit('A1'), unit('B1'), hq, unit('C2')]
  const result = resolveStep(board, pieces, new Map([['A1', 'A0'], ['B1', 'B2'], ['C2', 'B2']]))
  assert.deepEqual(result.pieces, pieces)
  assert.deepEqual(result.events, [
    { kind: 'stopped', unitId: 'A1', step: 1, from: 'A1', to: 'A0', reason: 'boundary' },
    { kind: 'stopped', unitId: 'B1', step: 1, from: 'B1', to: 'B2', reason: 'barrier' },
    { kind: 'stopped', unitId: 'C2', step: 1, from: 'C2', to: 'B2', reason: 'barrier' },
  ])
})

test('ASCII event order is independent of piece order, board position and locale', () => {
  const pieces = [{ ...unit('A1'), id: 'a' }, { ...unit('A3'), id: 'Z' }]
  const result = resolveStep(board, pieces, new Map([['a', 'A2'], ['Z', 'A2']]))
  assert.deepEqual(result.pieces, pieces)
  assert.deepEqual(result.events.map(event => event.unitId), ['Z', 'a'])
})

test('MOVE-10 A: a failed step drops the rest of that route while other units continue', () => {
  const pieces = [unit('B3'), unit('C4'), unit('C1')]
  const orders = [move('B3', 'C3', 'D3'), move('C4', 'C3', 'C2'), move('C1', 'C2', 'C3')]
  const result = resolveMovement(board, pieces, orders)
  assert.deepEqual(result.pieces.map(p => p.cell), ['B3', 'C4', 'C3'])
  assert.deepEqual(result.events.filter(event => event.step === 2), [
    { kind: 'moved', unitId: 'C1', step: 2, from: 'C2', to: 'C3' },
  ])
})

test('a finished path holds its last cell on subsequent steps', () => {
  const result = resolveMovement(board, [unit('B3'), unit('C5')], [
    move('B3', 'C3'), move('C5', 'C4', 'C3'),
  ])
  assert.deepEqual(result.pieces.map(p => p.cell), ['C3', 'C4'])
  assert.deepEqual(result.events.at(-1), {
    kind: 'stopped', unitId: 'C5', step: 2, from: 'C4', to: 'C3', reason: 'occupied',
  })
})

test('every step on a 2 × 2 board preserves occupancy, adjacency and side symmetry', () => {
  const small = { width: 2, height: 2 }
  const cells = ['A1', 'A2', 'B1', 'B2']
  const opposite = new Map([['A1', 'B2'], ['A2', 'B1'], ['B1', 'A2'], ['B2', 'A1']])
  function rotate(cell: Cell): Cell {
    const rotated = opposite.get(cell)
    assert.ok(rotated)
    return rotated
  }

  // Each cell is empty, holds a stationary unit, or sends a unit to either neighbor.
  for (let layout = 0; layout < 4 ** cells.length; layout++) {
    const pieces: Piece[] = []
    const attempts = new Map<string, Cell>()
    for (const [index, cell] of cells.entries()) {
      const choice = Math.floor(layout / 4 ** index) % 4
      if (choice === 0) continue
      pieces.push(unit(cell, index % 2 === 0 ? 'north' : 'south'))
      if (choice === 1) continue
      const to = cells.filter(target => distance(cell, target) === 1)[choice - 2]
      assert.ok(to)
      attempts.set(cell, to)
    }

    const result = resolveStep(small, pieces, attempts)
    assert.equal(new Set(result.pieces.map(p => p.cell)).size, pieces.length)
    assert.equal(result.events.length, attempts.size)
    const reverse = resolveStep(small, pieces.toReversed(), new Map([...attempts].reverse()))
    assert.deepEqual(reverse.events, result.events)
    assert.deepEqual(reverse.pieces, result.pieces.toReversed())
    for (const piece of result.pieces) {
      assert.ok(piece.cell === piece.id || piece.cell === attempts.get(piece.id))
      assert.ok(distance(piece.id, piece.cell) <= 1)
    }
    const rotatePiece = (piece: Piece): Piece => ({
      ...piece, side: piece.side === 'north' ? 'south' : 'north', cell: rotate(piece.cell),
    })
    const rotated = resolveStep(small, pieces.map(rotatePiece), new Map(
      Array.from(attempts, ([id, to]) => [id, rotate(to)]),
    ))
    assert.deepEqual(rotated.pieces, result.pieces.map(rotatePiece))
    assert.deepEqual(rotated.events, result.events.map(event => ({
      ...event, from: rotate(event.from), to: rotate(event.to),
    })))
  }
})
