// Mesure les tailles calculées des kickers et titres de toutes les sections.
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1200);

  const data = await page.evaluate(() => {
    const sels = [
      ['.collage-head .kicker', 'collage kicker'],
      ['.collage-title', 'collage title'],
      ['.startcard-kicker', 'startcard kicker'],
      ['.startcard-title', 'startcard title'],
      ['.dash-head .kicker', 'dash kicker'],
      ['.dash-title', 'dash title'],
      ['.about-label', 'about label'],
      ['.about-title', 'about title'],
      ['.pratiques-head .kicker', 'pratiques kicker'],
      ['.pratiques-title', 'pratiques title'],
      ['.layers-copy .kicker', 'layers kicker'],
      ['.layers-copy .title', 'layers title'],
      ['.folio-head .kicker', 'folio kicker'],
      ['.folio-title', 'folio title'],
      ['.publics .kicker', 'publics kicker'],
      ['.publics h2', 'publics title'],
      ['.method-card .method-eyebrow', 'methode eyebrow'],
      ['.method-card h3.method-h', 'methode h'],
      ['.white-label .split-copy .title', 'marqueblanche title'],
      ['.process-copy .kicker', 'process kicker'],
      ['.process-copy .title', 'process title'],
      ['.quotes .kicker', 'quotes kicker'],
      ['.quotes-title', 'quotes title'],
      ['.faq .kicker', 'faq kicker'],
      ['.faq h2', 'faq title'],
      ['.footer-cta .kicker', 'contact kicker'],
      ['.footer-cta-title', 'contact title'],
    ];
    return sels.map(([sel, name]) => {
      const el = document.querySelector(sel);
      if (!el) return { name, missing: true };
      const cs = getComputedStyle(el);
      return { name, size: cs.fontSize, weight: cs.fontWeight };
    });
  });
  console.table(data);
  await browser.close();
})();
