import { useEffect, useRef, useState } from 'react';
import StarLogo from './star-logo';
import { BRAND } from '../lib/brand';

/**
 * En-tête flottant — pastille pilule du template.
 *
 * La pilule vit DANS le hero : son bord supérieur est aligné sur le
 * bord supérieur de la carte (top = var(--hero-edge)), elle chevauche
 * le haut du hero au lieu de vivre au-dessus.
 *
 * Comportements repris du template et du site déployé : pastille qui se
 * resserre au défilement, menu mobile en voile, fermeture par Échap,
 * scroll-spy du lien de section visible — auxquels s'ajoute le
 * « text roll » des liens de navigation du template : au survol, le
 * libellé roule vers le haut et son jumeau le remplace.
 */

const NAV = [
  { href: '#expertises', label: 'Expertises', target: 'expertises' },
  { href: '#entreprises', label: 'Pour les entreprises', target: 'entreprises' },
  { href: '#organismes', label: 'Pour les organismes', target: 'organismes' },
  // « À propos » et « Contact » vivent dans le footer — plus besoin
  // de les dupliquer dans le header (retour utilisateur du 28/12).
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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  // Scroll-spy : le lien de la section visible passe à l'encre pleine.
  useEffect(() => {
    const targets = NAV.map((n) => document.getElementById(n.target)).filter(Boolean);
    if (targets.length === 0) return undefined;
    let ticking = false;
    let raf = 0;

    const check = () => {
      ticking = false;
      let current = null;
      targets.forEach((t) => {
        const r = t.getBoundingClientRect();
        if (r.top < 0.4 * window.innerHeight && r.bottom > 0.25 * window.innerHeight) current = t.id;
      });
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
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header-pill">
        <a href="#top" className="brand" aria-label={`${BRAND} — revenir en haut de la page`}>
          <StarLogo className="brand-logo" size={30} title={`${BRAND} — logo étoile`} />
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
            {/* CTA du menu mobile — remplace le bouton de la pilule ≤1080px */}
            <li className="nav-cta-item">
              <a href="#contact" className="nav-cta">Réserver un appel gratuit</a>
            </li>
          </ul>
        </nav>

        {/* CTA de la pilule — pilule blanche + flèche, comme « Get started → »
            du template. */}
        <a href="#contact" className="btn btn-solid btn-nav">
          Réserver un appel gratuit <span className="arrow">→</span>
        </a>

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
