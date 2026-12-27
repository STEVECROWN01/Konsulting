import { useEffect, useRef, useState } from 'react';
import Marquee from './marquee';
import StarBurst from './star-burst';
import { useSceneProgress, mapRange, lerp } from './scene';
import { QUOTES } from './quotes';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';

/**
 * Hero épinglé — chorégraphie mesurée en direct sur le template Varrow.
 *
 * La scène (≈ 6 écrans) vit entière dans UNE carte sombre arrondie,
 * aux marges de la page, qui reste épinglée pendant tout le défilement :
 *
 * 1. Ouverture (p 0–0.15) : la carte est pleine — titre à mot tournant
 *    aligné en haut (comme le template : 84 px, ~50 px sous le bord),
 *    paragraphe étroit, boutons fantôme puis pilule blanche, portrait
 *    3:4 à droite, et en bas la nouvelle barre de pied :
 *    recommandations (sans fond) à gauche, « +20 ans » au centre,
 *    « Depuis 2018 / Côte d'Azur » à droite.
 * 2. Métamorphose (p 0.15–0.27) : la carte RÉTRÉCIT en douceur avec une
 *    bascule 3D (rotateX/rotateY), son contenu se fond en carte 01 —
 *    elle DEVIENT la première carte de l'anneau (template : 1397×857 →
 *    330×431). Le plan clair apparaît autour d'elle.
 * 3. Anneau (p 0.27–0.60) : cinq cartes (les cinq domaines), la 01 de
 *    face au départ, la rotation mène à la 05 de face — chaque domaine
 *    défile avant la nuit. Bandeau géant en temps continu, pilule
 *    « Explorer » en bas.
 * 4. Nuit + étoile (p 0.60–0.90) : l'étoile blanche GRANDIT
 *    progressivement (petite → géante, croissance pilotée par le
 *    scroll — template : 113 px → 5 864 px mesurés) puis se concentre
 *    en petite étoile orange à halo, anneau pointillé et point en
 *    orbite — elle ne repart pas.
 * 5. État final (p 0.87+) : titre diagonal lettre par lettre
 *    (« Faire grandir » en haut à gauche, « les professionnels. »
 *    aligné à droite en bas), kicker et CTA en bas à gauche.
 *
 * Sans JS et prefers-reduced-motion : carte posée, contenu complet.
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

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function Hero() {
  const sceneRef = useRef(null);
  const pinRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const [pinSize, setPinSize] = useState(null);

  // Taille du pin (la carte) — pour interpoler la réduction vers la
  // taille de carte d'anneau (template : 1397×857 → 330×431).
  useEffect(() => {
    const measure = () => {
      const el = pinRef.current;
      if (!el) return;
      setPinSize({ w: el.clientWidth, h: el.clientHeight });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const p = progress;

  /* ── 1 + 2. La carte : tenue, puis réduction douce vers l'anneau ── */
  // Géométrie de l'anneau : carte 280×365, anneau RZ 300, perspective
  // 1800. La carte de face paraît 280×f (f = 1800/(1800−300) = 1,2) —
  // la carte du hero rétrécit EXACTEMENT vers cette taille apparente.
  const mT = mapRange(p, 0.15, 0.27, 0, 1); // progression de la métamorphose
  const mE = easeInOut(mT);
  const RZ = 300;
  const PERSP = 1800;
  const f = PERSP / (PERSP - RZ);
  const ringW = Math.round(280 * f);
  const ringH = Math.round(365 * f);
  const cardW = pinSize ? Math.round(lerp(pinSize.w, ringW, mE)) : null;
  const cardH = pinSize ? Math.round(lerp(pinSize.h, ringH, mE)) : null;
  // Bascule 3D au cœur de la réduction (mesurée : ~±10°), nulle aux extrémités.
  const tiltK = Math.sin(mT * Math.PI);
  const cardTransform =
    `translate(-50%,-50%)` +
    (mT <= 0
      ? ''
      : ` perspective(1300px) rotateX(${(7 * tiltK).toFixed(2)}deg) rotateY(${(-11 * tiltK).toFixed(2)}deg)`);
  // Le contenu d'ouverture se fond pendant que la carte 01 apparaît dessus.
  const openO = 1 - mapRange(p, 0.16, 0.225, 0, 1);
  const c01O = mapRange(p, 0.205, 0.26, 0, 1);
  // Métamorphose terminée : l'anneau porte la carte 01, l'original disparaît.
  const cardO = mT >= 1 ? 0 : 1 - mapRange(p, 0.262, 0.272, 0, 1);

  /* ── 3. Plan clair : fond, bandeau, anneau, pilule ──────────────── */
  const lightO = mapRange(p, 0.155, 0.26, 0, 1) * (1 - mapRange(p, 0.6, 0.68, 0, 1));
  const ringO =
    mapRange(p, 0.175, 0.265, 0, 1) * (1 - mapRange(p, 0.596, 0.664, 0, 1));
  const marqueeO =
    mapRange(p, 0.165, 0.26, 0, 1) * (1 - mapRange(p, 0.588, 0.656, 0, 1));
  const pillO =
    mapRange(p, 0.19, 0.265, 0, 1) * (1 - mapRange(p, 0.578, 0.646, 0, 1));
  // Rotation : la 01 de face au départ → la 05 de face à l'arrivée.
  const ringTurn = -288 * mapRange(p, 0.27, 0.6, 0, 1);
  // Redressement mesuré sur le template (l'anneau se pose en tournant).
  const settle = mapRange(p, 0.175, 0.30, 0, 1);
  const tiltX = 3.38 * (1 - settle);
  const tiltY = -4.65 * (1 - settle);
  const tiltZ = -2.96 * (1 - settle);
  const ringScale = 0.9 + 0.1 * settle;

  /* ── 4. Nuit + étoile qui GRANDIT, puis se concentre ─────────────── */
  const nightO = mapRange(p, 0.6, 0.68, 0, 1);
  const starGrow = mapRange(p, 0.68, 0.83, 0, 1);
  const starScale = 0.05 + 1.5 * starGrow;
  const starO = mapRange(p, 0.665, 0.71, 0, 1) * (1 - mapRange(p, 0.83, 0.885, 0, 1));
  const emberO = mapRange(p, 0.845, 0.9, 0, 1);

  /* ── 5. État final : lettres montées quand la phase s'installe ──── */
  const eIn = mapRange(p, 0.87, 0.955, 0, 1);
  const eY = 44 * (1 - eIn);
  const eBlur = 8 * (1 - eIn);
  const lettersOn = p > 0.86;

  const cardStyle = {
    transform: cardTransform,
    opacity: cardO,
    pointerEvents: mT < 0.5 ? 'auto' : 'none',
  };
  if (cardW && cardH) {
    cardStyle.width = `${cardW}px`;
    cardStyle.height = `${cardH}px`;
  }

  return (
    <section className="hero-frame" id="top" aria-label="Introduction">
      <div className="hero-scene" ref={sceneRef}>
        <div className="hero-pin" ref={pinRef}>
          {/* ── 3. Plan clair : vit SOUS la carte, puis l'anneau ─────── */}
          <div className="hero-light-stage" aria-hidden="true" style={{ opacity: lightO }}>
            <div className="hero-ticker" style={{ opacity: marqueeO }}>
              <Marquee items={MOTTOS} />
            </div>

            <div className="hero-ring-wrap" style={{ opacity: ringO }}>
              <div
                className="hero-ring"
                style={{
                  transform: `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${tiltZ.toFixed(2)}deg) scale(${ringScale.toFixed(3)})`,
                }}
              >
                <div
                  className="hero-rotor"
                  style={{ transform: `rotateY(${ringTurn.toFixed(2)}deg)` }}
                >
                  {RING_CARDS.map((card, i) => (
                    <article
                      className={`ring-card${i === 0 ? ' is-front' : ''}`}
                      key={card.num}
                      style={{
                        transform: `rotateY(${(i * 360) / RING_CARDS.length}deg) translateZ(300px)`,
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
              tabIndex={pillO > 0.6 ? 0 : -1}
              style={{ opacity: pillO, pointerEvents: pillO > 0.6 ? 'auto' : 'none' }}
            >
              Explorer les expertises <span className="arrow">→</span>
            </a>
          </div>

          {/* ── La carte visuelle : c'est ELLE qui rétrécit ──────────── */}
          <div className="hero-card" style={cardStyle}>
            {/* Fond de carte : dégradés exacts du template */}
            <div className="hero-card-bg" aria-hidden="true" />

            {/* ── 1. Composition d'ouverture ─────────────────────────── */}
            <div className="hero-content" style={{ opacity: openO, pointerEvents: openO > 0.5 ? 'auto' : 'none' }}>
              <div className="hero-top">
                <div className="hero-copy">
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

                  <p className="hero-lead">
                    Entreprises, organismes de formation &amp; établissements d’enseignement :
                    développez des compétences managériales, professionnelles et pédagogiques —
                    des formations ancrées dans les réalités du terrain, utiles et directement
                    mobilisables.
                  </p>

                  <div className="hero-actions">
                    <a className="btn btn-ghost" href="#expertises">Voir les expertises</a>
                    <a className="btn btn-solid" href="#contact">
                      Réserver un appel gratuit <span className="arrow">→</span>
                    </a>
                  </div>
                </div>

                <div className="hero-side">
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
                </div>
              </div>

              {/* Pied du hero — bande de recommandations (sans fond) à
                  gauche, « +20 ans » au centre, repères à droite. */}
              <div className="hero-foot">
                <div className="hero-trust">
                  <span className="trust-faces" aria-hidden="true">
                    {QUOTES.map((q) => (
                      <span className="trust-face" key={q.initials}>{q.initials}</span>
                    ))}
                  </span>
                  <span className="trust-text">
                    Recommandé par <b>{QUOTES.length} professionnels</b>
                  </span>
                </div>
                <p className="hero-fact-center">
                  <strong>+20 ans</strong>
                  <span>de management hôtelier</span>
                </p>
                <div className="hero-facts-right">
                  <p>
                    <strong>Depuis 2018</strong>
                    <span>formateur indépendant</span>
                  </p>
                  <p>
                    <strong>{BASE}</strong>
                    <span>interventions partout en France</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Carte 01 qui prend le relais pendant la réduction :
                même gabarit que l'anneau, contenu fondu par-dessus. */}
            <div className="hero-card-01" aria-hidden="true" style={{ opacity: c01O, transform: `scale(${f.toFixed(4)})` }}>
              <div className="ring-media">
                <img src={RING_CARDS[0].img} alt="" width={1200} height={800} loading="lazy" decoding="async" />
              </div>
              <div className="ring-body">
                <p className="ring-num">{RING_CARDS[0].num} <span>— {BRAND}</span></p>
                <h3 className="ring-name">{RING_CARDS[0].name}</h3>
                <p className="ring-meta">{RING_CARDS[0].meta}</p>
              </div>
            </div>
          </div>

          {/* ── 4. Fond de nuit : l'étoile et l'état final vivent dessus ── */}
          <div className="hero-night" aria-hidden="true" style={{ opacity: nightO }} />

          {/* Étoile blanche qui GRANDIT progressivement (croissance
              pilotée par le scroll), puis se concentre. */}
          <div
            className="hero-star"
            aria-hidden="true"
            style={{ opacity: starO, pointerEvents: 'none' }}
          >
            <StarBurst progress={1} size={520} glow={0.5} style={{ transform: `scale(${starScale.toFixed(3)})` }} />
          </div>

          {/* Petite étoile orange à halo : anneau pointillé + point en
              orbite. Elle ne repart pas — elle reste posée au centre. */}
          <div
            className="hero-star hero-star-ember"
            aria-hidden="true"
            style={{ opacity: emberO, pointerEvents: 'none' }}
          >
            <div className="hero-star-orbit">
              <span className="hero-star-dot" />
            </div>
            <StarBurst progress={1} size={112} glow={0.9} color="#ff5a1f" style={{ transform: 'none' }} />
          </div>

          {/* ── 5. État final : composition diagonale du template ────── */}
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
