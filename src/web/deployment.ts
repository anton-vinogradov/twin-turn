import type { Deployment, Layout } from '../match/deployment.ts'
import { flankCells } from '../scenarios/skirmish.ts'
import { $, button, cells } from './common.ts'
import { figures } from './board.ts'
import { icon } from './icons.ts'
import { t } from './text.ts'

const layouts: Layout[] = ['wide','tight']

export function layoutAt(cell: string) {
  return layouts.find(layout => flankCells[layout] === cell)
}

function name(layout: Layout) {
  return layout === 'wide' ? t('Flank','Фланг') : t('Center','Центр')
}

function layoutButton(layout: Layout, current: Layout) {
  const label = name(layout)
  return `<button type="button" class="layout" data-action="${layout}" aria-pressed="${layout === current}"
    aria-label="${label} · ${flankCells[layout]}">${icon(layout)}<span>${label}</span></button>`
}

// Preview only the player's view. Neither the clock nor order controls are live yet.
export function showDeployment(setup: Deployment) {
  const editing = $('game').classList.contains('deploying')
  $('game').classList.add('deploying')
  $('deployment-title').innerHTML = icon('formation') + t('Deployment','Расстановка')
  $('foot-left').innerHTML = button('open','target',t('Open board','Открытое поле'))
  $('foot-right').innerHTML = button('fog','scan',t('Fixed fog battle','Туман без расстановки'))
  $('mode').replaceChildren()
  $('context').innerHTML = '<div class="sealed">'+icon('lock')+t('Orc positions hidden','Позиции орков скрыты')+'</div>'
  $('paths').replaceChildren()
  $('marks').replaceChildren()
  const layout = setup.layout
  figures(setup.state,editing)
  for (const cell of cells) {
    const tile = $('c-'+cell) as HTMLButtonElement
    const option = layoutAt(cell)
    tile.className = ''
    tile.replaceChildren()
    tile.disabled = !option
    if (!option) continue
    tile.setAttribute('aria-label',name(option)+' · '+cell)
    tile.setAttribute('aria-pressed',String(layout === option))
    tile.className = 'position'
    if (layout !== option) tile.innerHTML = icon('place')
  }
  $('hint').textContent = layout === 'wide'
    ? t('From F6 you can reach F4 in one turn','С F6 можно дойти до F4 за один ход')
    : t('From E6 you can reach E4 in one turn','С E6 можно дойти до E4 за один ход')
  if (!editing || $('dock').lang !== document.documentElement.lang) {
    $('dock').lang = document.documentElement.lang
    $('dock').innerHTML = layouts.map(option => layoutButton(option, layout)).join('') +
      button('deploy','ready',t('Deploy','В бой'),'primary')
  } else {
    for (const option of layouts) {
      $('dock').querySelector('[data-action='+option+']')!.setAttribute('aria-pressed',String(option === layout))
    }
  }
}

export function leaveDeployment() {
  $('game').classList.remove('deploying')
  $('dock').removeAttribute('lang')
  for (const tile of $('grid').querySelectorAll('button')) {
    tile.disabled = false
    tile.removeAttribute('aria-pressed')
  }
}
