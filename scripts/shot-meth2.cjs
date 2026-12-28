const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 26700));
  await page.waitForTimeout(800);
  const state = await page.evaluate(() => ({
    y: Math.round(window.scrollY),
    fills: [...document.querySelectorAll('.method-bar-fill')].map((f) => f.style.transform),
    step: document.querySelector('.method-col.is-on b')?.textContent,
  }));
  console.log(JSON.stringify(state));
  await page.screenshot({ path: '/tmp/meth-page.png' });
  console.log('page shot ok');
  await browser.close();
})();
