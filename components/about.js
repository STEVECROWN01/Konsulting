import { useEffect, useRef, useState } from 'react';
import { mapRange, lerp, clamp01 } from './scene';
import { BRAND, FOUNDER, ROLE } from '../lib/brand';

/**
 * « About » — scène mesurée sur le template Varrow, revue selon les
 * retours du 28/12 (3ᵉ revue) :
 *
 * 1. La carte sort DE NULLE PART — de l'angle inférieur DROIT, au-delà
 *    du coin (clippée par la scène) : on la voit COMMENCER à sortir
 *    dans l'angle dès l'affichage partiel de la section ;
 * 2. à l'affichage COMPLET de la section (début du blocage), elle est
 *    déjà positionnée AU CENTRE ;
 * 3. le scroll suivant fait GRANDIR la carte : la photo reste rangée à
 *    droite pendant qu'une portion blanche prend la gauche — la carte
 *    se transforme en section pleine (titre en haut, description TOUT
 *    EN BAS de la portion blanche, puis la rangée de repères) ;
 * 4. le NOM de la section (« À propos de … ») apparaît automatiquement
 *    AU-DESSUS DU TITRE, en même temps que le contenu s'affiche.
 *
 * Sans JS / mouvement réduit : le panneau posé (même contenu).
 */

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const STATS = [
  { strong: '+20 ans', span: 'de management hôtelier' },
  { strong: 'Depuis 2018', span: 'formateur indépendant' },
  { strong: 'Côte d’Azur', span: 'interventions partout en France' },
];

function Stats({ style }) {
  return (
    <ul className="about-stats" style={style}>
      {STATS.map((s) => (
        <li key={s.strong}>
          <strong>{s.strong}</strong>
          <span>{s.span}</span>
        </li>
      ))}
    </ul>
  );
}

function Body() {
  return (
    <>
      Mon parcours s’est d’abord construit dans l’univers de l’hôtellerie, où
      j’ai développé pendant plus de vingt ans une expérience du management,
      des équipes et des métiers de service. Titulaire d’un Master en
      management et stratégie d’entreprise, j’ai ensuite consacré une partie
      de mon parcours à l’enseignement, avant de fonder {BRAND} en 2018 pour
      servir les entreprises, les organismes de formation et les
      établissements d’enseignement.
    </>
  );
}

