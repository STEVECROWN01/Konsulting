const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(400);
  for (const y of [25822, 27000, 28000, 29000]) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(400);
    const data = await page.evaluate(() => {
      const sc = document.querySelector('.method-scene');
      const st = document.querySelector('.method-stage');
      const r = sc.getBoundingClientRect();
      const sr = st.getBoundingClientRect();
      return {
        scrollY: Math.round(window.scrollY),
        scene: { top: Math.round(r.top), h: Math.round(r.height), pos: getComputedStyle(sc).position },
        stage: { top: Math.round(sr.top), pos: getComputedStyle(st).position },
      };
    });
    console.log(y, JSON.stringify(data));
  }
  await browser.close();
})();
