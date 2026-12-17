import { resolveTurn } from '../src/battle/resolve.ts'
import type { BattleEvent, BattleSnapshot, Outcome, StopReason, TurnResult } from '../src/battle/types.ts'
import { createFirstBattle, firstBattleRules as rules, recordedPlans } from '../src/scenarios/first-battle.ts'

const option = process.argv[2]
if (process.argv.length > 3 || (option && option !== '--ru' && option !== '--json')) {
  console.error('node tools/replay.ts [--ru | --json]')
  process.exit(1)
}

const ru = option === '--ru'
const stops: Record<StopReason, string> = ru ? {
  boundary: 'граница поля', barrier: 'преграда', contested: 'несколько юнитов претендуют на клетку',
  swap: 'попытка обменяться клетками', occupied: 'клетка осталась занята',
} : {
  boundary: 'board edge', barrier: 'barrier', contested: 'several units tried to enter',
  swap: 'attempted swap', occupied: 'cell still occupied',
}

function describe(event: BattleEvent): string {
  switch (event.kind) {
    case 'moved':
    case 'stopped': {
      const prefix = (ru ? 'Шаг ' : 'Step ') + event.step + '   ' + event.unitId + '  ' + event.from
      if (event.kind === 'moved') return prefix + ' → ' + event.to
      return prefix + ' × ' + event.to + '   ' + stops[event.reason]
    }
    case 'skipped': return event.unitId + (ru ? ' пропускает ход' : ' skips')
    case 'defended': return event.unitId + (ru ? ' защищается' : ' defends')
    case 'hit':
      return event.unitId + (ru ? ' атакует ' : ' hits ') + event.targetId + ' (' + event.cell + ')'
    case 'missed': {
      const why = event.reason === 'empty' ? (ru ? 'пусто' : 'empty') : (ru ? 'свой' : 'friendly')
      return event.unitId + (ru ? ' промах по ' : ' misses ') + event.cell + ' (' + why + ')'
    }
    case 'damage': {
      let text = event.targetId + '   ' + event.hpBefore + ' → ' + event.hpAfter
      if (event.absorbed) text += (ru ? '   Защита поглотила ' : '   Defense absorbed ') + event.absorbed
      if (!event.hpAfter) text += ru ? '   Выбыл из боя' : '   Destroyed'
      return text
    }
  }
}

function board(state: BattleSnapshot): string {
  const cells = new Map(state.pieces.map(p => [p.cell, p.id + '·' + p.hp]))
  const columns = Array.from({ length: rules.board.width }, (_, i) => String.fromCharCode(65 + i))
  const lines = ['     ' + columns.join('     ')]
  for (let row = 1; row <= rules.board.height; row++) {
    lines.push(row + '   ' + columns.map(c => cells.get(c + row) ?? ' ·  ').join('  ').trimEnd())
  }
  return lines.join('\n')
}

function conclusion(result: Outcome): string {
  if (result.kind === 'continue') return ru ? 'Бой продолжается' : 'Battle continues'
  if (result.kind === 'draw') {
    return result.reason === 'turn-limit'
      ? (ru ? 'Ничья по лимиту ходов' : 'Draw at the turn limit')
      : (ru ? 'Ничья при одновременном захвате штабов' : 'Draw by simultaneous capture')
  }
  const north = result.winner === 'north'
  const winner = ru ? (north ? 'Победил Север' : 'Победил Юг') : (north ? 'North wins' : 'South wins')
  const reasons = ru
    ? { 'hq-destroyed': 'штаб противника разрушен', 'squad-eliminated': 'отряд противника уничтожен', both: 'уничтожены отряд и штаб' }
    : { 'hq-destroyed': 'enemy HQ destroyed', 'squad-eliminated': 'enemy squad eliminated', both: 'enemy HQ and squad destroyed' }
  return winner + ' — ' + reasons[result.reason]
}

const initial = createFirstBattle()
let state = initial
const turns: TurnResult[] = []
for (const plans of recordedPlans) {
  const turn = resolveTurn(state, plans, rules)
  turns.push(turn)
  state = turn.state
}

if (option === '--json') {
  const record = {
    scenario: 'first-battle/v1',
    rules,
    initial,
    turns: turns.map((turn, index) => ({ plans: recordedPlans[index], ...turn })),
  }
  console.log(JSON.stringify(record, null, 2))
} else {
  console.log(ru ? 'TWIN TURN  /  Первый бой' : 'TWIN TURN  /  First battle')
  console.log(ru ? 'N — Север    S — Юг    NH, SH — штабы' : 'N — North    S — South    NH, SH — headquarters')
  console.log(ru ? 'Число после точки — запас здоровья.\n' : 'The number after the dot is health.\n')
  console.log(board(initial))
  for (const turn of turns) {
    console.log('\n' + (ru ? 'Ход ' : 'Turn ') + turn.state.completedTurns + ' / ' + rules.turnLimit)
    for (const event of turn.events) console.log('  ' + describe(event))
    console.log('\n' + board(turn.state))
    if (turn.outcome.kind !== 'continue') console.log('\n' + conclusion(turn.outcome))
  }
}
