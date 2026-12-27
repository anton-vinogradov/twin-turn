import type { Cell } from '../battle/types.ts'
import type { ScanStatus } from '../match/session.ts'
import type { PlayerView } from '../match/vision.ts'
import { $, at, cells, size, x, y } from './common.ts'
import { icon } from './icons.ts'
import { t } from './text.ts'

export function fieldNote(state: PlayerView, cell: Cell) {
  const fog = state.fog
  if (!fog || fog.visible.includes(cell)) return ''
  const contact = fog.memory.find(p => p.cell === cell)
  if (contact) return cell + ' · ' + (contact.turn
    ? t('Last seen on turn ', 'Последний контакт на ходу ') + contact.turn
    : t('Last seen at deployment', 'Последний контакт при расстановке'))
  return cell + (fog.explored.includes(cell)
    ? t(' · Explored, now out of sight',' · Местность знакома, сейчас обзора нет')
    : t(' · Unexplored',' · Неизведанная клетка'))
}

// The fog layer only sees observations. Its texture is anchored to the board.
export function shade(state: PlayerView) {
  const { fog } = state
  const mist = $('mist')
  const signals = $('signals')
  if (!fog) {
    mist.replaceChildren()
    signals.replaceChildren()
    return
  }
  const visible = new Set(fog.visible)
  mist.innerHTML = cells.map((cell,i) => {
    if (visible.has(cell)) return ''
    const v = (n: number) => visible.has(cells[n] ?? '') ? '1px' : '0'
    const borders = [v(i-size), x(cell)<size-1 ? v(i+1) : '0', v(i+size), x(cell)>0 ? v(i-1) : '0']
    const kind = fog.explored.includes(cell) ? 'explored' : 'unknown'
    const pos = x(cell)*100/(size-1)+'% '+y(cell)*100/(size-1)+'%'
    return '<i class="'+kind+'" style="'+at(cell)+';background-position:'+pos+';border-width:'+borders.join(' ')+'"></i>'
  }).join('')
  signals.innerHTML = fog.memory.map(({cell,turn}) =>
    '<div style="'+at(cell)+'"><b>?</b><small>'+t('T','Х')+turn+'</small></div>').join('')
}

export function scanButton(status: ScanStatus, snapshot?: number) {
  if (status === 'off') return ''
  const queued = status === 'queued'
  const used = status === 'spent'
  const title = used ? t('Scan used','Скан использован')
    : queued ? t('Cancel scan','Отменить скан') : t('Orbital scan · once per battle','Орбитальный скан · раз за бой')
  const statusText = used ? '0' : queued ? '✓' : '1'
  const label = snapshot ? t('Scan T','Скан Х')+snapshot : t('Scan','Скан')
  return '<button class="scan" data-action="scan" title="'+title+'" aria-label="'+title+
    '" aria-pressed="'+queued+'" '+(used ? 'disabled' : '')+'>'+icon('scan')+
    '<span>'+label+'</span><b>'+(snapshot ? '✓' : statusText)+'</b></button>'
}
