// The same three turns as test/fog-session.test.ts. No fixtures or game state injection.
const assert = require('node:assert/strict')

module.exports = async function blindFire({page,ru,tap,order,frame}) {
  const title = page.locator('.caption')

  async function caption(turn, en, russian) {
    await title.evaluate((el,html) => { el.innerHTML = html },
      '<small>// '+(ru ? 'ХОД ' : 'TURN ')+'0'+turn+'</small>'+(ru ? russian : en))
  }
  async function ready() {
    await tap('#dock [data-action=ready]',180)
    for (let i=0; i<35; i++) {
      await frame(100)
      if (!await page.locator('#game.resolving').count()) return
    }
    throw new Error('Turn playback did not finish')
  }
  await caption(1,'WHERE ARE<br>THE ORCS?','ГДЕ<br>ОРКИ?')
  assert.equal(await page.locator('#figures .north.unit').count(),0)
  await frame(900)
  await order('B6','B5',false,false)
  await frame(300)
  await order('D5','D6',false,false)
  await frame(420)
  await caption(1,'ONE SCAN.<br>ONE CHANCE.','СКАН<br>ВСЕГО ОДИН')
  await tap('[data-action=scan]',440)
  await frame(680)
  await ready()
  assert.equal(await page.locator('#figures .north.unit').count(),3)
  await caption(2,'TWO TARGETS<br>IN RANGE','ДВЕ ЦЕЛИ<br>НА ПРИЦЕЛЕ')
  await frame(1150)
  await order('B5','B3',true,true)
  await frame(320)
  await order('D6','D4',true,false)
  await frame(940)
  await caption(2,'DID WE<br>HIT THEM?','ПОПАЛИ?')
  await ready()
  assert.equal(await page.locator('#signals b').count(),3)
  await frame(1100)
  await caption(3,'WAIT FOR<br>CONTACT','ЖДЁМ,<br>ПОКА ВЫЙДУТ')
  await frame(600)
  await ready()
  for (const id of ['N1','N2']) assert.equal(await page.locator('#p-'+id+' .health .full').count(),1)
  await caption(3,'BOTH HIT.<br>NOW WHAT?','ОБА РАНЕНЫ.<br>ЧТО ДАЛЬШЕ?')
  await frame(2100)
}
