import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import StarLogo from './star-logo';
import ArrowFillButton from './ui/arrow-fill-button';
import { useSceneProgress, mapRange, lerp, clamp01 } from './scene';
import { BRAND } from '../lib/brand';

/**
 * « Comment nous travaillons » — contexte d'intervention.
 *
 * Retours du 29/12 :
 * — les images vivent EN DESSOUS du bouton « Démarrer », en PETITE
 *   taille, regroupées en FORME DE CERCLE, sans superposition ;
 * — au scroll TOUTES les images croissent et glissent DE L'INTÉRIEUR
 *   VERS L'EXTÉRIEUR, chacune le long de son rayon du cercle, pendant
 *   que le texte s'estompe ;
 * — l'image CENTRALE du cercle s'agrandit jusqu'à la carte « Notre
 *   exigence » et SE TRANSFORME EN ELLE : la carte d'amorçage (même
 *   cadre, mêmes marges, même fond que la carte hero) est INTÉGRÉE À
 *   LA SCÈNE — son contenu se matérialise par-dessus l'image voilée
 *   aux couleurs exactes de la carte. PLUS AUCUNE session vide entre
 *   les deux : l'image DEVIENT la section « Notre exigence ».
 *
 * Retours du 29/12 (5ᵉ revue) :
 * — l'image centrale VIENT TOUT DROIT de l'intérieur vers l'extérieur
 *   (cible : le CENTRE exact de la carte d'arrivée — plus aucune
 *   dérive vers la gauche ni vers l'angle supérieur gauche) ;
 * — quand sa taille atteint la MOITIÉ de la carte à afficher, un
 *   effet de FADING TRÈS RAPIDE la transforme EN la carte « Notre
 *   exigence » : c'est l'image qui DEVIENT la section, la carte se
 *   déplie par-dessus dans la même boîte — jamais deux couches.
 *
 * Sans JS / mouvement réduit : composition posée, la carte
 * « Notre exigence » reste la section séparée (components/start-card).
 */

/* Anneau de vignettes — cercle sous le bouton « Démarrer ». */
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

/* L'image centrale du cercle : c'est ELLE qui s'agrandit jusqu'à la
   carte « Notre exigence » — aucun membre du groupe n'apparaît de nulle
   part, c'est elle qui devient la section. */
const CENTER_SRC = '/assets/images/hero-formation-atelier.webp';
/* Centre du cercle : sous le bouton « Démarrer ».
   Retour 30/12 (6ᵉ revue) : le cercle d'images est POUSSÉ PLUS BAS —
   il y a la place en dessous, et le bouton ne doit plus recouvrir les
   deux vignettes du haut (écrans compacts 1366×768).
   Retour 30/12 (7ᵉ revue) : cercle encore UN PEU PLUS BAS et rayon
   vertical légèrement réduit — le bouton « Démarrer » ne doit JAMAIS
   chevaucher le groupe d'images, quelle que soit la taille d'écran ;
   il y a TOUJOURS un espace net entre eux. */
