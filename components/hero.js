import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import Marquee from './marquee';
import StarBurst from './star-burst';
import { useSceneProgress, mapRange } from './scene';
import { QUOTES } from './quotes';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';

/**
 * Hero épinglé — scène de défilement du template Varrow, mesurée en direct.
 *
 * Chorégraphie (progression 0 → 1 de la scène de 420 vh) :
 * 1. Ouverture posée : composition deux colonnes STRICTEMENT celle du
 *    template — titre 84 px en haut de la carte (ligne 1 blanche animée
 *    lettre par lettre depuis (-40 px, 60 px), ligne 2 grise depuis
 *    (+50 px, 70 px)), grand vide (~180 px), paragraphe étroit, boutons
 *    fantôme puis plein ; portrait 3:4 top-aligné avec le titre, badge
 *    légende en bandeau dans le bas de la photo ; barre de confiance
 *    en bas de la carte, dans l'image.
 * 2. Basculement : la carte entière pivote en 3D (coin haut-droit
 *    levé) pendant que le contenu s'estompe — l'explosion de la carte.
 * 3. Scène claire : un plan #FAFAFA recouvre la carte, le bandeau de
 *    mots géants (texte sombre) défile, l'anneau 3D des expertises
 *    tourne, la pilule « Explorer » reste épinglée en bas.
 * 4. Étoile : sur fond noir, l'étoile blanche à quatre branches GRANDIT
 *    à travers l'écran (elle ne rétrécit pas) avec son halo orange.
 * 5. État final : grand titre + appel à l'action, comme le template.
 *
 * Toutes les couches décoratives sont aria-hidden sauf la composition
 * d'ouverture et la barre de confiance (contenu réel, SEO, sans JS).
 * prefers-reduced-motion : la scène est court-circuitée.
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

/* ── Découpage lettre à lettre, conventions mesurées du template ──────
   Ligne 1 : chaque lettre entre depuis (-40 px, 60 px) + blur(10 px).
   Ligne 2 : depuis (+50 px, 70 px) + blur(10 px). Cascade ~38 ms. */
