const EMAIL = 'claude.elkaim@lk-konsulting.com';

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
                src="/assets/images/logo-lk.png"
                alt=""
                width="40"
                height="40"
                decoding="async"
              />
              LK Konsulting
            </p>
            <p className="footer-identity">Claude Elkaim · Formateur indépendant certifié</p>
            <p className="footer-domains">
              Management · Hôtellerie · Formation de formateurs · Soft skills · Intelligence
              artificielle
            </p>
            <p className="footer-place">
              Basé à Pégomas — Côte d’Azur<br />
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
                <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Demande de rendez-vous — LK Konsulting')}`}>
                  Prendre rendez-vous
                </a>
              </li>
              <li>
                <a
                  href="https://fr.linkedin.com/in/claude-elkaim-formateur-hotellerie-management-ia-soft-skills-fpa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn : Claude Elkaim
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/company/lk-konsulting" target="_blank" rel="noopener noreferrer">
                  LinkedIn : LK Konsulting
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@claude.elkaim" target="_blank" rel="noopener noreferrer">
                  YouTube : Claude E — LK Konsulting
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© LK Konsulting — Tous droits réservés.</p>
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
