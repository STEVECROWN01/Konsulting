const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 12100));
  await page.waitForTimeout(2200);
  await page.screenshot({ path: '/tmp/dash-fresh.png' });
  console.log('ok');
  await browser.close();
})();
