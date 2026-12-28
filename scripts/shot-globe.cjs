const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  await page.evaluate(() => window.scrollTo(0, 32700));
  await page.waitForTimeout(600);
  const info = await page.evaluate(() => {
    const g = document.querySelector('.footer-globe');
    const c = g.querySelector('canvas');
    const r = g.getBoundingClientRect();
    return { globeW: Math.round(r.width), globeH: Math.round(r.height), canvasW: c.width, canvasH: c.height, left: Math.round(r.left), right: Math.round(r.right) };
  });
  console.log(JSON.stringify(info));
  const el = await page.$('.footer-globe');
  await el.screenshot({ path: '/tmp/globe-el.png' });
  // 2 échantillons temporels pour le texte orbitant
  await page.waitForTimeout(1300);
  await el.screenshot({ path: '/tmp/globe-el2.png' });
  console.log('globe shots ok');
  await browser.close();
})();
