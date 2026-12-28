const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(600);
  const data = await page.evaluate(() => {
    const foot = document.querySelector('.site-footer');
    const out = [];
    const walk = (el) => {
      for (const child of el.children) {
        const cs = getComputedStyle(child);
        const bt = cs.borderTopWidth !== '0px' || cs.borderBottomWidth !== '0px';
        if (bt) {
          const r = child.getBoundingClientRect();
          out.push({
            cls: child.className || child.tagName,
            borderTop: cs.borderTopWidth + ' ' + cs.borderTopColor,
            borderBottom: cs.borderBottomWidth + ' ' + cs.borderBottomColor,
            top: Math.round(r.top + window.scrollY),
            h: Math.round(r.height),
          });
        }
        walk(child);
      }
    };
    walk(foot);
    return out;
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
