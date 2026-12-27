import type { Cell, Piece } from '../battle/types.ts'
import { MatchSession, type MatchMode } from '../match/session.ts'
import { fieldNote } from './fog.ts'
import { $, button } from './common.ts'
import { figures, mountBoard, renderOrders, targetOf, type Selection } from './board.ts'
import { clock, dock, header, team } from './hud.ts'
import { modal, finished, help, log, pause, restart, trailer, switchMode } from './dialogs.ts'
import { changeRoute, nextFighter, preview } from './planning.ts'
import { playRound, explain, type Round } from './playback.ts'
import { SoundFX } from './sound.ts'
import { resultText, t, toggleLanguage } from './text.ts'

const initialMode = new URLSearchParams(location.search).get('mode') ?? document.documentElement.dataset.mode
let match = new MatchSession(initialMode === 'fog' ? 'fog' : 'open')
let pick: Selection | undefined
const rounds: Round[] = []
let started = false
let playing = false
let skip = false
let sound = true
const audio = new SoundFX()

function draw(message = '') {
  renderOrders(match.state, match.orders, pick)
  dock(match, pick, resultText(match.outcome) || message)
}

function scene(message = '') {
  header(sound,match.mode === 'fog')
  clock(match)
  for (const side of ['north','south'] as const) team(match.state,side)
  figures(match.state)
  draw(message)
}

function choose(piece?: Piece) {
  if (!piece || pick?.piece === piece) {
    pick = undefined
  } else {
    const mine = piece.kind === 'unit' && piece.side === 'south'
    if (mine && !started) {
      started = true
      last = performance.now()
    }
    pick = {piece, mode:mine ? 'menu' : 'inspect'}
    audio.play('select')
  }
  draw()
}

function confirm() {
  if (pick?.draft && match.assign(pick.draft)) {
    pick = undefined
    audio.play('confirm')
    draw()
  }
}

function tap(cell: Cell) {
  if (match.phase !== 'planning') return
  if (pick?.draft && targetOf(pick.draft,pick.piece) === cell) return confirm()
  if (pick && (pick.mode === 'move' || pick.mode === 'attack')) {
    const next = preview(match, pick, cell)
    if (!next) return draw(t('Choose a highlighted cell','Выберите подсвеченную клетку'))
    pick = next
    audio.play('select')
    const blind = next.mode === 'attack' && fieldNote(match.state,cell)
    draw(blind ? t('Blind shot · Result may stay unknown','Выстрел вслепую · Результат может остаться в тайне')
      : t('Confirm or tap the target again','Подтвердите или нажмите на цель ещё раз'))
    return
  }
  const note = fieldNote(match.state,cell)
  if (note) {
    pick = undefined
    return draw(note)
  }
  choose(match.state.pieces.find(p => p.cell === cell))
}

async function animate(round: Round, replay = false) {
  playing = true
  skip = false
  if (replay) {
    modal.close()
    figures(round.start)
    for (const side of ['north','south'] as const) team(round.start,side)
  } else {
    rounds.push(round)
    pick = undefined
    clock(match)
    audio.play('ready')
  }
  $('grid').querySelectorAll('button').forEach(cell => {cell.className = ''; cell.replaceChildren()})
  for (const id of ['context','paths','marks']) $(id).replaceChildren()
  $('hint').textContent = replay ? t('Replay · Turn ','Повтор · Ход ')+round.result.state.completedTurns
    : round.expired ? t('Time up · Orders locked','Время вышло · Приказы приняты')
    : t('Both squads act together','Оба отряда действуют одновременно')
  $('dock').innerHTML = button('skip','ready',t('Skip','Пропустить'),'primary')
  await playRound(round,audio,()=>skip)
  playing = false
  if (!replay) match.finishResolution()
  const stop = round.result.events.find(e => (e.kind === 'stopped' || e.kind === 'interrupted') &&
    round.start.pieces.some(p => p.id === e.unitId && p.side === 'south'))
  const note = stop ? explain(stop,round.start) : ''
  scene(replay ? '' : note)
  last = performance.now()
  if (replay) return log(rounds)
  const outcome = match.outcome
  if (outcome.kind !== 'continue') {
    audio.play(outcome.kind === 'draw' ? 'draw' : outcome.winner === 'south' ? 'win' : 'loss')
    finished(outcome)
  }
}

