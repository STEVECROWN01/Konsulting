import { useRef } from 'react';
import Reveal from './reveal';
import StarLogo from './star-logo';
import { useSceneProgress, mapRange, lerp } from './scene';

/**
 * « Comment nous travaillons » — galerie éparse des contextes
 * d'intervention, reproduite du template Varrow (« How we work / We work
 * where the real decisions are made ») :
 *
 * — kicker + grand titre centrés, phrase descriptive, bouton « Démarrer »,
 *   étoile signature au coin inférieur droit ;
 * — au scroll, les vignettes ANIMENT depuis l'intérieur vers l'extérieur :
 *   elles naissent en grappe au centre, grossissent et circulent vers
 *   leurs positions éparses (croissance décalée pièce par pièce) ;
 * — à mesure que la scène avance, l'image CENTRÉE grandit
 *   progressivement jusqu'à remplir le cadre et se fond dans la section
 *   suivante ;
 * — sans JS / mouvement réduit : composition posée, images en place.
 */

const ITEMS = [
  { src: '/assets/images/expertise-management.webp', w: 19, h: 15, x: 8, y: 8, d: 0 },
  { src: '/assets/images/methode-02-definir.webp', w: 13, h: 10, x: 30, y: 2, d: 5 },
  { src: '/assets/images/expertise-hotellerie.webp', w: 22, h: 16, x: 47, y: 10, d: 10 },
  { src: '/assets/images/expertise-formateurs.webp', w: 15, h: 19, x: 73, y: 4, d: 3 },
  { src: '/assets/images/expertise-softskills.webp', w: 20, h: 15, x: 33, y: 40, d: 8 },
  { src: '/assets/images/apropos-mentorat.webp', w: 16, h: 12, x: 60, y: 44, d: 1 },
  { src: '/assets/images/methode-04-agir.webp', w: 13, h: 10, x: 78, y: 38, d: 6 },
  { src: '/assets/images/methode-01-comprendre.webp', w: 12, h: 9, x: 7, y: 66, d: 11 },
  { src: '/assets/images/expertise-ia.webp', w: 15, h: 11, x: 62, y: 64, d: 4 },
];

const CENTER_SRC = '/assets/images/hero-formation-atelier.webp';

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export default function Collage() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const p = progress;

  // Phase 1 — la graine : chaque vignette part du centre (50/50) vers sa
  // position éparse, en grossissant, avec un départ décalé (croissance
  // « de l'intérieur vers l'extérieur »).
  const spread = (i) => {
    const stagger = (i % 6) * 0.055;
    return easeOut(mapRange(p, 0.04 + stagger, 0.46 + stagger, 0, 1));
  };

  // Phase 2 — les vignettes s'estompent pendant que l'image centrée prend
  // le relais (elle grandit progressivement jusqu'au plein cadre).
  const itemFade = 1 - mapRange(p, 0.5, 0.66, 0, 1);
  const centerGrow = easeOut(mapRange(p, 0.42, 0.9, 0, 1));
  const centerScale = 0.34 + 2.85 * centerGrow;
  const veil = mapRange(p, 0.86, 0.99, 0, 1);

  return (
    <section aria-label="Contextes d’intervention" className="collage" id="terrain">
      <div className="collage-scene" ref={sceneRef}>
        <div className="collage-stage">
          {/* En-tête centré — comme « HOW WE WORK » du template */}
          <header className="collage-head">
            <Reveal as="p" className="kicker">Comment nous travaillons</Reveal>
            <Reveal as="h2" className="collage-title" split="words">
              Nous travaillons là où <em>les vraies décisions se prennent.</em>
            </Reveal>
            <Reveal as="p" className="collage-lead" delay={80}>
              Des formations ancrées dans les réalités du terrain.
            </Reveal>
            <Reveal className="collage-actions" delay={140}>
              <a className="btn btn-solid" href="#contact">
                Démarrer <span className="arrow">→</span>
              </a>
            </Reveal>
          </header>

          {/* Vignettes éparses — nées au centre, elles grossissent en
              circulant vers l'extérieur. */}
          <div className="collage-field" aria-hidden="true">
            {ITEMS.map((it, i) => {
              const s = spread(i);
              const cx = lerp(50, it.x, s);
              const cy = lerp(50, it.y, s);
              const sc = lerp(0.12, 1, s);
              return (
                <div
                  className="collage-item"
                  key={it.src}
                  style={{
                    width: `${it.w}%`,
                    height: `${it.h}%`,
                    left: `${cx}%`,
                    top: `${cy}%`,
                    transform: `scale(${sc.toFixed(3)})`,
                    opacity: (0.15 + 0.85 * s) * itemFade,
                  }}
                >
                  <img src={it.src} alt="" loading="lazy" decoding="async" />
                </div>
              );
            })}

            {/* Image centrée — grandit progressivement jusqu'au plein
                cadre, puis voile sombre : la transition vers la section
                suivante. */}
            <figure
              className="collage-center"
              aria-hidden="true"
              style={{ transform: `scale(${centerScale.toFixed(3)})`, opacity: mapRange(p, 0.34, 0.5, 0, 1) }}
            >
              <img src={CENTER_SRC} alt="" loading="lazy" decoding="async" />
            </figure>
            <div className="collage-veil" style={{ opacity: veil }} />
          </div>

          {/* Étoile signature au coin inférieur droit, comme le template */}
          <div className="collage-star" aria-hidden="true">
            <StarLogo size={44} title="" />
          </div>
        </div>
      </div>
    </section>
  );
}