const CIRCLE = { x: 50, y: 73, rx: 23, ry: 14.5 };
const CENTER_REST = { w: 9.5, h: 15.5 };

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function Collage() {
  const sceneRef = useRef(null);
  const stageRef = useRef(null);
  const destRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const p = progress;

  /* Mesure de la carte d'arrivée (« Notre exigence ») DANS le repère du
     stage : l'image centrale grandit EXACTEMENT vers cette boîte. La
     carte vit centrée dans le stage (place-items: center) et porte une
     transformation d'échelle — on mesure donc sa TAILLE DE GABARIT
     (offsetWidth/Height, insensible au transform) et son CENTRE (le
     centre du stage) : la cible de l'image est le CENTRE de la carte,
     jamais son coin supérieur gauche. */
  const [boxes, setBoxes] = useState(null);
  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current;
      const card = destRef.current;
      if (!stage || !card) return;
      const s = stage.getBoundingClientRect();
      setBoxes({
        sw: s.width,
        sh: s.height,
        dest: {
          x: s.width / 2,
          y: s.height / 2,
          w: card.offsetWidth,
          h: card.offsetHeight,
        },
      });
    };
    measure();
    const t = setTimeout(measure, 400); // après chargement des polices
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  /* Phase 1 — le texte s'estompe pendant que les images croissent. */
  const headO = 1 - mapRange(p, 0.1, 0.3, 0, 1);

  /* Phase 2 — TOUTES les images croissent et glissent de l'intérieur
     vers l'extérieur, chacune le long de SON rayon du cercle. */
  const drift = easeInOut(mapRange(p, 0.06, 0.72, 0, 1));
  const growK = 1 + 1.9 * drift;
  const outK = 1 + 1.7 * drift;
  const itemO = 1 - mapRange(drift, 0.72, 1, 0, 0.95);

  /* Phase 3 — l'image CENTRALE grandit TOUT DROIT (de l'intérieur vers
     l'extérieur, vers le CENTRE de la carte d'arrivée) jusqu'à la
     MOITIÉ de la taille de la carte. */
  const grow = easeInOut(mapRange(p, 0.14, 0.42, 0, 1));

  /* Boîte de l'image centrale : départ en % du stage, arrivée = la
     MOITIÉ de la carte d'amorçage mesurée, au CENTRE exact de celle-ci
     — l'image vient tout droit, sans changer de direction. */
  const cStart = {
    x: (CIRCLE.x / 100) * (boxes ? boxes.sw : 1000),
    y: (CIRCLE.y / 100) * (boxes ? boxes.sh : 700),
    w: (CENTER_REST.w / 100) * (boxes ? boxes.sw : 1000),
    h: (CENTER_REST.h / 100) * (boxes ? boxes.sh : 700),
  };
  const cEnd = boxes
    ? { x: boxes.dest.x, y: boxes.dest.y, w: boxes.dest.w / 2, h: boxes.dest.h / 2 }
    : { x: 500, y: 350, w: 440, h: 260 };
  const cX = lerp(cStart.x, cEnd.x, grow);
  const cY = lerp(cStart.y, cEnd.y, grow);
  const cW = lerp(cStart.w, cEnd.w, grow);
  const cH = lerp(cStart.h, cEnd.h, grow);
  const cR = lerp(16, 20, grow);

  /* Phase 4 — TAILLE À LA MOITIÉ de la carte : fading TRÈS RAPIDE et
     l'image DEVIENT la carte « Notre exigence ». La carte se déplie
     PAR-DESSUS dans la MÊME boîte (elle démarre à la taille de
     l'image — la moitié — et s'agrandit jusqu'à sa taille pleine en
     un geste) : la transformation est complète, sans superposition
     qui subsiste, sans page vierge. */
  const imgFade = 1 - mapRange(p, 0.42, 0.48, 0, 1);
  const cardO = mapRange(p, 0.42, 0.48, 0, 1);
  const destO = cardO;
  const cardGrow = easeInOut(mapRange(p, 0.42, 0.58, 0, 1));
  const destScale = 0.5 + 0.5 * cardGrow;
  const kid = (a, b) => mapRange(p, a, b, 0, 1);
  const kids = {
    kicker: kid(0.52, 0.6),
    title: kid(0.54, 0.63),
    lead: kid(0.56, 0.65),
    cta: kid(0.58, 0.67),
  };
  const rise = (t) => `translateY(${((1 - t) * 12).toFixed(1)}px)`;

  return (
    <section aria-label="Contextes d’intervention" className="collage" id="terrain">
      <div className="collage-scene" ref={sceneRef}>
        <div className="collage-stage" ref={stageRef}>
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
              {/* Retour 30/12 (8ᵉ revue) : le bouton « Démarrer » ouvre
                  LE MODAL DE DEVIS. */}
              <ArrowFillButton
                btnText="Démarrer"
                href="/contact"
                className="btn-collage"
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent('open-devis'));
                }}
              />
            </Reveal>
          </header>

          {/* Cercle d'images sous le bouton — 8 vignettes en anneau
              autour de l'image centrale ; toutes croissent et glissent
              vers l'extérieur au scroll, chacune dans son sens. */}
          <div className="collage-field" aria-hidden="true">
            {RING.map((it) => {
              const ang = (it.a * Math.PI) / 180;
              const ux = Math.cos(ang);
              const uy = Math.sin(ang);
              const rx = CIRCLE.rx * it.r * outK;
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

            {/* L'image CENTRALE du cercle : elle grandit TOUT DROIT
                jusqu'à la MOITIÉ de la carte « Notre exigence », puis
                un fading très rapide la transforme EN cette carte. */}
            <figure
              className="collage-center"
              aria-hidden="true"
              style={{
                left: `${cX.toFixed(1)}px`,
                top: `${cY.toFixed(1)}px`,
                width: `${cW.toFixed(1)}px`,
                height: `${cH.toFixed(1)}px`,
                borderRadius: `${cR.toFixed(1)}px`,
                opacity: imgFade.toFixed(3),
              }}
            >
              <img src={CENTER_SRC} alt="" loading="lazy" decoding="async" />
            </figure>
          </div>

          {/* ── La carte « Notre exigence », INTÉGRÉE à la scène :──────
              l'image centrale se transforme EN ELLE. Quand l'image
              atteint la MOITIÉ de sa taille, la carte se déplie dans la
              MÊME boîte (fading très rapide) et prend le relais de la
              moitié jusqu'à sa taille pleine : c'est l'image qui DEVIENT
              la section. */}
          <div
            className="collage-dest"
            style={{
              opacity: cardO,
              pointerEvents: cardO > 0.9 ? 'auto' : 'none',
            }}
            aria-hidden={cardO < 0.5 ? 'true' : undefined}
          >
            <div
              className="startcard-card collage-dest-card"
              ref={destRef}
              style={{ transform: `scale(${destScale.toFixed(4)})` }}
            >
              <p
                className="startcard-kicker collage-dest-kid"
                style={{ opacity: kids.kicker, transform: rise(kids.kicker) }}
              >
                Notre exigence
              </p>
              <h2
                className="startcard-title collage-dest-kid"
                style={{ opacity: kids.title, transform: rise(kids.title) }}
              >
                Une formation sur mesure,<br />
                sans place au hasard.
              </h2>
              <p
                className="startcard-lead collage-dest-kid"
                style={{ opacity: kids.lead, transform: rise(kids.lead) }}
              >
                Programmes de formation sur demande : chaque contenu est construit à
                partir de vos besoins, validé avec vous avant le démarrage et
                arrimé au quotidien professionnel de vos équipes — devis
                personnalisé sous 48&nbsp;h.
              </p>
              <div
                className="startcard-actions collage-dest-kid"
                style={{ opacity: kids.cta, transform: rise(kids.cta) }}
              >
                {/* Retour 30/12 (7ᵉ revue) : fond BLANC, texte NOIR —
                    et le fond circulaire de la flèche est NOIR (plus
                    orange : TOUS les boutons blancs portent un cercle
                    noir, la flèche reste blanche).
                    8ᵉ revue : le clic ouvre LE MODAL DE DEVIS. */}
                <ArrowFillButton
                  btnText="Démarrer"
                  href="/contact"
                  tabIndex={destO > 0.6 ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent('open-devis'));
                  }}
                  bgColor="#ffffff"
                  textColor="#16110d"
                  fillBgColor="#16110d"
                  fillTextColor="#ffffff"
                  arrowColor="#ffffff"
                  hoverArrowColor="#ffffff"
                />
              </div>

              {/* Étoile signature — angle inférieur droit de la carte */}
              <div className="startcard-star" aria-hidden="true">
                <StarLogo size={140} title="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
