const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);
  const data = await page.evaluate(async () => {
    const el = document.querySelector('.hero-light-stage');
    const scene = document.querySelector('.hero-scene');
    // le CSS réellement servi
    const href = document.querySelector('link[rel="stylesheet"]').href;
    const cssText = await (await fetch(href)).text();
    return {
      href,
      cssLen: cssText.length,
      hasStickyRule: cssText.includes('.js .hero-light-stage{position:sticky'),
      elMatchesJs: el.matches('.js .hero-light-stage'),
      elMatchesBase: el.matches('.hero-light-stage'),
      htmlClass: document.documentElement.className,
      elClass: el.className,
      computedEl: (() => { const c = getComputedStyle(el); return { pos: c.position, h: c.height }; })(),
      computedScene: (() => { const c = getComputedStyle(scene); return { h: c.height, pos: c.position }; })(),
      innerH: window.innerHeight,
      scrollH: document.documentElement.scrollHeight,
      clientH: document.documentElement.clientHeight,
      docClientW: document.documentElement.clientWidth,
      scrollW: document.documentElement.scrollWidth,
    };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
