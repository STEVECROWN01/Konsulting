import { useState } from 'react';
import Reveal from './reveal';

/**
 * « Services » — quatre pratiques en colonnes, reproduites du template
 * Varrow (« Four practices, one senior team ») :
 *
 * — en-tête : titre à gauche, description à droite en petit corps stylé ;
 * — la première pratique est présentée OUVERTE (carte horizontale :
 *   image plein cadre, numérotée, sous-titre, pastilles, CTA) ;
 * — les trois autres sont implantées verticalement : image assombrie,
 *   numérotée, titre écrit verticalement dans l'angle inférieur gauche ;
 * — au survol, la colonne s'ouvre : l'image intérieure devient plein
 *   cadre et tout le contenu apparaît (description, pastilles, CTA).
 */

/* Noms des services : EXACTEMENT ceux du site de référence
   (lk-konsulting.com) — Management, Hôtellerie, Formation de
   formateurs, Soft skills (les six domaines couvrent aussi
   Intelligence artificielle et Accompagnement VAE, présentés dans
   l'anneau du hero et la section « Mes formations »). */
const PRACTICES = [
  {
    num: '01',
    name: 'Management',
    img: '/assets/images/expertise-management.webp',
    desc: 'Décisions, communication et équipes : développer un management qui fait tenir les performances.',
    chips: ['Décisions', 'Communication', 'Équipes'],
  },
  {
    num: '02',
    name: 'Hôtellerie',
    img: '/assets/images/expertise-hotellerie.webp',
    desc: 'Organisation, qualité de service et expérience client pour les métiers de l’hôtellerie.',
    chips: ['Organisation', 'Service', 'Expérience client'],
  },
  {
    num: '03',
    name: 'Formation de formateurs',
    img: '/assets/images/expertise-formateurs.webp',
    desc: 'Pédagogie, posture et animation : professionnaliser ceux qui transmettent.',
    chips: ['Pédagogie', 'Posture', 'Animation'],
  },
  {
    num: '04',
    name: 'Soft skills',
    img: '/assets/images/expertise-softskills.webp',
    desc: 'Compétences comportementales : écoute, collaboration et prévention des conflits au travail.',
    chips: ['Écoute', 'Collaboration', 'Conflits'],
  },
];

export default function Pratiques() {
  const [active, setActive] = useState(0);

  return (
    <section className="pratiques section-pad" id="pratiques" aria-label="Pratiques">
      <div className="container">
        <div className="pratiques-head">
          <div className="pratiques-head-copy">
            <Reveal as="p" className="kicker">Services</Reveal>
            <Reveal as="h2" className="pratiques-title" split="words">
              Quatre pratiques, <em>une même exigence.</em>
            </Reveal>
          </div>
          <Reveal as="p" className="pratiques-desc" delay={90}>
            La plupart des clients commencent par un besoin précis, puis
            étendent la collaboration une fois les premiers résultats là.
            Survolez une pratique pour voir comment elle fonctionne.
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
                delay={i * 70}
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
                      (fermé) se fondent l'un dans l'autre — plus aucun
                      basculement brusque de writing-mode (retour 28/12). */}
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
                    href="#contact"
                    tabIndex={isOpen ? 0 : -1}
                    aria-hidden={!isOpen}
                  >
                    Démarrer <span className="arrow">→</span>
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