let last = performance.now()
function tick() {
  const now = performance.now()
  const delta = now-last
  last = now
  if (!started || modal.open || document.hidden || playing || match.phase !== 'planning') return
  const start = match.state
  const before = match.remainingMs
  const result = match.elapse(delta)
  if (result) return void animate({start,result,expired:true})
  if (before > 5000 && match.remainingMs <= 5000) audio.play('low')
  clock(match)
}

function newBattle(mode: MatchMode) {
  modal.close()
  if (match.mode !== mode) {
    const url = new URL(location.href)
    url.searchParams.set('mode',mode)
    url.hash = ''
    try { history.replaceState(null,'',url) } catch { /* Local files may forbid URL changes. */ }
  }
  match = new MatchSession(mode)
  rounds.length = 0
  pick = undefined
  started = false
  scene()
}

function act(action: string, index?: string) {
  switch (action) {
    case 'language': toggleLanguage(); return scene()
    case 'sound':
      sound = !sound
      audio.setEnabled(sound)
      if (sound) audio.play('confirm')
      return header(sound,match.mode === 'fog')
    case 'help': return help(match.mode === 'fog')
    case 'pause': return pause()
    case 'trailer': return trailer(match.mode)
    case 'history': return log(rounds)
    case 'replay': {
      const round = rounds[Number(index)]
      if (round) void animate(round,true)
      return
    }
    case 'resume': return modal.close()
    case 'restart': return restart()
    case 'again': return newBattle(match.mode)
    case 'mode':
      if (started || match.scanStatus === 'queued') return switchMode(match.mode === 'open')
      return newBattle(match.mode === 'open' ? 'fog' : 'open')
    case 'switch': return newBattle(match.mode === 'open' ? 'fog' : 'open')
    case 'scan': {
      if (!match.toggleScan()) return
      const queued = match.scanStatus === 'queued'
      audio.play(queued ? 'confirm' : 'cancel')
      return draw(queued ? t('Scan after combat · Tap Scan again to cancel','Скан в конце хода · Нажмите ещё раз для отмены')
        : t('Scan cancelled · Charge saved','Скан отменён · Заряд сохранён'))
    }
    case 'ready': {
      const start = match.state
      const result = match.ready()
      started = true
      if (result) void animate({start,result,expired:false})
      return
    }
    case 'next': return choose(nextFighter(match,pick?.piece))
    case 'confirm': return confirm()
    case 'clear':
      if (pick) match.cancel(pick.piece.id)
      pick = undefined
      audio.play('cancel')
      return draw()
    case 'close':
      pick = undefined
      return draw()
  }
  if (!pick || pick.mode === 'inspect') return
  const piece = pick.piece
  if (action === 'route') pick = changeRoute(match,pick)
  if (action === 'move' || action === 'attack') pick = {piece,mode:action}
  if (action === 'defend') pick = {piece,mode:action,draft:{kind:action,unitId:piece.id}}
  audio.play('select')
  draw()
}

document.addEventListener('click', event => {
  const el = (event.target as Element).closest('button')
  if (!el) return
  const {action,cell,index} = el.dataset
  tick()
  if (playing) {
    if (action === 'skip') skip = true
    return
  }
  audio.unlock()
  if (cell) tap(cell)
  else if (action) act(action,index)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !modal.open && !playing) {
    if (pick) act('close')
    else { event.preventDefault(); pause() }
  }
})
modal.addEventListener('close', () => { last = performance.now() })
document.addEventListener('visibilitychange', () => { last = performance.now() })
window.addEventListener('resize', () => { if (pick && !playing) renderOrders(match.state,match.orders,pick) })
mountBoard()
scene()
if (location.hash === '#trailer') trailer(match.mode)
setInterval(tick, 80)
