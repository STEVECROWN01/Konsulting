const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  // premier scroll : la transition doit commencer immédiatement
  for (const y of [0, 40, 90, 150, 400, 900]) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(300);
    const s = await page.evaluate(() => {
      const card = document.querySelector('.hero-card');
      const r = card.getBoundingClientRect();
      const light = document.querySelector('.hero-light-stage');
      return { cardW: Math.round(r.width), cardH: Math.round(r.height), cardO: getComputedStyle(card).opacity, lightO: light.style.opacity };
    });
    console.log(y, JSON.stringify(s));
  }
  // barres méthode
  await page.evaluate(() => window.scrollTo(0, 26700));
  await page.waitForTimeout(700);
  const meth = await page.evaluate(() => [...document.querySelectorAll('.method-bar-fill')].map((f) => getComputedStyle(f).transform));
  console.log('meth bars transforms:', meth.map((t) => t.replace('matrix', '')));
  await browser.close();
})();
