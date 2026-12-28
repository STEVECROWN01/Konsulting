const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 780, isMobile: true } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  const top = await page.evaluate(() => Math.round(document.querySelector('.layers-track').getBoundingClientRect().top + window.scrollY));
  await page.evaluate((y) => window.scrollTo(0, y), top + 300);
  await page.waitForTimeout(600);
  await page.screenshot({ path: '/tmp/mob-layers.png' });
  const ft = await page.evaluate(() => Math.round(document.querySelector('.folio-track').getBoundingClientRect().top + window.scrollY));
  await page.evaluate((y) => window.scrollTo(0, y), ft + 1400);
  await page.waitForTimeout(600);
  await page.screenshot({ path: '/tmp/mob-folio2.png' });
  console.log('ok');
  await browser.close();
})();
