// Trouve où les stages sticky s'engagent réellement.
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(600);
  const data = await page.evaluate(() => {
    const out = [];
    const vh = window.innerHeight;
    const checks = [
      ['.collage-scene .collage-stage', 'collage'],
      ['.dash-scene .dash-stage', 'dash'],
      ['.about-scene .about-stage', 'about'],
      ['.method-scene .method-stage', 'methode'],
      ['.folio-scene .folio-stage', 'folio'],
    ];
    for (const [sel, name] of checks) {
      const stage = document.querySelector(sel);
      const scene = stage ? stage.parentElement : null;
      if (!stage || !scene) { out.push({ name, missing: true }); continue; }
      const s = scene.getBoundingClientRect().top + window.scrollY;
      const st = stage.getBoundingClientRect().top + window.scrollY;
      const sh = scene.offsetHeight;
      const sth = stage.offsetHeight;
      const contentH = stage.scrollHeight;
      out.push({
        name,
        sectionTop: Math.round(s),
        stageTop: Math.round(st),
        engageAt: Math.round(st), // scrollY où stage.top == 0
        sceneH: Math.round(sh),
        stageH: Math.round(sth),
        contentOverflow: Math.round(contentH - sth),
      });
    }
    // about card position au repos
    const card = document.querySelector('.about-anim .about-card');
    if (card) {
      const r = card.getBoundingClientRect();
      const stage = document.querySelector('.about-stage');
      const sr = stage.getBoundingClientRect();
      out.push({ name: 'about-card-rest', cardTop: Math.round(r.top), cardLeft: Math.round(r.left), cardW: Math.round(r.width), cardH: Math.round(r.height), stageW: Math.round(sr.width), stageH: Math.round(sr.height) });
    }
    return out;
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
