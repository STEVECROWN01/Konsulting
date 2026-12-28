const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 780, isMobile: true } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  const tops = await page.evaluate(() => {
    const sec = document.querySelector('.folio-track');
    return Math.round(sec.getBoundingClientRect().top + window.scrollY);
  });
  console.log('folio top mobile:', tops);
  for (let i = 0; i < 7; i++) {
    const y = tops + i * 500;
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(350);
    const data = await page.evaluate(() => {
      const cards = [...document.querySelectorAll('.folio-tcard')];
      let minL = 999, maxR = -1, which = '';
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        if (r.width && r.left < minL) { minL = r.left; which = i; }
        if (r.right > maxR) maxR = r.right;
      });
      return { minL: Math.round(minL), maxR: Math.round(maxR), vw: window.innerWidth, which };
    });
    console.log(y, JSON.stringify(data));
  }
  await browser.close();
})();
