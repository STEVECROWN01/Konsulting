import { useRef } from 'react';
import Reveal from './reveal';
import CountUp from './count-up';
import { useSceneProgress, mapRange } from './scene';
import { FOUNDER, BRAND } from '../lib/brand';

/**
 * « Process » — parcours en chronologie défilée.
 *
 * Le template épingle sa chronologie et fait descendre la ligne de
 * progression pendant le défilement : chaque jalon s'allume au passage
 * de la ligne (point pulsé, titre éclairé, description dépliée), le
 * dernier restant estompé jusqu'à la fin. Le grand compteur de la
 * colonne gauche (20+) monte à l'arrivée.
 */

const MILESTONES = [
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
  },
  {
    time: 'Aujourd’hui',
    title: 'Cinq domaines d’intervention',
    body: 'Management, hôtellerie, formation de formateurs, soft skills et intelligence artificielle.',
  },
];

export default function Process() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef, { mode: 'traverse' });

  // La ligne se remplit pendant que la carte traverse l'écran.
  const fill = mapRange(progress, 0.28, 0.66, 0, 1);
  const active = fill >= 0.99 ? 3 : fill >= 0.68 ? 2 : fill >= 0.34 ? 1 : 0;

  return (
    <section className="process" id="apropos" aria-label="Parcours" ref={sceneRef}>
      <div className="container process-grid">
        <div className="process-copy">
          <Reveal as="p" className="kicker">Parcours</Reveal>
          <Reveal as="h2" className="title" split="words">
            Du management hôtelier à la formation professionnelle&nbsp;:{' '}
            <em>transmettre ce que l’expérience apprend.</em>
          </Reveal>
          <Reveal as="p" delay={80}>
            Je suis {FOUNDER}, formateur indépendant et fondateur de {BRAND}. Titulaire
            d’un Master en management et stratégie d’entreprise, j’ai d’abord exercé dans
            l’hôtellerie, puis à l’École hôtelière de Nice, avant de créer {BRAND} en 2018.
          </Reveal>
          <Reveal as="p" delay={120}>
            J’ai notamment été formateur et référent pédagogique du programme Hospitality
            Middle Manager, dont j’ai participé à la refonte et à la coordination de la
            version 2022.
          </Reveal>
          <Reveal as="p" delay={160}>
            Ce qui relie ces expériences ? Une même conviction : les compétences prennent
            toute leur valeur lorsqu’elles permettent aux personnes de mieux comprendre
            leur rôle, de faire évoluer leurs pratiques et de progresser ensemble.
          </Reveal>
          <Reveal className="process-stat">
            <b><CountUp end={20} suffix="+" /></b>
            <span>années d’expérience, du terrain hôtelier à la formation professionnelle</span>
          </Reveal>
        </div>

        <Reveal className="timeline-card">
          {MILESTONES.map((m, i) => (
            <div
              className={`tl-item${i === active ? ' is-active' : ''}${i < active ? ' is-lit' : ''}`}
              key={m.time}
            >
              <p className="tl-time">{m.time}</p>
              <span className="tl-dot" aria-hidden="true" />
              <div className="tl-text">
                <p className="tl-title">{m.title}</p>
                <p className="tl-body">{m.body}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
