import type { BattleSnapshot, TurnResult, BattleEvent } from '../battle/types.ts'
import { $, at, point } from './common.ts'
import { icon } from './icons.ts'
import type { SoundFX } from './sound.ts'
import { stopText, t } from './text.ts'

export interface Round {
  start: BattleSnapshot
  result: TurnResult
  expired: boolean
}

export function explain(event: BattleEvent, state: BattleSnapshot) {
  const who = 'unitId' in event ? state.pieces.find(p => p.id === event.unitId)?.cell : ''
  switch (event.kind) {
    case 'moved': return event.from+' → '+event.to
    case 'stopped': return event.from+' × '+event.to+' · '+stopText(event.reason)
    case 'skipped': return who+t(' · no order',' · без приказа')
    case 'defended': return who+t(' · defense',' · защита')
    case 'hit': return who+' → '+event.cell+t(' · hit',' · попадание')
    case 'missed': return who+' → '+event.cell+(event.reason === 'empty'
      ? t(' · empty',' · цель ушла') : t(' · friendly unit',' · свой юнит'))
    case 'damage': return event.cell+' · '+event.hpBefore+' → '+event.hpAfter+' HP'
      +(event.absorbed ? t(' · blocked ',' · защита ')+event.absorbed : '')
      +(!event.hpAfter ? t(' · lost',' · потеря') : '')
  }
}

function pop(cell: string, value: string, style = '') {
  $('effects').insertAdjacentHTML('beforeend', `<span class="pop ${style}" style="${at(cell)}">${value}</span>`)
}

// All movement, attacks and losses come from the already-resolved turn.
export async function playRound(round: Round, audio: SoundFX, skipped: () => boolean) {
  const { start, result } = round
  const { events } = result
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const wait = async (ms: number) => {
    const end = performance.now() + (reduced ? ms / 3 : ms)
    while (!skipped() && performance.now() < end) await new Promise(resolve => setTimeout(resolve, 25))
  }
  $('game').classList.add('resolving')
  for (const e of events) if (e.kind === 'defended') {
    $('p-'+e.unitId).insertAdjacentHTML('beforeend','<div class="guard">'+icon('defend')+'</div>')
  }
  if (events.some(e => e.kind === 'defended')) audio.play('shield')
  await wait(210)
  const steps = events.filter(e => e.kind === 'stopped' || e.kind === 'moved')
  for (const step of new Set(steps.map(e => e.step))) {
    if (skipped()) break
    audio.play('move')
    for (const e of steps) {
      if (e.step !== step) continue
      const el = $('p-'+e.unitId)
      if (e.kind === 'moved') el.style.cssText = at(e.to)
      else {
        el.classList.add('jolt')
        pop(e.from, stopText(e.reason), 'stop')
      }
    }
    await wait(360)
  }
  let shots = ''
  for (const e of events) {
    if (e.kind !== 'missed' && e.kind !== 'hit') continue
    const unit = start.pieces.find(p => p.id === e.unitId)!
    shots += `<g class="shot ${unit.side}"><polyline points="${point(unit.cell)} ${point(e.cell)}"/></g>`
  }
  if (shots && !skipped()) {
    audio.play('fire')
    $('paths').innerHTML = shots
    await wait(230)
  }
  if (!skipped()) {
    for (const e of events) {
      if (e.kind === 'missed') {
        const misses = events.filter(other => other.kind === 'missed' && other.cell === e.cell)
        if (misses[0] === e) pop(e.cell,t('MISS','МИМО')+(misses.length > 1 ? ' ×'+misses.length : ''),'miss')
      }
      if (e.kind !== 'damage') continue
      const el = $('p-'+e.targetId)
      const injury = e.hpBefore - e.hpAfter
      audio.play(injury ? 'hit' : 'shield')
      pop(e.cell, injury ? '−'+injury : icon('defend'), injury ? 'loss' : 'block')
      el.classList.add(injury ? 'impact' : 'saved')
      if (!e.hpAfter) el.classList.add('destroyed')
      el.querySelectorAll('.health i').forEach((bar, i) => bar.classList.toggle('full', i < e.hpAfter))
    }
    await wait(900)
  }
  $('paths').innerHTML = ''
  $('effects').replaceChildren()
  $('game').classList.remove('resolving')
}
