// Captures ciblées : entrée About (moitié d'affichage), bande
// partenaires, pages publics (pose 2), CTA témoignages, état nav actif.
const { chromium } = require('playwright');
const fs = require('fs');

const BASE = 'http://localhost:3005';
const OUT = '/tmp/fix29d';
const W = parseInt(process.argv[2] || '1440', 10);
const H = parseInt(process.argv[3] || '900', 10);

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1600);

  const shot = async (name, y) => {
    await page.evaluate((yy) => window.scrollTo(0, yy), Math.round(y));
    await page.waitForTimeout(520);
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log('shot', name, '@', Math.round(y));
  };

  // ── About : l'entrée vit AVANT le pin (rect.top de vh/2 → 0)
  const aboutTop = await page.evaluate(() => {
    const el = document.querySelector('.about-scene');
    return el.getBoundingClientRect().top + window.scrollY;
  });
  const vh = H;
  // moitié d'affichage = aboutTop - vh/2 ; entrée complète = aboutTop - 0
  await shot('about-half-just', aboutTop - vh * 0.5 - 10); // juste avant
  await shot('about-half-in', aboutTop - vh * 0.38);
  await shot('about-half-mid', aboutTop - vh * 0.25);
  await shot('about-full-disp', aboutTop - vh * 0.05);

  // ── Partenaires (bande orange) — centre de la bande
  const partnersY = await page.evaluate(() => {
    const el = document.querySelector('.partners');
    return el.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2 + el.offsetHeight / 2;
  });
  await shot('partners-band', partnersY);

  // ── Publics : pose de la page 2 (SEGMENTS[1] milieu = (0.66+0.95)/2 ≈ 0.8 ?
  // pose 2 = p ∈ [0.44, 0.66] → centre 0.55)
  const pubTop = await page.evaluate(() => {
    const el = document.querySelector('.publics-scene');
    return el.getBoundingClientRect().top + window.scrollY;
  });
  const pubScrollable = await page.evaluate(() => {
    const el = document.querySelector('.publics-scene');
    return el.offsetHeight - window.innerHeight;
  });
  await shot('publics-p1-hold', pubTop + 0.06 * pubScrollable);
  await shot('publics-p2-hold', pubTop + 0.55 * pubScrollable);
  await shot('publics-p3-arrive', pubTop + 0.97 * pubScrollable);

  // ── Témoignages : CTA sous les cadres
  const quotesY = await page.evaluate(() => {
    const el = document.querySelector('.quotes-cta');
    return el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4;
  });
  await shot('quotes-cta', quotesY);

  // ── Nav active : scroller jusqu'aux expertises (lien "Expertises")
  const expY = await page.evaluate(() => {
    const el = document.querySelector('#expertises') || document.querySelector('.pratiques');
    return el ? el.getBoundingClientRect().top + window.scrollY - 100 : -1;
  });
  if (expY > 0) await shot('nav-active', expY);

  await browser.close();
})();
