import Reveal from './reveal';

/**
 * Témoignages — les recommandations publiées sur le profil LinkedIn du
 * fondateur, intégrales (quatre au total). Pour préserver la vie privée
 * de ceux qui les ont écrites, les noms affichés sont volontairement
 * remplacés par des noms fictifs.
 *
 * Les quatre cartes forment UNE SEULE rangée horizontale, animée et
 * dynamique (cascade de révélation, filet qui s'allume) — sur mobile la
 * rangée défile horizontalement d'un geste, chaque carte restant entière.
 */
export const QUOTES = [
  {
    initials: 'PL',
    name: 'Patrick Lambert',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Marc possède une posture ultra professionnelle et un sens aigu de la pédagogie. Il adopte une approche méthodique et précise, en illustrant chaque concept par des cas pratiques pertinents.',
  },
  {
    initials: 'NV',
    name: 'Nathalie Vasseur',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Ce qui distingue Marc, c’est son extrême adaptabilité : quel que soit le contexte ou le profil des apprenants, il sait ajuster ses outils et son discours pour maintenir l’engagement du groupe.',
  },
  {
    initials: 'CA',
    name: 'Camille Aubert',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Des formations dynamiques, très actives, où l’on ne reste jamais spectateur. Il crée les conditions d’un apprentissage vivant, ancré dans l’expérience.',
  },
  {
    initials: 'ÉM',
    name: 'Élodie Mercier',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Toutes ses interventions sont soigneusement construites : un juste équilibre entre théorie indispensable, pratique concrète et accompagnement individuel de qualité.',
  },
];

export default function Quotes() {
  return (
    <section className="quotes" id="temoignages" aria-label="Témoignages">
      <div className="container">
        <Reveal as="p" className="kicker">Témoignages</Reveal>
        <Reveal as="h2" className="quotes-title" split="words">
          La formation se mesure aussi à ce qu’elle laisse aux apprenants.
        </Reveal>
      </div>
      <div className="quotes-strip">
        <div className="quotes-row">
          {QUOTES.map((q, i) => (
            <Reveal
              as="figure"
              className="quote-card"
              key={q.initials}
              delay={i * 110}
            >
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
