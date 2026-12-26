import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import Marquee from './marquee';
import StarBurst from './star-burst';
import { useSceneProgress, clamp01, mapRange } from './scene';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';

/**
 * Hero épinglé — scène de défilement à la manière Varrow.
 *
 * Le template référence une scène haute (≈ 6 écrans) dont le contenu est
 * épinglé : la composition d'ouverture (titre + portrait) s'élève et
 * s'estompe, un bandeau de mots géants traverse l'écran pendant que la
 * progression pilote son défilement horizontal, un anneau de cartes en 3D
 * (perspective 1800 px, rotateY + translateZ) tourne puis se redresse et
 * grandit avant de s'effacer, et une étoile orange à quatre branches
 * descend de scale(3) vers scale(1) en s'illuminant.
 *
 * Toutes les couches sont décoratives (aria-hidden) sauf la composition
 * d'ouverture et le pied de hero, qui restent le contenu réel (SEO, sans
 * JS). prefers-reduced-motion : la scène est court-circuitée, la
 * composition reste posée.
 */

const MOTTOS = [
  ['Faire progresser', 'les compétences.'],
  ['Faire évoluer', 'les pratiques.'],
  ['Faire grandir', 'les professionnels.'],
];

const RING_CARDS = [
  {
    num: '01',
    name: 'Management',
    meta: 'Décisions · Communication · Équipes',
    img: '/assets/images/expertise-management.webp',
    alt: '',
  },
  {
    num: '02',
    name: 'Management hôtelier',
    meta: 'Organisation · Service · Expérience client',
    img: '/assets/images/expertise-hotellerie.webp',
    alt: '',
  },
  {
    num: '03',
    name: 'Formation de formateurs',
    meta: 'Pédagogie · Posture · Animation',
    img: '/assets/images/expertise-formateurs.webp',
    alt: '',
  },
  {
    num: '04',
    name: 'Soft skills',
    meta: 'Écoute · Collaboration · Posture',
    img: '/assets/images/expertise-softskills.webp',
    alt: '',
  },
  {
    num: '05',
    name: 'Intelligence artificielle',
    meta: 'Usages · Méthode · Vigilance',
    img: '/assets/images/expertise-ia.webp',
    alt: '',
  },
];

const FACTS = [
  { strong: '20+ ans', span: 'de management hôtelier' },
  { strong: 'Depuis 2018', span: 'formateur indépendant' },
  { strong: BASE, span: 'interventions partout en France' },
];

const WORDS = ['progresser', 'évoluer', 'grandir'];

function RotWord() {
  // Mot tournant du titre — le ghost fixe la largeur, le mot vit change
  // toutes les 3 s (progresser → évoluer → grandir), comme le template.
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % WORDS.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="rot-slot">
      <span className="rot-ghost" aria-hidden="true">progresser.</span>
      <span className="rot-live" aria-hidden="true" key={i}>{WORDS[i]}.</span>
    </span>
  );
}

