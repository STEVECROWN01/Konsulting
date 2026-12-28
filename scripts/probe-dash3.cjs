const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(400);
  await page.evaluate(() => window.scrollTo(0, 11300));
  await page.waitForTimeout(2500);
  const el = await page.$('.dash-stats');
  if (el) await el.screenshot({ path: '/tmp/dash-stats-el.png' });
  // aussi la carte + la zone sous la carte
  const stage = await page.$('.dash-stage');
  if (stage) {
    await page.evaluate(() => window.scrollTo(0, 12100));
    await page.waitForTimeout(800);
    await stage.screenshot({ path: '/tmp/dash-stage-el.png' });
  }
  // layout des strongs
  const boxes = await page.evaluate(() => {
    return [...document.querySelectorAll('.dash-stat strong')].map((s) => {
      const r = s.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(s);
      const rects = [...range.getClientRects()].map((x) => Math.round(x.top) + ':' + Math.round(x.height));
      return { text: s.textContent, w: Math.round(r.width), h: Math.round(r.height), lineRects: rects };
    });
  });
  console.log(JSON.stringify(boxes, null, 1));
  await browser.close();
})();
