const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(400);
  for (const y of [25822, 26500, 27200, 27900, 28600, 29200]) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(350);
    const data = await page.evaluate(() => {
      const fills = [...document.querySelectorAll('.method-bar-fill')].map((f) => f.style.transform);
      const barBg = getComputedStyle(document.querySelector('.method-bar')).backgroundColor;
      const step = document.querySelector('.method-col.is-on b')?.textContent;
      return { step, barBg, fills };
    });
    console.log(y, JSON.stringify(data));
  }
  await browser.close();
})();