export default function Hero() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);

  // ── Choreographie (progression 0 → 1 de la scène) ──────────────────
  // Couche A — composition d'ouverture : posée, puis élévation + fondu.
  const aOpacity = 1 - mapRange(progress, 0.1, 0.34, 0, 1);
  const aScale = 1 + 0.14 * mapRange(progress, 0.1, 0.4, 0, 1);
  const aY = -60 * mapRange(progress, 0.1, 0.4, 0, 1);
  const aBlur = 6 * mapRange(progress, 0.18, 0.36, 0, 1);

  // Couche B — bandeau géant : apparaît en se défloutant, traverse, s'efface.
  const bIn = mapRange(progress, 0.16, 0.36, 0, 1);
  const bOut = 1 - mapRange(progress, 0.78, 0.9, 0, 1);
  const bOpacity = Math.min(bIn, bOut);
  const bBlur = 10 * (1 - bIn);
  const bY = 34 * (1 - bIn);

  // Couche C — anneau 3D : apparaît, tourne, se redresse, grandit, s'efface
  // avant l'état final pour ne pas saigner derrière lui.
  const cIn = mapRange(progress, 0.16, 0.34, 0, 1);
  const cOut = 1 - mapRange(progress, 0.7, 0.83, 0, 1);
  const cOpacity = Math.min(cIn, cOut);
  // Mesuré sur le template : rotateX 3.4°→0, rotateY -4.7°→0, rotateZ -3°→0,
  // scale 0.9→1.14 — l'anneau se redresse en grandissant.
  const tiltX = 3.38 * (1 - cIn);
  const tiltY = -4.65 * (1 - cIn);
  const tiltZ = -2.96 * (1 - cIn);
  const cScale = 0.9 + 0.24 * mapRange(progress, 0.16, 0.83, 0, 1);
  // Rotation de l'anneau : deux créneaux de cartes défilent devant l'objectif.
  const ringTurn = -144 * mapRange(progress, 0.16, 0.8, 0, 1);

  // Couche D — étoile : grand scale descendant + halo croissant,
  // estompée avant l'état final pour laisser le titre respirer.
  const starP = mapRange(progress, 0.42, 0.82, 0, 1);
  const starOut = 1 - mapRange(progress, 0.82, 0.9, 0, 1);

  // Couche E — état final : grand titre + appel à l'action.
  const eIn = mapRange(progress, 0.85, 0.95, 0, 1);
  const eOpacity = eIn;
  const eY = 44 * (1 - eIn);
  const eBlur = 8 * (1 - eIn);

  return (
    <section className="hero-frame frame" id="top" aria-label="Introduction">
      <div className="hero-scene" ref={sceneRef}>
        <div className="hero-pin">
          {/* ── Couche A : composition d'ouverture ─────────────────── */}
          <div
            className="hero-content"
            style={{
              opacity: aOpacity,
              transform: `translate3d(0, ${aY.toFixed(1)}px, 0) scale(${aScale.toFixed(3)})`,
              filter: aBlur > 0.2 ? `blur(${aBlur.toFixed(1)}px)` : undefined,
            }}
          >
            <div className="container hero-grid">
              <div className="hero-copy">
                <Reveal as="p" className="hero-eyebrow">
                  {BRAND} · Formation &amp; accompagnement professionnel
                </Reveal>

                <h1 className="hero-title">
                  Faire <RotWord />
                  <br />
                  <span className="hero-line">les professionnels.</span>
                </h1>

                <Reveal as="p" className="hero-lead" delay={70}>
                  J’accompagne les entreprises, les organismes de formation et les
                  établissements d’enseignement dans le développement des compétences
                  managériales, professionnelles et pédagogiques — des formations ancrées
                  dans les réalités du terrain, utiles et directement mobilisables.
                </Reveal>

                <Reveal className="hero-actions" delay={140}>
                  <a className="btn btn-solid" href="#contact">
                    Échanger sur votre projet <span className="arrow">→</span>
                  </a>
                  <a className="btn btn-ghost" href="#expertises">Découvrir les expertises</a>
                </Reveal>
              </div>

              <Reveal className="hero-side" delay={90}>
                <figure className="hero-portrait">
                  <img
                    src="/assets/images/hero-formation-atelier.webp"
                    alt="Formateur animant un atelier de formation pour des professionnels dans une salle chaleureuse et lumineuse"
                    width={1399}
                    height={1600}
                    fetchPriority="high"
                    decoding="async"
                  />
                  <figcaption className="hero-chip">
                    <b>{FOUNDER}</b>
                    <span>{ROLE} · Fondateur de {BRAND}</span>
                  </figcaption>
                </figure>
                <div className="hero-float" aria-hidden="true">
                  <b>5 domaines</b>
                  <span>Management · Hôtellerie ·<br />Formateurs · Soft skills · IA</span>
                </div>
              </Reveal>
            </div>
          </div>

          {/* ── Couche B : bandeau de mots géants ──────────────────── */}
          <div
            className="hero-ticker"
            aria-hidden="true"
            style={{
              opacity: bOpacity,
              transform: `translate3d(0, ${bY.toFixed(1)}px, 0)`,
              filter: bBlur > 0.2 ? `blur(${bBlur.toFixed(1)}px)` : undefined,
              pointerEvents: 'none',
            }}
          >
            <Marquee progress={progress} items={MOTTOS} />
          </div>

          {/* ── Couche C : anneau de cartes en 3D ──────────────────── */}
          <div className="hero-ring-wrap" aria-hidden="true" style={{ opacity: cOpacity, pointerEvents: 'none' }}>
            <div
              className="hero-ring"
              style={{
                transform: `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg) scale(${cScale.toFixed(3)})`,
              }}
            >
              <div
                className="hero-rotor"
                style={{ transform: `rotateY(${ringTurn.toFixed(2)}deg)` }}
              >
                {RING_CARDS.map((card, i) => (
                  <article
                    className="ring-card"
                    key={card.num}
                    style={{
                      '--ra': `${(i * 360) / RING_CARDS.length}deg`,
                      transform: `rotateY(${(i * 360) / RING_CARDS.length}deg) translateZ(var(--rz, 360px))`,
                    }}
                  >
                    <div className="ring-media">
                      <img src={card.img} alt="" width={1200} height={800} loading="lazy" decoding="async" />
                    </div>
                    <div className="ring-body">
                      <p className="ring-num">{card.num} <span>— {BRAND}</span></p>
                      <h3 className="ring-name">{card.name}</h3>
                      <p className="ring-meta">{card.meta}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* ── Couche D : étoile signature ────────────────────────── */}
          <div className="hero-star" aria-hidden="true" style={{ opacity: starOut, pointerEvents: 'none' }}>
            <StarBurst progress={starP} size={200} />
          </div>

          {/* ── Couche E : état final de la scène ──────────────────── */}
          <div
            className="hero-final"
            aria-hidden="true"
            style={{
              opacity: eOpacity,
              transform: `translate3d(0, ${eY.toFixed(1)}px, 0)`,
              filter: eBlur > 0.2 ? `blur(${eBlur.toFixed(1)}px)` : undefined,
              pointerEvents: eOpacity > 0.6 ? 'auto' : 'none',
            }}
          >
            <p className="hero-final-kicker">Formation &amp; accompagnement professionnel</p>
            <p className="hero-final-title">
              Faire grandir les professionnels<span className="accent-dot">.</span>
            </p>
            <a className="btn btn-solid" href="#contact" tabIndex={eOpacity > 0.6 ? 0 : -1}>
              Échanger sur votre projet <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Pied du hero : repères + note (flux normal, après la scène) ── */}
      <div className="container">
        <Reveal className="hero-foot">
          <ul className="hero-facts">
            {FACTS.map((f) => (
              <li key={f.strong}>
                <strong>{f.strong}</strong>
                <span>{f.span}</span>
              </li>
            ))}
          </ul>
          <p className="hero-note">
            Management, hôtellerie, formation de formateurs, soft skills et intelligence
            artificielle : des formations pensées pour être mobilisées dès le retour au poste.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
