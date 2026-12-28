import { useEffect, useRef, useState } from 'react';
import Marquee from './marquee';
import StarBurst from './star-burst';
import { useSceneProgress, mapRange, lerp } from './scene';
import { BRAND, FOUNDER, ROLE } from '../lib/brand';

/**
 * Hero épinglé — chorégraphie mesurée sur le template Varrow.
 *
 * Architecture (retours utilisateur du 28/12) :
 * — Le plan CLAIR (bandeau géant, anneau de cartes, pilule) vit sur une
 *   couche PLEINE LARGEUR collante, DERRIÈRE la carte : plus jamais de
 *   silhouette grise en forme de carte ni de traits courbés dans les
 *   angles pendant la métamorphose.
 * — La carte hero (marges identiques sur les quatre côtés, header
 *   flottant aligné sur son bord supérieur) RÉTRÉCIT en douceur avec une
 *   bascule 3D pour DEVENIR la carte 01 de l'anneau.
 * — L'anneau porte les SIX domaines : la 01 de face au départ, la
 *   rotation mène à la 06 de face ; la pilule « Explorer » vit SOUS les
 *   cartes.
 * — Puis l'étoile blanche GRANDIT depuis le centre (croissance pilotée
 *   par le scroll) jusqu'à ce qu'on ENTRE dedans : blanc complet, qui
 *   s'estompe pour révéler la section finale « Faire grandir les
 *   professionnels ».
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
    meta: 'Ennéagramme · DISC · Conflits',
    img: '/assets/images/expertise-softskills.webp',
    alt: '',
  },
  {
    num: '05',
    name: 'Intelligence artificielle',
    meta: 'Usages · Prompting · Vigilance',
    img: '/assets/images/expertise-ia.webp',
    alt: '',
  },
  {
    num: '06',
    name: 'Accompagnement VAE',
    meta: 'Diagnostic · Faisabilité · Dossier',
    img: '/assets/images/methode-02-definir.webp',
    alt: '',
  },
];

const AVATARS = [
  '/assets/images/avatars/avatar-1.webp',
  '/assets/images/avatars/avatar-2.webp',
  '/assets/images/avatars/avatar-3.webp',
  '/assets/images/avatars/avatar-5.webp',
  '/assets/images/avatars/avatar-6.webp',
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
  const cardRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const [rest, setRest] = useState(null);
  const pRef = useRef(0);
  useEffect(() => {
    pRef.current = progress;
  }, [progress]);

  // Taille au repos de la carte (avant réduction) — mesurée quand la
  // scène est en haut, pour interpoler vers la taille de carte d'anneau.
  useEffect(() => {
    const el = cardRef.current;
    const measure = () => {
      if (el && pRef.current < 0.02) setRest({ w: el.clientWidth, h: el.clientHeight });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const p = progress;

  /* ── 1 + 2. La carte : tenue, puis réduction douce vers l'anneau ──
   * Géométrie de l'anneau : carte 280×365, anneau RZ 300, perspective
   * 1800. La carte de face paraît 280×f (f = 1800/(1800−300) = 1,2) —
   * la carte du hero rétrécit EXACTEMENT vers cette taille apparente.
   * Retour 28/12 (3ᵉ revue) : la transition est RALENTIE — chaque
   * phase s'étale sur nettement plus de scroll pour que la qualité de
   * la transformation soit bien visible. */
  const mT = mapRange(p, 0.01, 0.18, 0, 1); // progression de la métamorphose
  const mE = easeInOut(mT);
  const RZ = 300;
  const PERSP = 1800;
  const f = PERSP / (PERSP - RZ);
  const ringW = Math.round(280 * f);
  const ringH = Math.round(365 * f);
  const cardW = rest ? Math.round(lerp(rest.w, ringW, mE)) : null;
  const cardH = rest ? Math.round(lerp(rest.h, ringH, mE)) : null;
  // Bascule 3D au cœur de la réduction (mesurée : ~±10°), nulle aux extrémités.
  const tiltK = Math.sin(mT * Math.PI);
  const cardTransform =
    `translate(-50%,-50%)` +
    (mT <= 0
      ? ''
      : ` perspective(1300px) rotateX(${(7 * tiltK).toFixed(2)}deg) rotateY(${(-11 * tiltK).toFixed(2)}deg)`);
  // Le contenu d'ouverture se fond pendant que la carte 01 de l'anneau
  // apparaît au même endroit : la carte hero DEVIENT la carte 01.
  const openO = 1 - mapRange(p, 0.02, 0.11, 0, 1);
  // Métamorphose terminée : l'anneau porte la carte 01, l'original disparaît.
  const cardO = mT >= 1 ? 0 : 1 - mapRange(p, 0.172, 0.184, 0, 1);

  /* ── 3. Plan clair PLEINE LARGEUR (derrière la carte) ──────────── */
  const lightO = mapRange(p, 0.01, 0.15, 0, 1) * (1 - mapRange(p, 0.56, 0.63, 0, 1));
  const ringO =
    mapRange(p, 0.02, 0.16, 0, 1) * (1 - mapRange(p, 0.54, 0.61, 0, 1));
  const marqueeO =
    mapRange(p, 0.01, 0.15, 0, 1) * (1 - mapRange(p, 0.53, 0.6, 0, 1));
  const pillO =
    mapRange(p, 0.02, 0.16, 0, 1) * (1 - mapRange(p, 0.52, 0.59, 0, 1));
  // Rotation : la 01 de face au départ → la 06 de face à l'arrivée
  // (étalée sur ~2,3 écrans de scroll : lisible et régulière).
  const ringTurn = -300 * mapRange(p, 0.16, 0.56, 0, 1);
  // Redressement mesuré sur le template (l'anneau se pose en tournant).
  const settle = mapRange(p, 0.02, 0.16, 0, 1);
  const tiltX = 3.38 * (1 - settle);
  const tiltY = -4.65 * (1 - settle);
  const tiltZ = -2.96 * (1 - settle);
  const ringScale = 0.9 + 0.1 * settle;

  /* ── 4. Étoile qui GRANDIT jusqu'aux bords du site, puis blanc ──
   * Retour 28/12 (3ᵉ revue) : l'étoile grandit jusqu'à ATTEINDRE les
   * bords du padding/margin du site (les bords de la carte hero),
   * puis SE FAIT INFINIE — le blanc envahit l'écran — et se transforme
   * subtilement en la section suivante : le blanc et la section finale
   * se fondent l'un dans l'autre (crossfade), AUCUN scroll mort après
   * la révélation. */
  const starO = mapRange(p, 0.56, 0.61, 0, 1) * (1 - mapRange(p, 0.73, 0.79, 0, 1));
  const starGrow = mapRange(p, 0.57, 0.72, 0, 1);
  // 560 px à l'échelle 1 → ~2,2 remplit exactement la carte hero (les
  // bords du padding du site) ; le blanc prend le relais pour l'infini.
  const starScale = 0.16 + 2.0 * easeInOut(starGrow);
  // Le blanc envahit tout l'écran (on est DANS l'étoile), puis se fond
  // dans la section finale pendant qu'il s'estompe.
  const whiteO =
    mapRange(p, 0.69, 0.76, 0, 1) * (1 - mapRange(p, 0.8, 0.87, 0, 1));

  /* ── 5. État final : révélé sous le blanc, encadré comme le hero ── */
  const eIn = mapRange(p, 0.81, 0.9, 0, 1);
  const eY = 44 * (1 - eIn);
  const eBlur = 8 * (1 - eIn);
  const lettersOn = p > 0.8;

  const cardStyle = {
    transform: cardTransform,
    opacity: cardO,
    pointerEvents: mT < 0.5 ? 'auto' : 'none',
  };
  if (cardW && cardH && mT > 0) {
    cardStyle.width = `${cardW}px`;
    cardStyle.height = `${cardH}px`;
  }

  return (
    <section className="hero-frame" id="top" aria-label="Introduction">
      <div className="hero-scene" ref={sceneRef}>
        {/* ── 3. Plan clair PLEINE LARGEUR : vit DERRIÈRE la carte ── */}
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
                    className="ring-card"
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

          {/* Pilule SOUS les cartes, comme « Explore our services » */}
          <a
            className="hero-pill"
            href="#expertises"
            tabIndex={pillO > 0.6 ? 0 : -1}
            style={{ opacity: pillO, pointerEvents: pillO > 0.6 ? 'auto' : 'none' }}
          >
            Explorer les expertises <span className="arrow">→</span>
          </a>
        </div>

        {/* ── Le pin : conteneur collant transparent ───────────────── */}
        <div className="hero-pin">
          {/* ── La carte visuelle : c'est ELLE qui rétrécit ─────────── */}
          <div className="hero-card" ref={cardRef} style={cardStyle}>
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
                      numérotation des domaines du template. */}
                  <div className="hero-float" aria-hidden="true">
                    <b>06 domaines</b>
                    <span>Management · Hôtellerie · Formateurs<br />Soft skills · IA · VAE</span>
                  </div>
                </div>
              </div>

              {/* Pied du hero — pilule de recommandations (verre) à
                  gauche, « +20 ans » centré sur UNE ligne, repères à
                  droite. */}
              <div className="hero-foot">
                <div className="hero-trust">
                  <span className="trust-faces" aria-hidden="true">
                    {AVATARS.map((src) => (
                      <span className="trust-face" key={src}>
                        <img src={src} alt="" width={44} height={44} loading="lazy" decoding="async" />
                      </span>
                    ))}
                  </span>
                  <span className="trust-text">
                    <b>+250 personnes formées</b>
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
                    <strong>Côte d’Azur</strong>
                    <span>interventions partout en France</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── 4. Étoile blanche qui GRANDIT depuis le centre ─────── */}
          <div
            className="hero-star"
            aria-hidden="true"
            style={{ opacity: starO, pointerEvents: 'none' }}
          >
            <StarBurst progress={1} size={560} glow={0.55} dot={false} style={{ transform: `scale(${starScale.toFixed(3)})` }} />
          </div>

          {/* Blanc complet : on est DANS l'étoile, il s'estompe pour
              révéler la section suivante. */}
          <div className="hero-white" aria-hidden="true" style={{ opacity: whiteO }} />

          {/* ── 5. État final : composition diagonale du template ──── */}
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
