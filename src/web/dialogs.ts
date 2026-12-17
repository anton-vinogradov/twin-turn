import type { Outcome } from '../battle/types.ts'
import { $, button } from './common.ts'
import { icon } from './icons.ts'
import { explain, type Round } from './playback.ts'
import { t, resultText } from './text.ts'

export const modal = $('modal') as HTMLDialogElement
const resume = () => button('resume','play',t('Continue','Продолжить'),'primary')
function show(title: string, body: string, actions: string, style = '') {
  modal.className = style
  modal.innerHTML = '<div class="sheet">'+button('resume','close',t('Close','Закрыть'),'quit',false)
    + '<h2 id="title">'+title+'</h2>'+body+'<div class="actions">'+actions+'</div></div>'
  modal.setAttribute('aria-labelledby','title')
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}

export function help() {
  const tips = [
    ['move', t('Move one or two steps along the grid. If two fighters reach a cell together, both stop short.',
      'Пройдите до двух клеток по горизонтали или вертикали. Если двое одновременно идут в одну клетку, оба остановятся перед ней.')],
    ['attack', t('Aim up to two steps away. After movement, the enemy in that cell takes 2 damage. Try to predict where they’ll be.',
      'Цельтесь на расстояние до двух шагов. Враг, который окажется в этой клетке после движения, получит 2 урона. Попробуйте предугадать его ход.')],
    ['defend', t('Stay put and block up to 2 damage in total.', 'Останьтесь на месте и поглотите до 2 урона за ход.')],
  ] as const
  show(t('How to play','Как играть'),
    '<p>'+t('Destroy the red HQ or wipe out the Orcs. Both squads act at once. If neither side wins in 12 turns, it’s a draw.',
      'Разрушьте красный штаб или уничтожьте всех орков. Отряды ходят одновременно. Если за 12 ходов никто не победит, будет ничья.')+'</p>'+
    tips.map(([glyph,line]) => '<div class="tip '+glyph+'">'+icon(glyph)+'<span>'+line+'</span></div>').join('')+
    '<p>'+t('Select a blue fighter, choose an order and confirm it. Tap again to edit. Ready or the 30-second limit locks in confirmed orders. Fighters marked ! wait.',
      'Выберите синего бойца, отдайте приказ и подтвердите его. Нажмите на бойца ещё раз, чтобы передумать. По кнопке «Готов» или через 30 секунд сработают подтверждённые приказы. Бойцы с «!» пропустят ход.')+'</p>', resume())
}

export function pause() {
  show(t('Paused','Пауза'),'<p>'+t('Your orders are safe. The clock is stopped.','Приказы сохранены. Таймер остановлен.')+'</p>',resume())
}

export function trailer() {
  const src = ($(t('trailer-en','trailer-ru')) as HTMLTemplateElement).content.textContent
  show(t('Double flank','Удар с двух сторон'), src ? '<img alt="'+t('Two fighters flank the Orcs and strike their HQ.','Два бойца обходят орков и бьют по штабу.')+'" src="'+src+'">' : '',
    button('resume','play',t('Play','Играть'),'primary'),'trailer')
}

const again = () => button('again','reset',t('New battle','Новый бой'),'primary')
export function restart() {
  show(t('Start over?','Начать заново?'),'<p>'+t('This battle and its log will be cleared.','Текущая партия и её журнал будут удалены.')+'</p>',resume()+again())
}
export function finished(outcome: Outcome) {
  if (outcome.kind === 'continue') return
  const won = outcome.kind === 'win' && outcome.winner === 'south'
  const title = outcome.kind === 'draw' ? t('Draw','Ничья') : won ? t('Victory','Победа') : t('Defeat','Поражение')
  show(title, '<p>'+resultText(outcome)+'</p>',button('history','history',t('Battle log','Журнал боя'))+again(),
    'result '+(won ? 'south' : 'north'))
  $('title').insertAdjacentHTML('beforebegin',icon(won ? 'south' : outcome.kind === 'draw' ? 'target' : 'north','crest'))
}

export function log(rounds: readonly Round[]) {
  const body = rounds.map(({result, start, expired}, i) => {
    const title = t('Turn ','Ход ')+(i+1)+(expired ? t(' · Time up',' · Время вышло') : '')
    const lines = result.events.map(event => {
      const id = 'unitId' in event ? event.unitId : event.targetId
      const piece = start.pieces.find(p => p.id === id)!
      return '<li class="'+piece.side+'"><b>'+icon(piece.kind === 'hq' ? 'hq' : 'unit')+id.slice(1)+'</b>'+explain(event,start)+'</li>'
    })
    return '<details '+(i === rounds.length-1 ? 'open' : '')+'><summary>'+title+'</summary>'+
      '<ol>'+lines.join('')+'</ol><button data-action="replay" data-index="'+i+'">'+icon('play')+t('Replay turn','Повторить ход')+'</button></details>'
  }).reverse().join('')
  show(t('Battle log','Журнал боя'), body || '<p>'+t('The first turn hasn’t ended yet.', 'Первый ход ещё не завершён.')+'</p>',resume())
}
