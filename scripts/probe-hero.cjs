const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(800);
  const data = await page.evaluate(() => {
    const face = document.querySelector('.trust-face');
    const faceCs = face ? getComputedStyle(face) : null;
    const portrait = document.querySelector('.hero-portrait');
    const pCs = portrait ? getComputedStyle(portrait) : null;
    const side = document.querySelector('.hero-side');
    const sCs = side ? getComputedStyle(side) : null;
    const pr = portrait ? portrait.getBoundingClientRect() : null;
    const sideR = side ? side.getBoundingClientRect() : null;
    return {
      face: faceCs ? { border: faceCs.borderTopWidth + ' ' + faceCs.borderTopColor, w: faceCs.width, h: faceCs.height } : null,
      portrait: pCs ? { aspect: pCs.aspectRatio, width: pCs.width, height: pCs.height, display: pCs.display } : null,
      portraitRect: pr ? { w: Math.round(pr.width), h: Math.round(pr.height) } : null,
      side: sCs ? { alignItems: sCs.alignItems, display: sCs.display } : null,
      sideRect: sideR ? { w: Math.round(sideR.width), h: Math.round(sideR.height) } : null,
    };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
