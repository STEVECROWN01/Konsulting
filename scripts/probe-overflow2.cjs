const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1300);
  const out = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const sw = document.documentElement.scrollWidth;
    const bad = [];
    document.querySelectorAll('body *').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right > vw - 2 && r.width > 4 && r.width < vw * 2) {
        const cs = getComputedStyle(el);
        // ignorer les éléments dans un contexte clippé
        let p = el.parentElement, clipped = false;
        while (p && p !== document.body) {
          const pcs = getComputedStyle(p);
          if (/(hidden|clip|auto|scroll)/.test(pcs.overflow + pcs.overflowX)) { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) bad.push(`${el.tagName}.${(el.className && el.className.toString().split(' ').slice(0,2).join('.')) || ''} R${Math.round(r.right)} W${Math.round(r.width)}`);
      }
    });
    return { vw, sw, delta: sw - vw, bad: bad.slice(0, 20) };
  });
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
