const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 26700));
  await page.waitForTimeout(600);
  const fills = await page.evaluate(() => [...document.querySelectorAll('.method-bar-fill')].map((f) => f.style.transform));
  console.log('fills:', fills);
  const el = await page.$('.method-cols');
  await el.screenshot({ path: '/tmp/method-cols-el.png' });
  console.log('shot ok');
  await browser.close();
})();
