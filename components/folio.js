import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import { useSceneProgress, mapRange, clamp01 } from './scene';

/**
 * « Des expertises complémentaires » — les six domaines d'intervention
 * de lk-konsulting.com, présentés comme le portfolio du template.
 *
 * Retours du 28/12 :
 * — la section se BLOQUE à l'écran : le scroll fait défiler les cartes
 *   du premier domaine au dernier, puis continue vers la suite ;
 * — cadres texte/image réduits : la section est presque entièrement
 *   visible à l'écran ;
 * — contenu aligné sur le site de référence : certifications et
 *   formations détaillées de chaque domaine (titre professionnel TP
 *   FPA, Teaching the AI Fluency Framework — Anthropic, Ennéagramme
 *   CEE Paris, FFP® VAE, +20 ans d'expérience…).
 */

const DOMAINS = [
  {
    num: '01',
    name: 'Management',
    cert: '+20 ans d’expérience en management',
    bullets: [
      'Maîtriser les fondamentaux du management',
      'Recruter, intégrer, évaluer et fidéliser les talents',
      'Organiser et animer une réunion',
    ],
    img: '/assets/images/expertise-management.webp',
    alt: 'Manager chevronné animant une réunion d’équipe dans un bureau moderne aux tons chaleureux',
    heading: 'Faire progresser les pratiques managériales et la dynamique des équipes.',
  },
  {
    num: '02',
    name: 'Hôtellerie',
    cert: '+20 ans d’expérience en management hôtelier',
    bullets: [
      'Maîtriser les codes du luxe',
      'Développer l’upselling et le cross-selling',
      'Manager un ou plusieurs points de vente de restauration',
    ],
    img: '/assets/images/expertise-hotellerie.webp',
    alt: 'Lobby d’hôtel élégant au bois chaud et aux détails en laiton',
    heading: 'Comprendre les réalités du terrain pour élever les pratiques professionnelles.',
  },
  {
    num: '03',
    name: 'Formation de formateurs',
    cert: 'Habilitation jury TP FPA',
    bullets: [
      'Créer une formation de A à Z avec l’intelligence artificielle',
      'Devenir formateur interne et former son équipe au quotidien',
      'Se préparer au titre professionnel de Formateur Professionnel d’Adultes',
    ],
    img: '/assets/images/expertise-formateurs.webp',
    alt: 'Formateur présentant à un petit groupe d’adultes dans une salle de formation baignée de lumière',
    heading: 'Former ceux qui transmettent à leur tour.',
  },
  {
    num: '04',
    name: 'Soft skills',
    cert: 'Certification Ennéagramme, CEE Paris',
    bullets: [
      'Mieux se connaître et mieux comprendre l’autre avec l’Ennéagramme',
      'Repérer les styles de communication avec la méthode DISC',
      'Prévenir et gérer les conflits',
    ],
    img: '/assets/images/expertise-softskills.webp',
    alt: 'Deux professionnelles en conversation attentive autour d’une table, lumière naturelle chaude',
    heading: 'Développer les compétences humaines qui font la différence au travail.',
  },
  {
    num: '05',
    name: 'Intelligence artificielle',
    cert: 'Certification de formateur IA : Teaching the AI Fluency Framework, Anthropic',
    bullets: [
      'Comprendre le fonctionnement de l’intelligence artificielle',
      'Identifier les tâches à confier à l’IA et les cas d’usage propres à chaque métier',
      'Maîtriser les méthodes de prompting',
    ],
    img: '/assets/images/expertise-ia.webp',
    alt: 'Professionnel réfléchissant devant son ordinateur portable dans un bureau chaleureux',
    heading: 'Faire de l’intelligence artificielle un outil utile, maîtrisé et responsable.',
  },
  {
    num: '06',
    name: 'Accompagnement VAE',
    cert: 'Certifié FFP® Architecture et accompagnement de parcours VAE',
    bullets: [
      'Étape 1 : entretien diagnostique et choix du diplôme',
      'Étape 2 : dossier de faisabilité',
      'Étape 3 : rédaction du dossier d’expérience',
    ],
    img: '/assets/images/methode-02-definir.webp',
    alt: 'Mains prenant des notes sur un carnet à la lumière naturelle d’un bureau',
    heading: 'Construire un parcours VAE solide, étape par étape.',
  },
];

export default function Folio() {
  const sceneRef = useRef(null);
  const p = useSceneProgress(sceneRef);
  const [touched, setTouched] = useState(false);

  /* Le scroll traverse les six domaines : 0 → 1 sur la scène, la carte
     courante est l'entier correspondant, du premier au dernier. */
  const n = DOMAINS.length;
  const seg = clamp01(p) * n;
  const index = Math.min(n - 1, Math.floor(seg));

  const card = DOMAINS[index];

  /* Flèches : elles font avancer le SCROLL d'un cran (la section est
     pilotée par le défilement, plus aucun autoplay). */
  const stepScroll = (dir) => {
    const el = sceneRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const step = scrollable / n;
    const target = el.offsetTop + step * Math.min(n - 1, Math.max(0, index + dir)) + 2;
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  const goTo = (i) => {
    const el = sceneRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const step = scrollable / n;
    window.scrollTo({ top: el.offsetTop + step * i + 2, behavior: 'smooth' });
  };

  return (
    <section className="folio" id="expertises" aria-label="Domaines d’expertise">
      <div className="folio-scene" ref={sceneRef}>
        <div className="folio-stage">
          <div className="container">
            <Reveal className="folio-head">
              <div>
                <p className="kicker">Mes formations</p>
                <h2 className="folio-title">
                  Six domaines d’intervention<span className="accent-dot">.</span>
                </h2>
                <p className="folio-lead">
                  Chaque organisation rencontre ses propres enjeux : mes interventions
                  s’articulent autour de six domaines qui répondent à des besoins concrets.
                </p>
              </div>
              <div className="folio-controls" role="group" aria-label="Navigation du carrousel">
                <button type="button" className="folio-btn" onClick={() => stepScroll(-1)} aria-label="Expertise précédente">←</button>
                <button type="button" className="folio-btn" onClick={() => stepScroll(1)} aria-label="Expertise suivante">→</button>
              </div>
            </Reveal>
          </div>

          <div className="container folio-viewport">
            <article
              className={`folio-card${touched ? ' has-anim' : ''}`}
              key={card.num}
              aria-live="polite"
            >
              <img src={card.img} alt={card.alt} width={1400} height={933} loading="lazy" decoding="async" />
              <div className="folio-scrim" aria-hidden="true" />
              <span className="folio-num">{card.num} / 0{n}</span>
              <div className="folio-body">
                <div>
                  <h3 className="folio-name">{card.name}</h3>
                  <p className="folio-cert">{card.cert}</p>
                  <ul className="folio-bullets">
                    {card.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="folio-cta">
                <a className="btn btn-solid" href="#contact">
                  Découvrir cette formation <span className="arrow">→</span>
                </a>
              </div>
            </article>

            <p className="folio-desc" key={`d-${card.num}`}>{card.heading}</p>

            <div className="folio-pagi" role="tablist" aria-label="Choisir une expertise">
              {DOMAINS.map((d, i) => (
                <button
                  type="button"
                  key={d.num}
                  className={`folio-dot${i === index ? ' is-on' : ''}`}
                  onClick={() => { setTouched(true); goTo(i); }}
                  aria-label={`Expertise ${d.name}`}
                  aria-current={i === index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
