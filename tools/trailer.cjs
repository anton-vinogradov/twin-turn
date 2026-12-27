// Optional release tool. Run after pnpm build. Only interacts with the built client.
const { chromium } = require('playwright')
const sharp = require('sharp')
const { pathToFileURL } = require('node:url')
const assert = require('node:assert/strict')

const screen = { width: 1120, height: 760 }
const width = 840
const height = 570
const language = process.argv[2] === 'ru' ? 'ru' : 'en'
const ru = language === 'ru'
const mode = process.argv[3] || 'open'
const story = {open:'first-strike', fog:'blind-fire', deploy:'lead-shot'}[mode]
assert.ok(story, 'Choose open, fog or deploy')
const script = [
  ['B6','B4','F6','F4', ru ? 'ОБХОДИМ<br>С ФЛАНГОВ' : 'TAKE BOTH<br>FLANKS'],
  ['B4','C3','F4','E3', ru ? 'УХОДИМ<br>ИЗ-ПОД УДАРА' : 'DODGE<br>THE ATTACK'],
  ['C3','C1','E3','E1', ru ? 'ПУТЬ К ШТАБУ<br>СВОБОДЕН' : 'THEIR HQ<br>IS EXPOSED'],
  ['C1','D1','E1','D1', ru ? 'ДВА УДАРА<br>ОДНА ЦЕЛЬ' : 'TWO STRIKES<br>ONE TARGET'],
]

async function record(page) {
  const frames = []
  const delay = []
  const start = new Date('2026-01-01T10:00:00Z')
  await page.clock.install({ time: start })
  await page.goto(pathToFileURL('dist/index.html').href + '?lang=' + language + '&mode=' + mode)
  await page.evaluate(() => document.fonts.ready)
  await page.clock.pauseAt(new Date(start.getTime() + 20000))
  await page.addStyleTag({ content: `
    .caption{position:absolute;left:0;top:45%;padding:14px 0 16px 30px;width:263px;
    background:linear-gradient(95deg,#07131dfc 3%,#08151ddb 73%,transparent);
    color:white;font:400 25px/1.1 Russo,sans-serif;pointer-events:none}
    .caption small{font:800 14px Exo,sans-serif;letter-spacing:2px;color:#ffbe47;display:block;margin-bottom:7px}
    .touch{position:absolute;width:34px;height:34px;border-radius:50%;border:3px solid white;
    background:#ffffff44;box-shadow:0 0 10px #020d16;pointer-events:none;transform:translate(-50%,-50%)}
  ` })
  await page.evaluate(() => {
    document.body.insertAdjacentHTML('beforeend','<div class="caption"></div><div class="touch" hidden></div>')
    window.motion = new WeakMap()
  })
  // Step JS timers and browser animations together, even on a slow capture host.
  async function advance(ms) {
    await page.clock.runFor(ms)
    await page.evaluate(ms => {
      for (const animation of document.getAnimations()) {
        const elapsed = window.motion.get(animation) ?? -ms
        animation.pause()
        animation.currentTime = elapsed + ms
        window.motion.set(animation,elapsed + ms)
      }
    },ms)
  }
  async function frame(ms) {
    const png = await page.screenshot()
    const bytes = await sharp(png).resize(width,height).ensureAlpha().raw().toBuffer()
    frames.push(bytes)
    delay.push(ms)
    await advance(ms)
  }
  async function tap(selector, hold = 0) {
    const target = page.locator(selector)
    const box = await target.boundingBox()
    assert.ok(box, 'Missing button '+selector)
    const x = box.x + box.width/2
    const y = box.y + box.height/2
    const dot = page.locator('.touch')
    if (hold) {
      await dot.evaluate((el, point) => {
        el.style.left = point.x + 'px'
        el.style.top = point.y + 'px'
        el.hidden = false
      },{x,y})
      await frame(hold)
      await dot.evaluate(el => { el.hidden = true })
    }
    await page.mouse.click(x,y)
    await advance(20)
  }
  async function order(from, to, attack, show) {
    await tap('#c-'+from,show ? 140 : 0)
    await tap('#context [data-action='+(attack?'attack':'move')+']',show ? 360 : 0)
    await tap('#c-'+to,show ? 270 : 0)
    if (show) await frame(270)
    await tap('#dock [data-action=confirm]')
  }
  if (mode === 'deploy') {
    await require('./lead-shot.cjs')({page,ru,tap,order,frame})
  } else if (mode === 'fog') {
    await require('./blind-fire.cjs')({page,ru,tap,order,frame})
  } else {
    await firstStrike()
  }
  async function firstStrike() {
    for (const [i,[a,b,c,d,caption]] of script.entries()) {
      await page.locator('.caption').evaluate((el,html)=>{ el.innerHTML = html },
        '<small>// 0'+(i+1)+' &nbsp; '+(ru ? 'МАНЁВР' : 'MANEUVER')+'</small>'+caption)
      if (i===0) await frame(750)
      await order(a,b,i===3,i===0 || i===3)
      await frame(340)
      await order(c,d,i===3,false)
      await frame(690)
      await tap('#dock [data-action=ready]',i===0 ? 190 : 0)
      for (let j=0;j<26;j++) {
        await frame(100)
        if (!await page.locator('#game.resolving').count()) break
      }
      assert.equal(await page.locator('.resolving').count(),0)
      if (i<3) await frame(390)
      console.log(language,'turn',i+1,'frames',frames.length)
    }
    assert.equal(await page.locator('#title').textContent(),ru ? 'Победа' : 'Victory')
    await frame(1750)
  }
  const filename = 'docs/art/'+story+(ru ? '.ru' : '')+'.gif'
  const result = await sharp(Buffer.concat(frames), {
    raw: {width,height:height*frames.length,channels:4,pageHeight:height},
  }).gif({delay, loop:0, dither:0, effort:4, interFrameMaxError:8, interPaletteMaxError:16}).toFile(filename)
  console.log(filename, result.size, 'bytes', delay.reduce((sum,n)=>sum+n,0), 'ms')
}

async function main() {
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH, args:['--disable-gpu']})
  try {
    await record(await browser.newPage({viewport:screen}))
  } finally { await browser.close() }
}

main().catch(err => { console.error(err); process.exitCode = 1 })
