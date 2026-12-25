import Reveal from './reveal';

const QUOTES = [
  {
    initials: 'NP',
    name: 'Nencie Pelletier',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'J’ai particulièrement apprécié la disponibilité et la qualité de l’accompagnement de Marc tout pendant ma formation. Son professionnalisme, ses conseils et ses encouragements m’ont permis de progresser, de prendre confiance et de développer de nouvelles compétences.',
  },
  {
    initials: 'GL',
    name: 'Grégory Le Carré',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Marc a été un formateur formidable […] à l’écoute, agréable, rigoureux, il a su s’adapter, accompagner le groupe en variant les méthodes d’apprentissage pour tenir son auditoire.',
  },
];

export default function Quotes() {
  return (
    <section className="quotes" id="temoignages" aria-label="Témoignages">
      <div className="container">
        <Reveal as="p" className="kicker">Témoignages</Reveal>
        <Reveal as="h2" className="quotes-title">
          La formation se mesure aussi à ce qu’elle laisse aux apprenants.
        </Reveal>
        <div className="quotes-grid">
          {QUOTES.map((q, i) => (
            <Reveal as="figure" className="quote-card" key={q.initials} delay={i * 120}>
              <span className="quote-mark" aria-hidden="true">«</span>
              <blockquote className="quote-text">{q.text}</blockquote>
              <figcaption className="quote-author">
                <span className="quote-avatar" aria-hidden="true">{q.initials}</span>
                <span>
                  <p className="quote-name">{q.name}</p>
                  <p className="quote-source">{q.source}</p>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
