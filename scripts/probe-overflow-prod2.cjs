const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3006', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  const probe = async (label) => {
    const out = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const bad = [];
      document.querySelectorAll('body *').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.right > vw + 2 && r.width > 4 && r.width < 4000) {
          let p = el.parentElement, clipped = false;
          while (p && p !== document.body) {
            const pcs = getComputedStyle(p);
            if (/(hidden|clip)/.test(pcs.overflow + pcs.overflowX + pcs.overflowY)) { clipped = true; break; }
            p = p.parentElement;
          }
          if (!clipped) bad.push(`${el.tagName}.${(el.className && el.className.toString().split(' ').slice(0, 2).join('.')) || ''} L${Math.round(r.left)} R${Math.round(r.right)}`);
        }
      });
      return { sw: document.documentElement.scrollWidth, bad: bad.slice(0, 8) };
    });
    console.log(label, JSON.stringify(out));
  };
  // top
  await probe('top');
  // morph pos
  const p1 = await page.evaluate(() => document.querySelector('.hero-scene').getBoundingClientRect().top + window.scrollY);
  await page.evaluate((y) => window.scrollTo(0, y), p1 + 0.115 * (6.2 * 900 - 900));
  await page.waitForTimeout(400);
  await probe('morph');
  // collage dest
  const p2 = await page.evaluate(() => {
    const el = document.querySelector('.collage-scene');
    return el.getBoundingClientRect().top + window.scrollY + 0.85 * (el.offsetHeight - 900);
  });
  await page.evaluate((y) => window.scrollTo(0, y), p2);
  await page.waitForTimeout(400);
  await probe('dest');
  // partners
  const p3 = await page.evaluate(() => document.querySelector('.partners').getBoundingClientRect().top + window.scrollY - 350);
  await page.evaluate((y) => window.scrollTo(0, y), p3);
  await page.waitForTimeout(400);
  await probe('partners');
  await browser.close();
})();
