// Trouve les positions Y des sections et capture des zones précises.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const port = process.argv[2] || '3100';
const outDir = process.argv[3] || '/tmp/k-sec';

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`http://localhost:${port}`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);

  const info = await page.evaluate(() => {
    const out = {};
    document.querySelectorAll('section, footer').forEach((el) => {
      const id = el.id || el.className.split(' ')[0] || el.tagName.toLowerCase();
      const r = el.getBoundingClientRect();
      out[id] = { top: Math.round(r.top + window.scrollY), h: Math.round(r.height) };
    });
    return out;
  });
  console.log(JSON.stringify(info, null, 1));
  fs.writeFileSync(path.join(outDir, 'sections.json'), JSON.stringify(info, null, 1));
  await browser.close();
})();
