const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.on('pageerror', (e) => console.log('PAGEERROR:', e.message.slice(0, 150)));
  page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE:', m.text().slice(0, 150)); });
  await page.goto('http://localhost:3006', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  // morph
  const p1 = await page.evaluate(() => {
    const el = document.querySelector('.hero-scene');
    return el.getBoundingClientRect().top + window.scrollY;
  });
  await page.evaluate((y) => window.scrollTo(0, y), p1 + 0.115 * (6.2 * 900 - 900));
  await page.waitForTimeout(450);
  await page.screenshot({ path: '/tmp/fix29e/prod-morph.png' });
  // collage dest
  const p2 = await page.evaluate(() => {
    const el = document.querySelector('.collage-scene');
    const top = el.getBoundingClientRect().top + window.scrollY;
    return top + 0.85 * (el.offsetHeight - 900);
  });
  await page.evaluate((y) => window.scrollTo(0, y), p2);
  await page.waitForTimeout(450);
  await page.screenshot({ path: '/tmp/fix29e/prod-dest.png' });
  // partners
  const p3 = await page.evaluate(() => {
    const el = document.querySelector('.partners');
    return el.getBoundingClientRect().top + window.scrollY - 350;
  });
  await page.evaluate((y) => window.scrollTo(0, y), p3);
  await page.waitForTimeout(450);
  await page.screenshot({ path: '/tmp/fix29e/prod-partners.png' });
  const ok = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  console.log('prod overflowX:', ok);
  await browser.close();
})();
