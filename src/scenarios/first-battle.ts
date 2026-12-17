import type { BattleSnapshot, LockedPlan, MatchRules, Order } from '../battle/types.ts'

// docs/balance.md — keep this test profile separate from the resolver.
export const firstBattleRules: MatchRules = {
  board: { width: 5, height: 5 },
  moveRange: 2,
  attackRange: 2,
  damage: 2,
  defense: 2,
  turnLimit: 12,
}

const unitHealth = 3
const hqHealth = 4

export function createFirstBattle(): BattleSnapshot {
  return {
    completedTurns: 0,
    pieces: [
      { id: 'N1', side: 'north', kind: 'unit', cell: 'B2', hp: unitHealth },
      { id: 'N2', side: 'north', kind: 'unit', cell: 'D2', hp: unitHealth },
      { id: 'NH', side: 'north', kind: 'hq', cell: 'C1', hp: hqHealth },
      { id: 'S1', side: 'south', kind: 'unit', cell: 'B4', hp: unitHealth },
      { id: 'S2', side: 'south', kind: 'unit', cell: 'D4', hp: unitHealth },
      { id: 'SH', side: 'south', kind: 'hq', cell: 'C5', hp: hqHealth },
    ],
  }
}

function plans(turn: number, south: readonly Order[], north: readonly Order[]): readonly [LockedPlan, LockedPlan] {
  return [{ side: 'south', turn, orders: south }, { side: 'north', turn, orders: north }]
}

// The four consecutive turns in docs/first-battle.md. IDs follow pieces, not cells.
export const recordedPlans = [
  plans(1, [
    { unitId: 'S1', kind: 'move', path: ['B4', 'B3'] },
    { unitId: 'S2', kind: 'move', path: ['D4', 'C4', 'C3'] },
  ], [
    { unitId: 'N1', kind: 'move', path: ['B2', 'B3'] },
    { unitId: 'N2', kind: 'defend' },
  ]),
  plans(2, [
    { unitId: 'S1', kind: 'attack', target: 'B2' },
    { unitId: 'S2', kind: 'defend' },
  ], [
    { unitId: 'N1', kind: 'attack', target: 'C3' },
    { unitId: 'N2', kind: 'attack', target: 'C3' },
  ]),
  plans(3, [
    { unitId: 'S1', kind: 'attack', target: 'B2' },
    { unitId: 'S2', kind: 'attack', target: 'C1' },
  ], [
    { unitId: 'N1', kind: 'attack', target: 'B4' },
    { unitId: 'N2', kind: 'attack', target: 'C3' },
  ]),
  plans(4, [
    { unitId: 'S1', kind: 'move', path: ['B4', 'C4', 'C3'] },
  ], [
    { unitId: 'N2', kind: 'attack', target: 'C3' },
  ]),
] as const
