import Reveal from './reveal';
import { BRAND, FOUNDER } from '../lib/brand';

const TIMELINE = [
  {
    time: '20+ ans',
    title: 'Management hôtelier',
    body: 'Une expérience construite dans les équipes, les métiers de service et l’exigence du terrain.',
  },
  {
    time: '4 ans',
    title: 'École hôtelière de Nice',
    body: 'L’enseignement, la pédagogie et la transmission auprès des apprenants.',
  },
  {
    time: '2018',
    title: `Création de ${BRAND}`,
    body: 'Le lancement de l’activité indépendante de formation professionnelle.',
    active: true,
  },
  {
    time: 'Aujourd’hui',
    title: 'Cinq domaines d’intervention',
    body: 'Management, hôtellerie, formation de formateurs, soft skills et intelligence artificielle.',
  },
];

const REFERENCES = [
  {
    name: 'Hospitality Middle Manager — Campus Sud des Métiers / ICS',
    desc: 'Formateur et référent pédagogique. Participation à la refonte et à la coordination de la version 2022 du programme.',
  },
  {
    name: 'École hôtelière de Nice',
    desc: 'Quatre années d’enseignement dans le secteur de l’hôtellerie.',
  },
  {
    name: 'Erasmus+ New Hera — 2023',
    desc: 'Intervention autour de l’adaptation d’une formation à distance avec l’intelligence artificielle, dans le cadre d’un projet réunissant des formateurs de plusieurs pays européens.',
  },
  {
    name: 'FORMASTERS',
    desc: 'Participation à la communauté professionnelle et animation d’ateliers autour des pratiques pédagogiques et de l’intégration de l’intelligence artificielle dans la formation.',
  },
  {
    name: 'Objectif BTS Management en Hôtellerie Restauration — Hachette Éducation, 2023',
    desc: 'Co-auteur d’un ouvrage de référence destiné aux étudiants en BTS Management en Hôtellerie Restauration.',
  },
];

export default function Apropos() {
  return (
    <>
      <section className="process" id="apropos" aria-label="Parcours">
        <div className="container process-grid">
          <div className="process-copy">
            <Reveal as="p" className="kicker">Parcours</Reveal>
            <Reveal as="h2" className="title">
              Du management hôtelier à la formation
              professionnelle&nbsp;: <em>transmettre ce que l’expérience apprend.</em>
            </Reveal>
            <Reveal as="p" delay={80}>
              Je suis {FOUNDER}, formateur indépendant et fondateur de {BRAND}.
              Titulaire d’un Master en management et stratégie d’entreprise,
              j’ai d’abord exercé dans l’hôtellerie, puis à l’École hôtelière
              de Nice, avant de créer {BRAND} en 2018.
            </Reveal>
            <Reveal as="p" delay={120}>
              J’ai notamment été formateur et référent pédagogique du programme
              Hospitality Middle Manager, dont j’ai participé à la refonte et
              à la coordination de la version 2022.
            </Reveal>
            <Reveal as="p" delay={160}>
              Ce qui relie ces expériences ? Une même conviction : les
              compétences prennent toute leur valeur lorsqu’elles permettent
              aux personnes de mieux comprendre leur rôle, de faire évoluer
              leurs pratiques et de progresser ensemble.
            </Reveal>
            <Reveal className="process-stat" delay={200}>
              <b>20+</b>
              <span>années d’expérience, du terrain hôtelier à la formation professionnelle</span>
            </Reveal>
          </div>

          <Reveal className="timeline-card" delay={100}>
            {TIMELINE.map((t) => (
              <div key={t.time} className={`tl-item${t.active ? ' is-active' : ''}`}>
                <p className="tl-time">{t.time}</p>
                <span className="tl-dot" aria-hidden="true" />
                <p className="tl-title">{t.title}</p>
                <p className="tl-body">{t.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="references" id="references" aria-label="Références">
        <div className="container">
          <div className="section-head">
            <Reveal as="p" className="kicker">Références</Reveal>
            <Reveal as="h2" className="h-lg">
              Des expériences au contact du monde professionnel
              <br />
              <span className="dim">et de la formation.</span>
            </Reveal>
            <Reveal as="p" className="lead" delay={80} style={{ marginTop: 16 }}>
              Mon parcours s’est construit à travers des expériences de
              management, d’enseignement, de conception pédagogique et
              d’interventions auprès de différents publics.
            </Reveal>
          </div>

          <Reveal as="ul" className="ref-list">
            {REFERENCES.map((r) => (
              <li key={r.name} className="ref-item">
                <p className="ref-name">{r.name}</p>
                <p className="ref-desc">{r.desc}</p>
              </li>
            ))}
          </Reveal>

          <Reveal as="p" className="section-note">
            Les références institutionnelles et les collaborations présentées
            ici correspondent à des expériences ou contributions professionnelles
            documentées. Elles ne signifient pas nécessairement que toutes ces
            structures sont des clients directs de {BRAND}.
          </Reveal>
        </div>
      </section>
    </>
  );
}
