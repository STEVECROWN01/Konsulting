const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch();
  const scenarios = [
    ['wide', 2560, 1080],   // ultra-wide : le portrait restait carré/paysage
    ['laptop', 1440, 900],
    ['short', 1512, 744],   // écran court
    ['small-desk', 1024, 700],
  ];
  fs.mkdirSync('/tmp/fix29e', { recursive: true });
  for (const [name, w, h] of scenarios) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
    await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
    await page.waitForTimeout(1300);
    // ratio du portrait
    const ratio = await page.evaluate(() => {
      const p = document.querySelector('.hero-portrait');
      const r = p.getBoundingClientRect();
      return { w: Math.round(r.width), h: Math.round(r.height), ratio: +(r.width / r.height).toFixed(2) };
    });
    console.log(name, w + 'x' + h, 'portrait:', JSON.stringify(ratio));
    await page.screenshot({ path: `/tmp/fix29e/hero-${name}.png` });
    // handover : p=0.176 et 0.185
    const y = await page.evaluate(() => {
      const el = document.querySelector('.hero-scene');
      const top = el.getBoundingClientRect().top + window.scrollY;
      return { top, sc: el.offsetHeight - window.innerHeight };
    });
    await page.evaluate((yy) => window.scrollTo(0, yy), Math.round(y.top + 0.176 * y.sc));
    await page.waitForTimeout(420);
    await page.screenshot({ path: `/tmp/fix29e/handover-${name}.png` });
    await page.close();
  }
  await browser.close();
})();
