const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  // 1) Pratiques : ouverture au survol (desktop)
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1200);
  const y = await page.evaluate(() => {
    const el = document.querySelector('.pratiques-row');
    return el.getBoundingClientRect().top + window.scrollY - 200;
  });
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(700);
  const cards = await page.$$('.practice');
  await cards[2].hover(); // ouvrir la 3e (Formation de formateurs)
  await page.waitForTimeout(1200); // laisser l'ouverture fluide se terminer
  const openInfo = await page.evaluate(() => {
    const open = document.querySelector('.practice.is-open');
    const closed = document.querySelector('.practice:not(.is-open)');
    const ro = open.getBoundingClientRect();
    const rc = closed.getBoundingClientRect();
    return {
      openW: Math.round(ro.width), closedW: Math.round(rc.width),
      openNameV: getComputedStyle(open.querySelector('.practice-name-v')).opacity,
      openNameH: getComputedStyle(open.querySelector('.practice-name-h')).opacity,
      openDesc: getComputedStyle(open.querySelector('.practice-desc')).opacity,
      openCta: getComputedStyle(open.querySelector('.btn-practice')).opacity,
    };
  });
  console.log('PRATIQUES', JSON.stringify(openInfo));
  await page.screenshot({ path: '/tmp/fix29e/pratiques-open.png' });
  await page.close();

  // 2) Collage dest card sur mobile (390)
  const mob = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mob.goto('http://localhost:3005', { waitUntil: 'networkidle', timeout: 60000 });
  await mob.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await mob.waitForTimeout(1200);
  const dest = await mob.evaluate(() => {
    const el = document.querySelector('.collage-dest .startcard-card');
    const r = el.getBoundingClientRect();
    return { w: Math.round(r.width), h: Math.round(r.height), visible: r.width > 200 };
  });
  console.log('COLLAGE-DEST-MOBILE', JSON.stringify(dest));
  await mob.close();

  // 3) Sans JS : la page complète reste posée (startcard séparée visible)
  const nojs = await browser.newPage({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
  await nojs.goto('http://localhost:3005', { waitUntil: 'load', timeout: 60000 });
  await nojs.waitForTimeout(600);
  const fallback = await nojs.evaluate(() => {
    const sc = document.querySelector('.startcard');
    const hs = document.querySelector('.hero-card');
    const part = document.querySelector('.partners');
    return {
      startcard: sc ? getComputedStyle(sc).display : 'MISSING',
      heroCard: hs ? getComputedStyle(hs).position : 'MISSING',
      partners: part ? getComputedStyle(part).display : 'MISSING',
      h1: !!document.querySelector('h1'),
    };
  });
  console.log('NO-JS', JSON.stringify(fallback));
  await nojs.close();
  await browser.close();
})();
