// Exercise the same public controls for setup, first orders and the rematch.
const assert = require('node:assert/strict')

module.exports = async function checkDeployment(page, tap, confirm) {
  const count = selector => page.locator(selector).count()
  const label = cell => page.getAttribute('#c-'+cell,'aria-label')
  // The renderer reuses figures when moving a fighter. Compare CSS positions
  // rather than the spelling of their inline styles after an edit.
  const board = () => page.locator('.board').evaluate(el => ({
    figures: Array.from(el.querySelectorAll('.piece'), p => [p.id, p.style.left, p.style.top]),
    tiles: Array.from(el.querySelectorAll('button'), b => [b.getAttribute('aria-label'),
      b.disabled, b.getAttribute('aria-pressed'), b.className]),
    mist: el.querySelector('#mist').innerHTML,
    contacts: el.querySelector('#signals').innerHTML,
  }))
  const play = async () => {
    await tap('ready','skip')
    await page.locator('#game.resolving').waitFor({state:'detached'})
  }
  const restart = async () => tap('restart','#modal [data-action=again]')
  const opening = async () => {
    await tap('#c-B6','move','#c-B5',confirm,'#c-D5','move','#c-D6',confirm,'scan')
    await play()
  }

  await tap('setup')
  assert.equal(await count('.deploying #grid button:enabled'),2)
  assert.equal(await count('#figures .north.unit'),0)
  assert.equal(await count('#dock .scan, #marks .mark'),0)
  assert.equal(await page.isVisible('#time'),false)
  const preview = await board()
  await tap('#c-E6','language','help','.quit','pause','.quit')
  assert.match(await label('E6'),/Center/)
  assert.equal(await page.getAttribute('#c-E6','aria-pressed'),'true')
  await tap('wide','tight','#c-F6','language')
  assert.deepEqual(await board(),preview)
  await tap('trailer')
  await page.waitForFunction(() => document.querySelector('#modal img')?.naturalWidth > 0)
  assert.match(await page.innerText('#title'),/На опережение/i)
  await tap('.quit','fog','scan','setup','.quit')
  assert.equal(await page.getAttribute('#dock .scan','aria-pressed'),'true')
  await tap('setup','start-deploy')
  assert.deepEqual(await board(),preview)
  await tap('tight')
  await page.evaluate(() => {
    document.querySelector('[data-action=deploy]').click()
    document.querySelector('[data-action=ready]').click()
  })
  assert.equal(await count('.resolving'),0)
  assert.equal(await page.innerText('#time'),'00:30')
  assert.match(await label('E6'),/Боец 3/)
  assert.equal(await count('#grid button:disabled'),0)
  await tap('#c-E6','move')
  assert.equal(await count('#c-E4.valid'),1)
  assert.equal(await count('#c-F4.valid'),0)
  await tap('#c-E4',confirm,'#c-E6','clear')
  await opening()
  assert.match(await label('C3'),/Орки/)
  await tap('#c-B5','attack','#c-C4',confirm,'#c-D6','defend',confirm)
  await play()
  assert.match(await label('C4'),/Орки.*1 HP/)
  await tap('history','details[open] [data-action=replay]')
  await page.locator('#modal[open]').waitFor()
  await tap('.quit')
  assert.match(await label('C4'),/Орки.*1 HP/)

  await restart()
  assert.deepEqual(await board(),preview)
  await tap('deploy','#c-F6','move')
  assert.equal(await count('#c-F4.valid'),1)
  assert.equal(await count('#c-E4.valid'),0)
  await tap('#dock [data-action=close]')
  await opening()
  assert.match(await label('B3'),/Орки/)
  await restart()
  await tap('open')
  assert.equal(await count('.piece'),8)
  assert.equal(await count('#grid button:disabled, .sealed, .layout'),0)
}
