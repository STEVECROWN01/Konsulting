import Reveal from './reveal';

const QUOTES = [
  {
    text: 'J’ai particulièrement apprécié la disponibilité et la qualité de l’accompagnement de Claude tout pendant ma formation. Son professionnalisme, ses conseils et ses encouragements m’ont permis de progresser, de prendre confiance et de développer de nouvelles compétences.',
    author: 'Nencie Pelletier',
    source: 'Recommandation publiée sur LinkedIn.',
  },
  {
    text: 'Claude a été un formateur formidable […] à l’écoute, agréable, rigoureux, il a su s’adapter, accompagner le groupe en variant les méthodes d’apprentissage pour tenir son auditoire.',
    author: 'Grégory Le Carré',
    source: 'Recommandation publiée sur LinkedIn.',
  },
];

const THEMES = [
  'La posture professionnelle et les compétences comportementales.',
  'L’intelligence artificielle au service des pratiques professionnelles.',
  'La conception et l’animation de formations.',
  'Le management et la qualité des métiers de service.',
];

export default function Preuves() {
  return (
    <>
      <section className="section quotes" id="temoignages">
        <div className="container">
          <div className="section-head">
            <Reveal as="h2" className="title">
              La formation se mesure aussi à ce qu’elle laisse aux apprenants.
            </Reveal>
          </div>

          <div className="quotes-grid">
            {QUOTES.map((q, i) => (
              <Reveal as="figure" key={q.author} className="quote-card" delay={i * 90}>
                <span className="quote-mark" aria-hidden="true">«&nbsp;»</span>
                <blockquote className="quote-text">{q.text}</blockquote>
                <figcaption className="quote-author">
                  <p className="quote-name">{q.author}</p>
                  <p className="quote-source">{q.source}</p>
                </figcaption>
              </Reveal>
            ))}
          </div>

          <Reveal as="p" className="section-note">
            D’autres recommandations sont consultables sur mon profil LinkedIn.
          </Reveal>
          <Reveal delay={60}>
            <a
              className="arrow-link"
              href="https://fr.linkedin.com/in/claude-elkaim-formateur-hotellerie-management-ia-soft-skills-fpa"
              target="_blank"
              rel="noopener noreferrer"
            >
              Voir les recommandations
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section section-alt publications" id="publications">
        <div className="container">
          <div className="section-head">
            <Reveal as="h2" className="title">Prolonger la réflexion au-delà de la formation.</Reveal>
            <Reveal as="p" className="lead" delay={80}>
              Les pratiques professionnelles évoluent. Le management, les compétences
              humaines, la pédagogie et l’intelligence artificielle soulèvent de nouvelles
              questions auxquelles il est utile de réfléchir.
            </Reveal>
            <Reveal as="p" delay={120}>
              Je partage régulièrement des ressources, des réflexions et des retours
              d’expérience autour de ces sujets.
            </Reveal>
          </div>

          <Reveal as="p" className="who-label">Quelques thèmes abordés :</Reveal>
          <Reveal as="ul" className="theme-list" delay={60}>
            {THEMES.map((t) => (
              <li key={t} className="theme-item">{t}</li>
            ))}
          </Reveal>
          <Reveal delay={120}>
            <a
              className="btn btn-line"
              href="https://fr.linkedin.com/in/claude-elkaim-formateur-hotellerie-management-ia-soft-skills-fpa/recent-activity/all/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Retrouver mes publications sur LinkedIn
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
