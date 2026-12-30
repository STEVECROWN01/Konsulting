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
  /* Retour 30/12 (8ᵉ revue) : sur les pages LÉGALES (mentions,
     confidentialité, cookies, CGV), l'en-tête reste TOUJOURS à son
     état normal — fond sombre, logo orange, menus clairs — avec ou
     sans scroll : JAMAIS l'état gris du hero. */
  const isLegalPage = REAL_PAGES.includes(router.pathname);
  const [scrollShrunk, setScrollShrunk] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const shrunk = scrollShrunk || isLegalPage;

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
    <header className={`site-header ${shrunk ? 'is-scrolled is-shrunk' : ''} ${open ? 'is-open' : ''}`}>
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
            Retour 30/12 (8ᵉ revue) : en état NORMAL (pilule grise), au
            SURVOL le remplissage ORANGE apparaît (c'est bien) et le TEXTE
            comme la FLÈCHE passent au BLANC. Dès que la pilule réduit au
            scroll, le bouton retrouve SON ÉTAT ACTUEL — l'orange d'origine. */}
        <ArrowFillButton
          className="btn-nav"
          btnText="Réserver un appel gratuit"
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          {...(shrunk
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
