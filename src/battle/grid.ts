import type { Board, Cell } from './types.ts'

export function isOnBoard(board: Board, cell: Cell): boolean {
  return typeof cell === 'string' && /^[A-Z][1-9][0-9]*$/.test(cell)
    && cell.charCodeAt(0) - 65 < board.width && Number(cell.slice(1)) <= board.height
}

export function distance(a: Cell, b: Cell): number {
  return Math.abs(a.charCodeAt(0) - b.charCodeAt(0))
    + Math.abs(Number(a.slice(1)) - Number(b.slice(1)))
}
