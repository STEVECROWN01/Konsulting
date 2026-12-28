const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3100', { waitUntil: 'networkidle', timeout: 60000 });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.waitForTimeout(1500);
  const data = await page.evaluate(() => {
    const out = {};
    // methode : engagement du sticky vs top de section
    const sec = document.getElementById('methode');
    const stage = sec.querySelector('.method-stage');
    const secTop = Math.round(sec.getBoundingClientRect().top + window.scrollY);
    const stageTop = Math.round(stage.getBoundingClientRect().top + window.scrollY);
    out.methode = { secTop, stageTop, delta: stageTop - secTop, secH: sec.offsetHeight };
    // kicker marque blanche
    const mbKicker = document.querySelector('#marque-blanche .kicker');
    out.mbKicker = mbKicker ? mbKicker.textContent : 'ABSENT';
    // kicker methode
    const mKicker = document.querySelector('#methode .method-kicker');
    out.mKicker = mKicker ? mKicker.textContent : 'ABSENT';
    // stats hero: texte du bandeau de confiance
    const trust = document.querySelector('.trust-text');
    out.trust = trust ? trust.textContent : 'ABSENT';
    // footer giant
    const giant = document.querySelector('.footer-giant span');
    out.giant = giant ? giant.textContent : 'ABSENT';
    // avatars témoignages: src présents ?
    const avs = [...document.querySelectorAll('.quote-avatar img')].slice(0, 3).map((i) => !!i.getAttribute('src'));
    out.quoteAvatarsHaveSrc = avs;
    // professions
    const roles = [...document.querySelectorAll('.quote-source')].slice(0, 3).map((s) => s.textContent);
    out.quoteRoles = roles;
    return out;
  });
  console.log(JSON.stringify(data, null, 1));
  await browser.close();
})();
