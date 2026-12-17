import type { Cell } from '../battle/types.ts'
import { skirmishRules } from '../scenarios/skirmish.ts'
import { icon, type Icon } from './icons.ts'

export const size = skirmishRules.board.width
export const $ = (id: string) => document.getElementById(id)!
export const col = (index: number) => String.fromCharCode(index + 65)
export const cells = Array.from({length: size * size}, (_, i) => col(i % size) + (1 + Math.floor(i / size)))
export const x = (cell: Cell) => cell.charCodeAt(0) - 65
export const y = (cell: Cell) => Number(cell.slice(1)) - 1
export const at = (cell: Cell) => `left:${(x(cell)+.5)/size*100}%;top:${(y(cell)+.5)/size*100}%`
export const point = (cell: Cell) => `${100*x(cell)+50},${100*y(cell)+50}`
export function button(action: string, glyph: Icon, text: string, style = '', visible = true) {
  return `<button type="button" class="${style}" data-action="${action}" aria-label="${text}" title="${text}">${icon(glyph)}${visible ? '<span>'+text+'</span>' : ''}</button>`
}
