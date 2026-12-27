// A real opening against the first deployment opponent. A scan reveals the Orc,
// then the player has to predict the empty cell it will step into.
const assert = require('node:assert/strict')

module.exports = async function leadShot({page,ru,tap,order,frame}) {
  async function caption(turn, en, russian) {
    const label = turn ? (ru ? 'ХОД ' : 'TURN ')+'0'+turn : (ru ? 'РАССТАНОВКА' : 'DEPLOYMENT')
    await page.locator('.caption').evaluate((el,html) => { el.innerHTML = html },
      '<small>// '+label+'</small>'+(ru ? russian : en))
  }

  async function checkPiece(id, cell, hp) {
    const unit = page.locator('#p-'+id)
    const target = await page.locator('#c-'+cell).boundingBox()
    const box = await unit.boundingBox()
    assert.ok(box && Math.hypot(box.x-target.x,box.y-target.y)<1, id+' should be on '+cell)
    assert.equal(await unit.locator('.health .full').count(),hp)
  }

  // Match the same visible fighter across the scan and the impact.
  async function spotlight(ms) {
    const brackets = await page.addStyleTag({content:`
      #p-N1:after{content:'';position:absolute;inset:-4px;border:3px solid #ffcf65;
        mask:linear-gradient(90deg,black 22%,transparent 22% 78%,black 78%),
             linear-gradient(black 22%,transparent 22% 78%,black 78%);mask-composite:intersect}
    `})
    await frame(ms)
    await brackets.evaluate(el => el.remove())
  }

  async function resolve() {
    await tap('#dock [data-action=ready]',180)
    for (let i=0; i<35; i++) {
      await frame(100)
      if (!await page.locator('#game.resolving').count()) return
    }
    throw new Error('Turn playback did not finish')
  }

  await caption(0,'COVER THE<br>CENTER','ПРИКРОЕМ<br>ЦЕНТР')
  await checkPiece('S3','F6',3)
  await frame(900)
  await tap('#c-E6',300)
  for (let i=0; i<5; i++) await frame(80)
  await checkPiece('S3','E6',3)
  await frame(600)
  await tap('#dock [data-action=deploy]',300)

  await caption(1,'WHERE’S<br>THEIR SQUAD?','А ГДЕ<br>ИХ ОТРЯД?')
  assert.equal(await page.locator('#figures .north.unit').count(),0)
  await frame(500)
  await order('B6','B5',false,false)
  await frame(300)
  await order('D5','D6',false,false)
  await frame(400)
  await tap('[data-action=scan]',400)
  await frame(550)
  await resolve()

  await checkPiece('N1','C3',3)
  await caption(2,'ORC ON C3.<br>NEXT MOVE?','ОРК НА C3.<br>КУДА ДАЛЬШЕ?')
  await spotlight(1500)
  await tap('#c-D6')
  await tap('#context [data-action=defend]')
  await tap('#dock [data-action=confirm]')
  await frame(400)
  await caption(2,'AIM AT C4.<br>IT’S EMPTY.','БЬЁМ ПО C4.<br>ТАМ ПУСТО!')
  assert.equal(await page.locator('#c-C4').getAttribute('aria-label'),'C4')
  await order('B5','C4',true,true)
  await frame(1000)
  await caption(2,'TWO PLANS.<br>ONE TURN.','ДВА ПЛАНА.<br>ОДИН ХОД.')
  await resolve()

  await checkPiece('N1','C4',1)
  await checkPiece('S2','D6',3)
  await caption(3,'HE WALKED<br>RIGHT INTO IT','ОН ШАГНУЛ<br>ПОД ВЫСТРЕЛ')
  await spotlight(2200)
}
