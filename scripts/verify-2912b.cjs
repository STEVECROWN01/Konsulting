// Vérification visuelle des retours 29/12 — v2 : positions calculées
// par RAPPORT À CHAQUE SCÈNE (progression exacte des chorégraphies).
const { chromium } = require('playwright');
const fs = require('fs');

const BASE = 'http://localhost:3005';
const OUT = process.argv[4] || '/tmp/fix29b';
const W = parseInt(process.argv[2] || '1440', 10);
const H = parseInt(process.argv[3] || '900', 10);

// [nom, sélecteur de scène, progression p de la scène (pin)]
const STOPS = [
  ['hero-open', '.hero-scene', 0],
  ['hero-morph-30', '.hero-scene', 0.09],
  ['hero-morph-60', '.hero-scene', 0.115],
  ['hero-morph-85', '.hero-scene', 0.145],
  ['hero-land', '.hero-scene', 0.175],
  ['hero-land-after', '.hero-scene', 0.20],
  ['hero-ring-mid', '.hero-scene', 0.38],
  ['hero-star-in', '.hero-scene', 0.575],
  ['hero-star-grow', '.hero-scene', 0.66],
  ['hero-star-edges', '.hero-scene', 0.75],
  ['hero-crossfade', '.hero-scene', 0.79],
  ['hero-final-in', '.hero-scene', 0.84],
  ['hero-final', '.hero-scene', 0.94],
  ['collage-head', '.collage-scene', 0.02],
  ['collage-scatter', '.collage-scene', 0.3],
  ['collage-grow', '.collage-scene', 0.5],
  ['collage-veil', '.collage-scene', 0.63],
  ['collage-dest-shell', '.collage-scene', 0.7],
  ['collage-dest-kids', '.collage-scene', 0.76],
  ['collage-dest-settled', '.collage-scene', 0.95],
  ['about-entry-start', '.about-scene', 0.0],
  ['about-entry-mid', '.about-scene', 0.15],
  ['about-centered', '.about-scene', 0.3],
  ['about-growing', '.about-scene', 0.55],
  ['about-full', '.about-scene', 0.85],
];

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE:', m.text().slice(0, 160)); });
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1600);

  for (const [name, sel, p] of STOPS) {
    const y = await page.evaluate(({ sel, p }) => {
      const el = document.querySelector(sel);
      if (!el) return -1;
      const vh = window.innerHeight;
      // Position absolue du haut de la scène dans la page, puis
      // progression pin : scrollY = top + p × (hauteur − vh).
      const top = el.getBoundingClientRect().top + window.scrollY;
      const scrollable = el.offsetHeight - vh;
      return Math.round(top + (scrollable > 0 ? p * scrollable : 0));
    }, { sel, p });
    if (y < 0) { console.log('MISSING', sel); continue; }
    await page.evaluate((yy) => window.scrollTo(0, Math.max(0, yy)), y);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log('shot', name, 'p=' + p, '@', y);
  }
  await browser.close();
})();
