import { useState } from 'react';
import Reveal from './reveal';

/**
 * « Marque blanche » — quatre pratiques en colonnes (retour du 29/12,
 * 5ᵉ revue) :
 *
 * — la section s'appelle désormais « Marque blanche » : ses quatre
 *   verticales portent le contenu des QUATRE PUCEs de l'ancienne
 *   section « Marque blanche » (intervention, cadre & objectifs,
 *   modalités pédagogiques, ingénierie pédagogique) ;
 * — l'ouverture des colonnes est TRÈS SMOOTH : élargissement long
 *   sur une courbe douce, contenu qui se dévoile en douceur, image
 *   qui se pose par un zoom lent — jamais brusque ;
 * — les images sont de nouvelles photographies professionnelles,
 *   choisies pour coller exactement au nouveau contenu.
 */

const PRACTICES = [
  {
    num: '01',
    name: 'Intervention',
    img: '/assets/images/mb-intervention.webp',
    desc: 'Intervention directement auprès de vos publics : les sessions sont animées dans votre cadre, avec vos apprenants.',
    chips: ['Vos publics', 'Vos sessions', 'Terrain'],
  },
  {
    num: '02',
    name: 'Cadre & objectifs',
    img: '/assets/images/mb-cadre.webp',
    desc: 'Respect du cadre et des objectifs de votre dispositif : le programme suit vos exigences, du lancement au bilan.',
    chips: ['Vos objectifs', 'Votre dispositif', 'Livraison'],
  },
  {
    num: '03',
    name: 'Modalités pédagogiques',
    img: '/assets/images/mb-modalites.webp',
    desc: 'Adaptation aux modalités pédagogiques de votre structure : présentiel, distanciel ou hybride — la méthode épouse vos formats.',
    chips: ['Présentiel', 'Distanciel', 'Hybride'],
  },
  {
    num: '04',
    name: 'Ingénierie pédagogique',
    img: '/assets/images/mb-conception.webp',
    desc: 'Contribution possible à la conception des supports et à l’ingénierie pédagogique, selon la mission confiée.',
    chips: ['Supports', 'Scénarisation', 'Ingénierie'],
  },
];

export default function Pratiques() {
  const [active, setActive] = useState(0);

  return (
    <section className="pratiques section-pad" id="marque-blanche" aria-label="Marque blanche">
      <div className="container">
        <div className="pratiques-head">
          <div className="pratiques-head-copy">
            <Reveal as="p" className="kicker">Marque blanche</Reveal>
            <Reveal as="h2" className="pratiques-title" split="words">
              Quatre pratiques, <em>une même exigence.</em>
            </Reveal>
          </div>
          {/* Description adaptée au contenu marque blanche — même
              gabarit, même taille, même position (retour 29/12). */}
          <Reveal as="p" className="pratiques-desc" delay={90}>
            Un formateur indépendant qui intervient sous votre identité,
            dans votre cadre et selon vos modalités. Survolez une
            pratique pour voir comment elle fonctionne.
          </Reveal>
        </div>

        <div className="pratiques-row">
          {PRACTICES.map((prac, i) => {
            const isOpen = active === i;
            return (
              <Reveal
                as="article"
                key={prac.num}
                className={`practice${isOpen ? ' is-open' : ''}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
              >
                <div className="practice-media">
                  <img src={prac.img} alt={isOpen ? prac.name : ''} loading="lazy" decoding="async" />
                </div>
                <div className="practice-veil" aria-hidden="true" />
                <div className="practice-body">
                  <span className="practice-num" aria-hidden="true">{prac.num}</span>
                  {/* Deux couches pour un basculement DOUX au survol :
                      le nom horizontal (ouvert) et le nom vertical
                      (fermé) se fondent l'un dans l'autre. */}
                  <h3 className="practice-name">
                    <span className="practice-name-h">{prac.name}</span>
                    <span className="practice-name-v" aria-hidden="true">{prac.name}</span>
                  </h3>
                  <p className="practice-desc">{prac.desc}</p>
                  <ul className="practice-chips" aria-hidden={!isOpen}>
                    {prac.chips.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <a
                    className="btn btn-practice"
                    href="/contact"
                    tabIndex={isOpen ? 0 : -1}
                    aria-hidden={!isOpen}
                    onClick={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent('open-devis'));
                    }}
                  >
                    {/* Retour 30/12 (8ᵉ revue) : la flèche est HORIZONTALE
                        (→, de la gauche vers la droite) — PAS oblique
                        ascendante — et le clic ouvre LE MODAL DE DEVIS. */}
                    Discutons d’une collaboration <span className="arrow">→</span>
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
