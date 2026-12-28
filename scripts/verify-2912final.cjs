const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3006', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  const pos = async (sel, p) => page.evaluate(({ sel, p }) => {
    const el = document.querySelector(sel);
    const top = el.getBoundingClientRect().top + window.scrollY;
    return Math.round(top + p * (el.offsetHeight - window.innerHeight));
  }, { sel, p });
  const stops = [
    ['prod-land', await pos('.hero-scene', 0.172)],
    ['prod-starfinal', await pos('.hero-scene', 0.76)],
    ['prod-final', await pos('.hero-scene', 0.9)],
    ['prod-dest', await pos('.collage-scene', 0.85)],
    ['prod-partners', await pos('.partners', -0.35)],
    ['prod-pub2', await pos('.publics-scene', 0.55)],
    ['prod-quotes', await pos('.quotes-cta', -0.35)],
  ];
  for (const [name, y] of stops) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(520);
    await page.screenshot({ path: `/tmp/fix29e/${name}.png` });
    console.log('shot', name, '@', y);
  }
  await browser.close();
})();
