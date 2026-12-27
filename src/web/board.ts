import { orderIssue } from '../battle/orders.ts'
import type { BattleSnapshot, Order, Piece } from '../battle/types.ts'
import { routesFor } from '../match/paths.ts'
import { skirmishRules as rules } from '../scenarios/skirmish.ts'
import { $, at, button, cells, col, point, size, x, y } from './common.ts'
import { icon } from './icons.ts'
import { fieldNote, shade } from './fog.ts'
import type { PlayerView } from '../match/vision.ts'
import { nameOf, t } from './text.ts'

export interface Selection {
  piece: Piece
  mode: 'menu' | 'move' | 'attack' | 'defend' | 'inspect'
  draft?: Order
  route?: number
}

export function mountBoard() {
  document.documentElement.style.setProperty('--n', String(size))
  $('paths').setAttribute('viewBox', '0 0 '+size*100+' '+size*100)
  $('grid').innerHTML = cells.map(cell => `<button type="button" data-cell="${cell}" id="c-${cell}"></button>`).join('')
  $('axes').innerHTML = Array.from({ length: size }, (_, i) => {
    const pos = (i+.5)/size*100+'%'
    return `<span class="col" style="left:${pos}">${col(i)}</span><span class="row" style="top:${pos}">${i+1}</span>`
  }).join('')
}

export function health(hp: number, max: number) {
  return '<span class="health">'+Array.from({ length: max }, (_, i) =>
    `<i class="${i < hp ? 'full' : ''}"></i>`).join('')+'</span>'
}

function pieceHTML(p: Piece) {
  return `<div class="piece ${p.side} ${p.kind}" id="p-${p.id}" style="${at(p.cell)}">
    <i class="ring"></i><div class="model"><div class="sprite"></div></div>
    ${health(p.hp, p.kind === 'hq' ? 4 : 3)}</div>`
}

export function figures(state: PlayerView, step = false) {
  shade(state)
  const layer = $('figures')
  if (step) {
    // Animate only fighters seen at both ends of a step. Never tween unseen positions.
    for (const el of Array.from(layer.children)) {
      if (!state.pieces.some(p => 'p-'+p.id === el.id)) el.remove()
    }
    for (const piece of state.pieces) {
      const current = $('p-'+piece.id)
      if (current) current.style.cssText = at(piece.cell)
      else layer.insertAdjacentHTML('beforeend',pieceHTML(piece))
    }
  } else layer.innerHTML = state.pieces.map(pieceHTML).join('')
  for (const cell of cells) {
    const occupant = state.pieces.find(p => p.cell === cell)
    const note = fieldNote(state,cell)
    const tile = $('c-'+cell)
    tile.toggleAttribute('data-dark',!!note)
    tile.setAttribute('aria-label', occupant ? cell+' · '+nameOf(occupant)+' · '+occupant.hp+' HP' : note || cell)
  }
}

function pathHTML(p: Piece, order: Order, draft: boolean) {
  if (order.kind === 'defend') return ''
  const route = order.kind === 'move' ? order.path : [p.cell, order.target]
  const end = route.at(-1)!
  const start = route.at(-2)!
  const angle = Math.atan2(y(end)-y(start), x(end)-x(start))*180/Math.PI
  return `<g class="path ${order.kind} ${draft ? 'draft' : ''}">
    <polyline points="${route.map(point).join(' ')}" fill="none" stroke="#071218" stroke-width="9"/>
    <polyline points="${route.map(point).join(' ')}" fill="none" stroke="currentColor" stroke-width="5"/>
    <g transform="translate(${point(end)}) rotate(${angle})">
      ${order.kind === 'move' ? '<path d="M12 0 -12 -13 -6 0 -12 13Z" fill="currentColor"/>' :
      '<circle r="30" fill="none" stroke="currentColor" stroke-width="4"/><path d="M-39 0h19M20 0h19M0-39v19M0 20v19" stroke="currentColor" stroke-width="5"/>'}
    </g></g>`
}

export function targetOf(order: Order, unit: Piece) {
  return order.kind === 'attack' ? order.target : order.kind === 'move' ? order.path.at(-1)! : unit.cell
}

function showContext(state: BattleSnapshot, orders: readonly Order[], pick: Selection) {
  const {piece, mode, draft} = pick
  const anchor = draft ? targetOf(draft, piece) : piece.cell
  const assigned = orders.find(o => o.unitId === piece.id)
  let html = ''
  if (mode === 'inspect') {
    html = `<div class="inspect"><strong>${nameOf(piece)} · ${piece.cell}</strong><span>${piece.hp} HP · ${piece.kind === 'hq' ? t('Immobile base','Неподвижный штаб') : t('Damage 2 · Range 2','Урон 2 · Дальность 2')}</span></div>`
      + button('close', 'close', t('Close','Закрыть'), '', false)
  } else if (mode === 'menu') {
    html = button('move','move',t('Move','Ход'),'move')
      +button('attack','attack',t('Attack','Атака'),'attack')
      +button('defend','defend',t('Defend','Защита'),'defend')
      +(assigned ? button('clear','undo',t('Clear','Снять'),'clear') : '')
  } else if (draft) {
    const options = draft.kind === 'move' ? routesFor(state, piece.id, rules).get(anchor)?.length : 0
    html = button('close','close',t('Cancel','Отмена'),'',false)
      + ((options ?? 0) > 1 ? button('route','swap',t('Other route','Другой путь'),'other',false) : '')
      + button('confirm','check',t('Confirm','Принять'),'yes')
  }
  if (!html) return
  const above = y(anchor) >= Math.floor(size/2)
  $('context').innerHTML = `<div class="bubble ${above ? 'above' : 'below'} ${draft ? 'confirm' : ''}" style="${at(anchor)}">${html}</div>`
  const menu = $('context').firstElementChild as HTMLElement
  const max = $('grid').clientWidth - menu.offsetWidth/2 + 5
  const center = (x(anchor)+.5)/size*$('grid').clientWidth
  menu.style.left = Math.max(menu.offsetWidth/2-5, Math.min(center,max))+'px'
}

export function renderOrders(state: BattleSnapshot, orders: readonly Order[], pick?: Selection) {
  const { mode, piece, draft } = pick ?? {}
  const paths = mode === 'move' && piece ? routesFor(state,piece.id,rules) : null
  let lines = '', marks = ''
  for (const cell of cells) {
    const here = $('c-'+cell)
    const valid = mode === 'move' ? paths?.has(cell) : mode === 'attack' && piece
      && !orderIssue(state, rules, 'south', {kind:'attack',target:cell,unitId:piece.id})
    here.className = (cell === piece?.cell ? 'selected ' : '') + (valid ? 'valid '+mode : '')
    if (valid && cell !== piece?.cell) here.innerHTML = mode === 'attack' ? icon('attack') : '<i></i>'
    else here.innerHTML = ''
  }
  for (const unit of state.pieces) {
    if (unit.side !== 'south' || unit.kind !== 'unit') continue
    const order = orders.find(o => o.unitId === unit.id)
    const editing = unit.id === piece?.id
    const selected = editing && draft ? draft : order
    if (selected) lines += pathHTML(unit, selected, editing && !!draft)
    const glyph = order?.kind ?? 'alert'
    marks += `<span class="mark ${glyph}" style="${at(unit.cell)}">${icon(glyph)}</span>`
  }
  $('marks').innerHTML = marks
  $('paths').innerHTML = lines
  $('context').replaceChildren()
  if (pick) showContext(state, orders, pick)
}
