import Reveal from './reveal';
import { BRAND } from '../lib/brand';

const REFS = [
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

export default function References() {
  return (
    <section className="references" id="references" aria-label="Références">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="kicker">Références</Reveal>
          <Reveal as="h2" className="h-lg" split="words">
            Des expériences au contact du monde professionnel<br />
            <span className="dim">et de la formation.</span>
          </Reveal>
          <Reveal as="p" className="lead" delay={80} style={{ marginTop: 16 }}>
            Mon parcours s’est construit à travers des expériences de management,
            d’enseignement, de conception pédagogique et d’interventions auprès de
            différents publics.
          </Reveal>
        </div>
        <Reveal as="ul" className="ref-list">
          {REFS.map((r, i) => (
            <li className="ref-item" key={r.name}>
              <p className="ref-name">{r.name}</p>
              <p className="ref-desc">{r.desc}</p>
            </li>
          ))}
        </Reveal>
        <Reveal as="p" className="section-note">
          Les références institutionnelles et les collaborations présentées ici correspondent
          à des expériences ou contributions professionnelles documentées. Elles ne
          signifient pas nécessairement que toutes ces structures sont des clients directs
          de {BRAND}.
        </Reveal>
      </div>
    </section>
  );
}
