import { useEffect, useRef, useState } from 'react';
import { useSceneProgress, mapRange, lerp } from './scene';
import { BRAND, FOUNDER, ROLE } from '../lib/brand';

/**
 * « About » — scène mesurée sur le template Varrow, revue selon les
 * retours du 28/12 :
 *
 * 1. Le nom de la section (« À propos de … ») apparaît DÈS l'arrivée,
 *    centré en haut, pendant que la carte photo arrive.
 * 2. La carte photo — verticale, bordure blanche, TOUJOURS en 2D avec
 *    ses quatre coins arrondis — sort de l'angle inférieur DROIT de la
 *    section AVEC ses marges droite/bas, inclinée, et glisse en douceur
 *    jusqu'au centre en taille moyenne.
 * 3. Toujours au scroll, la carte GRANDIT progressivement (elle ne
 *    rétrécit jamais, ne disparaît jamais puis n'apparaît plus
 *    brutalement) : la photo reste rangée à droite pendant qu'une
 *    portion blanche prend la gauche — la carte se transforme en
 *    section pleine.
 * 4. Le texte apparaît : titre en haut, description TOUT EN BAS de la
 *    portion blanche, puis la rangée de repères.
 *
 * Sans JS / mouvement réduit : le panneau posé (même contenu).
 */

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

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
  const p = useSceneProgress(sceneRef);

  // Mesures du cadre pour placer la carte : taille de départ (carte
  // verticale moyenne) et position de départ (angle inférieur droit
  // AVEC marges droite/bas).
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

  /* ── 1. L'arrivée : de l'angle inférieur droit vers le centre ──── */
  const inP = easeInOut(mapRange(p, 0.0, 0.3, 0, 1));
  const startX = stage.w - mR - card0.w / 2;
  const startY = stage.h - mB - card0.h / 2;
  const centerX = stage.w / 2;
  const centerY = stage.h / 2;
  const cardX = lerp(startX, centerX, inP);
  const cardY = lerp(startY, centerY, inP);
  /* Inclinée pendant le trajet (2D dans l'espace), droite au centre. */
  const cardRot = lerp(-9, 0, inP);

  /* ── 2. La croissance : la carte devient le panneau pleine ─────── */
  const growP = easeInOut(mapRange(p, 0.32, 0.56, 0, 1));
  const fullW = stage.w - 2 * Math.max(24, mR - 24);
  const fullH = stage.h - 2 * Math.max(24, mB - 24);
  const cardW = lerp(card0.w, fullW, growP);
  const cardH = lerp(card0.h, fullH, growP);
  const whiteW = lerp(0, 62, growP); // portion blanche à gauche (%)
  const photoW = 100 - whiteW;

  /* ── 3. Le texte : se révèle une fois le panneau posé ──────────── */
  const labelO = mapRange(p, 0.0, 0.1, 0, 1);
  const headO = mapRange(p, 0.56, 0.66, 0, 1);
  const bodyO = mapRange(p, 0.62, 0.72, 0, 1);
  const statsO = mapRange(p, 0.68, 0.78, 0, 1);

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
            <p className="about-label" style={{ opacity: labelO }}>
              À propos de {FOUNDER}
            </p>

            <div className="about-card" style={cardStyle}>
              <div className="about-white" style={{ width: `${whiteW.toFixed(2)}%` }}>
                <div className="about-copy">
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
