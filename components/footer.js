import { BRAND, FOUNDER, ROLE, EMAIL, BASE } from '../lib/brand';

const NAV = [
  { href: '/#top', label: 'Accueil' },
  { href: '/#expertises', label: 'Expertises' },
  { href: '/#entreprises', label: 'Pour les entreprises' },
  { href: '/#organismes', label: 'Pour les organismes de formation' },
  { href: '/#apropos', label: 'À propos' },
  { href: '/#contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-logo">
              <img
                className="footer-logo-img"
                src="/assets/images/logo-k.png"
                alt=""
                width="40"
                height="40"
                decoding="async"
              />
              {BRAND}
            </p>
            <p className="footer-identity">{FOUNDER} · {ROLE}</p>
            <p className="footer-domains">
              Management · Hôtellerie · Formation de formateurs · Soft skills · Intelligence
              artificielle
            </p>
            <p className="footer-place">
              Basé sur la {BASE}<br />
              Interventions en région PACA et dans toute la France.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Navigation de pied de page">
            <p className="footer-label">Navigation</p>
            <ul className="footer-list">
              {NAV.map((n) => (
                <li key={n.href}><a href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <p className="footer-label">Contact</p>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${EMAIL}`}>E-mail : {EMAIL}</a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Demande de rendez-vous — ${BRAND}`)}`}>
                  Prendre rendez-vous
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {BRAND} — Tous droits réservés.</p>
          <p className="footer-legal">
            <a href="/mentions-legales">Mentions légales</a>
            {' · '}
            <a href="/confidentialite">Politique de confidentialité</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
