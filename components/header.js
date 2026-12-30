import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import StarLogo from './star-logo';
import ArrowFillButton from './ui/arrow-fill-button';
import { REAL_PAGES } from '../lib/routes';
import { BRAND, CALENDLY_URL } from '../lib/brand';

/**
 * En-tête flottant — pastille pilule du template.
 *
 * Retour 30/12 (7ᵉ revue) — DEUX états nettement dessinés :
 * — état NORMAL (tout en haut, dans le hero) : la pilule est à FOND
 *   GRIS, le logo est NOIR (taille exactement alignée sur la hauteur
 *   du nom « Konsulting »), les menus portent une couleur adaptée au
 *   fond clair, et le CTA « Réserver un appel gratuit » est à fond
 *   NOIR avec le fond circulaire de sa flèche ORANGE ;
 * — état RÉDUIT (au premier scroll, quand le hero décolle et que la
 *   carte se transforme) : la pilule retrouve SON ÉTAT ACTUEL exact —
 *   fond sombre translucide, logo étoile orange, menus clairs, CTA
 *   orange — tout le contenu reprend son rendu d'avant.
 *
 * Les options portent de VRAIES adresses sans dièse (retour 29/12) et
 * mènent en scroll smooth à leur section ; le logo RECHARGE la page.
 */

const NAV = [
  { href: '/formations', label: 'Expertises', target: 'expertises' },
  { href: '/entreprises', label: 'Entreprise', target: 'publics-entreprises' },
  { href: '/organismes', label: 'Organismes', target: 'publics-organismes' },
  { href: '/ecoles', label: 'Écoles', target: 'publics-ecoles' },
];

function RollLabel({ label }) {
  // « Text roll » du template : deux lignes empilées ; au survol, elles
  // glissent d'un cran vers le haut, la remplaçante prenant le relais.
  return (
    <span className="roll">
      <span className="roll-line">{label}</span>
      <span className="roll-line" aria-hidden="true">{label}</span>
    </span>
  );
}

