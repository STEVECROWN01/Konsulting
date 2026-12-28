// Vérification visuelle des retours 29/12 — captures à des positions
// précises (scrolls en px) pour vérifier chaque correction.
const { chromium } = require('playwright');
const fs = require('fs');

const BASE = 'http://localhost:3005';
const OUT = '/tmp/fix29';
const W = parseInt(process.argv[2] || '1440', 10);
const H = parseInt(process.argv[3] || '900', 10);

// positions de scroll en fraction de la hauteur totale (calculée après
// chargement) — on scrute chaque moment clé.
const STOPS = [
  ['hero-open', 0],
  ['hero-morph-early', 0.045],
  ['hero-morph-mid', 0.08],
  ['hero-morph-land', 0.115],
  ['hero-ring-1', 0.16],
  ['hero-ring-2', 0.30],
  ['hero-star-in', 0.56],
  ['hero-star-grow', 0.68],
  ['hero-star-edges', 0.74],
  ['hero-final-in', 0.78],
  ['hero-final', 0.88],
  ['collage-open', 0.92],
  ['collage-circle', 0.945],
  ['collage-grow', 0.965],
  ['collage-dest', 0.985],
  ['about-entry', 1.02],
  ['about-half', 1.035],
  ['about-grow', 1.06],
  ['about-full', 1.09],
  ['partners', 1.22],
  ['publics-1', 1.34],
  ['publics-2hold', 1.42],
  ['publics-3', 1.52],
  ['quotes-cta', 1.66],
  ['footer', 1.97],
];

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  page.on('pageerror', (e) => console.log('PAGEERROR:', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.log('CONSOLE:', m.text().slice(0, 200)); });
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1600);

  const total = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
  console.log('SCROLLABLE', total, 'viewport', W + 'x' + H);

  for (const [name, frac] of STOPS) {
    const y = Math.round(frac * total);
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(520);
    await page.screenshot({ path: `${OUT}/${String(name).padStart(2, '0')}-${name}.png` });
    console.log('shot', name, '@', y);
  }
  await browser.close();
})();
