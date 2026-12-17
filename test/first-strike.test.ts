import assert from 'node:assert/strict'
import { test } from 'node:test'
import { routesFor } from '../src/match/paths.ts'
import { MatchSession } from '../src/match/session.ts'
import { skirmishRules } from '../src/scenarios/skirmish.ts'

test('First Strike trailer: the default flank routes lead to a joint HQ strike on turn four', () => {
  const game = new MatchSession()
  function move(unitId: string, target: string) {
    const first = routesFor(game.state, unitId, skirmishRules).get(target)?.[0]
    assert.ok(first && game.assign(first))
  }
  function resolve() {
    const turn = game.ready()
    assert.ok(turn)
    game.finishResolution()
    return turn.events
  }

  move('S1', 'B4')
  move('S3', 'F4')
  resolve()
  assert.equal(game.state.pieces.find(p => p.id === 'S2')?.hp, 1)

  move('S1', 'C3')
  move('S3', 'E3')
  const second = resolve()
  assert.deepEqual(second.filter(e => e.kind === 'missed').map(e => e.cell), ['B4', 'F4'])
  assert.ok(!game.state.pieces.some(p => p.id === 'S2'))

  move('S1', 'C1')
  move('S3', 'E1')
  const third = resolve()
  assert.equal(third.filter(e => e.kind === 'missed').length, 3)

  for (const unitId of ['S1', 'S3']) assert.ok(game.assign({ kind: 'attack', unitId, target: 'D1' }))
  const fourth = resolve()
  assert.deepEqual(fourth.filter(e => e.kind === 'hit').map(e => e.cell), ['D1', 'D1'])
  assert.deepEqual(game.outcome, { kind: 'win', winner: 'south', reason: 'hq-destroyed' })
  assert.equal(game.phase, 'finished')
})
