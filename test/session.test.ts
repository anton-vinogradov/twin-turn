import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MatchSession } from '../src/match/session.ts'
import { createSkirmish, planningMs, skirmishRules } from '../src/scenarios/skirmish.ts'

test('planning exposes only South orders and rejects orders for other pieces', () => {
  const game = new MatchSession()
  assert.equal(game.phase, 'planning')
  assert.equal(game.remainingMs, 30_000)
  assert.deepEqual(game.outcome, { kind: 'continue' })
  assert.deepEqual(skirmishRules.board, { width: 7, height: 7 })
  assert.deepEqual(game.state, createSkirmish())
  assert.deepEqual(game.state.pieces.map(p => [p.id, p.cell, p.hp]), [
    ['N1', 'B2', 3], ['N2', 'D3', 3], ['N3', 'F2', 3], ['NH', 'D1', 4],
    ['S1', 'B6', 3], ['S2', 'D5', 3], ['S3', 'F6', 3], ['SH', 'D7', 4],
  ])
  assert.deepEqual(game.orders, [])
  for (const unitId of ['N1', 'NH', 'SH', 'unknown']) {
    assert.equal(game.assign({ kind: 'defend', unitId }), false)
    assert.equal(game.cancel(unitId), false)
  }
  assert.deepEqual(game.orders, [])
  assert.ok(game.assign({ kind: 'defend', unitId: 'S1' }))
  assert.deepEqual(game.orders, [{ kind: 'defend', unitId: 'S1' }])
})

test('timeout uses the last confirmed replacement and skips a canceled order', () => {
  const game = new MatchSession()
  assert.ok(game.assign({ kind: 'attack', unitId: 'S1', target: 'B4' }))
  assert.ok(game.assign({ kind: 'defend', unitId: 'S2' }))
  assert.equal(game.elapse(29_999), null)
  assert.equal(game.remainingMs, 1)

  const path = ['B6', 'B5']
  assert.ok(game.assign({ kind: 'move', unitId: 'S1', path }))
  path.push('D5')
  assert.equal(game.assign({ kind: 'move', unitId: 'S1', path }), false)
  assert.equal(game.cancel('S2'), true)
  assert.equal(game.cancel('S2'), false)
  assert.deepEqual(game.orders, [{ kind: 'move', unitId: 'S1', path: ['B6', 'B5'] }])

  const turn = game.elapse(1)
  assert.ok(turn)
  assert.equal(game.phase, 'resolving')
  assert.equal(game.remainingMs, 0)
  assert.equal(game.ready(), null)
  assert.equal(game.elapse(1), null)
  assert.deepEqual(turn.events.filter(e => e.kind === 'skipped'), [
    { kind: 'skipped', unitId: 'S2', cell: 'D5' },
    { kind: 'skipped', unitId: 'S3', cell: 'F6' },
  ])
  assert.deepEqual(turn.events.filter(e => e.kind === 'moved'), [
    { kind: 'moved', unitId: 'N1', from: 'B2', to: 'B3', step: 1 },
    { kind: 'moved', unitId: 'N3', from: 'F2', to: 'F3', step: 1 },
    { kind: 'moved', unitId: 'S1', from: 'B6', to: 'B5', step: 1 },
  ])
  assert.equal(game.state.pieces.find(p => p.id === 'S2')?.hp, 1)
})

test('Ready resolves once, preserves the result during playback and resets only on completion', () => {
  const game = new MatchSession()
  assert.ok(game.assign({ kind: 'defend', unitId: 'S1' }))
  game.elapse(4_000)
  game.finishResolution()
  assert.equal(game.remainingMs, 26_000)
  const turn = game.ready()
  assert.ok(turn)
  assert.equal(game.phase, 'resolving')
  assert.equal(game.state.completedTurns, 1)
  assert.deepEqual(game.state, turn.state)
  assert.deepEqual(game.outcome, turn.outcome)
  assert.equal(game.assign({ kind: 'defend', unitId: 'S2' }), false)
  assert.equal(game.cancel('S1'), false)
  assert.equal(game.ready(), null)
  assert.equal(game.elapse(50_000), null)
  assert.equal(game.remainingMs, 26_000)
  assert.deepEqual(game.orders, [{ kind: 'defend', unitId: 'S1' }])
  assert.deepEqual(game.state, turn.state)

  game.finishResolution()
  assert.equal(game.phase, 'planning')
  assert.deepEqual(game.orders, [])
  assert.equal(game.remainingMs, 30_000)
  game.elapse(500)
  game.finishResolution()
  assert.equal(game.remainingMs, 29_500)
})

