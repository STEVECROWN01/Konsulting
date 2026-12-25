import { useCallback, useEffect, useRef, useState } from 'react';
import Reveal from './reveal';

const PILLARS = [
  {
    num: '01',
    name: 'Management',
    img: '/assets/images/expertise-management.webp',
    alt: 'Manager chevronné animant une réunion d’équipe dans un bureau moderne aux tons chaleureux',
    heading: 'Faire progresser les pratiques managériales et la dynamique des équipes.',
    body: [
      'Le management se vit au quotidien, dans les décisions, la communication, l’organisation et les relations humaines.',
      'J’accompagne le développement des compétences managériales pour aider les professionnels à mieux exercer leurs responsabilités et à faire progresser leurs pratiques.',
    ],
    who: 'Managers, responsables d’équipe, professionnels en prise de fonction et organisations souhaitant développer les compétences de leurs équipes.',
    link: 'Découvrir les formations en management',
    meta: ['Décisions', 'Communication', 'Équipes'],
  },
  {
    num: '02',
    name: 'Management hôtelier & hôtellerie',
    img: '/assets/images/expertise-hotellerie.webp',
    alt: 'Lobby d’hôtel élégant au bois chaud et aux détails en laiton',
    heading: 'Comprendre les réalités du terrain pour élever les pratiques professionnelles.',
    body: [
      'Plus de vingt années d’expérience en management hôtelier nourrissent mon approche des métiers de l’hébergement, de la restauration et des services.',
      'Cette connaissance opérationnelle me permet de relier les apprentissages aux exigences concrètes du secteur : organisation, management des équipes, qualité de service et expérience client.',
    ],
    who: 'Professionnels de l’hôtellerie-restauration, managers, responsables opérationnels, écoles et établissements de formation spécialisés.',
    link: 'Découvrir les formations en hôtellerie',
    meta: ['20+ ans de terrain', 'Service', 'Expérience client'],
  },
  {
    num: '03',
    name: 'Formation de formateurs',
    img: '/assets/images/expertise-formateurs.webp',
    alt: 'Formateur présentant à un petit groupe d’adultes dans une salle de formation baignée de lumière',
    heading: 'Former ceux qui transmettent à leur tour.',
    body: [
      'Concevoir une formation, préparer une séquence, animer un groupe et évaluer les acquis demandent de véritables compétences pédagogiques.',
      'J’accompagne les professionnels de la formation dans le développement de leur posture et de leurs pratiques pédagogiques, avec une attention particulière portée à la qualité de la transmission et à l’engagement des apprenants.',
    ],
    who: 'Formateurs professionnels, futurs formateurs, organismes de formation et équipes pédagogiques.',
    link: 'Découvrir les formations de formateurs',
    meta: ['Posture', 'Pédagogie', 'Ingénierie'],
  },
  {
    num: '04',
    name: 'Soft skills',
    img: '/assets/images/expertise-softskills.webp',
    alt: 'Deux professionnelles en conversation attentive autour d’une table, lumière naturelle chaude',
    heading: 'Développer les compétences humaines qui font la différence au travail.',
    body: [
      'La qualité d’une collaboration ne dépend pas uniquement des compétences techniques. La posture professionnelle, la communication, l’écoute et les comportements ont également un impact déterminant sur les relations et le fonctionnement des équipes.',
      'Mes interventions abordent les compétences comportementales et relationnelles dans leur dimension professionnelle.',
    ],
    who: 'Collaborateurs, managers, équipes et organisations souhaitant renforcer les compétences humaines au travail.',
    link: 'Parlons de vos besoins',
    meta: ['Communication', 'Écoute', 'Posture'],
  },
  {
    num: '05',
    name: 'Intelligence artificielle',
    img: '/assets/images/expertise-ia.webp',
    alt: 'Professionnel réfléchissant devant son ordinateur portable dans un bureau chaleureux',
    heading: 'Faire de l’intelligence artificielle un outil utile, maîtrisé et responsable.',
    body: [
      'L’intelligence artificielle transforme déjà les pratiques professionnelles et pédagogiques. Encore faut-il savoir l’utiliser avec méthode, discernement et responsabilité.',
      'J’accompagne les professionnels dans la découverte et l’intégration d’usages concrets de l’IA : structuration des demandes, amélioration des pratiques, conception pédagogique et compréhension des points de vigilance.',
      'L’objectif n’est pas de laisser l’outil décider à votre place, mais de vous permettre de mieux travailler avec lui.',
    ],
    who: 'Entreprises, managers, formateurs, équipes pédagogiques et professionnels souhaitant intégrer l’IA à leurs pratiques.',
    link: 'Découvrir les formations en intelligence artificielle',
    meta: ['Usages concrets', 'Vigilance', 'Méthode'],
  },
];

