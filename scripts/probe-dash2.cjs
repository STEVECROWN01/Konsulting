const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(400);
  const data = await page.evaluate(() => {
    const stat = document.querySelector('.dash-stat');
    const strong = stat.querySelector('strong');
    const cs = getComputedStyle(strong);
    const r = strong.getBoundingClientRect();
    return {
      fontSize: cs.fontSize,
      whiteSpace: cs.whiteSpace,
      display: cs.display,
      rect: { w: Math.round(r.width), h: Math.round(r.height), top: Math.round(r.top + scrollY) },
      text: strong.textContent,
      sheetRules: [...document.styleSheets].length,
    };
  });
  console.log(JSON.stringify(data, null, 1));
  // scroll pour déclencher l'affichage des stats puis screenshot de la zone
  await page.evaluate(() => window.scrollTo(0, 11300));
  await page.waitForTimeout(2500);
  const el = await page.$('.dash-stats');
  await page.evaluate(() => window.scrollTo(0, 12100));
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/tmp/dash-final.png' });
  await browser.close();
})();
