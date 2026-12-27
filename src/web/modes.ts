import type { MatchMode } from '../match/session.ts'

// Deployment has its own entry point. Once locked it plays an ordinary fog battle.
export type PlayMode = MatchMode | 'deploy'

export function initialMode(): PlayMode {
  const name = new URLSearchParams(location.search).get('mode') ?? document.documentElement.dataset.mode
  return name === 'deploy' || name === 'fog' ? name : 'open'
}

export function linkMode(mode: PlayMode) {
  const url = new URL(location.href)
  url.searchParams.set('mode',mode)
  url.hash = ''
  try { history.replaceState(null,'',url) } catch { /* Local files may forbid URL changes. */ }
}
