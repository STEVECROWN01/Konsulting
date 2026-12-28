const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1200);
  const data = await page.evaluate(() => {
    const top = document.querySelector('.about-scene').getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + 800); // pin avancé : panneau complet
    return new Promise((resolve) => setTimeout(() => {
      const w = document.querySelector('.about-anim .about-white') || document.querySelector('.about-static .about-white');
      const cs = getComputedStyle(w);
      const r = w.getBoundingClientRect();
      resolve({ bg: cs.backgroundColor, w: r.width, h: r.height, x: r.x, y: r.y });
    }, 700));
  });
  console.log('ABOUT PANEL', JSON.stringify(data));
  // pixel du panneau
  await page.screenshot({ path: '/tmp/about-panel.png', clip: { x: data.x + 60, y: data.y + 60, width: 40, height: 40 } });
  await browser.close();
})();
