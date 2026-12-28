const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2000);
  const data = await page.evaluate(() => {
    const out = { innerH: window.innerHeight, innerW: window.innerWidth, dpr: window.devicePixelRatio };
    const scene = document.querySelector('.hero-scene');
    const cs = getComputedStyle(scene);
    out.sceneHeight = cs.height;
    out.vh = window.innerHeight / 100;
    out.kids = [...scene.children].map((c) => ({
      cls: c.className, h: Math.round(c.getBoundingClientRect().height),
      pos: getComputedStyle(c).position, mt: getComputedStyle(c).marginTop,
    }));
    out.sceneRectH = Math.round(scene.getBoundingClientRect().height);
    return out;
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
