const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 780, isMobile: true } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  const data = await page.evaluate(() => {
    const chip = document.querySelector('.hero-chip');
    const img = document.querySelector('.hero-portrait');
    const b = chip.querySelector('b');
    const span = chip.querySelector('span');
    const cr = chip.getBoundingClientRect();
    const ir = img.getBoundingClientRect();
    const cs = getComputedStyle(chip);
    const scs = getComputedStyle(span);
    return {
      chip: { left: Math.round(cr.left), right: Math.round(cr.right), top: Math.round(cr.top), bottom: Math.round(cr.bottom), w: Math.round(cr.width), h: Math.round(cr.height) },
      img: { left: Math.round(ir.left), right: Math.round(ir.right), w: Math.round(ir.width), h: Math.round(ir.height) },
      cs: { maxWidth: cs.maxWidth, left: cs.left, bottom: cs.bottom, padding: cs.padding, radius: cs.borderRadius },
      spanCS: { whiteSpace: scs.whiteSpace, fontSize: scs.fontSize, lh: scs.lineHeight },
      bCS: { fontSize: getComputedStyle(b).fontSize, whiteSpace: getComputedStyle(b).whiteSpace },
      spanText: span.textContent,
    };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
