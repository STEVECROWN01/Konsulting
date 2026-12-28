const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(400);
  // couper le smooth-scroll pour des mesures nettes
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  for (const y of [25822, 26700, 27600, 28500, 29400]) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(250);
    const data = await page.evaluate(() => {
      const fills = [...document.querySelectorAll('.method-bar-fill')].map((f) => f.style.transform);
      const step = document.querySelector('.method-col.is-on b')?.textContent;
      return { y: Math.round(window.scrollY), step, fills };
    });
    console.log(JSON.stringify(data));
    await page.screenshot({ path: `/tmp/meth-${y}.png` });
  }
  await browser.close();
})();
