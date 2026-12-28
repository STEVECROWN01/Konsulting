const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(500);
  const html = await page.evaluate(() => {
    const stats = document.querySelector('.dash-stats');
    return stats ? stats.outerHTML.slice(0, 600) : 'NOT FOUND';
  });
  console.log(html);
  await browser.close();
})();
