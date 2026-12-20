import { useEffect, useState } from 'react';
import { BRAND } from '../lib/brand';

const LINKS = [
  { href: '#expertises', label: 'Expertises', target: 'expertises' },
  { href: '#entreprises', label: 'Pour les entreprises', target: 'entreprises' },
  { href: '#organismes', label: 'Pour les organismes', target: 'organismes' },
  { href: '#apropos', label: 'À propos', target: 'apropos' },
  { href: '#contact', label: 'Contact', target: 'contact' },
];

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

  /**
   * Scroll-spy discret (motif « Navigation Menus » du catalogue 21st.dev) :
   * le lien de la section visible garde son soulignement et passe à
   * l'encre pleine. Hystérésis douce : la section courante est celle
   * dont le bloc le plus haut occupe le premier tiers de l'écran.
   */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.target)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const visible = new Set();
    const pick = () => {
      let current = null;
      sections.forEach((s) => {
        const rect = s.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.4 && rect.bottom > window.innerHeight * 0.25) {
          current = s.id;
        }
      });
      setActive(current);
      visible.clear();
    };

    let raf = 0;
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(() => {
          ticking = false;
          pick();
        });
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label={`${BRAND} — revenir en haut de la page`}>
            {/* Logo provisoire fictif « K » — monogramme Fraunces, bichromie blanc sur noir */}
            <img
              className="brand-logo"
              src="/assets/images/logo-k.png"
              alt=""
              width="34"
              height="34"
              decoding="async"
            />
            <span className="brand-name">Konsulting</span>
          </a>

          <nav id="nav-menu" className="site-nav" aria-label="Navigation principale">
            <ul className="nav-list">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={active === l.target ? 'is-active' : undefined}
                    {...(active === l.target ? { 'aria-current': 'true' } : {})}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="btn btn-solid btn-nav"
              onClick={() => setOpen(false)}
            >
              Échanger sur votre projet
            </a>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>
        </div>
      </header>
      <div
        className={`nav-overlay${open ? ' is-visible' : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
    </>
  );
}
