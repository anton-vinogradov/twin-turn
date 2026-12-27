import type { Side } from '../battle/types.ts'
import type { MatchSession } from '../match/session.ts'
import { skirmishRules as rules, planningMs } from '../scenarios/skirmish.ts'
import { $, button } from './common.ts'
import { icon } from './icons.ts'
import { t, ru } from './text.ts'
import { health, type Selection } from './board.ts'
import { scanButton } from './fog.ts'
import type { PlayerView } from '../match/vision.ts'

export function controls(sound: boolean) {
  document.documentElement.lang = ru ? 'ru' : 'en'
  $('controls').innerHTML =
    button('trailer','play',t('Trailer','Трейлер'),'trailer-link')+
    `<button data-action="language" title="${ru ? 'English' : 'Русский'}" aria-label="${ru ? 'English' : 'Русский'}">${ru ? 'EN' : 'RU'}</button>`+
    button('sound',sound ? 'sound' : 'mute',sound ? t('Mute','Выключить звук') : t('Enable sound','Включить звук'),'',false)+
    button('help','help',t('How to play','Как играть'),'',false)+
    button('pause','pause',t('Pause','Пауза'),'',false)
}

export function header(fog: boolean, offerDeployment: boolean) {
  $('time-icon').innerHTML = icon('timer')
  $('game').classList.toggle('fog',fog)
  $('mode').innerHTML = '<button role="switch" aria-checked="'+fog+'" data-action="mode"><i></i>'+
    t('Fog','Туман')+'</button>'
  $('foot-left').innerHTML = offerDeployment
    ? button('setup','formation',t('Deployment','Расстановка'),'setup-link')
    : button('history','history',t('Battle log','Журнал боя'))
  $('foot-right').innerHTML = button('restart','reset',t('New battle','Новый бой'))
}

export function team(state: PlayerView, side: Side) {
  const pieces = state.pieces.filter(p => p.side === side)
  const base = pieces.find(p => p.kind === 'hq')
  const count = pieces.filter(p => p.kind === 'unit').length
  const friendly = side === 'south'
  const observing = !friendly && state.fog
  const label = observing ? t('In sight','Видно') : t('Squad','Отряд')
  const report = observing ? '<b>'+count+'</b>' : health(count,3)+'<b>'+count+'/3</b>'
  const contacts = observing ? '<span class="contacts"> · '+label+' '+count+'</span>' : ''
  $(side).innerHTML = `<div class="identity">
    ${icon(side,'emblem')}
    <div><small>${friendly ? t('You','Вы') : t('Bot','Бот')+contacts}</small>
    <h2>${friendly ? t('Humans','Люди') : t('Orcs','Орки')}</h2></div>
    </div><div class="stats">
      <div>${icon('hq')}<span>${t('HQ','Штаб')}</span>${health(base?.hp ?? 0,4)}<b>${base?.hp ?? 0}/4</b></div>
      <div>${icon('unit')}<span>${label}</span>${report}</div>
    </div>`
}

export function clock(match: MatchSession) {
  const current = match.state.completedTurns + (match.phase === 'planning' ? 1 : 0)
  const number = String(current).padStart(2, '0')
  const time = Math.ceil(match.remainingMs/1000)
  const label = '00:'+String(time).padStart(2,'0')
  if ($('time').textContent !== label) $('time').textContent = label
  if ($('turn').dataset.number !== number + ru) {
    $('turn').dataset.number = number + ru
    $('turn').innerHTML = `<span>${t('Turn','Ход')}</span> ${number}<small> / ${rules.turnLimit}</small>`
  }
  $('gauge').style.transform = 'scaleX('+match.remainingMs/planningMs+')'
  $('clock').classList.toggle('urgent', time <= 5 && match.phase === 'planning')
}

export function dock(match: MatchSession, pick?: Selection, message = '') {
  const count = match.orders.length
  const total = match.state.pieces.filter(p => p.side === 'south' && p.kind === 'unit').length
  const locked = match.phase !== 'planning'
  const snapshot = match.state.fog?.scanTurn
  const status = match.scanStatus === 'queued'
    ? t('Scan queued for the end of this turn','Скан назначен на конец хода')
    : snapshot ? t('Snapshot from turn ','Снимок за ход ')+snapshot+t(' · Lasts for this plan',' · До конца планирования') : ''
  const hint = message || (!pick && status) || (pick ? {
    menu:t('Choose an order','Выберите приказ'),
    move:t('Choose a destination · up to 2 steps','Выберите клетку · до 2 шагов'),
    attack:t('Target a cell · 2 damage at the end of movement','Выберите цель · 2 урона после движения'),
    defend:t('Block up to 2 damage this turn','Поглотить до 2 урона за этот ход'),
    inspect:t('Tap a blue fighter to issue orders','Выберите синего бойца для приказа'),
  }[pick.mode] : count === total && total ? t('Orders set. Ready to resolve.','Приказы отданы. Можно начинать.') :
    count ? t('Choose another fighter or finish planning','Выберите бойца или завершите ход') :
    t('Select a blue fighter to give an order','Выберите синего бойца для приказа'))
  $('hint').textContent = hint
  const left = `<button data-action="next" class="counter" aria-label="${t('Next fighter','Следующий боец')} · ${count}/${total}" ${locked ? 'disabled' : ''}>${icon('orders')}<span>${t('Orders','Приказы')}</span> <b>${count} / ${total}</b></button>`
  let controls = ''
  if (match.phase === 'resolving') controls = button('skip','ready',t('Skip','Пропустить'),'primary')
  else if (match.phase === 'finished') controls = button('again','reset',t('Rematch','Реванш'),'primary')
  else if (pick?.draft) controls = button('close','close',t('Cancel','Отмена'),'soft',false)+button('confirm','check',t('Confirm','Принять'),'primary')
  else if (pick && (pick.mode === 'move' || pick.mode === 'attack')) controls = button('close','close',t('Cancel','Отмена'),'soft wide')
  else controls = button('ready','ready',t('Ready','Готов'),'primary')
  const scan = locked ? '' : scanButton(match.scanStatus,snapshot)
  $('dock').innerHTML = left+scan+controls
}
