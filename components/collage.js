import { useRef } from 'react';
import Reveal from './reveal';
import { useSceneProgress, mapRange, lerp, clamp01 } from './scene';

/**
 * « Comment nous travaillons » — contexte d'intervention.
 *
 * Retours du 28/12 (3ᵉ revue) :
 * — les images vivent EN DESSOUS du bouton « Démarrer », en PETITE
 *   taille, regroupées en FORME DE CERCLE, sans superposition :
 *   huit vignettes en anneau + une image CENTRALE au milieu du cercle ;
 * — à l'arrivée la section SE BLOQUE : au scroll TOUTES les images
 *   croissent et glissent DE L'INTÉRIEUR VERS L'EXTÉRIEUR, chacune dans
 *   son sens respectif (le long de son rayon du cercle), pendant que le
 *   texte (nom, titre, phrase, bouton) s'estompe et disparaît ;
 * — l'image qui est AU CENTRE du cercle s'agrandit jusqu'à PRESQUE la
 *   taille d'une section — et AVANT d'atteindre cette taille elle fait
 *   son fading et se transforme en la section suivante : le voile aux
 *   couleurs exactes de la carte suivante se fond pendant la croissance
 *   (plus jamais : grandir d'abord, fondre au scroll d'après) ;
 * — sans JS / mouvement réduit : composition posée, images en place.
 */

/* Anneau de vignettes — cercle sous le bouton « Démarrer ».
   Chaque vignette porte son angle sur le cercle (a, en degrés), son
   rayon relatif (r, 1 = rayon nominal) et sa taille. Au scroll elle
   croît et glisse vers l'extérieur LE LONG de son rayon (dx, dy). */
const RING = [
  { src: '/assets/images/expertise-management.webp', a: -90, r: 1.0, w: 7.6, h: 13.5 },
  { src: '/assets/images/methode-01-comprendre.webp', a: -42, r: 1.08, w: 6.8, h: 12 },
  { src: '/assets/images/expertise-formateurs.webp', a: 6, r: 0.98, w: 8.0, h: 14 },
  { src: '/assets/images/methode-04-agir.webp', a: 54, r: 1.06, w: 7.2, h: 12.5 },
  { src: '/assets/images/expertise-softskills.webp', a: 102, r: 1.0, w: 7.8, h: 13.5 },
  { src: '/assets/images/apropos-mentorat.webp', a: 152, r: 1.1, w: 6.6, h: 11.5 },
  { src: '/assets/images/methode-03-transmettre.webp', a: 200, r: 0.97, w: 8.2, h: 14 },
  { src: '/assets/images/expertise-ia.webp', a: 248, r: 1.07, w: 7.0, h: 12 },
];

/* L'image centrale du cercle : c'est ELLE qui s'agrandit jusqu'à
   PRESQUE la taille d'une section (aucune image n'apparaît de nulle
   part — c'est un membre du groupe). */
const CENTER_SRC = '/assets/images/hero-formation-atelier.webp';
/* Centre du cercle : sous le bouton « Démarrer ». */
const CIRCLE = { x: 50, y: 67, rx: 23, ry: 16.5 };
const CENTER_REST = { w: 9.5, h: 15.5 };

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function Collage() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const p = progress;

  /* Phase 1 — le texte s'estompe pendant que les images croissent et
     viennent occuper l'espace, puis disparaît. */
  const headO = 1 - mapRange(p, 0.1, 0.3, 0, 1);

  /* Phase 2 — TOUTES les images croissent et glissent de l'intérieur
     vers l'extérieur, chacune le long de SON rayon du cercle. Le
     mouvement dure : on les VOIT croître et circuler vers les bords,
     elles ne s'estompent qu'en fin de course. */
  const drift = easeInOut(mapRange(p, 0.06, 0.8, 0, 1));
  const growK = 1 + 1.9 * drift; // croissance de chaque vignette
  const outK = 1 + 1.7 * drift; // éloignement le long du rayon
  /* Les vignettes restent LISIBLES pendant la circulation, puis
     s'estompent en fin de course vers les bords. */
  const itemO = 1 - mapRange(drift, 0.72, 1, 0, 0.95);

  /* Phase 3 — l'image CENTRALE grandit vers PRESQUE la taille d'une
     section ; le voile aux couleurs de la carte suivante se fond
     PENDANT la croissance (avant l'arrivée à taille section). */
  const grow = easeInOut(mapRange(p, 0.22, 0.88, 0, 1));
  const centerW = lerp(CENTER_REST.w, 92, grow);
  const centerH = lerp(CENTER_REST.h, 86, grow);
  const centerX = lerp(CIRCLE.x, 50, grow);
  const centerY = lerp(CIRCLE.y, 50, grow);
  const centerR = lerp(16, 28, grow);
  const veilO = mapRange(p, 0.55, 0.86, 0, 1);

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

          {/* Cercle d'images sous le bouton — 8 vignettes en anneau
              autour de l'image centrale ; toutes croissent et glissent
              vers l'extérieur au scroll, chacune dans son sens. */}
          <div className="collage-field" aria-hidden="true">
            {RING.map((it) => {
              const ang = (it.a * Math.PI) / 180;
              const ux = Math.cos(ang); // direction du rayon
              const uy = Math.sin(ang);
              const rx = CIRCLE.rx * it.r * outK; // position sur le rayon
              const ry = CIRCLE.ry * it.r * outK;
              const x = CIRCLE.x + rx * ux;
              const y = CIRCLE.y + ry * uy;
              return (
                <div
                  className="collage-item"
                  key={it.src}
                  style={{
                    width: `${(it.w * growK).toFixed(2)}%`,
                    height: `${(it.h * growK).toFixed(2)}%`,
                    left: `${x.toFixed(2)}%`,
                    top: `${y.toFixed(2)}%`,
                    transform: 'translate(-50%, -50%)',
                    opacity: itemO.toFixed(3),
                  }}
                >
                  <img src={it.src} alt="" loading="lazy" decoding="async" />
                </div>
              );
            })}

            {/* L'image CENTRALE du cercle : c'est elle qui s'agrandit
                jusqu'à PRESQUE la taille d'une section, en fondant vers
                les couleurs de la carte suivante PENDANT la croissance. */}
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
