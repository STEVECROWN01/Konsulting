import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import Marquee from './marquee';
import StarBurst from './star-burst';
import { useSceneProgress, mapRange } from './scene';
import { QUOTES } from './quotes';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';

/**
 * Hero épinglé — chorégraphie mesurée en direct sur le template Varrow
 * (scène de 660 vh, pin collant pendant 560 vh, comme le template :
 * 5 940 px de section pour 900 px de viewport).
 *
 * Phases (progression p 0 → 1 de la scène) :
 * 1. Ouverture posée : carte sombre plein cadre, contenu top-aligné
 *    (le header flotte AU-DESSUS, aucun espace de compensation à
 *    l'intérieur — pilule compacte ~44 px, titre 84 px, grand vide
 *    ~120 px, paragraphe étroit, boutons fantôme puis orange).
 * 2. Explosion (p 0.10-0.16) : la carte pivote en 3D et se dissout,
 *    révélant le plan clair de la page — l'ouverture reste lisible
 *    jusqu'au bout, comme sur le template.
 * 4. Plan clair (p 0.10-0.42) : l'anneau tourne (carte avant ~300×430),
 *    le bandeau de mots géants (150 px, texte sombre, ~35 % du haut)
 *    défile en TEMPS CONTINU (~73 px/s mesurés) — indépendant du
 *    scroll, exactement comme le template — et la pilule « Explorer »
 *    reste épinglée en bas.
 * 5. Nuit + étoile (p 0.42-0.68) : fond noir bord à bord, l'étoile
 *    blanche à quatre branches entre GRANDE (~45 vh) puis rétrécit
 *    en petite étoile orange à halo (anneau pointillé + point en
 *    orbite), comme mesuré sur le template.
 * 6. État final (p 0.68+) : titre diagonal — ligne 1 en haut à gauche,
 *    ligne 2 alignée à droite en bas — animé lettre par lettre
 *    (-40/60 px et +50/70 px, cascade 38 ms : conventions mesurées du
 *    template), kicker et appel à l'action en bas à gauche.
 *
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

/* Découpage lettre à lettre — conventions mesurées sur le template :
   ligne 1 : chaque lettre entre depuis (-40 px, 60 px) + blur(10 px) ;
   ligne 2 : depuis (+50 px, 70 px) + blur(10 px). Cascade ~38 ms. */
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

/* Mot tournant — transition COMPLÈTE : le mot sortant s'élève, se
   floute et s'efface PENDANT que le mot entrant monte depuis le bas.
   Le socle fantôme fixe la largeur : aucun décalage de layout. */
