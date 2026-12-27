import assert from 'node:assert/strict'
import { test } from 'node:test'
import { botLayout, Deployment, type Layout } from '../src/match/deployment.ts'
import { routesFor } from '../src/match/paths.ts'
import { MatchSession } from '../src/match/session.ts'
import { initialView, type PlayerView } from '../src/match/vision.ts'
import { createSkirmish, planningMs, skirmishRules as rules } from '../src/scenarios/skirmish.ts'

const layouts = ['wide', 'tight'] as const

function orcs(view: PlayerView) {
  return view.pieces.filter(p => p.side === 'north' && p.kind === 'unit').map(p => p.cell)
}

function move(game: MatchSession, id: string, cell: string) {
  const route = routesFor(game.state, id, rules).get(cell)?.[0]
  assert.ok(route && game.assign(route))
}

function resolve(game: MatchSession) {
  const turn = game.ready()
  assert.ok(turn)
  game.finishResolution()
  return turn
}

test('bot layouts repeat independently of edits and fixed starts are unchanged', () => {
  assert.throws(() => botLayout(-1), RangeError)
  assert.deepEqual(Array.from({ length: 8 }, (_, i) => botLayout(i)), [
    'tight', 'wide', 'wide', 'tight', 'tight', 'wide', 'wide', 'tight',
  ])
  const setup = new Deployment('wide')
  assert.equal(setup.layout, 'wide')
  setup.select('tight')
  setup.select('wide')
  assert.deepEqual(resolve(setup.lock()), resolve(new MatchSession('fog')))
  assert.deepEqual(new MatchSession().state, createSkirmish({ north: 'wide', south: 'wide' }))
})

test('all four starts keep the other layout out of both views and the first bot plan', () => {
  for (const south of layouts) for (const north of layouts) {
    const setup = new Deployment(north)
    setup.select(south)
    const preview = setup.state
    const start = createSkirmish({ north, south })
    assert.deepEqual(preview, initialView(createSkirmish({ south }), 'south', rules.board))
    assert.deepEqual(preview.pieces.map(p => p.cell), ['D1', 'B6', 'D5', south === 'wide' ? 'F6' : 'E6', 'D7'])
    const bot = initialView(start, 'north', rules.board)
    assert.deepEqual(bot, initialView(createSkirmish({ north }), 'north', rules.board))
    assert.deepEqual(bot.pieces.map(p => p.cell), [north === 'wide' ? 'B2' : 'C2', 'D3', 'F2', 'D1', 'D7'])

    const game = setup.lock()
    assert.deepEqual(game.state, preview)
    assert.ok(game.toggleScan())
    const opening = resolve(game)
    assert.ok(opening.scanned)
    assert.deepEqual(orcs(opening.state), [north === 'wide' ? 'B3' : 'C3', 'D4', 'F3'])
  }
})

test('only the first lock starts a match and later edits cannot reset its clock or orders', () => {
  const setup = new Deployment('wide')
  setup.select('tight')
  const game = setup.lock()
  assert.equal(game.mode, 'fog')
  assert.equal(game.remainingMs, planningMs)
  assert.deepEqual(game.orders, [])
  assert.ok(game.assign({ kind: 'defend', unitId: 'S3' }))
  game.elapse(250)
  setup.select('wide')
  assert.equal(setup.layout, 'tight')
  assert.equal(setup.lock(), game)
  assert.equal(game.remainingMs, planningMs - 250)
  assert.equal(game.orders.length, 1)
})

test('bringing the right flank inward trades F4 for a view of two Orcs from E4', () => {
  for (const south of layouts) {
    const setup = new Deployment('tight')
    setup.select(south)
    const game = setup.lock()
    const routes = routesFor(game.state, 'S3', rules)
    assert.equal(routes.has('E4'), south === 'tight')
    assert.equal(routes.has('F4'), south === 'wide')
    move(game, 'S3', south === 'tight' ? 'E4' : 'F4')
    move(game, 'S2', 'D6')
    resolve(game)
    assert.deepEqual(orcs(game.state), south === 'tight' ? ['D4', 'F3'] : ['F3'])
  }
})

test('the original double flank needs a different second move when North closes C3', () => {
  for (const north of layouts) for (const secondMove of ['C3', 'B2']) {
    const game = new Deployment(north).lock()
    move(game, 'S1', 'B4')
    move(game, 'S3', 'F4')
    resolve(game)
    assert.equal(orcs(game.state)[0], north === 'wide' ? 'B3' : 'C3')

    move(game, 'S1', secondMove)
    move(game, 'S3', 'E3')
    const turn = resolve(game)
    const clear = secondMove === (north === 'wide' ? 'C3' : 'B2')
    assert.equal(turn.events.some(e => e.kind === 'stopped' && e.unitId === 'S1'), !clear)
    assert.equal(routesFor(game.state, 'S1', rules).has('C1'), clear)
    if (clear) move(game, 'S1', 'C1')
    move(game, 'S3', 'E1')
    resolve(game)

    if (clear) assert.ok(game.assign({ kind: 'attack', unitId: 'S1', target: 'D1' }))
    assert.ok(game.assign({ kind: 'attack', unitId: 'S3', target: 'D1' }))
    resolve(game)
    assert.deepEqual(game.outcome, clear ? { kind: 'win', winner: 'south', reason: 'hq-destroyed' } : { kind: 'continue' })
    if (!clear) assert.equal(game.state.pieces.find(p => p.id === 'NH')?.hp, 2)
  }
})

function opening(north: Layout, scan: boolean) {
  const game = new Deployment(north).lock()
  move(game, 'S1', 'B5')
  move(game, 'S2', 'D6')
  if (scan) assert.ok(game.toggleScan())
  return { game, turn: resolve(game) }
}

test('one Orc, two starts: identical unscanned replays, different shots after a scan', () => {
  assert.deepEqual(opening('wide', false).turn, opening('tight', false).turn)
  for (const north of layouts) for (const target of ['B3', 'C4']) {
    const { game, turn } = opening(north, true)
    const wide = north === 'wide'
    assert.equal(orcs(turn.state)[0], wide ? 'B3' : 'C3')
    assert.ok(game.assign({ kind: 'defend', unitId: 'S2' }))
    assert.ok(game.assign({ kind: 'attack', unitId: 'S1', target }))
    const shot = resolve(game)
    const event = shot.events.find(e => 'unitId' in e && e.unitId === 'S1')
    assert.equal(event?.kind, target === 'B3' ? 'unconfirmed' : wide ? 'missed' : 'hit')
    // B3 is in fog during the shot. Verify damage when the Orc comes into sight.
    resolve(game)
    const hit = target === (wide ? 'B3' : 'C4')
    assert.equal(game.state.pieces.find(p => p.id === 'N1')?.hp, hit ? 1 : 3)
  }
})