export default function Expertises() {
  const [idx, setIdx] = useState(0);
  const timer = useRef(null);

  const go = useCallback((next) => {
    setIdx((next + PILLARS.length) % PILLARS.length);
  }, []);

  /* Défilement automatique doux, suspendu au survol du doigt / clavier */
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    timer.current = setInterval(() => {
      setIdx((i) => (i + 1) % PILLARS.length);
    }, 6500);
    return () => clearInterval(timer.current);
  }, []);

  const p = PILLARS[idx];

  return (
    <section className="folio frame" id="expertises" aria-label="Domaines d’expertise">
      <div className="container">
        <Reveal className="folio-head">
          <div>
            <h2 className="folio-title">
              Des expertises complémentaires<span className="accent-dot">.</span>
            </h2>
            <p className="folio-lead">
              Chaque organisation rencontre ses propres enjeux. Mes
              interventions s’articulent autour de domaines qui répondent à des
              besoins concrets : mieux manager, mieux servir, mieux transmettre,
              mieux collaborer et mieux intégrer les évolutions professionnelles.
            </p>
          </div>
          <div className="folio-controls" role="group" aria-label="Navigation du carrousel">
            <button
              type="button"
              className="folio-btn"
              onClick={() => go(idx - 1)}
              aria-label="Expertise précédente"
            >
              ←
            </button>
            <button
              type="button"
              className="folio-btn"
              onClick={() => go(idx + 1)}
              aria-label="Expertise suivante"
            >
              →
            </button>
          </div>
        </Reveal>

        <div
          className="folio-stage"
          onMouseEnter={() => clearInterval(timer.current)}
          onMouseLeave={() => {
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              timer.current = setInterval(() => {
                setIdx((i) => (i + 1) % PILLARS.length);
              }, 6500);
            }
          }}
        >
          <article
            key={p.num}
            className={`folio-card is-active${idx ? ' has-anim' : ''}`}
            aria-live="polite"
          >
            <img src={p.img} alt={p.alt} width={1400} height={933} loading="lazy" decoding="async" />
            <div className="folio-scrim" aria-hidden="true" />
            <span className="folio-num">{p.num} / 0{PILLARS.length}</span>
            <div className="folio-body">
              <div>
                <h3 className="folio-name">{p.name}</h3>
                <p className="folio-meta">
                  {p.meta.map((m, i) => (
                    <span key={m}>
                      {i > 0 && <span className="sep">•</span>}
                      {m}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className="folio-cta">
              <a className="btn btn-solid" href="#contact">{p.link} <span className="arrow">→</span></a>
            </div>
          </article>
        </div>

        <div className="folio-pagi" role="tablist" aria-label="Choisir une expertise">
          {PILLARS.map((pill, i) => (
            <button
              key={pill.num}
              type="button"
              className={`folio-dot${i === idx ? ' is-on' : ''}`}
              onClick={() => setIdx(i)}
              aria-label={`Expertise ${pill.name}`}
              aria-current={i === idx}
            />
          ))}
        </div>

        <Reveal as="p" className="folio-desc" key={`d-${p.num}`}>
          {p.heading}
        </Reveal>
        <Reveal as="p" className="folio-who" key={`w-${p.num}`}>
          Pour qui ? {p.who}
        </Reveal>
      </div>
    </section>
  );
}
