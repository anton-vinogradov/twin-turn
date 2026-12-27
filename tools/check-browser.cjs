// Optional release check. Run after pnpm build with Playwright available.
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const { chromium, webkit } = require('playwright')

async function check(page) {
  const errors = []
  page.on('pageerror', err => errors.push(err.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  const url = new URL(process.argv[3] || pathToFileURL('dist/index.html'))
  url.searchParams.set('lang', 'ru')
  url.searchParams.set('mode','open')
  url.hash = ''
  await page.goto(url.href)
  const tap = async (...selectors) => {
    for (const selector of selectors) {
      const target = /^[.#]/.test(selector) || selector.includes(' ') ? selector : '[data-action='+selector+']'
      await page.locator(target).tap()
    }
  }
  const confirm = '#dock [data-action=confirm]'
  const resolve = async () => {
    await tap('ready','skip')
    await page.locator('#game.resolving').waitFor({state:'detached'})
  }
  const rematch = '#modal [data-action=again]'
  const text = selector => page.innerText(selector)
  assert.equal(await page.locator('.piece').count(),8)
  await tap('#c-D3','.bubble [data-action=close]','help','.quit','language')
  assert.match(await text('#turn'),/turn/i)
  await tap('language','sound','sound','trailer')
  await page.waitForFunction(() => document.querySelector('#modal img')?.naturalWidth > 0)
  await tap('.quit')
  assert.equal(await text('#time'),'00:30')

  await tap('#c-B6','defend',confirm,'#c-B6','clear')
  assert.match(await text('#dock'),/0 \/ 3/)
  await tap('#c-D5','move','#c-C5','#c-C5','#c-B6','move','#c-C5')
  const before = await page.locator('#paths').innerHTML()
  await tap('route',confirm)
  assert.notEqual(await page.locator('#paths').innerHTML(),before)
  await resolve()
  assert.match(await text('#hint'),/C6 × C5/)
  await tap('next','defend',confirm,'#foot-left [data-action=history]')
  assert.match(await text('#modal'),/C6 × C5/)
  const clock = await text('#time')
  await tap('replay')
  await page.locator('#modal[open]').waitFor()
  assert.equal(await text('#time'),clock)
  await tap('.quit')
  assert.match(await text('#dock'),/1 \/ 3/)

  await tap('restart',rematch)
  for (const [left, toLeft, right, toRight, action] of [
    ['B6','B4','F6','F4','move'], ['B4','C3','F4','E3','move'],
    ['C3','C1','E3','E1','move'], ['C1','D1','E1','D1','attack'],
  ]) {
    await tap('#c-'+left,action,'#c-'+toLeft,'#context [data-action=confirm]')
    await tap('#c-'+right,action,'#c-'+toRight,confirm)
    await resolve()
  }
  assert.match(await text('#title'),/Победа/i)
  await tap(rematch)
  for (let turn=0; turn<4; turn++) await resolve()
  assert.match(await text('#title'),/Поражение/i)

  await tap(rematch,'mode')
  await checkFog(page,tap,confirm)
  await tap('mode','switch')
  assert.equal(await page.locator('.piece').count(),8)

  await require('./check-deployment.cjs')(page,tap,confirm)

  // Advance a paused clock, then let an unconfirmed replacement time out.
  const now = new Date('2026-01-02T09:00:00Z')
  await page.clock.install({time:now})
  await page.reload()
  await page.clock.pauseAt(new Date(now.getTime()+20000))
  const click = selector => page.locator(selector).evaluate(button => button.click())
  for (const selector of ['#c-B6','.move[data-action]','#c-B4',confirm,'#c-B6','[data-action=defend]','[data-action=pause]']) {
    await click(selector)
  }
  await page.clock.fastForward(34000)
  assert.equal(await text('#time'),'00:30')
  await click('.quit')
  await page.clock.runFor(100)
  await page.clock.fastForward(30500)
  await page.clock.runFor(1300)
  assert.match(await text('#turn'),/02/)
  const expected = await page.locator('#c-B4').boundingBox()
  const actual = await page.locator('#p-S1').boundingBox()
  assert.ok(Math.abs(expected.y-actual.y)<1)
  await click('#foot-left [data-action=history]')
  assert.match(await text('#modal'),/Время вышло/)
  assert.deepEqual(errors,[])
}

async function checkFog(page,tap,confirm) {
  const count = selector => page.locator(selector).count()
  const finish = async () => {
    await tap('ready')
    await page.locator('#game.resolving').waitFor({state:'detached'})
  }
  assert.equal(await count('#figures .north.unit'),0)
  assert.equal(await count('#mist i'),24)
  await tap('#c-D3')
  assert.match(await page.innerText('#hint'),/Неизведанная/)
  assert.equal(await count('.inspect'),0)
  await tap('trailer')
  await page.waitForFunction(() => document.querySelector('#modal img')?.naturalWidth > 0)
  assert.match(await page.innerText('#title'),/вслепую/i)
  await tap('.quit','scan','scan')
  assert.equal(await page.getAttribute('.scan[data-action]','aria-pressed'),'false')
  await tap('#c-B6','move','#c-B5',confirm,'#c-D5','move','#c-D6',confirm,'scan')
  assert.equal(await count('#figures .north.unit'),0)
  await finish()
  assert.equal(await count('#figures .north.unit'),3)
  assert.equal(await count('#mist i'),0)
  assert.ok(await page.isDisabled('[data-action=scan]'))
  await tap('#c-B5','attack','#c-B3',confirm,'#c-D6','attack','#c-D4',confirm)
  await finish()
  assert.equal(await count('#figures .north.unit'),0)
  assert.equal(await count('#signals b'),3)
  await tap('#c-D4')
  assert.match(await page.innerText('#hint'),/контакт на ходу 1/)
  await tap('history')
  const observed = await page.innerText('details[open]')
  assert.equal(observed.match(/Результат неизвестен/g)?.length,2)
  assert.doesNotMatch(observed,/попадание|промах|F3/i)
  await tap('details[open] [data-action=replay]')
  await page.locator('#modal[open]').waitFor()
  assert.equal(await page.innerText('details[open]'),observed)
  await tap('.quit')
  await finish()
  assert.equal(await count('#signals b'),0)
  for (const id of ['N1','N2']) assert.equal(await count('#p-'+id+' .health .full'),1)
  await tap('mode','.quit')
  assert.equal(await count('#figures .north.unit'),3)
  await tap('restart','#modal [data-action=again]')
  assert.equal(await count('#figures .north.unit'),0)
  assert.ok(await page.isEnabled('[data-action=scan]'))
  await tap('#c-D5','move','#c-D4',confirm)
  await finish()
  assert.match(await page.innerText('#hint'),/Путь прерван/)
  await tap('history')
  assert.doesNotMatch(await page.innerText('details[open]'),/D3|B3|F3|Спор за клетку/)
  await tap('.quit')
}

async function main() {
  const engine = process.argv[2] === 'webkit' ? webkit : chromium
  const browser = await engine.launch(engine === webkit ? {} : {executablePath:process.env.CHROME_PATH})
  try {
    const page = await browser.newPage({
      viewport:{width:390,height:844}, isMobile:true, hasTouch:true, locale:'ru-RU', reducedMotion:'reduce',
    })
    page.setDefaultTimeout(7500)
    await check(page)
    console.log(engine.name(), 'passed')
  } finally { await browser.close() }
}

main().catch(err => { console.error(err); process.exitCode = 1 })
