import { useEffect, useRef, useState } from 'react';
import { useSceneProgress, mapRange, lerp } from './scene';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';

/**
 * « About Konsulting » — scène mesurée sur le template Varrow :
 *
 * 1. Une carte photo verticale (portrait du formateur, pilule de légende
 *    épinglée dans l'angle inférieur gauche) sort de l'angle inférieur
 *    DROIT de l'écran, inclinée, et glisse en douceur jusqu'au centre.
 * 2. Toujours au scroll, la carte s'agrandit : l'image reste rangée à
 *    DROITE pendant qu'une portion blanche prend la gauche — la carte se
 *    transforme en section pleine (panneau blanc arrondi sur fond noir).
 * 3. Le texte apparaît dans l'espace blanc : titre, description, puis la
 *    rangée de repères en bas.
 *
 * Sans JS / mouvement réduit : le panneau posé (même contenu).
 */

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

const STATS = [
  { strong: '+20 ans', span: 'de management hôtelier' },
  { strong: 'Depuis 2018', span: 'formateur indépendant' },
  { strong: BASE, span: 'interventions partout en France' },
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

export default function About() {
  const sceneRef = useRef(null);
  const p = useSceneProgress(sceneRef);

  // Gabarit de départ de la carte : vertical (≈410×520), resserré sur
  // petit écran pour rester dans le cadre.
  const [card0, setCard0] = useState({ w: 410, h: 520 });
  useEffect(() => {
    const measure = () => {
      const w = Math.min(410, Math.round(window.innerWidth * 0.84));
      setCard0({ w, h: Math.round(w * 1.27) });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  /* ── 1. L'arrivée : de l'angle inférieur droit vers le centre ────── */
  const inP = easeInOut(mapRange(p, 0.02, 0.34, 0, 1));
  const cardX = lerp(128, 50, inP); // % du cadre
  const cardY = lerp(118, 50, inP);
  const cardRot = lerp(-8, 0, inP);

  /* ── 2. La croissance : la carte devient le panneau pleine ──────── */
  const growP = easeInOut(mapRange(p, 0.34, 0.56, 0, 1));
  // De la carte verticale (410×520) au panneau plein (marges de 24 px).
  const cardW = lerp(card0.w, -48, growP); // -48 → width: calc(100% + 48px)
  const cardH = lerp(card0.h, -48, growP);
  const whiteW = lerp(0, 62, growP); // portion blanche à gauche (%)
  const photoW = 100 - whiteW;

  /* ── 3. Le texte : se révèle une fois le panneau posé ────────────── */
  const labelO = mapRange(p, 0.12, 0.24, 0, 1);
  const headO = mapRange(p, 0.58, 0.68, 0, 1);
  const bodyO = mapRange(p, 0.63, 0.72, 0, 1);
  const statsO = mapRange(p, 0.68, 0.78, 0, 1);

  const cardStyle = {
    left: `${cardX}%`,
    top: `${cardY}%`,
    width: cardW <= 0 ? `calc(100% + ${cardW}px)` : `${cardW}px`,
    height: cardH <= 0 ? `calc(100% + ${cardH}px)` : `${cardH}px`,
    transform: `translate(-50%, -50%) rotate(${cardRot.toFixed(2)}deg)`,
  };

  return (
    <section className="about" id="apropos" aria-label="À propos">
      {/* ── Panneau posé (sans JS / mouvement réduit) ───────────────── */}
      <div className="about-static">
        <p className="about-label">À propos de {BRAND}</p>
        <div className="about-card is-settled">
          <div className="about-white" style={{ width: '62%' }}>
            <div className="about-copy">
              <h2 className="about-title">
                Transmettre ce que l’expérience apprend.
              </h2>
              <p className="about-body">
                Mon parcours s’est d’abord construit dans l’univers de
                l’hôtellerie, où j’ai développé pendant plus de vingt ans une
                expérience du management, des équipes et des métiers de
                service. Titulaire d’un Master en management et stratégie
                d’entreprise, j’ai ensuite consacré une partie de mon parcours
                à l’enseignement, avant de fonder {BRAND} en 2018 pour servir
                les entreprises, les organismes de formation et les
                établissements d’enseignement.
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
              À propos de {BRAND}
            </p>

            <div className="about-card" style={cardStyle}>
              <div className="about-white" style={{ width: `${whiteW.toFixed(2)}%` }}>
                <div className="about-copy">
                  <h2 className="about-title" style={{ opacity: headO }}>
                    Transmettre ce que l’expérience apprend.
                  </h2>
                  <p className="about-body" style={{ opacity: bodyO }}>
                    Mon parcours s’est d’abord construit dans l’univers de
                    l’hôtellerie, où j’ai développé pendant plus de vingt ans
                    une expérience du management, des équipes et des métiers
                    de service. Titulaire d’un Master en management et
                    stratégie d’entreprise, j’ai ensuite consacré une partie
                    de mon parcours à l’enseignement, avant de fonder {BRAND}
                    {' '}en 2018 pour servir les entreprises, les organismes de
                    formation et les établissements d’enseignement.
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
