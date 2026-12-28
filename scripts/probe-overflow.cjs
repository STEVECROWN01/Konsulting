const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);
  const data = await page.evaluate(() => {
    const wide = [];
    const vw = document.documentElement.clientWidth;
    document.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 8 || r.left < -8) {
        if (r.width > 40) wide.push({ cls: (el.className || el.tagName).toString().slice(0, 50), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) });
      }
    });
    return { vw, scrollW: document.documentElement.scrollWidth, wide: wide.slice(0, 12) };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
