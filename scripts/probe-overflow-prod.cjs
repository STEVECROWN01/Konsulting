const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3006', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  const out = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const bad = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 2 && r.width > 4) {
        let p = el.parentElement, clipped = false;
        while (p && p !== document.body) {
          const pcs = getComputedStyle(p);
          if (/(hidden|clip)/.test(pcs.overflow + pcs.overflowX + pcs.overflowY)) { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) bad.push(`${el.tagName}.${(el.className && el.className.toString().split(' ').slice(0, 2).join('.')) || ''} L${Math.round(r.left)} R${Math.round(r.right)}`);
      }
    });
    return { vw, sw: document.documentElement.scrollWidth, bad: bad.slice(0, 15) };
  });
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
