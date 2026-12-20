import Reveal from './reveal';
import CountUp from './count-up';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';

/**
 * Repères chiffrés du bandeau de confiance.
 * Règle taste-skill : on anime uniquement des quantités ; une année
 * (2018) reste posée, elle ne « compte » jamais.
 */
const STATS = [
  { count: 20, suffix: '+', unit: 'ans', label: 'D’expérience en management hôtelier.' },
  { value: '2018', label: `Création de ${BRAND} et lancement de mon activité indépendante de formation.` },
  { count: 4, suffix: '', unit: 'ans', label: 'D’enseignement à l’École hôtelière de Nice.' },
  { count: 185, suffix: '', unit: 'personnes formées · 8 organismes', label: 'Bilan présenté pour l’année 2023.' },
];

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{BRAND} · Formation &amp; accompagnement professionnel</p>

            <h1 className="hero-title">
              Faire <em>progresser</em> les compétences. Faire <em>évoluer</em> les pratiques. Faire <em>grandir</em> les professionnels.
            </h1>

            <p className="hero-lead">
              J’accompagne les entreprises, les organismes de formation et les établissements
              d’enseignement dans le développement des compétences managériales,
              professionnelles et pédagogiques.
            </p>

            <p className="hero-sub">
              Management, hôtellerie, formation de formateurs, soft skills et intelligence
              artificielle : des formations ancrées dans les réalités du terrain, pensées pour
              être utiles et directement mobilisables.
            </p>

            <div className="hero-identity">
              <p className="hero-name">{FOUNDER}</p>
              <p className="hero-role">{ROLE} · Fondateur de {BRAND}</p>
            </div>

            <ul className="hero-facts">
              <li>
                <strong>20+ ans</strong>
                <span>D’expérience en management hôtelier</span>
              </li>
              <li>
                <strong>Depuis 2018</strong>
                <span>Formateur indépendant</span>
              </li>
              <li>
                <strong>{BASE}</strong>
                <span>Interventions dans toute la France</span>
              </li>
            </ul>

            <div className="hero-actions">
              <a className="btn btn-solid" href="#contact">Échanger sur votre projet de formation</a>
              <a className="btn btn-line" href="#expertises">Découvrir les domaines d’expertise</a>
            </div>

            <p className="hero-note">
              Vous êtes un organisme de formation ? Je peux également intervenir en
              sous-traitance et en marque blanche, selon les besoins de votre structure.
            </p>
          </div>

          <figure className="hero-media">
            <img
              src="/assets/images/hero-formation-atelier.webp"
              alt="Formateur animant un atelier de formation pour des professionnels dans une salle chaleureuse et lumineuse"
              width={1399}
              height={1600}
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      <section className="trust" aria-label="L’expérience en quelques repères">
        <div className="container">
          <Reveal as="h2" className="trust-title">
            Une expérience construite sur le terrain et enrichie par la transmission.
          </Reveal>
          <div className="trust-grid">
            {STATS.map((s, i) => (
              <Reveal key={i} className="trust-item" delay={i * 75}>
                {s.count !== undefined ? (
                  <p className="trust-value">
                    <CountUp end={s.count} suffix={s.suffix} />
                    {s.unit ? <span className="trust-unit">{s.unit}</span> : null}
                  </p>
                ) : (
                  <p className="trust-value">{s.value}</p>
                )}
                <p className="trust-label">{s.label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="section-note">
            Des repères issus de mon parcours professionnel et de mon activité de formation.
          </Reveal>
        </div>
      </section>
    </>
  );
}
