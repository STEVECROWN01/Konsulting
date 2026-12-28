import { useRef } from 'react';
import Reveal from './reveal';
import { useSceneProgress, clamp01, mapRange } from './scene';

/**
 * Section « layers » — la conviction en pile isométrique.
 *
 * Retours du 28/12 (soir) : la section se BLOQUE à l'écran dès qu'elle
 * est entièrement affichée — le scroll fait alors passer les TROIS
 * étapes (Comprendre, Adapter, Transmettre) : chaque couche s'allume
 * à son tour (bord orange, texte blanc) pendant que le rail vertical
 * se remplit, et arrivé à la TROISIÈME étape le scroll suivant
 * poursuit vers la section suivante.
 */

const STEPS = [
  { num: '01', label: 'Comprendre', text: 'les réalités du métier' },
  { num: '02', label: 'Adapter', text: 'les méthodes aux personnes' },
  { num: '03', label: 'Transmettre', text: 'pour faire évoluer les pratiques' },
];

export default function Layers() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);

  /* Trois étapes traversées pendant le blocage : chaque tiers de la
     progression allume une couche ; le rail se remplit en continu.
     Arrivé à la dernière (Étape 03), le scroll suivant poursuit. */
  const seg = clamp01(progress) * STEPS.length;
  const activeStep = Math.min(STEPS.length - 1, Math.floor(seg));
  const fill = clamp01(progress);
  // Le point de l'étape courante pulse doucement pendant son remplissage.
  const pulse = seg - activeStep;

  return (
    <section className="layers" id="conviction" aria-label="Conviction">
      <div className="layers-track" ref={sceneRef}>
        <div className="layers-stage">
          <div className="container layers-grid">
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
              {/* Retour 28/12 : seul le paragraphe du milieu demeure (les
                  premier et troisième ont été supprimés), la bande « Mon
                  objectif » est retirée. */}
              <Reveal as="p" delay={110}>
                Mon parcours m’a conduit du management hôtelier à l’enseignement, puis à la
                formation professionnelle. J’y ai développé une vision exigeante de la
                transmission : comprendre les réalités du métier, tenir compte des personnes,
                adapter les méthodes et relier les apprentissages aux situations concrètes.
              </Reveal>

              {/* Rail de progression — rempli pendant le blocage, une
                  étape s'allume à chaque tiers du scroll. */}
              <div className="layers-rail" aria-hidden="true">
                <div className="layers-rail-track">
                  <span
                    className="layers-rail-fill"
                    style={{ transform: `scaleY(${fill.toFixed(3)})` }}
                  />
                </div>
                {STEPS.map((s, i) => (
                  <div
                    className={`rail-step${i <= activeStep ? ' is-on' : ''}${i === activeStep ? ' is-live' : ''}`}
                    key={s.num}
                    style={{ '--pulse': mapRange(pulse, 0, 1, 0.5, 1).toFixed(2) }}
                  >
                    <span className="rail-dot" />
                    <span className="rail-label">Étape {s.num} — {s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
