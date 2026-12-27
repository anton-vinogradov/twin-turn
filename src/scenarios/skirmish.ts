import type { BattleSnapshot, Cell, MatchRules, Side } from '../battle/types.ts'
import { firstBattleRules } from './first-battle.ts'

export const skirmishRules: MatchRules = {
  ...firstBattleRules,
  board: { width: 7, height: 7 },
}

export const planningMs = 30_000

export type Layout = 'wide' | 'tight'
export const flankCells: Readonly<Record<Layout, Cell>> = { wide: 'F6', tight: 'E6' }

// Each side can bring its right flank one cell closer to the center.
export function createSkirmish(layouts: Partial<Record<Side, Layout>> = {}): BattleSnapshot {
  return {
    completedTurns: 0,
    pieces: [
      { id: 'N1', side: 'north', kind: 'unit', cell: layouts.north === 'tight' ? 'C2' : 'B2', hp: 3 },
      { id: 'N2', side: 'north', kind: 'unit', cell: 'D3', hp: 3 },
      { id: 'N3', side: 'north', kind: 'unit', cell: 'F2', hp: 3 },
      { id: 'NH', side: 'north', kind: 'hq', cell: 'D1', hp: 4 },
      { id: 'S1', side: 'south', kind: 'unit', cell: 'B6', hp: 3 },
      { id: 'S2', side: 'south', kind: 'unit', cell: 'D5', hp: 3 },
      { id: 'S3', side: 'south', kind: 'unit', cell: flankCells[layouts.south ?? 'wide'], hp: 3 },
      { id: 'SH', side: 'south', kind: 'hq', cell: 'D7', hp: 4 },
    ],
  }
}
