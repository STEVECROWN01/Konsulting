const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);
  const info = await page.evaluate(async () => {
    const imgs = [...document.querySelectorAll('.quote-avatar img')].slice(0, 3);
    const out = [];
    for (const im of imgs) {
      const src = im.getAttribute('src');
      let status = 'n/a';
      try { status = (await fetch(src)).status; } catch (e) { status = 'err'; }
      const cs = getComputedStyle(im);
      out.push({ src, complete: im.complete, nw: im.naturalWidth, nh: im.naturalHeight, display: cs.display, opacity: cs.opacity, visibility: cs.visibility, status });
    }
    const trust = [...document.querySelectorAll('.trust-face img')].slice(0, 2).map(im => ({ src: im.getAttribute('src'), nw: im.naturalWidth }));
    return { quotes: out, trust };
  });
  console.log(JSON.stringify(info, null, 1));
  await browser.close();
})();
