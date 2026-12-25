import Reveal from './reveal';
import { FIRST_NAME } from '../lib/brand';

// Recommandations authentiques (LinkedIn) : le prénom du formateur a été
// remplacé par le prénom fictif de l'identité provisoire — le reste de la
// formulation d'origine est conservé à l'identique.
const QUOTES = [
  {
    text: `J’ai particulièrement apprécié la disponibilité et la qualité de l’accompagnement de ${FIRST_NAME} tout pendant ma formation. Son professionnalisme, ses conseils et ses encouragements m’ont permis de progresser, de prendre confiance et de développer de nouvelles compétences.`,
    author: 'Nencie Pelletier',
    source: 'Recommandation publiée sur LinkedIn.',
  },
  {
    text: `${FIRST_NAME} a été un formateur formidable […] à l’écoute, agréable, rigoureux, il a su s’adapter, accompagner le groupe en variant les méthodes d’apprentissage pour tenir son auditoire.`,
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
      <section className="quotes" id="temoignages" aria-label="Témoignages">
        <div className="container">
          <Reveal as="p" className="kicker">Témoignages</Reveal>
          <Reveal as="h2" className="quotes-title">
            La formation se mesure aussi à ce qu’elle laisse aux apprenants.
          </Reveal>

          <div className="quotes-grid">
            {QUOTES.map((q, i) => (
              <Reveal as="figure" key={q.author} className="quote-card" delay={i * 120}>
                <span className="quote-mark" aria-hidden="true">«</span>
                <blockquote className="quote-text">{q.text}</blockquote>
                <figcaption className="quote-author">
                  <span className="quote-avatar" aria-hidden="true">
                    {q.author.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                  </span>
                  <span>
                    <p className="quote-name">{q.author}</p>
                    <p className="quote-source">{q.source}</p>
                  </span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="themes" id="publications" aria-label="Publications et réflexions">
        <div className="container">
          <div className="section-head">
            <Reveal as="p" className="kicker">Prolonger la réflexion</Reveal>
            <Reveal as="h2" className="h-lg">
              Au-delà de la formation<span className="accent-dot">.</span>
            </Reveal>
            <Reveal as="p" className="lead" delay={80} style={{ marginTop: 16 }}>
              Les pratiques professionnelles évoluent. Le management, les
              compétences humaines, la pédagogie et l’intelligence artificielle
              soulèvent de nouvelles questions auxquelles il est utile de
              réfléchir. Je partage régulièrement des ressources, des
              réflexions et des retours d’expérience autour de ces sujets.
            </Reveal>
          </div>

          <Reveal as="p" className="kicker" style={{ marginBottom: 12 }}>Quelques thèmes abordés :</Reveal>
          <Reveal as="ul" className="theme-list" delay={60}>
            {THEMES.map((t) => (
              <li key={t} className="theme-item">{t}</li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
