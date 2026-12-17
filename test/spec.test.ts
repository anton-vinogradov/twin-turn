import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { resolveTurn } from '../src/battle/resolve.ts'
import type { BattleSnapshot, LockedPlan } from '../src/battle/types.ts'
import { createFirstBattle, firstBattleRules, recordedPlans } from '../src/scenarios/first-battle.ts'

const pages = [
  { path: 'first-battle.md', north: 'North', south: 'South', defend: 'defends',
    attack: 'attacks', jointAttack: 'both attack', and: 'and' },
  { path: 'ru/first-battle.md', north: 'Север', south: 'Юг', defend: 'защищается',
    attack: 'атакует', jointAttack: 'атакуют', and: 'и' },
]

function describePlan(state: BattleSnapshot, plan: LockedPlan, words: typeof pages[number]) {
  const orders = plan.orders.map(order => {
    const unit = state.pieces.find(piece => piece.id === order.unitId)
    assert.ok(unit && unit.kind === 'unit' && unit.side === plan.side, order.unitId)
    return { cell: unit.cell, order }
  }).sort((a, b) => a.cell.localeCompare(b.cell))

  // The replay table groups two attacks on the same cell in one sentence.
  const [a, b] = orders
  if (orders.length === 2 && a?.order.kind === 'attack' && b?.order.kind === 'attack'
      && a.order.target === b.order.target) {
    return `${a.cell} ${words.and} ${b.cell} ${words.jointAttack} ${a.order.target}.`
  }
  return orders.map(({ cell, order }) => {
    if (order.kind === 'attack') return `${cell} ${words.attack} ${order.target}.`
    if (order.kind === 'defend') return `${cell} ${words.defend}.`
    assert.equal(order.path[0], cell)
    return order.path.join(' → ') + '.'
  }).join(' ')
}

for (const words of pages) {
  test(`starting positions and recorded orders match docs/${words.path}`, () => {
    const page = readFileSync(new URL(`../docs/${words.path}`, import.meta.url), 'utf8')
    const rows = page.split(/\r?\n/).filter(line => line.startsWith('|'))
      .map(line => line.split('|').slice(1, -1).map(value => value.trim()))

    let state = createFirstBattle()
    for (const side of ['north', 'south'] as const) {
      const pieces = state.pieces.filter(piece => piece.side === side)
      const cells = (kind: 'unit' | 'hq') =>
        pieces.filter(piece => piece.kind === kind).map(piece => piece.cell).sort().join(', ')
      assert.deepEqual(rows.find(([name]) => name === words[side]), [words[side], cells('hq'), cells('unit')])
    }

    assert.ok(rows.some(([, south, north]) => south === words.south && north === words.north))
    const turns = rows.filter(([number]) => /^\d+$/.test(number ?? ''))
    assert.equal(turns.length, recordedPlans.length)
    for (const [index, plans] of recordedPlans.entries()) {
      const row = turns[index]
      assert.ok(row)
      assert.equal(row[0], String(index + 1))
      for (const side of ['south', 'north'] as const) {
        const plan = plans.find(candidate => candidate.side === side)
        assert.ok(plan)
        assert.equal(plan.turn, index + 1)
        assert.equal(describePlan(state, plan, words), row[side === 'south' ? 1 : 2], `turn ${plan.turn}, ${side}`)
      }
      state = resolveTurn(state, plans, firstBattleRules).state
    }
  })
}
