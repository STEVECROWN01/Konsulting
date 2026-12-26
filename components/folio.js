import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';

/**
 * « Portfolio » des expertises — carrousel à cartes empilées.
 *
 * Le template fait vivre son portfolio comme une pile que le
 * défilement feuillète : la carte active au centre, la suivante qui
 * monte par-dessous (fantôme assombri, décalée vers le bas), la
 * précédente qui s'éloigne par-dessus en zoom fantôme. Un défilement
 * automatique rythmé par une barre de progression (comme le carrousel
 * « Approach ») laisse la main aux flèches, aux pastilles et au
 * survol (pause).
 */

const AUTOPLAY_MS = 6500;

const DOMAINs = [
  {
    num: '01',
    name: 'Management',
    meta: ['Décisions', 'Communication', 'Équipes'],
    img: '/assets/images/expertise-management.webp',
    alt: 'Manager chevronné animant une réunion d’équipe dans un bureau moderne aux tons chaleureux',
    heading: 'Faire progresser les pratiques managériales et la dynamique des équipes.',
    who: 'Managers, responsables d’équipe, professionnels en prise de fonction et organisations souhaitant développer les compétences de leurs équipes.',
    link: 'Découvrir les formations en management',
  },
  {
    num: '02',
    name: 'Management hôtelier & hôtellerie',
    meta: ['Organisation', 'Service', 'Expérience client'],
    img: '/assets/images/expertise-hotellerie.webp',
    alt: 'Lobby d’hôtel élégant au bois chaud et aux détails en laiton',
    heading: 'Comprendre les réalités du terrain pour élever les pratiques professionnelles.',
    who: 'Professionnels de l’hôtellerie-restauration, managers, responsables opérationnels, écoles et établissements de formation spécialisés.',
    link: 'Découvrir les formations en hôtellerie',
  },
  {
    num: '03',
    name: 'Formation de formateurs',
    meta: ['Pédagogie', 'Posture', 'Animation'],
    img: '/assets/images/expertise-formateurs.webp',
    alt: 'Formateur présentant à un petit groupe d’adultes dans une salle de formation baignée de lumière',
    heading: 'Former ceux qui transmettent à leur tour.',
    who: 'Formateurs professionnels, futurs formateurs, organismes de formation et équipes pédagogiques.',
    link: 'Découvrir les formations de formateurs',
  },
  {
    num: '04',
    name: 'Soft skills',
    meta: ['Écoute', 'Collaboration', 'Posture'],
    img: '/assets/images/expertise-softskills.webp',
    alt: 'Deux professionnelles en conversation attentive autour d’une table, lumière naturelle chaude',
    heading: 'Développer les compétences humaines qui font la différence au travail.',
    who: 'Collaborateurs, managers, équipes et organisations souhaitant renforcer les compétences humaines au travail.',
    link: 'Parlons de vos besoins',
  },
  {
    num: '05',
    name: 'Intelligence artificielle',
    meta: ['Usages', 'Méthode', 'Vigilance'],
    img: '/assets/images/expertise-ia.webp',
    alt: 'Professionnel réfléchissant devant son ordinateur portable dans un bureau chaleureux',
    heading: 'Faire de l’intelligence artificielle un outil utile, maîtrisé et responsable.',
    who: 'Entreprises, managers, formateurs, équipes pédagogiques et professionnels souhaitant intégrer l’IA à leurs pratiques.',
    link: 'Découvrir les formations en intelligence artificielle',
  },
];

export default function Folio() {
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false);
  const timer = useRef(null);
  const stageRef = useRef(null);

  const go = (dir) => {
    setTouched(true);
    setIndex((v) => (v + dir + DOMAINs.length) % DOMAINs.length);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    timer.current = setInterval(() => setIndex((v) => (v + 1) % DOMAINs.length), AUTOPLAY_MS);
    return () => clearInterval(timer.current);
  }, []);

  const pause = () => clearInterval(timer.current);
  const resume = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pause();
    timer.current = setInterval(() => setIndex((v) => (v + 1) % DOMAINs.length), AUTOPLAY_MS);
  };

  const card = DOMAINs[index];
  const next = DOMAINs[(index + 1) % DOMAINs.length];
  const prev = DOMAINs[(index - 1 + DOMAINs.length) % DOMAINs.length];

  return (
    <section className="folio frame frame--bleed" id="expertises" aria-label="Domaines d’expertise">
      <div className="container">
        <Reveal className="folio-head">
          <div>
            <h2 className="folio-title">
              Des expertises complémentaires<span className="accent-dot">.</span>
            </h2>
            <p className="folio-lead">
              Chaque organisation rencontre ses propres enjeux. Mes interventions s’articulent
              autour de domaines qui répondent à des besoins concrets : mieux manager, mieux
              servir, mieux transmettre, mieux collaborer et mieux intégrer les évolutions
              professionnelles.
            </p>
          </div>
          <div className="folio-controls" role="group" aria-label="Navigation du carrousel">
            <button type="button" className="folio-btn" onClick={() => go(-1)} aria-label="Expertise précédente">←</button>
            <button type="button" className="folio-btn" onClick={() => go(1)} aria-label="Expertise suivante">→</button>
          </div>
        </Reveal>

        <div
          className="folio-stage"
          ref={stageRef}
          onMouseEnter={pause}
          onMouseLeave={resume}
          onFocus={pause}
          onBlur={resume}
        >
          {/* Carte précédente — s'éloigne par-dessus en zoom fantôme */}
          <article className="folio-ghost is-prev" aria-hidden="true" key={`prev-${prev.num}`}>
            <img src={prev.img} alt="" loading="lazy" decoding="async" />
            <div className="folio-scrim" />
          </article>

          {/* Carte suivante — monte par-dessous, assombrie */}
          <article className="folio-ghost is-next" aria-hidden="true" key={`next-${next.num}`}>
            <img src={next.img} alt="" loading="lazy" decoding="async" />
            <div className="folio-scrim" />
          </article>

          {/* Carte active */}
          <article
            className={`folio-card is-active${touched ? ' has-anim' : ''}`}
            key={card.num}
            aria-live="polite"
          >
            <img src={card.img} alt={card.alt} width={1400} height={933} loading="lazy" decoding="async" />
            <div className="folio-scrim" aria-hidden="true" />
            <span className="folio-num">{card.num} / 0{DOMAINs.length}</span>
            <div className="folio-body">
              <div>
                <h3 className="folio-name">{card.name}</h3>
                <p className="folio-meta">
                  {card.meta.map((m, i) => (
                    <span key={m}>
                      {i > 0 && <span className="sep">•</span>}
                      {m}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="folio-cta">
              <a className="btn btn-solid" href="#contact">
                {card.link} <span className="arrow">→</span>
              </a>
            </div>
          </article>

          {/* Barre de progression du défilement automatique */}
          <div className="folio-progress" aria-hidden="true" key={`pg-${index}`}>
            <span className="folio-progress-fill" />
          </div>
        </div>

        <div className="folio-pagi" role="tablist" aria-label="Choisir une expertise">
          {DOMAINs.map((d, i) => (
            <button
              type="button"
              key={d.num}
              className={`folio-dot${i === index ? ' is-on' : ''}`}
              onClick={() => { setTouched(true); setIndex(i); }}
              aria-label={`Expertise ${d.name}`}
              aria-current={i === index}
            />
          ))}
        </div>

        <Reveal as="p" className="folio-desc" key={`d-${card.num}`}>{card.heading}</Reveal>
        <Reveal as="p" className="folio-who" key={`w-${card.num}`}>
          Pour qui ? {card.who}
        </Reveal>
      </div>
    </section>
  );
}
