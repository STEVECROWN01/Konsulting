const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(400);
  const data = await page.evaluate(() => {
    const span = document.querySelector('.dash-stat strong .count-up');
    const cs = getComputedStyle(span);
    const strong = span.closest('strong');
    const scs = getComputedStyle(strong);
    // quelles règles s'appliquent au span ?
    const matched = [];
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch (e) { continue; }
      const walk = (list) => {
        for (const r of list) {
          if (r.cssRules) { walk(r.cssRules); continue; }
          if (r.selectorText) {
            try {
              if (span.matches(r.selectorText) && r.style && (r.style.fontSize || r.style.display || r.style.blockSize)) {
                matched.push(`${r.selectorText} { font-size: ${r.style.fontSize}; display: ${r.style.display}; }`);
              }
            } catch (e) { /* skip */ }
          }
        }
      };
      walk(rules);
    }
    return {
      span: { fontSize: cs.fontSize, display: cs.display, color: cs.color, text: span.textContent },
      strong: { fontSize: scs.fontSize, whiteSpace: scs.whiteSpace, display: scs.display },
      matched,
    };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
