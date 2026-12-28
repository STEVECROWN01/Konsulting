const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1300);
  const out = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const bad = [];
    document.querySelectorAll('*').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 || r.left < -1) {
        if (r.width > 4)
          bad.push(`${el.tagName}.${(el.className && el.className.toString().split(' ')[0]) || ''} L${Math.round(r.left)} R${Math.round(r.right)} W${Math.round(r.width)}`);
      }
    });
    return { vw, bad: bad.slice(0, 25) };
  });
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
