import { useRef } from 'react';
import Reveal from './reveal';
import { useSceneProgress, mapRange, lerp, clamp01 } from './scene';

/**
 * « Comment nous travaillons » — galerie éparse des contextes
 * d'intervention, reproduite du template Varrow (« We work where the
 * real decisions are made »).
 *
 * Retours du 28/12 (soir) :
 * — les images vivent À L'INTÉRIEUR de la section, EN DESSOUS du bouton
 *   « Démarrer », en PETITE taille, intelligemment éparpillées sur une
 *   bande ;
 * — à l'arrivée la section SE BLOQUE : au scroll, toutes les images
 *   croissent et circulent (« passent et viennent ») de façon
 *   progressive et croissante, pendant que le texte (nom, titre,
 *   phrase, bouton) s'estompe et disparaît ;
 * — l'image qui est AU CENTRE à ce moment-là (membre du groupe, jamais
 *   une image inconnue) s'agrandit jusqu'à PRESQUE LA TAILLE d'une
 *   section, puis se transforme en la section carte suivante : un voile
 *   aux couleurs exactes de la carte suivante la recouvre à la toute
 *   fin — aucune disparition, aucun trou, la section qui suit prend le
 *   relais immédiatement ;
 * — sans JS / mouvement réduit : composition posée, images en place.
 */

/* Vignettes éparses — bande sous le bouton « Démarrer », positions en
   pourcentage du cadre. Chaque vignette porte son vecteur de dérive
   (dx, dy) : au scroll elles croissent et circulent de part et
   d'autre du centre. */
const ITEMS = [
  { src: '/assets/images/expertise-management.webp', w: 12, h: 16, x: 4, y: 66, dx: 3, dy: 4, d: 0 },
  { src: '/assets/images/methode-02-definir.webp', w: 9, h: 12, x: 18, y: 74, dx: -3, dy: 3, d: 4 },
  { src: '/assets/images/expertise-formateurs.webp', w: 10, h: 13, x: 30, y: 78, dx: 2, dy: -3, d: 8 },
  { src: '/assets/images/methode-04-agir.webp', w: 13, h: 17, x: 42, y: 72, dx: -2, dy: 4, d: 2 },
  { src: '/assets/images/expertise-softskills.webp', w: 11, h: 15, x: 56, y: 77, dx: 3, dy: -4, d: 6 },
  { src: '/assets/images/apropos-mentorat.webp', w: 9, h: 12, x: 69, y: 73, dx: -3, dy: -3, d: 3 },
  { src: '/assets/images/methode-03-transmettre.webp', w: 12, h: 16, x: 80, y: 78, dx: 2, dy: 4, d: 9 },
  { src: '/assets/images/expertise-ia.webp', w: 10, h: 13, x: 92, y: 70, dx: -2, dy: -3, d: 5 },
];

/* L'image centrale : même fichier que la vignette centrale du groupe —
   c'est ELLE qui grandit (aucune image n'apparaît de nulle part). */
const CENTER_SRC = '/assets/images/hero-formation-atelier.webp';
const CENTER_REST = { x: 26, y: 69, w: 13, h: 17 };

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function Collage() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const p = progress;

  /* Phase 1 — les images sont EN PLACE dès le repos. Au scroll elles
     croissent et circulent, chacune avec son décalage et son vecteur. */
  const drift = (it) =>
    easeOut(mapRange(p, 0.04 + it.d * 0.02, 0.4 + it.d * 0.02, 0, 1));

  /* Le texte s'estompe quand les images croissent et viennent le
     chevaucher, puis disparaît. */
  const headO = 1 - mapRange(p, 0.14, 0.34, 0, 1);

  /* L'image centrale grandit : de sa taille de repos au sein du groupe
     (bande sous le bouton) jusqu'à PRESQUE LA TAILLE D'UNE SECTION. */
  const grow = easeInOut(mapRange(p, 0.26, 0.86, 0, 1));
  const centerW = lerp(CENTER_REST.w, 92, grow);
  const centerH = lerp(CENTER_REST.h, 88, grow);
  const centerX = lerp(CENTER_REST.x, 50, grow);
  const centerY = lerp(CENTER_REST.y, 50, grow);
  const centerR = lerp(16, 28, grow);

  /* À la toute fin, l'image se transforme en la section suivante : un
     voile aux couleurs exactes de la carte d'amorçage la recouvre. */
  const veilO = mapRange(p, 0.9, 0.99, 0, 1);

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

          {/* Vignettes éparses — bande sous le bouton, petites au repos,
              croissantes et mobiles au scroll. */}
          <div className="collage-field" aria-hidden="true">
            {ITEMS.map((it) => {
              const t = drift(it);
              const sc = 1 + 1.5 * t;
              const cx = it.x + it.dx * 2.4 * t;
              const cy = it.y + it.dy * 2.8 * t;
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
                    opacity: lerp(0.95, 0.18, t),
                  }}
                >
                  <img src={it.src} alt="" loading="lazy" decoding="async" />
                </div>
              );
            })}

            {/* L'image CENTRALE du groupe : c'est elle qui s'agrandit
                jusqu'à PRESQUE la taille d'une section, puis se
                transforme en la section carte suivante (voile final). */}
            <figure
              className="collage-center"
              aria-hidden="true"
              style={{
                width: `${centerW.toFixed(2)}%`,
                height: `${centerH.toFixed(2)}%`,
                left: `${centerX.toFixed(2)}%`,
                top: `${centerY.toFixed(2)}%`,
                transform: 'translate(-50%, -50%)',
                borderRadius: `${centerR.toFixed(1)}px`,
                opacity: 1,
              }}
            >
              <img src={CENTER_SRC} alt="" loading="lazy" decoding="async" />
              <span
                className="collage-center-veil"
                style={{ opacity: veilO.toFixed(3) }}
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