test('North commits to the opening target and plans again from the retreat', () => {
  const game = new MatchSession()
  assert.ok(game.assign({ kind: 'attack', unitId: 'S2', target: 'D3' }))
  assert.ok(game.cancel('S2'))
  game.elapse(3_000)
  assert.ok(game.assign({ kind: 'move', unitId: 'S2', path: ['D5', 'D6'] }))
  const retreat = game.ready()
  assert.ok(retreat)
  assert.deepEqual(retreat.events.filter(e => e.kind === 'missed'), [
    { kind: 'missed', unitId: 'N2', cell: 'D5', reason: 'empty' },
  ])
  game.finishResolution()
  const advance = game.ready()
  assert.ok(advance)
  assert.deepEqual(advance.events.filter(e => e.kind === 'moved'), [
    { kind: 'moved', unitId: 'N1', from: 'B3', to: 'B4', step: 1 },
    { kind: 'moved', unitId: 'N2', from: 'D3', to: 'D4', step: 1 },
    { kind: 'moved', unitId: 'N3', from: 'F3', to: 'F4', step: 1 },
  ])
})

test('a late clock update ends just one turn and an idle player loses on turn four', () => {
  const game = new MatchSession()
  for (const ms of [0, -1, NaN, Infinity]) assert.equal(game.elapse(ms), null)
  assert.equal(game.remainingMs, 30_000)
  const first = game.elapse(100_000)
  assert.ok(first)
  assert.deepEqual(first, new MatchSession().ready())
  assert.equal(game.remainingMs, 0)
  game.finishResolution()
  assert.equal(game.remainingMs, 30_000)
  for (const turn of [2, 3]) {
    assert.equal(game.elapse(planningMs)?.state.completedTurns, turn)
    assert.deepEqual(game.outcome, { kind: 'continue' })
    game.finishResolution()
  }
  const last = game.elapse(planningMs)
  assert.ok(last)
  assert.equal(game.phase, 'resolving')
  assert.deepEqual(game.outcome, { kind: 'win', winner: 'north', reason: 'squad-eliminated' })
  game.finishResolution()
  game.finishResolution()
  assert.equal(game.phase, 'finished')
  assert.equal(game.elapse(30_000), null)
  assert.equal(game.ready(), null)
  assert.equal(game.state.completedTurns, 4)

  const rematch = new MatchSession()
  assert.equal(rematch.phase, 'planning')
  assert.deepEqual(rematch.state, createSkirmish())
  assert.equal(rematch.remainingMs, 30_000)
  assert.deepEqual(rematch.orders, [])
})

test('defending through the turn limit ends the match with no further planning', () => {
  const game = new MatchSession()
  for (let turn = 1; turn <= skirmishRules.turnLimit; turn++) {
    assert.ok(game.assign({ kind: 'defend', unitId: 'S1' }))
    assert.ok(game.assign({ kind: 'defend', unitId: 'S2' }))
    assert.ok(game.assign({ kind: 'defend', unitId: 'S3' }))
    assert.equal(game.ready()?.state.completedTurns, turn)
    game.finishResolution()
  }
  assert.deepEqual(game.outcome, { kind: 'draw', reason: 'turn-limit' })
  assert.equal(game.phase, 'finished')
  assert.equal(game.assign({ kind: 'defend', unitId: 'S1' }), false)
  assert.equal(game.ready(), null)
})