function Letters({ text, from = [-40, 60], base = 140, step = 38 }) {
  return (
    <span className="ltr-line" aria-hidden="true">
      {text.split('').map((ch, i) => (
        <span
          className="ltr"
          key={`${ch}-${i}`}
          style={{
            animationDelay: `${base + i * step}ms`,
            '--dx': `${from[0]}px`,
            '--dy': `${from[1]}px`,
          }}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

function RotWord() {
  // Mot tournant de la ligne 1 — la largeur est fixée par le mot fantôme.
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

  // ── 1. Ouverture : tenue, puis basculement 3D tenu + dissolution ─────
  // Comme le template : la carte pivote (coin haut-droit levé) et se
  // DISSOUT pendant que le plan clair la recouvre — pas de retour en arrière.
  const tilt = mapRange(progress, 0.04, 0.13, 0, 1);
  const aOpacity = 1 - mapRange(progress, 0.11, 0.16, 0, 1);
  const cardOut = 1 - mapRange(progress, 0.14, 0.18, 0, 1);

  // ── 3. Scène claire : recouvre la carte, porte le bandeau + l'anneau ─
  const lightIn = mapRange(progress, 0.13, 0.19, 0, 1);
  // Le plan clair est transparent (il porte le bandeau et l'anneau sur la
  // page claire) : pas de fondu de sortie — c'est la nuit qui le recouvre.
  const lightOpacity = lightIn;

  // Fond de nuit pour l'étoile et l'état final (le template passe au
  // noir quand l'étoile traverse l'écran).
  const nightIn = mapRange(progress, 0.48, 0.54, 0, 1);

  // Bandeau géant (texte sombre sur scène claire) + anneau + pilule.
  const tIn = mapRange(progress, 0.16, 0.24, 0, 1);
  const tOut = 1 - mapRange(progress, 0.55, 0.6, 0, 1);
  const bOpacity = Math.min(tIn, tOut);
  const bBlur = 10 * (1 - tIn);
  const bY = 34 * (1 - tIn);

  const cIn = mapRange(progress, 0.16, 0.24, 0, 1);
  const cOut = 1 - mapRange(progress, 0.55, 0.6, 0, 1);
  const cOpacity = Math.min(cIn, cOut);
  // Mesuré sur le template : redressement + grandissement de l'anneau.
  const tiltX = 3.38 * (1 - cIn);
  const tiltY = -4.65 * (1 - cIn);
  const tiltZ = -2.96 * (1 - cIn);
  const cScale = 0.9 + 0.24 * mapRange(progress, 0.16, 0.52, 0, 1);
  const ringTurn = -144 * mapRange(progress, 0.16, 0.52, 0, 1);

  // Pilule « Explorer » épinglée en bas de la scène claire.
  const pillIn = mapRange(progress, 0.24, 0.3, 0, 1);
  const pillOut = 1 - mapRange(progress, 0.55, 0.6, 0, 1);
  const pillOpacity = Math.min(pillIn, pillOut);

  // ── 4. Étoile : GRANDIT à travers l'écran (0.3 → ~4), halo orange ────
  const starIn = mapRange(progress, 0.48, 0.54, 0, 1);
  const starOut = 1 - mapRange(progress, 0.82, 0.88, 0, 1);
  const starP = mapRange(progress, 0.5, 0.84, 0, 1);

  // ── 5. État final ────────────────────────────────────────────────────
  const eIn = mapRange(progress, 0.84, 0.9, 0, 1);
  const eY = 44 * (1 - eIn);
  const eBlur = 8 * (1 - eIn);

  const cardStyle = {};
  if (tilt > 0.001) {
    cardStyle.transform =
      `perspective(1300px) rotateX(${(3.5 * tilt).toFixed(2)}deg)` +
      ` rotateY(${(-7.5 * tilt).toFixed(2)}deg) scale(${(1 - 0.05 * tilt).toFixed(3)})`;
  }
  if (cardOut < 0.999) cardStyle.opacity = cardOut.toFixed(3);
  // Une fois dissoute, la carte n'existe plus pour le layout : sa
  // boîte basculée ne doit pas étendre le document.
  if (cardOut <= 0.004) cardStyle.display = 'none';

  return (
    <section className="hero-frame frame" id="top" aria-label="Introduction">
      <div className="hero-scene" ref={sceneRef}>
        <div className="hero-pin">
          {/* ── La carte visuelle : c'est ELLE qui bascule en 3D ────── */}
          <div className="hero-card" style={cardStyle}>
          {/* ── Fond de carte : dégradés exacts du template ─────────── */}
          <div className="hero-card-bg" aria-hidden="true" />

          {/* ── 1. Composition d'ouverture ─────────────────────────── */}
          <div
            className="hero-content"
            style={{
              opacity: aOpacity,
              pointerEvents: aOpacity > 0.5 ? 'auto' : 'none',
            }}
          >
            <div className="container hero-grid">
              <div className="hero-copy">
                {/* Barre de confiance du template : avatars empilés +
                    nombre EXACT de recommandations publiées sur le site
                    (les quatre témoignages de la section Témoignages). */}
                <Reveal as="div" className="hero-trust">
                  <span className="trust-faces" aria-hidden="true">
                    {QUOTES.map((q) => (
                      <span className="trust-face" key={q.initials}>{q.initials}</span>
                    ))}
                  </span>
                  <span className="trust-text">
                    Recommandé par <b>{QUOTES.length} professionnels</b>
                  </span>
                </Reveal>

                <h1 className="hero-title">
                  <span className="sr-only">Faire progresser les professionnels.</span>
                  <span aria-hidden="true">
                    <Letters text="Faire " />
                    <RotWord />
                    <br />
                    <span className="hero-line">
                      <Letters text="les professionnels" from={[50, 70]} base={420} />
                      <span className="accent-dot">.</span>
                    </span>
                  </span>
                </h1>

                <Reveal as="p" className="hero-lead" delay={220}>
                  J’accompagne les entreprises, les organismes de formation et les
                  établissements d’enseignement dans le développement des compétences
                  managériales, professionnelles et pédagogiques — des formations ancrées
                  dans les réalités du terrain, utiles et directement mobilisables.
                </Reveal>

                <Reveal className="hero-actions" delay={300}>
                  <a className="btn btn-ghost" href="#expertises">Voir les expertises</a>
                  <a className="btn btn-solid" href="#contact">
                    Réserver un appel gratuit <span className="arrow">→</span>
                  </a>
                </Reveal>
              </div>

              <Reveal className="hero-side" delay={160}>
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
                    <span>{ROLE}, fondateur de {BRAND}</span>
                  </figcaption>
                </figure>
                {/* Badge épinglé au-dessus du portrait (supérieur droit) :
                    numérotation 01…05 du template. */}
                <div className="hero-float" aria-hidden="true">
                  <b>05 domaines</b>
                  <span>Management · Hôtellerie ·<br />Formateurs · Soft skills · IA</span>
                </div>
              </Reveal>
            </div>

            {/* Barre de confiance — en bas de la carte, comme le template */}
            <div className="container hero-foot-wrap">
              <Reveal className="hero-foot" delay={380}>
                <ul className="hero-facts">
                  {FACTS.map((f) => (
                    <li key={f.strong}>
                      <strong>{f.strong}</strong>
                      <span>{f.span}</span>
                    </li>
                  ))}
                </ul>
                <p className="hero-note">
                  Management, hôtellerie, formation de formateurs, soft skills et
                  intelligence artificielle : des formations pensées pour être mobilisées
                  dès le retour au poste.
                </p>
              </Reveal>
            </div>
          </div>
          </div>

          {/* ── Fond de nuit : l'étoile et l'état final vivent dessus ── */}
          <div
            className="hero-night"
            aria-hidden="true"
            style={{ opacity: nightIn, pointerEvents: 'none' }}
          />

          {/* ── 3. Scène claire (la carte a explosé) ────────────────── */}
          <div
            className="hero-light-stage"
            aria-hidden="true"
            style={{ opacity: lightOpacity, pointerEvents: 'none' }}
          >
            <div
              className="hero-ticker"
              style={{
                opacity: bOpacity,
                transform: `translate3d(0, ${bY.toFixed(1)}px, 0)`,
                filter: bBlur > 0.2 ? `blur(${bBlur.toFixed(1)}px)` : undefined,
              }}
            >
              <Marquee progress={progress} items={MOTTOS} />
            </div>

            <div className="hero-ring-wrap" style={{ opacity: cOpacity, pointerEvents: 'none' }}>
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

            {/* Pilule épinglée en bas, comme « Explore our services » */}
            <a
              className="hero-pill"
              href="#expertises"
              tabIndex={pillOpacity > 0.6 ? 0 : -1}
              style={{ opacity: pillOpacity, pointerEvents: pillOpacity > 0.6 ? 'auto' : 'none' }}
            >
              Explorer les expertises <span className="arrow">→</span>
            </a>
          </div>

          {/* ── 4. Étoile signature — grandit à travers l'écran ────── */}
          <div
            className="hero-star"
            aria-hidden="true"
            style={{ opacity: Math.min(starIn, starOut), pointerEvents: 'none' }}
          >
            <StarBurst progress={starP} size={210} grow />
          </div>

          {/* ── 5. État final de la scène ───────────────────────────── */}
          <div
            className="hero-final"
            aria-hidden="true"
            style={{
              opacity: eIn,
              transform: `translate3d(0, ${eY.toFixed(1)}px, 0)`,
              filter: eBlur > 0.2 ? `blur(${eBlur.toFixed(1)}px)` : undefined,
              pointerEvents: eIn > 0.6 ? 'auto' : 'none',
            }}
          >
            <p className="hero-final-kicker">Formation &amp; accompagnement professionnel</p>
            <p className="hero-final-title">
              Faire grandir les professionnels<span className="accent-dot">.</span>
            </p>
            <a className="btn btn-solid" href="#contact" tabIndex={eIn > 0.6 ? 0 : -1}>
              Réserver un appel gratuit <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
