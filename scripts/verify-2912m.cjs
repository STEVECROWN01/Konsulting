const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  for (const [name, w, h] of [['m390', 390, 844], ['t768', 768, 1024]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    page.on('pageerror', (e) => console.log('PAGEERROR:', e.message.slice(0, 120)));
    await page.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    await page.waitForTimeout(1300);
    const checks = await page.evaluate(() => {
      const p = document.querySelector('.hero-portrait');
      const r = p.getBoundingClientRect();
      return {
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        portrait: { w: Math.round(r.width), h: Math.round(r.height), ratio: +(r.width / r.height).toFixed(2) },
        totalH: document.documentElement.scrollHeight,
      };
    });
    console.log(name, JSON.stringify(checks));
    await page.screenshot({ path: `/tmp/fix29e/${name}-hero.png` });
    await page.close();
  }
  await browser.close();
})();
