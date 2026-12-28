const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();

  // 1. Sans JavaScript
  let ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  let page = await ctx.newPage();
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  const nojs = await page.evaluate(() => ({
    h1: document.querySelectorAll('h1').length,
    visible: getComputedStyle(document.querySelector('.hero-card')).position,
    folioCards: document.querySelectorAll('.folio-tcard').length,
    bodyText: document.body.innerText.includes('Transmettre ce que'),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  })).catch(() => 'evaluate impossible sans JS');
  console.log('NO-JS (via DOM):', JSON.stringify(nojs));
  await page.screenshot({ path: '/tmp/nojs.png' });
  await ctx.close();

  // 2. Mouvement réduit
  ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  const reduced = await page.evaluate(() => {
    const hero = document.querySelector('.hero-card');
    const cards = [...document.querySelectorAll('.folio-tcard')];
    const first = cards[0].getBoundingClientRect();
    const second = cards[1] ? cards[1].getBoundingClientRect() : null;
    return {
      heroPosition: getComputedStyle(hero).position,
      heroVisible: getComputedStyle(hero).opacity,
      folioFirst: { top: Math.round(first.top), w: Math.round(first.width) },
      folioSecond: second ? { top: Math.round(second.top) } : null,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    };
  });
  console.log('REDUCED MOTION:', JSON.stringify(reduced));
  console.log('errors:', errors);
  await page.screenshot({ path: '/tmp/reduced.png' });
  await ctx.close();
  await browser.close();
})();