function RotWord() {
  const [state, setState] = useState({ i: 0, prev: null });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => {
      setState((s) => ({ i: (s.i + 1) % WORDS.length, prev: s.i }));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  // Une fois la sortie terminée, le mot sortant est démonté.
  useEffect(() => {
    if (state.prev === null) return undefined;
    const t = setTimeout(() => setState((s) => ({ ...s, prev: null })), 760);
    return () => clearTimeout(t);
  }, [state]);

  return (
    <span className="rot-slot">
      <span className="rot-ghost" aria-hidden="true">progresser.</span>
      {state.prev !== null && (
        <span className="rot-live rot-out" key={`out-${state.prev}`} aria-hidden="true">
          {WORDS[state.prev]}.
        </span>
      )}
      <span className="rot-live rot-in" key={`in-${state.i}`} aria-hidden="true">
        {WORDS[state.i]}.
      </span>
    </span>
  );
}

export default function Hero() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);

  // ── 1. Ouverture : tenue jusqu'à l'explosion, puis basculement 3D ──
  const tilt = mapRange(progress, 0.1, 0.16, 0, 1);
  const aOpacity = 1 - mapRange(progress, 0.1, 0.15, 0, 1);
  const cardOut = 1 - mapRange(progress, 0.12, 0.17, 0, 1);

  // ── 2/4. Anneau : entre au moment de l'explosion de la carte (le
  //    template garde son ouverture parfaitement lisible — aucune
  //    carte ne couvre le texte), orbite sur le plan clair pendant que
  //    la progression pilote sa rotation, puis se dissout la nuit.
  const cIn = mapRange(progress, 0.11, 0.19, 0, 1);
  const cOut = 1 - mapRange(progress, 0.4, 0.46, 0, 1);
  const cOpacity = Math.min(cIn, cOut);
  // Redressement + grandissement mesurés sur le template.
  const tiltX = 3.38 * (1 - cIn);
  const tiltY = -4.65 * (1 - cIn);
  const tiltZ = -2.96 * (1 - cIn);
  const cScale = 0.9 + 0.24 * mapRange(progress, 0.11, 0.4, 0, 1);
  // Décalage -36° (un demi-créneau) : à l'entrée, les cartes flanquent
  // le centre (±36°) puis la rotation les fait défiler.
  const ringTurn = -36 - 144 * mapRange(progress, 0.12, 0.4, 0, 1);

  // ── 4. Bandeau géant : n'existe qu'une fois la carte dissoute (sur
  //    le template il vit DERRIÈRE la carte, donc invisible tant
  //    qu'elle tient), puis dissolution la nuit. Le défilement est
  //    purement temporel (voir Marquee), jamais lié au scroll.
  const bOpacity = Math.min(
    mapRange(progress, 0.115, 0.2, 0, 1),
    1 - mapRange(progress, 0.4, 0.45, 0, 1),
  );

  // Pilule « Explorer » épinglée en bas du plan clair.
  const pillOpacity = Math.min(
    mapRange(progress, 0.13, 0.18, 0, 1),
    1 - mapRange(progress, 0.38, 0.42, 0, 1),
  );

  // ── 5. Nuit + étoile : entre GRANDE, rétrécit en petit feu orange.
  const nightIn = mapRange(progress, 0.42, 0.47, 0, 1);
  const starIn = mapRange(progress, 0.42, 0.48, 0, 1);
  const starOut = 1 - mapRange(progress, 0.64, 0.72, 0, 1);
  const starP = mapRange(progress, 0.44, 0.64, 0, 1);

  // ── 6. État final : lettres montées quand la phase s'installe
  //    (montage conditionnel : les animations lettre par lettre
  //    démarrent au bon moment, pas au chargement de la page).
  const eIn = mapRange(progress, 0.68, 0.78, 0, 1);
  const eY = 44 * (1 - eIn);
  const eBlur = 8 * (1 - eIn);
  const lettersOn = progress > 0.64;

  const cardStyle = {};
  if (tilt > 0.001) {
    cardStyle.transform =
      `perspective(1300px) rotateX(${(3.5 * tilt).toFixed(2)}deg)` +
      ` rotateY(${(-7.5 * tilt).toFixed(2)}deg) scale(${(1 - 0.05 * tilt).toFixed(3)})`;
  }
  if (cardOut < 0.999) cardStyle.opacity = cardOut.toFixed(3);
  // Une fois dissoute, la carte n'existe plus pour le layout.
  if (cardOut <= 0.004) cardStyle.display = 'none';

  return (
    <section className="hero-frame frame" id="top" aria-label="Introduction">
      <div className="hero-scene" ref={sceneRef}>
        <div className="hero-pin">
          {/* ── La carte visuelle : c'est ELLE qui bascule en 3D ────── */}
          <div className="hero-card" style={cardStyle}>
            {/* Fond de carte : dégradés exacts du template */}
            <div className="hero-card-bg" aria-hidden="true" />

            {/* ── 1. Composition d'ouverture ─────────────────────── */}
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
                      (les témoignages de la section Témoignages). */}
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

              {/* Barre de repères — en bas de la carte, comme le template */}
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

          {/* ── 2/4. Plan clair : l'anneau vit autour de la carte puis
              sur la page claire ; le bandeau défile en temps continu. */}
          <div
            className="hero-light-stage"
            aria-hidden="true"
            style={{ pointerEvents: 'none' }}
          >
            <div
              className="hero-ring-wrap"
              style={{ opacity: cOpacity }}
            >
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
                        transform: `rotateY(${(i * 360) / RING_CARDS.length}deg) translateZ(var(--rz, 340px))`,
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

            <div className="hero-ticker" style={{ opacity: bOpacity }}>
              <Marquee items={MOTTOS} />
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

          {/* ── 5. Fond de nuit : l'étoile et l'état final vivent dessus ── */}
          <div
            className="hero-night"
            aria-hidden="true"
            style={{ opacity: nightIn, pointerEvents: 'none' }}
          />

          {/* ── 5. Étoile signature — entre grande, rétrécit en feu orange */}
          <div
            className="hero-star"
            aria-hidden="true"
            style={{
              opacity: Math.min(starIn, starOut),
              '--orbit': (0.55 + 0.45 * starP).toFixed(3),
              pointerEvents: 'none',
            }}
          >
            <div className="hero-star-orbit" aria-hidden="true">
              <span className="hero-star-dot" />
            </div>
            <StarBurst progress={starP} size={200} settle />
          </div>

          {/* ── 6. État final : composition diagonale du template ── */}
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
            <p className="hero-final-line hero-final-line1">
              {lettersOn && <Letters text="Faire grandir" base={0} step={44} />}
            </p>
            <p className="hero-final-line hero-final-line2">
              {lettersOn && (
                <Letters text="les professionnels." from={[50, 70]} base={160} step={44} />
              )}
            </p>
            <div className="hero-final-side">
              <p className="hero-final-kicker">Formation &amp; accompagnement professionnel</p>
              <a className="btn btn-solid" href="#contact" tabIndex={eIn > 0.6 ? 0 : -1}>
                Réserver un appel gratuit <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
