const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);
  const data = await page.evaluate(() => {
    const el = document.querySelector('.hero-light-stage');
    const hits = [];
    const visit = (rules, sheetHref) => {
      for (const r of rules) {
        if (r.cssRules) { visit(r.cssRules, sheetHref); continue; }
        if (!r.selectorText || !r.style) continue;
        try {
          if (el.matches(r.selectorText) && (r.style.position || r.style.height)) {
            hits.push(`${r.selectorText} → pos:${r.style.position} h:${r.style.height}`);
          }
        } catch (e) { /* ignore */ }
      }
    };
    for (const sheet of document.styleSheets) {
      try { visit(sheet.cssRules, sheet.href); } catch (e) { /* CORS */ }
    }
    const cs = getComputedStyle(el);
    return { hits, computed: { position: cs.position, height: cs.height }, htmlClass: document.documentElement.className };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