export default function Header() {
  const router = useRouter();
  /* Retour 31/12 (9ᵉ revue) : sur les pages LÉGALES (mentions,
     confidentialité, cookies, CGV), l'en-tête reste TOUJOURS à son
     état sombre — avec ou sans scroll : JAMAIS l'état gris. */
  const isLegalPage = REAL_PAGES.includes(router.pathname);
  const [scrollShrunk, setScrollShrunk] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const shrunk = scrollShrunk || isLegalPage;

  /* ── ADAPTATION AUTOMATIQUE DE LA COULEUR (retour 31/12, 9ᵉ revue)
     ──────────────────────────────────────────────────────────────
     Comme l'adaptation de couleur du bouton de chat : au scroll, on
     interroge la pile d'éléments sous la pilule. Quand la section qui
     passe dessous est SOMBRE/NOIRE (hero, repères, à propos,
     expertises, témoignages, publics, pied de page…), la pilule prend
     son état GRIS — exactement comme sur le hero sans scroll. Dès
     qu'on arrive dans une section CLAIRE (gris/blanc/fond clair),
     elle retrouve SON ÉTAT NORMAL (pilule sombre). */
  const [lightBg, setLightBg] = useState(false);
  const onLight = lightBg || isLegalPage;

  useEffect(() => {
    if (typeof document.elementsFromPoint !== 'function') return undefined;

    const isDarkTone = (rr, gg, bb) =>
      (0.2126 * rr + 0.7152 * gg + 0.0722 * bb) / 255 < 0.45;

    /* Verdict d'une couleur plate (opaque ou presque). */
    const bgVerdict = (cs) => {
      const m = cs.backgroundColor.match(
        /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/
      );
      if (m) {
        const a = m[4] === undefined ? 1 : parseFloat(m[4]);
        if (a >= 0.75) {
          return isDarkTone(+m[1], +m[2], +m[3]) ? 'dark' : 'light';
        }
      }
      // Dégradés : moyenne des arrêts assez opaques (voiles sombres,
      // bandeaux orange…) — sinon la couche ne décide pas seule.
      if (cs.backgroundImage && cs.backgroundImage !== 'none') {
        let r = 0;
        let g = 0;
        let b = 0;
        let w = 0;
        const stops = cs.backgroundImage.match(
          /rgba?\([\d.]+,\s*[\d.]+,\s*[\d.]+(?:,\s*[\d.]+)?\)/g
        );
        if (stops) {
          for (const s of stops) {
            const p = s.match(/([\d.]+)/g).map(Number);
            const a = p.length > 3 ? p[3] : 1;
            if (a >= 0.7) {
              r += p[0] * a;
              g += p[1] * a;
              b += p[2] * a;
              w += a;
            }
          }
        }
        if (w > 0) return isDarkTone(r / w, g / w, b / w) ? 'dark' : 'light';
      }
      return null; // couche transparente : on regarde dessous
    };

    /* Verdict d'un point : première couche réellement opaque sous la
       pilule (ses propres éléments exclus, images ignorées — une
       photo ne change pas le thème de SA section, ex. Publics). */
    const verdictAt = (fx, fy) => {
      const stack = document.elementsFromPoint(fx, fy) || [];
      for (const el of stack) {
        if (el.closest && el.closest('.site-header')) continue;
        if (el.tagName === 'IMG') continue; // la section dessous décide
        const cs = getComputedStyle(el);
        if (
          cs.display === 'none' ||
          cs.visibility === 'hidden' ||
          parseFloat(cs.opacity) === 0
        ) {
          continue;
        }
        const v = bgVerdict(cs);
        if (v) return v;
      }
      return 'light'; // fond de page (crème clair)
    };

    const check = () => {
      const pill = document.querySelector('.header-pill');
      if (!pill) return;
      const r = pill.getBoundingClientRect();
      if (r.width <= 0) return;
      const y = r.top + r.height / 2;
      // Trois points d'échantillonnage le long de la pilule — vote à
      // la majorité : les frontières photo/texte (Publics) ne font
      // jamais basculer la pilule au milieu d'une section sombre.
      const votes = [0.22, 0.5, 0.78].map((k) =>
        verdictAt(r.left + r.width * k, y)
      );
      const lights = votes.filter((v) => v === 'light').length;
      setLightBg(lights >= 2);
    };

    let raf = 0;
    let tid = 0;
    const scheduleCheck = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          check();
        });
      }
      clearTimeout(tid);
      tid = setTimeout(check, 160);
    };

    check();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck);
    /* Après la fermeture d'un modal (l'arrière-plan couvrait la
       pilule), le retour à la bonne couleur doit être immédiat. */
    const mo = new MutationObserver(scheduleCheck);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(tid);
      mo.disconnect();
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  /* Dès le PREMIER scroll (le hero décolle), la pilule réduit d'un
     quart : 75 % de sa taille, tout le contenu s'adapte. */
  useEffect(() => {
    const onScroll = () => setScrollShrunk(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-is-open', open);
    return () => document.body.classList.remove('nav-is-open');
  }, [open]);

  /* Scroll-spy : l'option de la section visible passe au texte orange
     seul. Les pages « Publics » partagent la même scène épinglée :
     c'est la progression de cette scène qui désigne la page courante. */
  useEffect(() => {
    let ticking = false;
    let raf = 0;

    const check = () => {
      ticking = false;
      const vh = window.innerHeight;
      let current = null;

      const folio = document.getElementById('expertises');
      if (folio) {
        const r = folio.getBoundingClientRect();
        if (r.top < 0.5 * vh && r.bottom > 0.4 * vh) current = 'expertises';
      }

      const scene = document.querySelector('.publics-scene');
      if (scene) {
        const r = scene.getBoundingClientRect();
        if (r.top <= 0.5 * vh && r.bottom > 0.4 * vh) {
          const scrollable = r.height - vh;
          const p = scrollable > 0 ? Math.min(1, Math.max(0, -r.top / scrollable)) : 0;
          current = p < 0.2 ? 'publics-entreprises' : p < 0.72 ? 'publics-organismes' : 'publics-ecoles';
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(check);
      }
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header
      className={`site-header${shrunk ? ' is-scrolled is-shrunk' : ''}${
        onLight ? ' on-light' : ''
      }${open ? ' is-open' : ''}`}
    >
      <div className="header-pill">
        {/* Le logo RECHARGE la page : on se retrouve au top après
            chaque rechargement (retour 29/12).
            Retour 30/12 (7ᵉ revue) : l'étoile est réduite — sa hauteur
            s'aligne EXACTEMENT sur celle du nom « Konsulting » (elle
            dépassait avant celle des menus et du nom). */}
        <a
          href="/"
          className="brand"
          aria-label={`${BRAND} — recharger la page`}
          onClick={(e) => {
            e.preventDefault();
            window.location.href = '/';
          }}
        >
          <StarLogo className="brand-logo" size={24} title={`${BRAND} — logo étoile`} />
          <span className="brand-name">{BRAND}</span>
        </a>

        <nav id="nav-menu" className="site-nav" aria-label="Navigation principale">
          <ul className="nav-list">
            {NAV.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={active === n.target ? 'is-active' : undefined}
                  aria-current={active === n.target ? 'true' : undefined}
                >
                  <RollLabel label={n.label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA de la pilule — Calendly, au design « Arrow Fill Button ».
            Retour 30/12 (8ᵉ revue) : en état GRIS, au SURVOL le
            remplissage ORANGE apparaît (c'est bien) et le TEXTE comme
            la FLÈCHE passent au BLANC.
            Retour 31/12 (9ᵉ revue) : la couleur du bouton suit
            désormais l'ADAPTATION AUTOMATIQUE de la pilule — l'état
            GRIS (section sombre dessous) porte le bouton NOIR +
            cercle orange ; l'état sombre (section claire dessous)
            retrouve le bouton ORANGE d'origine. La TAILLE du CTA est
            agrandie (VAGUE 9 en CSS) : il occupe la hauteur de la
            pilule, espace réparti moitié-moitié au-dessus et
            en-dessous, et l'espace à sa droite est réduit. */}
        <ArrowFillButton
          className="btn-nav"
          btnText="Réserver un appel gratuit"
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          {...(onLight
            ? {}
            : {
                bgColor: '#16110d',
                textColor: '#ffffff',
                fillBgColor: '#ff5a1f',
                fillTextColor: '#ffffff',
                arrowColor: '#16110d',
                hoverArrowColor: '#ffffff',
              })}
        />

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bar" aria-hidden="true" />
        </button>
      </div>

      <div
        className={`nav-overlay${open ? ' is-visible' : ''}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </header>
  );
}
