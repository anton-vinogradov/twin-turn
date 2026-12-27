const shapes = {
  scan: '<circle cx="12" cy="12" r="9.5"/><path d="M17.5 12a5.5 5.5 0 1 1-5.5-5.5M12 12l7-7"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="6.8" cy="14" r="1"/>',
  move: '<path d="M12 2v20m-3-3 3 3 3-3M9 5l3-3 3 3M2 12h20m-3-3 3 3-3 3M5 9l-3 3 3 3"/>',
  attack: '<circle cx="12" cy="12" r="8"/><path d="M12 1v6m0 10v6M1 12h6m10 0h6"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
  defend: '<path d="M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5z"/><path fill="currentColor" stroke="none" d="M12 5.3v13.2q5.2-3 5.2-7.5V7z"/>',
  undo: '<path d="M9 4 2 11l7 7M3 11h10q8 0 8 9"/>',
  check: '<path d="m4 12 5 5L20 6" stroke-width="2.8"/>',
  close: '<path d="m5 5 14 14m0-14L5 19"/>',
  ready: '<path stroke-width="3.1" stroke-linejoin="miter" d="m4 5 6 7-6 7m10-14 6 7-6 7"/>',
  orders: '<path d="m3 6 2 2 4-5m-6 10 2 2 4-5M13 6h8m-8 7h8M3 20h18"/>',
  swap: '<path d="M3 6h16l-4-4M3 18h16l-4 4M8 6q0 12 5 12M8 18q0-12 5-12"/>',
  pause: '<path fill="currentColor" stroke="none" d="M5 3h5v18H5zm9 0h5v18h-5z"/>',
  play: '<path fill="currentColor" d="m6 4 13 8-13 8z"/>',
  timer: '<circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v3m6 2 2-2m-8 5v4l3 2"/>',
  sound: '<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14"/>',
  mute: '<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
  history: '<path d="M3 12a9 9 0 1 1 3 7m-3-14v7h6m3-5v6l4 2"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3v.2"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 8v.1M12 12v5"/>',
  alert: '<path d="M12 5v9m0 4v1" stroke-width="3"/>',
  hq: '<path d="M3 21V10l5-3v14m0-16 4-3 4 3v16m0-14 5 3v11H3m9-14v6"/>',
  unit: '<path d="m3 7 9-5 9 5v9l-6 5H9l-6-5zM4 10l5 2h6l5-2m-11 7h6"/>',
  reset: '<path d="M3 10a9 9 0 1 1 1 7M3 4v7h7"/>',
  target: '<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="12" cy="12" r="9"/>',
  south: '<path fill="currentColor" stroke="none" d="M0 4l9 3 3 5 3-5 9-3-2.2 4.5-5.3 2.2L12 19 7.5 10.7 2.2 8.5zm2 6 4.5 1.8L12 22l-8-7zm20 0-4.5 1.8L12 22l8-7zM9 2h6l-3 7z"/>',
  north: '<path fill="currentColor" stroke="none" d="m0 3 6 6 2 7-6-3zm24 0-6 6-2 7 6-3zM5 3l7 4 7-4-3 9-2 6-2 5-2-5-2-6zm-2 12 5 3 1 3-4-2zm18 0-5 3-1 3 4-2z"/>',
}
export type Icon = keyof typeof shapes
export function icon(name: Icon, className = '') {
  return `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`
}
