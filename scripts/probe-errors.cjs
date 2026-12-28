const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text()); });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => ({
    jsClass: document.documentElement.classList.contains('js'),
    total: document.documentElement.scrollHeight,
    heroSceneH: document.querySelector('.hero-scene')?.offsetHeight,
  }));
  console.log(JSON.stringify(info, null, 1));
  console.log('ERRORS:', errors.slice(0, 10));
  await browser.close();
})();
