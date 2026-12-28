// Capture d'écran du site Konsulting à plusieurs positions de scroll.
// Le smooth-scroll est neutralisé pour des poses NETTES (sinon les
// captures sont prises en plein vol d'animation).
// Usage: node scripts/shot-tour.cjs <port> <outDir> [positions...]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const port = process.argv[2] || '3100';
const outDir = process.argv[3] || '/tmp/k-shots';
const positions = process.argv.slice(4).map(Number).length
  ? process.argv.slice(4).map(Number)
  : [0, 700, 1400, 2100, 2800, 3500, 4200, 4900, 5600, 6300, 7000, 7700, 8400, 9100, 9800];

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
  await page.goto(`http://localhost:${port}`, { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);

  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  console.log('TOTAL_HEIGHT', total);

  for (const y of positions) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(450);
    const name = `${String(Math.round(y)).padStart(5, '0')}.png`;
    await page.screenshot({ path: path.join(outDir, name) });
    console.log('SHOT', name);
  }
  await browser.close();
})();
