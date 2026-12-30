import { useRef } from 'react';
import Reveal from './reveal';
import ArrowFillButton from './ui/arrow-fill-button';
import { useSceneProgress, clamp01 } from './scene';

/**
 * « Une formation sur mesure » — la méthode en cinq étapes, reprise du
 * site de référence (lk-konsulting.com) :
 * Diagnostic des besoins → Conception de la formation → Animation de
 * la formation → Évaluation et bilan → Suivi après la formation.
 *
 * Retours du 28/12 (soir) :
 * — la section porte un NOM comme toutes les sections (kicker) ;
 * — elle se BLOQUE dès qu'elle est entièrement visible : le contenu
 *   de la carte ET les étapes tiennent dans un écran (image raccourcie,
 *   plus de bloc « modalités / formats » — supprimé définitivement, il
 *   chevauchait la section suivante) ;
 * — le trait de progression au-dessus de chaque étape : piste GRIS
 *   CLAIR toujours visible, l'ORANGE ne remplit que l'étape COURANTE
 *   au scroll — quand il est totalement rempli, on passe à l'étape
 *   suivante (plus jamais plusieurs barres pleines à la fois) ;
 * — les étapes s'alternent UNIQUEMENT au scroll.
 */

const STEPS = [
  {
    num: '01',
    short: 'Diagnostic',
    img: '/assets/images/methode-01-comprendre.webp',
    alt: 'Deux professionnels en discussion autour d’un carnet posé sur la table',
    h: 'Diagnostic des besoins',
    text: 'Entretien préalable pour analyser vos besoins, vos contraintes, le profil des participants et les objectifs à atteindre.',
    stats: [
      { b: '48 h', span: 'pour un devis personnalisé' },
      { b: '1', span: 'entretien préalable avec vous' },
    ],
  },
  {
    num: '02',
    short: 'Conception',
    img: '/assets/images/methode-02-definir.webp',
    alt: 'Mains prenant des notes sur un carnet à la lumière naturelle d’un bureau',
    h: 'Conception de la formation',
    text: 'Programme validé avec vous avant le démarrage, construit à partir de situations ancrées dans le quotidien professionnel des participants.',
    stats: [
      { b: '100 %', span: 'du programme validé avec vous avant de démarrer' },
      { b: '0', span: 'page de contenu générique : tout est construit sur mesure' },
    ],
  },
  {
    num: '03',
    short: 'Animation',
    img: '/assets/images/methode-03-transmettre.webp',
    alt: 'Facilitateur animant un atelier, participants debout autour d’un paperboard',
    h: 'Animation de la formation',
    text: 'Méthodes actives adaptées au groupe, outils transposables au poste de travail et fiches pratiques remises aux participants.',
    stats: [
      { b: '6', span: 'modalités d’intervention possibles' },
      { b: '+250', span: 'personnes formées en 2026' },
    ],
  },
  {
    num: '04',
    short: 'Évaluation',
    img: '/assets/images/public-organisme.webp',
    alt: 'Adultes en formation professionnelle écoutant un intervenant dans une salle lumineuse',
    h: 'Évaluation et bilan',
    text: 'Auto-positionnement avant et après la formation, évaluation individuelle, questionnaire de satisfaction et bilan pour mesurer la progression.',
    stats: [
      { b: '2', span: 'auto-positionnements : avant et après la formation' },
      { b: '1', span: 'bilan remis pour mesurer la progression' },
    ],
  },
  {
    num: '05',
    short: 'Suivi',
    img: '/assets/images/methode-04-agir.webp',
    alt: 'Équipe professionnelle en action dans un établissement hôtelier',
    h: 'Suivi après la formation',
    text: 'Accompagnement optionnel dans la mise en application des concepts abordés, évaluation en situation de travail et suivi des indicateurs de performance.',
    stats: [
      { b: 'Dès le retour', span: 'au poste : des acquis mobilisables' },
      { b: '1', span: 'suivi de mise en pratique proposé après la formation' },
    ],
  },
];

export default function Methode() {
  const sceneRef = useRef(null);
  const p = useSceneProgress(sceneRef);

  /* Cinq étapes traversées par le scroll : la première affichée en
     premier, le trait ORANGE ne remplit que l'étape COURANTE (piste
     grise visible ailleurs) — quand il est totalement rempli, on
     passe à l'étape suivante. */
  const n = STEPS.length;
  const seg = clamp01(p) * n;
  const index = Math.min(n - 1, Math.floor(seg));
  const local = index === n - 1 ? clamp01((seg - index) * 2.2) : seg - index;

  const fillOf = (i) => (i === index ? local : 0);
  const step = STEPS[index];

  return (
    <section className="method section-pad" id="methode" aria-label="Méthode de travail" style={{ paddingTop: 0, paddingBottom: 0 }}>
      <div className="container method-wrap">
        <Reveal>
          <div className="method-scene" ref={sceneRef}>
            <div className="method-stage">
              <div className="method-card">
                {/* Nom de section — toutes les sections ont un nom */}
                <p className="kicker method-kicker">Méthode de travail</p>

                <div className="method-tabs" role="tablist" aria-label="Choix du point de vue">
                  <button type="button" role="tab" aria-selected="true" className="tab-pill is-on">Notre méthode</button>
                  {/* L'onglet « Marque blanche » mène à la NOUVELLE section
                      Marque blanche (les pratiques — retour 29/12). */}
                  <a className="tab-pill" href="/marque-blanche" role="tab" aria-selected="false">Marque blanche</a>
                </div>

                <div className="method-grid">
                  <figure className="method-media" key={`img-${step.num}`}>
                    <img src={step.img} alt={step.alt} width={1200} height={800} loading="lazy" decoding="async" />
                    <figcaption className="method-count">{step.num} / 0{n}</figcaption>
                  </figure>
                  <div className="method-copy" key={`copy-${step.num}`}>
                    <p className="method-eyebrow">Étape {step.num} — {step.short}</p>
                    <h3 className="method-h">{step.h}</h3>
                    <p className="txt">{step.text}</p>
                    <div className="m-stats">
                      {step.stats.map((s) => (
                        <div className="m-stat" key={s.span}>
                          <b>{s.b}</b>
                          <span>{s.span}</span>
                        </div>
                      ))}
                    </div>
                    {/* Retour 30/12 (8ᵉ revue) : le CTA de la méthode
                        ouvre LE MODAL DE DEVIS. */}
                    <ArrowFillButton
                      btnText="Discutons de votre projet"
                      href="/contact"
                      onClick={(e) => {
                        e.preventDefault();
                        window.dispatchEvent(new CustomEvent('open-devis'));
                      }}
                    />
                  </div>
                </div>

                {/* Jalons — piste grise clair toujours visible ; le
                    trait ORANGE ne remplit que l'étape COURANTE ; quand
                    il est totalement rempli on passe à la suivante. */}
                <div className="method-cols" role="tablist" aria-label="Étapes de la méthode">
                  {STEPS.map((s, i) => (
                    <div
                      key={s.num}
                      className={`method-col${i === index ? ' is-on' : i > index ? ' is-off' : ' is-done'}`}
                    >
                      <small>Étape {s.num}</small>
                      <b>{s.short}</b>
                      <span className="method-bar" aria-hidden="true">
                        <span
                          className="method-bar-fill"
                          style={{ transform: `scaleX(${fillOf(i).toFixed(3)})` }}
                        />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
