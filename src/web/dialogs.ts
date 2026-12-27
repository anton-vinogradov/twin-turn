import type { MatchMode } from '../match/session.ts'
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

export function help(fog: boolean) {
  const tips = [
    ['move', t('Move one or two steps along the grid. If two fighters reach a cell together, both stop short.',
      'Пройдите до двух клеток по горизонтали или вертикали. Если двое одновременно идут в одну клетку, оба остановятся перед ней.')],
    ['attack', t('Aim up to two steps away. After movement, the enemy in that cell takes 2 damage. Try to predict where they’ll be.',
      'Цельтесь на расстояние до двух шагов. Враг, который окажется в этой клетке после движения, получит 2 урона. Попробуйте предугадать его ход.')],
    ['defend', t('Stay put and block up to 2 damage in total.', 'Останьтесь на месте и поглотите до 2 урона за ход.')],
  ] as const
  const extra = fog ? '<div class="tip scan">'+icon('scan')+'<span>'+
    t('Fighters and HQs see adjacent cells, including diagonals. ? marks a past sighting. Shots into fog may go unconfirmed. Tap Scan once per battle for a picture after the turn. Tap again before Ready to cancel.',
      'Бойцы и штаб видят соседние клетки, включая диагонали. «?» отмечает прошлый контакт. Результат выстрела в туман может остаться неизвестным. Раз за бой «Скан» покажет поле после хода. Пока идёт планирование, повторное нажатие отменяет скан.')+
    '</span></div>' : ''
  show(t('How to play','Как играть'),
    '<p>'+t('Destroy the red HQ or wipe out the Orcs. Both squads act at once. If neither side wins in 12 turns, it’s a draw.',
      'Разрушьте красный штаб или уничтожьте всех орков. Отряды ходят одновременно. Если за 12 ходов никто не победит, будет ничья.')+'</p>'+
    extra+tips.map(([glyph,line]) => '<div class="tip '+glyph+'">'+icon(glyph)+'<span>'+line+'</span></div>').join('')+
    '<p>'+t('Select a blue fighter, choose an order and confirm it. Tap again to edit. Ready or the 30-second limit locks in confirmed orders. Fighters marked ! wait.',
      'Выберите синего бойца, отдайте приказ и подтвердите его. Нажмите на бойца ещё раз, чтобы передумать. По кнопке «Готов» или через 30 секунд сработают подтверждённые приказы. Бойцы с «!» пропустят ход.')+'</p>', resume())
}

export function pause() {
  show(t('Paused','Пауза'),'<p>'+t('Your orders are safe. The clock is stopped.','Приказы сохранены. Таймер остановлен.')+'</p>',resume())
}

export function trailer(mode: MatchMode) {
  const src = ($('trailer-'+mode+t('-en','-ru')) as HTMLTemplateElement).content.textContent
  const name = mode === 'fog' ? t('Blind fire','Огонь вслепую') : t('Double flank','Удар с двух сторон')
  const description = mode === 'fog'
    ? t('After a scan, two shots into fog. Both wounded Orcs emerge next turn.',
      'После скана бойцы стреляют в туман. На следующем ходу из него выходят два раненых орка.')
    : t('Two fighters flank the Orcs and strike their HQ.','Два бойца обходят орков и бьют по штабу.')
  show(name, '<img alt="'+description+'" src="'+src+'">',
    button('resume','play',t('Play','Играть'),'primary'),'trailer')
}

const again = () => button('again','reset',t('New battle','Новый бой'),'primary')
export function restart() {
  show(t('Start over?','Начать заново?'),'<p>'+t('This battle and its log will be cleared.','Текущая партия и её журнал будут удалены.')+'</p>',resume()+again())
}
export function switchMode(enable: boolean) {
  const title = enable ? t('Play with fog?','Бой с туманом?') : t('Open battle?','Открытый бой?')
  const message = t('Changing the mode starts a new battle and clears the log.',
    'При смене режима начнётся новый бой. Журнал текущей партии очистится.')
  show(title,'<p>'+message+'</p>',button('resume','close',t('Cancel','Отмена'))+
    button('switch','reset',t('Start','Начать'),'primary'))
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
    const frames = [start,...(result.steps ?? []).map(s => s.state),result.state]
    const observed = new Map(frames.flatMap(view => view.pieces.map(p => [p.id,p] as const)))
    const lines = result.events.map(event => {
      const id = 'unitId' in event ? event.unitId : event.targetId
      const piece = observed.get(id)!
      return '<li class="'+piece.side+'"><b>'+icon(piece.kind === 'hq' ? 'hq' : 'unit')+id.slice(1)+'</b>'+explain(event,result.firing ?? start)+'</li>'
    })
    if (result.scanned) {
      const positions = result.state.pieces.filter(p => p.side === 'north' && p.kind === 'unit').map(p => p.cell)
      lines.push('<li class="scan-note">'+icon('scan')+t('Scan','Скан')+' · '+(positions.join(', ') || '0')+'</li>')
    }
    return '<details '+(i === rounds.length-1 ? 'open' : '')+'><summary>'+title+'</summary>'+
      '<ol>'+lines.join('')+'</ol><button data-action="replay" data-index="'+i+'">'+icon('play')+t('Replay turn','Повторить ход')+'</button></details>'
  }).reverse().join('')
  show(t('Battle log','Журнал боя'), body || '<p>'+t('The first turn hasn’t ended yet.', 'Первый ход ещё не завершён.')+'</p>',resume())
}
