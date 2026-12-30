import { useEffect, useRef, useState } from 'react';
import Marquee from './marquee';
import StarLogo from './star-logo';
import ArrowFillButton from './ui/arrow-fill-button';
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
 * — Retours 29/12 : pendant la réduction, la CARTE 01 de l'anneau se
 *   matérialise PAR-DESSUS la carte hero (même gabarit, même contenu) :
 *   la carte hero DEVIENT visiblement la première carte de l'anneau,
 *   puis la relève se fait à l'identique derrière elle.
 * — Puis le VRAI logo (l'étoile orange du site) GRANDIT depuis le
 *   centre ; dès qu'il atteint les bords du padding du site (les bords
 *   de la carte hero), il se transforme DIRECTEMENT en la section
 *   finale : la carte finale (même cadre, même fond) se fond par-dessus
 *   pendant que l'étoile s'estompe — PLUS AUCUN blanc plein écran, plus
 *   aucun scroll mort.
 *
 * — Retours 29/12 (5ᵉ revue) : la transformation est RALENTIE un peu
 *   (scène 620 → 700 vh, métamorphose étalée), les cartes de l'anneau
 *   sont PLUS PETITES sur un cercle PLUS GRAND, leur image COUVRE la
 *   carte entière (texte sur l'image, lisibilité réglée), la pilule
 *   « Explorer » est ORANGE au design « Arrow Fill Button », le badge
 *   « +250 personnes formées » mène aux témoignages, et l'état final
 *   lit « Développons vos compétences. »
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

/* ── L'ANNEAU DES DOMAINES — VRAI carrousel circulaire 3D comme le
   template (retour 30/12, 8ᵉ revue) ──────────────────────────────
   Vérifié EN DIRECT sur le template Varrow (varrow / jiro.build) : la
   2ᵉ section présente un CARROUSEL 3D complet, vu de face — les cartes
   s'enroulent autour d'un cylindre : celle de DEVANT est à plat,
   parfaitement lisible ; les voisines sont INCLINÉES en perspective
   (pivotement autour de l'axe vertical) et celles d'arrière montrent
   leur DOS — texte en MIROIR, estompées, plus petites. Le géant
   bandeau passe derrière, la pilule vit sous les cartes.
   Au scroll, l'anneau TOURNE PAR CRANS : chaque carte vient se poser
   BIEN DE FACE à l'avant du cercle (la dernière reste posée avant le
   fondu de transition — 7ᵉ revue). */
const RING_STEPS = 5; // 5 crans de 60° : 01 → 06

/* Perspective de la scène et rayon du cylindre (bornés pour rester à
   l'écran) : desktop — rayon généreux, les voisines s'inclinent
   franchement ; petit écran (< 900 px) — cylindre resserré, effet
   « bande de cartes » du template mobile. */
const RING_PERSP = 1800;
const ringRadius = (w) =>
  w >= 900
    ? Math.max(400, Math.min(w * 0.3, 470))
    : Math.max(140, Math.min(w * 0.34, 250));

export default function Hero() {
  const sceneRef = useRef(null);
  const cardRef = useRef(null);
  const actionsRef = useRef(null);
  const leadRef = useRef(null);
  const portraitRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  const [rest, setRest] = useState(null);
  const [leadWidth, setLeadWidth] = useState(null);
  const [portraitShift, setPortraitShift] = useState(0);
  const [ringBase, setRingBase] = useState({ w: 250, h: 325 });
  const [ringStage, setRingStage] = useState({ w: 1440, h: 900 });
  const pRef = useRef(0);
  useEffect(() => {
    pRef.current = progress;
  }, [progress]);

  /* Mesures au repos de la carte (avant réduction) — pour interpoler
     vers la taille de carte d'anneau ; largeur de la description
     calée sur CELLE DES DEUX CTA (retour 29/12) ; décalage du portrait
     vers la droite (l'espace qui le sépare du padding droit du hero
     est RÉDUIT DE MOITIÉ). */
  useEffect(() => {
    const el = cardRef.current;
    const measure = () => {
      if (el && pRef.current < 0.02) setRest({ w: el.clientWidth, h: el.clientHeight });
      // Description : EXACTEMENT la largeur occupée par l'ENSEMBLE DES
      // DEUX BOUTONS CTA (desktop uniquement — en mobile la description
      // garde son rythme). On mesure l'union RÉELLE des boutons (du bord
      // gauche du premier au bord DROIT du dernier), PAS le conteneur
      // flex — qui s'étire sur toute la colonne : la description ne
      // déborde donc JAMAIS à droite au-delà du CTA le plus à droite
      // (retour 30/12, 6ᵉ revue).
      const actions = actionsRef.current;
      if (actions && actions.offsetWidth > 0) {
        const btns = [...actions.children];
        const last = btns[btns.length - 1];
        if (last) {
          const right = last.getBoundingClientRect().right;
          const left = actions.getBoundingClientRect().left;
          const ctasW = Math.round(right - left);
          const col = leadRef.current ? leadRef.current.parentElement : null;
          const maxW = col ? col.clientWidth : Infinity;
          setLeadWidth(
            window.innerWidth > 960 ? Math.max(240, Math.min(ctasW, maxW)) : null
          );
        }
      }
      // Gabarit réel des cartes de l'anneau (suit les points de rupture)
      // — mesuré sur la relève .hero-card-01, qui porte le même cadre.
      const ringBox = document.querySelector('.hero-card-01');
      if (ringBox && ringBox.clientWidth > 0) {
        setRingBase({ w: ringBox.clientWidth, h: ringBox.clientHeight });
      }
      // Scène de l'anneau (plein écran) — pour placer l'ellipse entière.
      const ringWrap = document.querySelector('.hero-ring-wrap');
      if (ringWrap && ringWrap.clientWidth > 0) {
        setRingStage({ w: ringWrap.clientWidth, h: ringWrap.clientHeight });
      }
      // Portrait : l'espace qui le sépare du padding droit du hero est
      // RÉDUIT DE MOITIÉ — avec le centrage flex, une marge gauche
      // égale à l'espace libre le décale de la moitié de cet espace.
      const portrait = portraitRef.current;
      if (portrait) {
        const side = portrait.parentElement;
        if (side && window.innerWidth > 960) {
          const gap = Math.max(0, side.getBoundingClientRect().right - portrait.getBoundingClientRect().right);
          setPortraitShift(Math.round(gap));
        } else {
          setPortraitShift(0);
        }
      }
    };
    measure();
    const t = setTimeout(measure, 500); // après chargement des polices
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const p = progress;

  /* ── 1 + 2. La carte : tenue, puis réduction douce vers l'anneau ──
   * Géométrie de l'anneau : carte 280×365, anneau RZ 300, perspective
   * 1800. La carte de face paraît 280×f (f = 1800/(1800−300) = 1,2) —
   * la carte du hero rétrécit EXACTEMENT vers cette taille apparente.
   * Retour 28/12 (3ᵉ revue) : la transition est RALENTIE — chaque
   * phase s'étale sur nettement plus de scroll pour que la qualité de
   * la transformation soit bien visible. */
  const mT = mapRange(p, 0.01, 0.2, 0, 1); // progression de la métamorphose
  const mE = easeInOut(mT);
  /* Échelle apparente de la carte de DEVANT du cylindre : à la
     profondeur z = +R sous la perspective P, une carte de gabarit
     « ringBase » paraît ringBase × P/(P−R) — c'est exactement la
     taille vers laquelle la carte hero rétrécit (la relève .hero-card-01
     porte la même échelle : elle se fait sans saut). */
  const R = ringRadius(ringStage.w);
  const f = RING_PERSP / (RING_PERSP - R);
  const ringW = Math.round(ringBase.w * f);
  const ringH = Math.round(ringBase.h * f);
  const cardW = rest ? Math.round(lerp(rest.w, ringW, mE)) : null;
  const cardH = rest ? Math.round(lerp(rest.h, ringH, mE)) : null;
  // Bascule 3D au cœur de la réduction (mesurée : ~±10°), nulle aux extrémités.
  const tiltK = Math.sin(mT * Math.PI);
  const cardTransform =
    `translate(-50%,-50%)` +
    (mT <= 0
      ? ''
      : ` perspective(1300px) rotateX(${(7 * tiltK).toFixed(2)}deg) rotateY(${(-11 * tiltK).toFixed(2)}deg)`);
  // Le contenu d'ouverture se fond pendant que la carte 01 se
  // matérialise PAR-DESSUS la carte hero : c'est ça qui fait de la carte
  // hero la première carte de l'anneau (retour 29/12 : rétablissement
  // du gabarit « hero-card-01 » qui avait été retiré).
  const openO = 1 - mapRange(p, 0.02, 0.12, 0, 1);
  const c01O = mapRange(p, 0.11, 0.19, 0, 1);
  // Métamorphose terminée : l'anneau porte la carte 01, l'original disparaît.
  const cardO = mT >= 1 ? 0 : 1 - mapRange(p, 0.19, 0.21, 0, 1);

  /* ── 3. Plan clair PLEINE LARGEUR (derrière la carte) ──────────── */
  const lightO = mapRange(p, 0.01, 0.15, 0, 1) * (1 - mapRange(p, 0.58, 0.65, 0, 1));
  // Retour 30/12 (7ᵉ revue) : la DERNIÈRE carte se pose ENTIÈREMENT
  // de face AVANT le fondu de transition — la rotation se termine à
  // p ≈ 0,56 (la 06 est posée dès ≈ 0,53), le fondu ne démarre qu'à
  // 0,58 : son contenu se lit aussi clairement que celui des autres.
  const ringO =
    mapRange(p, 0.02, 0.16, 0, 1) * (1 - mapRange(p, 0.58, 0.65, 0, 1));
  const marqueeO =
    mapRange(p, 0.01, 0.15, 0, 1) * (1 - mapRange(p, 0.58, 0.65, 0, 1));
  const pillO =
    mapRange(p, 0.02, 0.16, 0, 1) * (1 - mapRange(p, 0.58, 0.65, 0, 1));

  /* Rotation ÉCHELONNÉE conservée : chaque cran de 60° s'accomplit sur
     les premiers 62 % de sa fenêtre puis LA CARTE SUIVANTE SE POSE de
     face et RESTE posée jusqu'au cran suivant. La fenêtre se termine à
     p 0,56 : la 06 est posée dès ≈ 0,53 et reste lisible jusqu'au
     fonde (0,58). */
  const ringRaw = mapRange(p, 0.21, 0.56, 0, 1) * RING_STEPS;
  const stepIdx = Math.min(RING_STEPS - 1, Math.floor(ringRaw));
  const stepFrac = ringRaw - stepIdx;
  const stepEase =
    stepFrac < 0.62 ? easeInOut(stepFrac / 0.62) : 1;
  const ringTurn = 60 * (stepIdx + stepEase); // degrés de tour de l'ellipse

  /* Pose de départ : l'anneau se cale pendant l'arrivée (échelle et
     léger redressement en Z, comme un cercle qu'on attrape). */
  const settle = mapRange(p, 0.02, 0.16, 0, 1);
  const tiltZ = -2.96 * (1 - settle);
  const ringScale = 0.9 + 0.1 * settle;

  /* Géométrie du CARROUSEL 3D (comme le template) : les six cartes
     s'enroulent autour d'un cylindre de rayon R, chaque cran de
     rotation amène la carte suivante À PLAT devant le lecteur —
     les voisines s'inclinent, celles de derrière montrent leur dos.
     L'extinction suit la profondeur : la carte de face reste pleine,
     les arrières s'estompent (jamais floutées — comme le template). */
  const ringCardsPose = RING_CARDS.map((_, i) => {
    const a = ((i * 360) / RING_CARDS.length - ringTurn) * (Math.PI / 180);
    const z = R * Math.cos(a); // +R devant → −R derrière
    const depth = (z + R) / (2 * R); // 0 derrière → 1 devant
    return {
      angle: (i * 360) / RING_CARDS.length - ringTurn,
      translateZ: R,
      opacity: (0.42 + 0.58 * depth).toFixed(3),
    };
  });

  /* ── 4. Le VRAI logo qui GRANDIT jusqu'aux bords du site ──────────
   * Retour 29/12 : c'est l'étoile ORANGE du site (le vrai logo, celui
   * de l'en-tête) qui grandit — plus aucune déformation blanche. Dès
   * que ses pointes atteignent les bords du padding du site (les bords
   * de la carte hero), la section finale se fond PAR-DESSUS lui : la
   * transformation est directe et subtile, SANS blanc plein écran ni
   * scroll mort. */
  const starO = mapRange(p, 0.6, 0.65, 0, 1) * (1 - mapRange(p, 0.8, 0.87, 0, 1));
  const starGrow = mapRange(p, 0.61, 0.79, 0, 1);
  // Échelle finale : les pointes de l'étoile (≈ 96 % de la boîte)
  // atteignent les bords du cadre mesuré au repos, puis le débordent
  // légèrement au moment de la transformation.
  const starMax = rest ? (Math.max(rest.w, rest.h) / 560) * 1.08 : 2.1;
  const starScale = 0.14 + starMax * easeInOut(starGrow);

  /* ── 5. État final : l'étoile se transforme EN cette section ──────
   * La carte finale (même cadre, mêmes marges, même fond que la carte
   * hero) se fond par-dessus l'étoile pendant que celle-ci s'estompe :
   * le logo devient la section. */
  const eIn = mapRange(p, 0.78, 0.9, 0, 1);
  const eY = 44 * (1 - eIn);
  const eBlur = 8 * (1 - eIn);
  const lettersOn = p > 0.78;

  const cardStyle = {
    transform: cardTransform,
    opacity: cardO,
    pointerEvents: mT < 0.5 ? 'auto' : 'none',
    // Le rayon rejoint celui de la carte d'anneau (18 px × f) au fil de
    // la réduction : la relève finale est invisible.
    borderRadius: `${lerp(28, 18 * f, mE).toFixed(1)}px`,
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

          <div
            className="hero-ring-wrap"
            style={{ opacity: ringO, perspective: `${RING_PERSP}px` }}
          >
            <div
              className="hero-ring"
              style={{
                transform: `rotateZ(${tiltZ.toFixed(2)}deg) scale(${ringScale.toFixed(3)})`,
              }}
            >
              {RING_CARDS.map((card, i) => {
                const q = ringCardsPose[i];
                return (
                  <article
                    className="ring-card"
                    key={card.num}
                    style={{
                      transform: `translate(-50%, -50%) rotateY(${q.angle.toFixed(2)}deg) translateZ(${q.translateZ}px)`,
                      opacity: q.opacity,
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
                );
              })}
            </div>
          </div>

          {/* Pilule SOUS les cartes, comme « Explore our services » —
              ORANGE, au design « Arrow Fill Button » (retour 29/12). */}
          <div
            className="hero-pill-wrap"
            style={{ opacity: pillO, pointerEvents: pillO > 0.6 ? 'auto' : 'none' }}
          >
            <ArrowFillButton
              btnText="Explorer les expertises"
              href="/expertises"
              tabIndex={pillO > 0.6 ? 0 : -1}
            />
          </div>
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

                  <p className="hero-lead" ref={leadRef} style={leadWidth ? { maxWidth: `${leadWidth}px` } : undefined}>
                    Entreprises, organismes de formation &amp; établissements d’enseignement :
                    développez des compétences managériales, professionnelles et pédagogiques —
                    des formations ancrées dans les réalités du terrain, utiles et directement
                    mobilisables.
                  </p>

                  {/* La description occupe EXACTEMENT la largeur de
                      l'ensemble des deux CTA (retour 29/12) — et jamais
                      plus que la colonne de texte : aucun débordement à
                      droite (retour 30/12, 6ᵉ revue). */}
                  <div className="hero-actions" ref={actionsRef}>
                    <a className="btn btn-ghost" href="/expertises">Voir les expertises</a>
                    {/* Retour 30/12 (8ᵉ revue) : le CTA principal du hero
                        devient une demande de devis — « Demander un devis
                        gratuit » — et ouvre LE MODAL de devis (plus de
                        réservation d'appel ici) ; couleurs conservées :
                        fond blanc, texte noir, cercle noir, flèche blanche. */}
                    <ArrowFillButton
                      btnText="Demander un devis gratuit"
                      href="/contact"
                      className="btn-hero-solid"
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
                </div>

                <div className="hero-side">
                  <figure
                    className="hero-portrait"
                    ref={portraitRef}
                    style={portraitShift ? { marginLeft: `${portraitShift}px` } : undefined}
                  >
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
                  {/* Badge épinglé au-dessus du portrait (supérieur droit) :
                      RACCOURCI (retour 29/12) — la fin à droite s'arrête
                      exactement au début du padding droit du hero. */}
                  <div className="hero-float" aria-hidden="true">
                    <b>06 domaines</b>
                    <span>Management · Hôtellerie<br />Formateurs · Soft skills<br />IA · VAE</span>
                  </div>
                </div>
              </div>

              {/* Pied du hero — pilule de recommandations (verre) à
                  gauche, repères à droite. Retour 30/12 (7ᵉ revue) : la
                  mention « +20 ans de management hôtelier » REMPLACE
                  « Depuis 2018 formateur indépendant » DANS LA COLONNE
                  DE DROITE — le bloc central disparaît, le pied ne
                  porte plus que la pilule et les deux repères. */}
              <div className="hero-foot">
                {/* Badge « +250 personnes formées » — CLICABLE : il mène
                    directement à la section Témoignages (retour 29/12). */}
                <a className="hero-trust" href="/temoignages" aria-label="+250 personnes formées — voir les témoignages">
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
                </a>
                <div className="hero-facts-right">
                  <p>
                    <strong>+20 ans</strong>
                    <span>de management hôtelier</span>
                  </p>
                  <p>
                    <strong>Côte d’Azur</strong>
                    <span>interventions partout en France</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Carte 01 qui prend le relais PAR-DESSUS la carte hero pendant
                la réduction : même gabarit que l'anneau (échelle f pour la
                taille apparente), contenu fondu par-dessus — c'est ÇA qui
                fait de la carte hero la première carte de l'anneau
                (retour 29/12 : rétablissement du gabarit retiré). */}
            <div
              className="hero-card-01"
              aria-hidden="true"
              style={{ opacity: c01O, transform: `scale(${f.toFixed(4)})` }}
            >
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

          {/* ── 4. Le VRAI logo (étoile orange du site) qui GRANDIT ──── */}
          <div
            className="hero-star"
            aria-hidden="true"
            style={{ opacity: starO, pointerEvents: 'none' }}
          >
            <div className="hero-star-scale" style={{ transform: `scale(${starScale.toFixed(3)})` }}>
              <StarLogo size={560} />
            </div>
          </div>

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
              {lettersOn && <Letters text="Développons" base={0} step={44} />}
            </p>
            <p className="hero-final-line hero-final-line2">
              {lettersOn && (
                <Letters text="vos compétences." from={[50, 70]} base={160} step={44} />
              )}
            </p>
            <div className="hero-final-side">
              <p className="hero-final-kicker">Formation &amp; accompagnement professionnel</p>
              {/* Retour 30/12 (8ᵉ revue) : même CTA que l'ouverture —
                  « Demander un devis gratuit », qui ouvre LE MODAL de
                  devis ; mêmes couleurs (fond blanc / texte noir /
                  cercle noir / flèche blanche). */}
              <ArrowFillButton
                btnText="Demander un devis gratuit"
                href="/contact"
                tabIndex={eIn > 0.6 ? 0 : -1}
                className="btn-hero-solid"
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
          </div>
        </div>
      </div>
    </section>
  );
}
