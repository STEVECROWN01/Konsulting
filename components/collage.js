import { useRef } from 'react';
import Reveal from './reveal';
import { useSceneProgress, mapRange, lerp } from './scene';

/**
 * « Comment nous travaillons » — galerie éparse des contextes
 * d'intervention, reproduite du template Varrow (« We work where the
 * real decisions are made »).
 *
 * Retours du 28/12 :
 * — au REPOS, les images éparses sont AFFICHÉES, bien visibles, de
 *   part et d'autre de la section (taille moyenne, comme le template) ;
 * — au scroll, elles donnent l'effet de transition (dérive + légère
 *   croissance) pendant que l'image du CENTRE — membre du groupe
 *   éparpillé, jamais une image inconnue — grandit ;
 * — le contenu texte (nom, titre, phrase, bouton) s'estompe en fondu
 *   quand les images croissent et viennent le chevaucher ;
 * — l'image centrale grandit jusqu'à environ la moitié de la section
 *   sous forme de carte, puis se fond progressivement dans la section
 *   carte qui suit (StartCard) ;
 * — sans JS / mouvement réduit : composition posée, images en place.
 */

/* Vignettes éparses — visibles au repos, positions en pourcentage du
   cadre. L'image centrale fait partie du groupe (source identique). */
const ITEMS = [
  { src: '/assets/images/expertise-management.webp', w: 16, h: 22, x: 2, y: 15, d: 0 },
  { src: '/assets/images/methode-02-definir.webp', w: 11, h: 15, x: 21, y: 2, d: 4 },
  { src: '/assets/images/expertise-formateurs.webp', w: 12, h: 16, x: 83, y: 2, d: 8 },
  { src: '/assets/images/methode-04-agir.webp', w: 16, h: 22, x: 85, y: 26, d: 2 },
  { src: '/assets/images/expertise-softskills.webp', w: 18, h: 25, x: 2, y: 52, d: 6 },
  { src: '/assets/images/apropos-mentorat.webp', w: 13, h: 18, x: 12, y: 76, d: 3 },
  { src: '/assets/images/methode-03-transmettre.webp', w: 14, h: 19, x: 84, y: 62, d: 9 },
  { src: '/assets/images/expertise-ia.webp', w: 12, h: 17, x: 70, y: 80, d: 5 },
];

/* L'image centrale : même fichier que la vignette centrale du groupe —
   c'est ELLE qui grandit (aucune image n'apparaît de nulle part). */
const CENTER_SRC = '/assets/images/hero-formation-atelier.webp';
const CENTER_POS = { x: 46, y: 42, w: 15, h: 21 };

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

export default function Collage() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const p = progress;

  /* Phase 1 — les images sont EN PLACE dès le repos. Au scroll elles
     dérivent doucement vers l'extérieur en grossissant un peu (effet
     de transition), chacune avec son décalage. */
  const drift = (i) => {
    const it = ITEMS[i];
    const t = easeOut(mapRange(p, 0.04 + it.d * 0.012, 0.42 + it.d * 0.012, 0, 1));
    return t;
  };

  /* Le texte s'estompe quand les images croissent et le chevauchent. */
  const headO = 1 - mapRange(p, 0.1, 0.3, 0, 1);

  /* L'image centrale grandit : du repos (taille moyenne, centrée) à
     environ la moitié de la section, en carte arrondie. */
  const grow = easeOut(mapRange(p, 0.3, 0.78, 0, 1));
  const centerScale = lerp(1, 3.4, grow);
  /* Puis elle se fond dans la section carte suivante. */
  const centerFade = 1 - mapRange(p, 0.8, 0.95, 0, 1);

  return (
    <section aria-label="Contextes d’intervention" className="collage" id="terrain">
      <div className="collage-scene" ref={sceneRef}>
        <div className="collage-stage">
          {/* En-tête centré — s'estompe quand les images croissent */}
          <header className="collage-head" style={{ opacity: headO, pointerEvents: headO > 0.4 ? 'auto' : 'none' }}>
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

          {/* Vignettes éparses — affichées au repos, de part et d'autre */}
          <div className="collage-field" aria-hidden="true">
            {ITEMS.map((it, i) => {
              const t = drift(i);
              // dérive vers l'extérieur : quelques pourcentages de plus
              const dirX = it.x < 50 ? -1 : 1;
              const dirY = it.y < 50 ? -1 : 1;
              const cx = it.x + dirX * 2.2 * t;
              const cy = it.y + dirY * 2.4 * t;
              const sc = 1 + 0.22 * t;
              return (
                <div
                  className="collage-item"
                  key={it.src + it.x}
                  style={{
                    width: `${it.w}%`,
                    height: `${it.h}%`,
                    left: `${cx}%`,
                    top: `${cy}%`,
                    transform: `scale(${sc.toFixed(3)})`,
                    opacity: 0.92,
                  }}
                >
                  <img src={it.src} alt="" loading="lazy" decoding="async" />
                </div>
              );
            })}

            {/* L'image CENTRALE du groupe : c'est elle qui grandit
                jusqu'à ~la moitié de la section, puis se fond dans la
                section carte suivante. */}
            <figure
              className="collage-center"
              aria-hidden="true"
              style={{
                width: `${CENTER_POS.w}%`,
                height: `${CENTER_POS.h}%`,
                left: `${CENTER_POS.x}%`,
                top: `${CENTER_POS.y}%`,
                transform: `translate(-50%,-50%) scale(${centerScale.toFixed(3)})`,
                opacity: 0.95 * centerFade,
              }}
            >
              <img src={CENTER_SRC} alt="" loading="lazy" decoding="async" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
