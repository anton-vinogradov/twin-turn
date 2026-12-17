import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { resolveTurn } from '../src/battle/resolve.ts'
import { createFirstBattle, firstBattleRules } from '../src/scenarios/first-battle.ts'

const command = fileURLToPath(new URL('../tools/replay.ts', import.meta.url))

function replay(...args: string[]) {
  return execFileSync(process.execPath, [command, ...args], { encoding: 'utf8' })
}

test('the replay explains the same battle in both languages and exports the raw events', () => {
  const en = replay()
  const ru = replay('--ru')
  assert.match(en, /North wins — enemy squad eliminated/)
  assert.match(ru, /Победил Север — отряд противника уничтожен/)
  assert.deepEqual(en.match(/^[1-5] .+$/gm), ru.match(/^[1-5] .+$/gm))
  const record = JSON.parse(replay('--json'))
  assert.equal(record.scenario, 'first-battle/v1')
  assert.deepEqual(record.initial, createFirstBattle())
  assert.deepEqual(record.rules, firstBattleRules)
  assert.equal(record.turns.length, 4)
  let state = record.initial
  for (const { plans, ...expected } of record.turns) {
    const replayed = resolveTurn(state, plans, record.rules)
    assert.deepEqual(replayed, expected)
    state = replayed.state
  }
  assert.deepEqual(record.turns[3].outcome, { kind: 'win', winner: 'north', reason: 'squad-eliminated' })
})
