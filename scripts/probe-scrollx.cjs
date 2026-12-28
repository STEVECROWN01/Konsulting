const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1000);
  const res = await page.evaluate(async () => {
    window.scrollTo(2000, 100);
    await new Promise(r => setTimeout(r, 300));
    return { scrollX: window.scrollX, canScroll: window.scrollX > 0 };
  });
  console.log(JSON.stringify(res));
  await browser.close();
})();
