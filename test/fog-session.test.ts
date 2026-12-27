import assert from 'node:assert/strict'
import { test } from 'node:test'
import { MatchSession } from '../src/match/session.ts'
import { planningMs } from '../src/scenarios/skirmish.ts'

function withdraw(game: MatchSession) {
  assert.ok(game.assign({ kind: 'move', unitId: 'S1', path: ['B6', 'B5'] }))
  assert.ok(game.assign({ kind: 'move', unitId: 'S2', path: ['D5', 'D6'] }))
}

function squad(game: MatchSession, side: 'north' | 'south') {
  return game.state.pieces.filter(p => p.side === side && p.kind === 'unit')
}

test('open mode stays the default, with all units and no scan', () => {
  const game = new MatchSession()
  assert.equal(game.mode, 'open')
  assert.equal(game.scanStatus, 'off')
  assert.equal(game.toggleScan(), false)
  assert.equal(game.state.fog, undefined)
  assert.equal(squad(game, 'north').length, 3)
  assert.deepEqual(game.ready(), new MatchSession('open').ready())
})

test('in fog, North advances instead of shooting the hidden fighter two cells away', () => {
  const game = new MatchSession('fog')
  assert.deepEqual(game.state.pieces.map(p => p.cell).sort(), ['B6', 'D1', 'D5', 'D7', 'F6'])
  const turn = game.ready()
  assert.ok(turn)
  assert.deepEqual(squad(game, 'north').map(p => p.cell), ['D4'])
  assert.deepEqual(squad(game, 'south').map(p => p.hp), [3, 3, 3])
  assert.equal(turn.events.some(e => e.kind === 'hit'), false)
  assert.doesNotMatch(JSON.stringify(turn), /"N1"|"N3"/)
})

test('queueing and cancelling a scan do not change orders or reveal a plan', () => {
  const game = new MatchSession('fog')
  withdraw(game)
  const before = structuredClone(game.state)
  const orders = game.orders
  assert.equal(game.scanStatus, 'available')
  assert.ok(game.toggleScan())
  assert.equal(game.scanStatus, 'queued')
  assert.deepEqual(game.orders, orders)
  assert.deepEqual(game.state, before)
  assert.ok(game.toggleScan())
  const turn = game.ready()
  assert.ok(turn)
  assert.equal(game.scanStatus, 'available')
  assert.equal(game.phase, 'resolving')
  assert.equal(game.toggleScan(), false)
  assert.deepEqual(game.state, turn.state)
  assert.deepEqual(squad(game, 'north'), [])
  assert.doesNotMatch(JSON.stringify(turn), /"N[123]"/)
  game.finishResolution()
  assert.deepEqual(game.state, turn.state)
  assert.ok(game.toggleScan())
})

test('a queued scan survives timeout, reveals only the final snapshot, and cannot be reused', () => {
  const game = new MatchSession('fog')
  withdraw(game)
  assert.ok(game.toggleScan())
  assert.equal(game.elapse(planningMs - 1), null)
  assert.deepEqual(squad(game, 'north'), [])
  const turn = game.elapse(1)
  assert.ok(turn?.scanned)
  assert.equal(game.scanStatus, 'spent')
  assert.equal(game.state.fog?.scanTurn, 1)
  assert.deepEqual(squad(game, 'north').map(p => p.cell), ['B3', 'D4', 'F3'])
  assert.deepEqual(turn.events.slice(-3), [
    { kind: 'spotted', unitId: 'N1', cell: 'B3' },
    { kind: 'spotted', unitId: 'N2', cell: 'D4' },
    { kind: 'spotted', unitId: 'N3', cell: 'F3' },
  ])
  assert.doesNotMatch(JSON.stringify([turn.events.slice(0, -3), turn.steps, turn.firing]), /"N[123]"/)
  game.finishResolution()
  assert.equal(game.toggleScan(), false)
  for (const unitId of ['S1', 'S2']) assert.ok(game.assign({ kind: 'defend', unitId }))
  const next = game.ready()
  assert.ok(next)
  assert.equal(next.state.fog?.scanTurn, undefined)
  assert.deepEqual(squad(game, 'north'), [])
  assert.deepEqual(squad(game, 'south').map(p => p.hp), [3, 3, 3])
  assert.equal(next.events.filter(e => e.kind === 'damage' && e.absorbed === 2).length, 2)
  assert.equal(turn.state.fog?.scanTurn, 1)
  assert.equal(new MatchSession('fog').scanStatus, 'available')
})

test('only North scans. Two hidden attackers fire on turn two and lose sight on turn three', () => {
  const game = new MatchSession('fog')
  withdraw(game)
  game.ready()
  game.finishResolution()
  const shots = game.ready()
  assert.ok(shots)
  assert.deepEqual(squad(game, 'south').map(p => p.hp), [1, 1, 3])
  assert.doesNotMatch(JSON.stringify(shots), /"N[123]"/)
  assert.equal(game.scanStatus, 'available')
  game.finishResolution()

  // With a permanent scan, two more shots here would instead kill the two wounded Humans.
  const advance = game.ready()
  assert.ok(advance)
  assert.deepEqual(squad(game, 'north').map(p => p.cell), ['B4', 'D5', 'F5'])
  assert.deepEqual(squad(game, 'south').map(p => p.hp), [1, 1, 3])
})

test('return fire using the scan stays unconfirmed until the wounded Orcs come into sight', () => {
  const game = new MatchSession('fog')
  withdraw(game)
  game.toggleScan()
  game.ready()
  game.finishResolution()
  assert.ok(game.assign({ kind: 'attack', unitId: 'S1', target: 'B3' }))
  assert.ok(game.assign({ kind: 'attack', unitId: 'S2', target: 'D4' }))
  const exchange = game.ready()
  assert.ok(exchange)
  assert.deepEqual(exchange.events.filter(e => e.kind === 'unconfirmed'), [
    { kind: 'unconfirmed', unitId: 'S1', cell: 'B3' },
    { kind: 'unconfirmed', unitId: 'S2', cell: 'D4' },
  ])
  assert.doesNotMatch(JSON.stringify(exchange.events), /"N[123]"/)
  assert.deepEqual(squad(game, 'south').map(p => p.hp), [1, 1, 3])
  assert.deepEqual(squad(game, 'north'), [])
  assert.deepEqual(game.state.fog?.memory, [
    { id: 'N1', cell: 'B3', turn: 1 },
    { id: 'N2', cell: 'D4', turn: 1 },
    { id: 'N3', cell: 'F3', turn: 1 },
  ])
  game.finishResolution()
  game.ready()
  assert.deepEqual(squad(game, 'north').map(p => p.hp), [1, 1, 3])
  assert.deepEqual(game.state.fog?.memory, [])
})
