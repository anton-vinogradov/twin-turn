import type { Outcome, Piece, StopReason } from '../battle/types.ts'

function initialLanguage(): string {
  const language = new URLSearchParams(location.search).get('lang')
  try { return language || localStorage.getItem('twin.lang') || navigator.language }
  catch { return language || navigator.language }
}

export let ru = /^ru/i.test(initialLanguage())
export const t = (en: string, russian: string) => ru ? russian : en

export function toggleLanguage() {
  ru = !ru
  try { localStorage.setItem('twin.lang', ru ? 'ru' : 'en') } catch { /* Local files may lack storage. */ }
}

export function nameOf(piece: Piece): string {
  const team = piece.side === 'south' ? t('Human','Люди') : t('Orc','Орки')
  return team + ' · ' + (piece.kind === 'hq' ? t('HQ','Штаб') : t('Guard ','Боец ') + piece.id.slice(1))
}

export const stopText = (reason: StopReason) => ({
  boundary: t('Board edge', 'Край поля'), barrier: t('Barrier', 'Преграда'),
  contested: t('Contested cell', 'Спор за клетку'), swap: t('Swap blocked', 'Встречный обмен'),
  occupied: t('Cell occupied', 'Клетка занята'),
})[reason]

export function resultText(result: Outcome) {
  if (result.kind === 'continue') return ''
  if (result.kind === 'draw') return result.reason === 'turn-limit'
    ? t('Both HQs survived the final turn.', 'Оба штаба устояли до конца боя.')
    : t('Both sides met a victory condition on the same turn.', 'Обе стороны одновременно выполнили условие победы.')
  const won = result.winner === 'south'
  if (result.reason === 'both') return won
    ? t('The enemy squad and HQ have fallen.', 'Вы уничтожили отряд и штаб противника.')
    : t('The Orcs destroyed your squad and HQ.', 'Орки уничтожили ваш отряд и штаб.')
  if (result.reason === 'squad-eliminated') return won
    ? t('The enemy squad has fallen.', 'Вражеский отряд уничтожен.')
    : t('You lost your last fighter.', 'Ваш последний боец погиб.')
  return won ? t('You destroyed the enemy HQ.', 'Вы разрушили вражеский штаб.')
    : t('The orcs destroyed your HQ.', 'Орки разрушили ваш штаб.')
}