export default function About() {
  const sceneRef = useRef(null);
  /* entry : 0 quand le haut de la section touche le BAS de l'écran,
     1 quand il touche le HAUT (section entièrement affichée).
     pin : progression classique de la scène épinglée (blocage).
     stageTop : décalage du cadre par rapport au haut de l'ÉCRAN — la
     carte vit dans le repère de l'ÉCRAN pendant l'entrée (elle sort de
     l'angle inférieur droit de l'écran, jamais du bas). */
  const [phase, setPhase] = useState({ entry: 0, pin: 0, stageTop: 0 });

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return undefined;
    let raf = 0;
    let ticking = false;
    let lastKey = '';

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      /* Retour 29/12 : l'entrée de la carte commence à MOITIÉ
         d'affichage de la section (rect.top = vh/2) et se termine à
         l'affichage complet (rect.top = 0, carte centrée) — plus
         jamais d'entrée dès le premier pixel d'affichage. */
      const entry = clamp01(1 - rect.top / (vh * 0.5));
      const scrollable = rect.height - vh;
      const pin = scrollable <= 0 ? 1 : clamp01(-rect.top / scrollable);
      const key = `${entry.toFixed(4)}|${pin.toFixed(4)}`;
      if (key !== lastKey) {
        lastKey = key;
        setPhase({ entry, pin, stageTop: Math.max(0, rect.top) });
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Mesures du cadre pour placer la carte : taille de départ (carte
  // verticale moyenne) et position de départ (AU-DELÀ de l'angle
  // inférieur droit, clippée par la scène : la carte n'est jamais
  // posée à l'écran avant l'entrée).
  const [stage, setStage] = useState({ w: 1280, h: 800 });
  const [card0, setCard0] = useState({ w: 360, h: 462 });
  useEffect(() => {
    const measure = () => {
      const el = sceneRef.current;
      if (!el) return;
      const stageEl = el.querySelector('.about-stage');
      if (!stageEl) return;
      const w = Math.min(380, Math.round(window.innerWidth * 0.6));
      setCard0({ w, h: Math.round(w * 1.28) });
      setStage({ w: stageEl.clientWidth, h: stageEl.clientHeight });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  /* Marges de la carte au départ (angle inférieur droit). */
  const mR = 48;
  const mB = 48;

  /* ── 1. L'entrée : la carte vit dans le repère de l'ÉCRAN — elle
     sort de l'ANGLE INFÉRIEUR DROIT DE L'ÉCRAN (un coin de carte
     visible dès le premier pixel d'affichage de la section), puis
     glisse en diagonale jusqu'au centre, atteint exactement à
     l'affichage complet. On la voit sortir de l'angle, jamais du bas. */
  const enterE = easeInOut(phase.entry);
  const startVX = stage.w + card0.w * 0.28;
  const startVY = stage.h + card0.h * 0.28;
  const cardVX = lerp(startVX, stage.w / 2, enterE);
  const cardVY = lerp(startVY, stage.h / 2, enterE);
  /* Conversion écran → cadre : pendant l'entrée le cadre monte avec la
     section, la carte reste fixée à l'écran. */
  const cardX = cardVX;
  const cardY = cardVY - phase.stageTop;
  const centerX = stage.w / 2;
  const centerY = stage.h / 2;
  /* Inclinée pendant le trajet (2D dans l'espace), droite au centre. */
  const cardRot = lerp(-9, 0, enterE);

  /* ── 2. La croissance (une fois la section bloquée) : la carte
     devient le panneau pleine. */
  const growP = easeInOut(mapRange(phase.pin, 0.1, 0.52, 0, 1));
  const fullW = stage.w - 2 * Math.max(24, mR - 24);
  const fullH = stage.h - 2 * Math.max(24, mB - 24);
  const cardW = lerp(card0.w, fullW, growP);
  const cardH = lerp(card0.h, fullH, growP);
  const whiteW = lerp(0, 62, growP); // portion blanche à gauche (%)
  const photoW = 100 - whiteW;

  /* ── 3. Le texte : se révèle une fois le panneau posé — le NOM de la
     section apparaît AU-DESSUS DU TITRE en même temps que lui. */
  const headO = mapRange(phase.pin, 0.5, 0.6, 0, 1);
  const labelO = headO;
  const bodyO = mapRange(phase.pin, 0.56, 0.66, 0, 1);
  const statsO = mapRange(phase.pin, 0.62, 0.72, 0, 1);

  const cardStyle = {
    left: `${cardX.toFixed(1)}px`,
    top: `${cardY.toFixed(1)}px`,
    width: `${cardW.toFixed(0)}px`,
    height: `${cardH.toFixed(0)}px`,
    transform: `translate(-50%, -50%) rotate(${cardRot.toFixed(2)}deg)`,
  };

  return (
    <section className="about" id="apropos" aria-label="À propos">
      {/* ── Panneau posé (sans JS / mouvement réduit) ───────────────── */}
      <div className="about-static">
        <p className="about-label">À propos de {FOUNDER}</p>
        <div className="about-card is-settled">
          <div className="about-white" style={{ width: '62%' }}>
            <div className="about-copy">
              <h2 className="about-title">
                Transmettre ce que l’expérience apprend.
              </h2>
              <p className="about-body">
                <Body />
              </p>
            </div>
            <Stats />
          </div>
          <figure className="about-photo" style={{ width: '38%' }}>
            <img
              src="/assets/images/apropos-mentorat.webp"
              alt={`${FOUNDER}, ${ROLE.toLowerCase()}, en mentorat avec un professionnel`}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="about-pill">
              {FOUNDER} · {ROLE}
            </figcaption>
          </figure>
        </div>
      </div>

      {/* ── Scène animée (JS actif) ──────────────────────────────────── */}
      <div className="about-anim">
        <div className="about-scene" ref={sceneRef}>
          <div className="about-stage">
            <div className="about-card" style={cardStyle}>
              <div className="about-white" style={{ width: `${whiteW.toFixed(2)}%` }}>
                <div className="about-copy">
                  {/* Nom de section — apparaît AU-DESSUS du titre quand
                      le contenu s'affiche (retour 28/12, 3ᵉ revue). */}
                  <p
                    className="about-label about-label-in"
                    style={{ opacity: labelO, transform: `translateY(${(1 - labelO) * 8}px)` }}
                  >
                    À propos de {FOUNDER}
                  </p>
                  <h2 className="about-title" style={{ opacity: headO }}>
                    Transmettre ce que l’expérience apprend.
                  </h2>
                  <p className="about-body" style={{ opacity: bodyO }}>
                    <Body />
                  </p>
                </div>
                <Stats style={{ opacity: statsO }} />
              </div>

              <figure className="about-photo" style={{ width: `${photoW.toFixed(2)}%` }}>
                <img
                  src="/assets/images/apropos-mentorat.webp"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="about-pill">
                  {FOUNDER} · {ROLE}
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
