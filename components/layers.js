import { useRef } from 'react';
import Reveal from './reveal';
import { useSceneProgress, mapRange } from './scene';
import { BRAND } from '../lib/brand';

/**
 * Section « layers » — la conviction en pile isométrique.
 *
 * Sur le template, la pile de plans translucides s'anime avec le
 * défilement : chaque couche s'allume à son tour (bord orange, texte
 * blanc) pendant que les autres restent en retrait, et la colonne de
 * texte porte un rail de progression dont les jalons s'activent au
 * passage. Ici : trois étapes — Comprendre, Adapter, Transmettre —
 * s'allument séquentiellement pendant que la scène défile.
 */

const STEPS = [
  { num: '01', label: 'Comprendre', text: 'les réalités du métier' },
  { num: '02', label: 'Adapter', text: 'les méthodes aux personnes' },
  { num: '03', label: 'Transmettre', text: 'pour faire évoluer les pratiques' },
];

export default function Layers() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef, { mode: 'traverse' });

  // Progression du rail (remplissage vertical) et étape active : la pile
  // s'allume pendant que la section traverse l'écran.
  const fill = mapRange(progress, 0.3, 0.62, 0, 1);
  const activeStep = fill >= 0.99 ? 2 : fill >= 0.55 ? 1 : 0;

  return (
    <section className="layers" id="conviction" aria-label="Conviction">
      <div className="container layers-grid" ref={sceneRef}>
        <Reveal className="layer-stack" aria-hidden="true" data-active={activeStep}>
          {STEPS.map((s, i) => (
            <div className={`slab slab-${i + 1}${i === activeStep ? ' is-lit' : ''}`} key={s.num}>
              <small>Étape {s.num}</small>
              <b>{s.label} {s.text}</b>
            </div>
          ))}
        </Reveal>

        <div className="layers-copy">
          <Reveal as="p" className="kicker">Notre conviction</Reveal>
          <Reveal as="h2" className="title" split="words">
            Une formation n’a de valeur<br />
            que lorsqu’elle <em>fait évoluer les pratiques.</em>
          </Reveal>
          <Reveal as="p" delay={70}>
            Former ne consiste pas simplement à transmettre des informations. C’est donner aux
            professionnels les moyens de comprendre, d’agir différemment et de progresser
            durablement dans leur environnement de travail.
          </Reveal>
          <Reveal as="p" delay={110}>
            Mon parcours m’a conduit du management hôtelier à l’enseignement, puis à la
            formation professionnelle. J’y ai développé une vision exigeante de la
            transmission : comprendre les réalités du métier, tenir compte des personnes,
            adapter les méthodes et relier les apprentissages aux situations concrètes.
          </Reveal>
          <Reveal as="p" delay={150}>
            Aujourd’hui, avec {BRAND}, je mets cette expérience au service des entreprises,
            des organismes de formation et des établissements d’enseignement.
          </Reveal>

          {/* Rail de progression — jalons activés par le défilement */}
          <div className="layers-rail" aria-hidden="true">
            <div className="layers-rail-track">
              <span className="layers-rail-fill" style={{ transform: `scaleY(${fill.toFixed(3)})` }} />
            </div>
            {STEPS.map((s, i) => (
              <div className={`rail-step${i <= activeStep ? ' is-on' : ''}`} key={s.num}>
                <span className="rail-dot" />
                <span className="rail-label">Étape {s.num} — {s.label}</span>
              </div>
            ))}
          </div>

          <Reveal as="p" className="layers-highlight" delay={90}>
            Mon objectif : transformer les compétences en capacités d’action.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
