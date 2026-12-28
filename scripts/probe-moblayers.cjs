const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 780, isMobile: true } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  const data = await page.evaluate(() => {
    const track = document.querySelector('.layers-track');
    const stage = document.querySelector('.layers-stage');
    const grid = document.querySelector('.layers-grid');
    const copy = document.querySelector('.layers-copy');
    return {
      vh: window.innerHeight,
      trackH: track.offsetHeight,
      stageH: stage.offsetHeight,
      gridH: grid.scrollHeight,
      copyH: copy.scrollHeight,
      stageScrollH: stage.scrollHeight,
      overflow: stage.scrollHeight - stage.offsetHeight,
    };
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
