import { useEffect, useState } from 'react';

const LINKS = [
  { href: '#expertises', label: 'Expertises' },
  { href: '#entreprises', label: 'Pour les entreprises' },
  { href: '#organismes', label: 'Pour les organismes' },
  { href: '#apropos', label: 'À propos' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="LK Konsulting — revenir en haut de la page">
            <span className="brand-mark">LK</span>
            <span className="brand-name">Konsulting</span>
          </a>

          <nav id="nav-menu" className="site-nav" aria-label="Navigation principale">
            <ul className="nav-list">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)}>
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
