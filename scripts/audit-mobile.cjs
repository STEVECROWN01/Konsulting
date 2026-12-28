const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 780, isMobile: true, hasTouch: true } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2000);
  const data = await page.evaluate(() => {
    const portrait = document.querySelector('.hero-portrait');
    const pr = portrait.getBoundingClientRect();
    return {
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      portraitW: Math.round(pr.width),
      portraitH: Math.round(pr.height),
      ratio: (pr.height / pr.width).toFixed(2),
      headerVisible: !!document.querySelector('.nav-toggle'),
    };
  });
  console.log('MOBILE 390:', JSON.stringify(data));
  console.log('errors:', errors);
  // hero mobile screenshot
  await page.screenshot({ path: '/tmp/mob-hero.png' });
  // quelques sections
  for (const y of [8600, 13000, 19000, 26000, 32000]) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(500);
  }
  await page.evaluate(() => window.scrollTo(0, 13000));
  await page.waitForTimeout(600);
  await page.screenshot({ path: '/tmp/mob-dash.png' });
  await page.evaluate(() => window.scrollTo(0, 20000));
  await page.waitForTimeout(600);
  await page.screenshot({ path: '/tmp/mob-folio.png' });
  await page.evaluate(() => window.scrollTo(0, 31300));
  await page.waitForTimeout(600);
  await page.screenshot({ path: '/tmp/mob-quotes.png' });
  await page.evaluate(() => window.scrollTo(0, 33200));
  await page.waitForTimeout(800);
  await page.screenshot({ path: '/tmp/mob-footer.png' });
  console.log('shots ok');
  await browser.close();
})();
