import { useEffect, useRef, useState } from 'react';
import { mapRange, lerp, clamp01 } from './scene';
import { BRAND, FOUNDER, ROLE } from '../lib/brand';

/**
 * « À propos » + « Parcours » — une seule scène continue (retour du
 * 29/12, 5ᵉ revue) :
 *
 * 1. la carte sort de l'ANGLE INFÉRIEUR DROIT (entrée RALENTIE DE
 *    MOITIÉ : la fenêtre d'entrée double, le déplacement est deux
 *    fois plus lent à l'écran) ;
 * 2. au blocage, la carte GRANDIT en panneau — l'image CONSERVE SES
 *    ARRONDIS des quatre coins (plus de perte des angles supérieur et
 *    inférieur gauches) ;
 * 3. le contenu se dévoile, la section RESTE BLOQUÉE un vrai moment
 *    (tout est entièrement affiché) ;
 * 4. au scroll SUIVANT, au lieu de passer à la section d'après, la
 *    section SE REREFERME comme elle était venue : le panneau se
 *    replie en carte, qui se positionne à l'intérieur et se déplace
 *    LÉGÈREMENT À GAUCHE ;
 * 5. la PHOTO de cette carte devient l'IMAGE DE DÉPART du « Parcours »
 *    (design « Product Timeline » de 21st.dev/@hyperiux, adapté sans
 *    GSAP) : la ligne horizontale se dessine depuis la carte, les
 *    jalons s'allument l'un après l'autre en alternance haut/bas
 *    pendant que la piste défile ;
 * 6. à la fin de l'affichage complet du « Parcours », le scroll
 *    suivant passe à la section suivante.
 *
 * Sans JS / mouvement réduit : le panneau posé + le parcours en
 * rangée horizontale défilante.
 */

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

/* ── Ouverture AUTOMATIQUE de la carte (retour 30/12, 8ᵉ revue) ──────
   Quand on arrive à la section « À propos » par le LIEN du footer
   (ou par son adresse directe), la carte ne doit PAS attendre le
   scroll : elle entre D'ELLE-MÊME depuis l'angle inférieur droit,
   à vitesse NORMALE, se positionne au centre, puis S'OUVRE jusqu'à
   ce que TOUT son contenu soit visible — sans aucun geste de
   l'utilisateur. Dès que l'utilisateur scrolle (molette, doigt,
   clavier), la main lui est rendue : la position de scroll est
   ALIGNÉE sur l'état visuel atteint, puis le pilotage par scroll
   reprend exactement où la carte en était — aucun saut. */
const AUTO = {
  entryDur: 1.35, // entrée depuis l'angle inférieur droit → centre
  openPin: 0.42, // progression d'ouverture : panneau ouvert, contenu ENTIER visible
  openDur: 1.55, // croissance du panneau + révélation du contenu
};

const STATS = [
  { strong: '+20 ans', span: 'de management hôtelier' },
  { strong: 'Depuis 2018', span: 'formateur indépendant' },
  { strong: 'Côte d’Azur', span: 'interventions partout en France' },
];

/* Le parcours — jalons du design « Product Timeline ». Retour 30/12
   (6ᵉ revue) : la CARTE PHOTO rejoint la piste — c'est elle LE
   PREMIER JALON du parcours. Elle se réduit à la taille d'un jalon,
   se pose SUR la ligne (son centre rejoint le trait) puis CIRCULE
   AVEC la piste, de la droite vers la gauche, au fil du scroll. */
const MILESTONES = [
  {
    time: '20+ ans',
    title: 'Management hôtelier',
    body: 'Une expérience construite dans les équipes, les métiers de service et l’exigence du terrain.',
    side: 'top',
  },
  {
    time: '4 ans',
    title: 'École hôtelière de Nice',
    body: 'L’enseignement, la pédagogie et la transmission auprès des apprenants.',
    side: 'bottom',
  },
  {
    time: '2018',
    title: `Création de ${BRAND}`,
    body: 'Le lancement de l’activité indépendante de formation professionnelle.',
    side: 'top',
  },
  {
    time: '2022',
    title: 'Hospitality Middle Manager',
    body: 'Formateur et référent pédagogique du programme — refonte et coordination de la version 2022.',
    side: 'bottom',
  },
  {
    time: 'Aujourd’hui',
    title: 'Six domaines d’intervention',
    body: 'Management, hôtellerie, formation de formateurs, soft skills, intelligence artificielle et accompagnement VAE.',
    side: 'top',
  },
];

/* Position de chaque jalon sur la piste (px).
   Retour 30/12 : la carte photo occupe LE PREMIER EMPLACEMENT de la
   piste (centre ≈ 170), les jalons suivent après elle. */
const CARD_TRACK_X = 170; // centre de la carte sur la piste
const MS_CARD_W = 250; // taille « jalon » de la carte photo
const MS_CARD_H = 322;
const ITEM_GAP = 320;
const ITEM_X = MILESTONES.map((_, i) => 520 + i * ITEM_GAP);
const TRACK_PAD = 240; // marge droite de la piste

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
      Je suis {FOUNDER}, formateur indépendant et fondateur de {BRAND}. Titulaire
      d’un Master en management et stratégie d’entreprise, j’ai d’abord exercé dans
      l’hôtellerie, puis à l’École hôtelière de Nice, avant de créer {BRAND} en 2018.
      <br />
      <br />
      J’ai notamment été formateur et référent pédagogique du programme Hospitality
      Middle Manager, dont j’ai participé à la refonte et à la coordination de la
      version 2022.
    </>
  );
}

/* Le panneau (titre + description + repères) — partagé entre la
   carte animée et le repli posé. */
function Panel({ label, labelStyle, headStyle, bodyStyle, statsStyle }) {
  return (
    <>
      <div className="about-copy">
        <p className="about-label about-label-in" style={labelStyle}>
          {label}
        </p>
        <h2 className="about-title" style={headStyle}>
          Vingt ans d’expérience, du terrain hôtelier à la formation professionnelle.
        </h2>
        <p className="about-body" style={bodyStyle}>
          <Body />
        </p>
      </div>
      <Stats style={statsStyle} />
    </>
  );
}

export default function About() {
  const sceneRef = useRef(null);
  /* entry : la carte entre depuis l'angle inférieur droit — la fenêtre
     est DOUBLÉE (vh/2 → vh) : le déplacement est DEUX FOIS PLUS LENT
     (retour 29/12 : « réduis la vitesse de moitié »).
     pin : progression de la scène épinglée (blocage). */
  const [phase, setPhase] = useState({ entry: 0, pin: 0, stageTop: 0 });

  /* Ouverture automatique (8ᵉ revue) : « play » = l'animation
     s'exécute, « hold » = l'état final est maintenu tant que
     l'utilisateur ne scrolle pas, « off » = pilotage par le scroll. */
  const [auto, setAuto] = useState({ mode: 'off', e: 0 });
  const autoRef = useRef(auto);
  useEffect(() => {
    autoRef.current = auto;
  }, [auto]);

  useEffect(() => {
    let raf = 0;
    let t0 = 0;

    const autoPinOf = (e) =>
      e > AUTO.entryDur
        ? easeInOut(Math.min(1, Math.max(0, (e - AUTO.entryDur) / AUTO.openDur))) * AUTO.openPin
        : 0;

    const loop = (now) => {
      const e = (now - t0) / 1000;
      if (e >= AUTO.entryDur + AUTO.openDur) {
        setAuto({ mode: 'hold', e: AUTO.entryDur + AUTO.openDur });
        return;
      }
      setAuto({ mode: 'play', e });
      raf = requestAnimationFrame(loop);
    };

    const play = () => {
      if (autoRef.current.mode === 'play') return; // déjà en cours
      cancelAnimationFrame(raf);
      t0 = performance.now();
      raf = requestAnimationFrame(loop);
    };

    /* L'utilisateur reprend la main : on aligne la position de scroll
       sur l'état visuel atteint (aucun saut), puis le scroll pilote. */
    const handOver = () => {
      const st = autoRef.current;
      if (st.mode === 'off') return;
      cancelAnimationFrame(raf);
      const curPin = st.mode === 'hold' ? AUTO.openPin : autoPinOf(st.e);
      const el = sceneRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const scrollable = rect.height - window.innerHeight;
        if (scrollable > 0) {
          window.scrollTo(0, window.scrollY + rect.top + curPin * scrollable);
        }
      }
      setAuto({ mode: 'off', e: 0 });
    };

    window.addEventListener('open-about', play);
    window.addEventListener('wheel', handOver, { passive: true });
    window.addEventListener('touchstart', handOver, { passive: true });
    window.addEventListener('keydown', handOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('open-about', play);
      window.removeEventListener('wheel', handOver);
      window.removeEventListener('touchstart', handOver);
      window.removeEventListener('keydown', handOver);
    };
  }, []);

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
      /* Entrée : la carte n'entre QUE quand la section est AFFICHÉE À
         MOITIÉ (retour 30/12, 6ᵉ revue — rétablissement du comportement
         antérieur) : la fenêtre d'entrée démarre donc à rect.top = vh/2.
         Retour 30/12 (7ᵉ revue) : la vitesse d'entrée est RÉDUITE DE
         MOITIÉ — la fenêtre est DOUBLÉE (de vh/2 de scroll à vh COMPLET) :
         le même déplacement s'étale sur deux fois plus de défilement. */
      const entry = clamp01((vh * 0.5 - rect.top) / vh);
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

  // Mesures du cadre pour placer la carte.
  const [stage, setStage] = useState({ w: 1280, h: 800 });
  const [card0, setCard0] = useState({ w: 360, h: 462 });
  /* Panneau étroit (téléphones) : le partage 62/38 blanc + photo se fait
     en COLONNE (photo dessus, texte dessous) — sur 360 px de large, la
     partie blanche ne faisait que ~180 px (une à deux mots par ligne). */
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 560px)');
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    const measure = () => {
      const el = sceneRef.current;
      if (!el) return;
      const stageEl = el.querySelector('.about-stage');
      if (!stageEl) return;
      const w = Math.min(380, Math.round(window.innerWidth * 0.58));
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

  /* Ouverture AUTOMATIQUE (8ᵉ revue) : pendant « play »/« hold », la
     progression vient de l'animation — pas du scroll. stageTop reste
     TOUJOURS celui du scroll (il place la carte dans le repère réel
     de la scène pendant le défilement d'arrivée). */
  const autoEntry =
    auto.mode === 'play' ? Math.min(1, Math.max(0, auto.e / AUTO.entryDur)) : null;
  const autoPin =
    auto.mode === 'play'
      ? auto.e > AUTO.entryDur
        ? easeInOut(Math.min(1, Math.max(0, (auto.e - AUTO.entryDur) / AUTO.openDur))) * AUTO.openPin
        : 0
      : null;
  const effEntry =
    auto.mode === 'hold' ? 1 : autoEntry !== null ? autoEntry : phase.entry;
  const effPin =
    auto.mode === 'hold' ? AUTO.openPin : autoPin !== null ? autoPin : phase.pin;

  /* ── 1. L'entrée : la carte sort de l'ANGLE INFÉRIEUR DROIT et
     glisse en diagonale jusqu'au centre — DEUX FOIS PLUS LENTEMENT. */
  const enterE = easeInOut(effEntry);
  const startVX = stage.w + card0.w * 0.28;
  const startVY = stage.h + card0.h * 0.28;
  const cardVX = lerp(startVX, stage.w / 2, enterE);
  const cardVY = lerp(startVY, stage.h / 2, enterE);
  const cardX0 = cardVX;
  const cardY0 = cardVY - phase.stageTop;
  const cardRot = lerp(-9, 0, enterE);

  /* ── 2. La croissance (une fois la section bloquée) : la carte
     devient le panneau pleine. */
  const growP = easeInOut(mapRange(effPin, 0.04, 0.26, 0, 1));
  const fullW = stage.w - 2 * Math.max(24, mR - 24);
  const fullH = stage.h - 2 * Math.max(24, mB - 24);

  /* ── 3. Le contenu se révèle, puis la section RESTE BLOQUÉE (tout
     est entièrement affiché — un vrai moment de pose). */
  const labelO = mapRange(effPin, 0.27, 0.34, 0, 1);
  const headO = mapRange(effPin, 0.29, 0.36, 0, 1);
  const bodyO = mapRange(effPin, 0.32, 0.39, 0, 1);
  const statsO = mapRange(effPin, 0.35, 0.42, 0, 1);

  /* ── 5. LE PARCOURS : la carte photo DEVIENT LE PREMIER JALON de la
     piste (retour 30/12, 6ᵉ revue). Elle se réduit de la taille repliée
     à la taille d'un jalon pendant que la piste apparaît, se pose SUR
     la ligne (son centre rejoint le trait horizontal), puis — dès que
     la piste se met à défiler de la droite vers la gauche — ELLE
     CIRCULE AVEC ELLE : plus aucune carte fixe, elle part avec le
     graphique, comme le départ du parcours qu'elle incarne. */
  const tlIn = mapRange(effPin, 0.64, 0.73, 0, 1);
  const tlInE = easeInOut(tlIn);
  const slideP = easeInOut(mapRange(effPin, 0.73, 0.985, 0, 1));
  /* La piste défile ; le DERNIER jalon doit finir visible à droite.
     Sur cadre étroit (< 540 px), la formule « trackW − (stage.w − 60) »
     poussait le dernier jalon HORS ÉCRAN à gauche : on plafonne
     également le glissement pour que ce jalon s'arrête vers le quart
     gauche du cadre — sur desktop, le plafond ne mord jamais (valeur
     d'origine conservée). */
  const trackW = ITEM_X[ITEM_X.length - 1] + 240 + TRACK_PAD;
  const maxSlide = Math.max(
    0,
    Math.min(trackW - (stage.w - 60), ITEM_X[ITEM_X.length - 1] - stage.w * 0.1)
  );
  const slideX = slideP * maxSlide;
  /* La carte vit DANS le repère de la piste : son centre suit la
     même translation que les jalons. */
  const cardTrackX = CARD_TRACK_X - slideX;

  /* ── 4. LE REPLIER : au scroll suivant, au lieu de passer à la
     section suivante, la section SE REREFERME comme elle était venue.
     Le panneau se replie en carte, qui se positionne à l'intérieur et
     se déplace LÉGÈREMENT À GAUCHE — puis rejoint la piste (phase 5). */
  const foldP = easeInOut(mapRange(effPin, 0.5, 0.64, 0, 1));
  const foldW = lerp(fullW, card0.w, foldP);
  const foldH = lerp(fullH, card0.h, foldP);
  /* Taille : croissance → repli → TAILLE JALON sur la piste. */
  const cardW = lerp(
    lerp(lerp(card0.w, fullW, growP), foldW, foldP),
    MS_CARD_W,
    tlInE
  );
  const cardH = lerp(
    lerp(lerp(card0.h, fullH, growP), foldH, foldP),
    MS_CARD_H,
    tlInE
  );
  /* Position : centre pendant l'entrée et la croissance, glisse à
     gauche au repli (x = 30 % du cadre), puis VERROUILLE sur la
     position du premier jalon — et suit la piste quand elle défile. */
  const centerX = stage.w / 2;
  const leftX = Math.max(card0.w / 2 + 8, stage.w * 0.3);
  const foldX = lerp(centerX, leftX, foldP);
  const cardX = lerp(lerp(cardX0, foldX, foldP), cardTrackX, tlInE);
  const cardY = cardY0;
  const whiteW = lerp(0, 62, growP) * (1 - foldP); // portion grise à gauche
  const photoW = 100 - whiteW;
  /* Étroit : les mêmes proportions pilotent des HAUTEURS (photo dessus,
     texte dessous) au lieu des largeurs — la carte repliée reste
     entièrement la photo, le panneau ouvert devient une colonne.
     Sur téléphone le texte est long : la part ouverte du panneau passe
     de 62 % à 76 % pour qu'il tienne dans la hauteur. */
  const narrowSplit = narrow ? 76 : 62;
  const whiteH = lerp(0, narrowSplit, growP) * (1 - foldP);
  const whiteStyle = narrow
    ? { width: '100%', height: `${whiteH.toFixed(2)}%` }
    : { width: `${whiteW.toFixed(2)}%` };
  const photoStyle = narrow
    ? { width: '100%', height: `${(100 - whiteH).toFixed(2)}%` }
    : { width: `${photoW.toFixed(2)}%` };
  /* Le contenu s'estompe pendant le repli. */
  const outO = 1 - mapRange(phase.pin, 0.5, 0.58, 0, 1);

  /* Un jalon s'allume quand il a rejoint le cœur de la vue (et le
     reste). */
  const lit = MILESTONES.map((_, i) => {
    const mx = ITEM_X[i] - slideX;
    return mx < stage.w * 0.68 ? 1 : 0;
  });

  const cardStyle = {
    left: `${cardX.toFixed(1)}px`,
    top: `${cardY.toFixed(1)}px`,
    width: `${cardW.toFixed(0)}px`,
    height: `${cardH.toFixed(0)}px`,
    transform: `translate(-50%, -50%) rotate(${lerp(cardRot, 0, foldP).toFixed(2)}deg)`,
  };

  return (
    <section className="about" id="apropos" aria-label="À propos">
      {/* ── Panneau posé (sans JS / mouvement réduit) ───────────────── */}
      <div className="about-static">
        <p className="about-label">À propos de {FOUNDER}</p>
        <div className="about-card is-settled">
          <div className="about-white" style={{ width: '62%' }}>
            <Panel
              label={`À propos de ${FOUNDER}`}
              labelStyle={{ opacity: 1 }}
              headStyle={{ opacity: 1 }}
              bodyStyle={{ opacity: 1 }}
              statsStyle={{ opacity: 1 }}
            />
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
        {/* Le parcours posé (repli sans JS / mouvement réduit) */}
        <div className="about-tl-static" aria-label="Parcours">
          <p className="kicker about-tl-kicker">Parcours</p>
          <ul>
            {MILESTONES.map((m) => (
              <li key={m.time}>
                <b>{m.time}</b>
                <strong>{m.title}</strong>
                <span>{m.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Scène animée (JS actif) ──────────────────────────────────── */}
      <div className="about-anim">
        <div className="about-scene" ref={sceneRef} data-scene="parcours">
          <div className="about-stage">
            {/* Le nom de la section suivante — « Parcours » — apparaît
                au moment du repli. (Retour 30/12 : plus de mention
                « 20+ ans — aujourd’hui » — supprimée.) */}
            <div className="about-tl-name" aria-hidden="true" style={{ opacity: tlIn }}>
              <p className="kicker">Parcours</p>
            </div>

            <div className={`about-card${narrow ? ' is-narrow' : ''}`} style={cardStyle}>
              <div className="about-white" style={whiteStyle}>
                <Panel
                  label={`À propos de ${FOUNDER}`}
                  labelStyle={{ opacity: labelO * outO, transform: `translateY(${(1 - labelO) * 8}px)` }}
                  headStyle={{ opacity: headO * outO }}
                  bodyStyle={{ opacity: bodyO * outO }}
                  statsStyle={{ opacity: statsO * outO }}
                />
              </div>

              <figure className="about-photo" style={photoStyle}>
                <img src="/assets/images/apropos-mentorat.webp" alt="" loading="lazy" decoding="async" />
                <figcaption className="about-pill" style={{ opacity: outO }}>
                  {FOUNDER} · {ROLE}
                </figcaption>
              </figure>
            </div>

            {/* ── Le « Parcours » (design Product Timeline, adapté) ──
                La carte photo est LE PREMIER JALON : elle se pose sur
                la ligne à l'emplacement de départ, puis circule AVEC la
                piste de la droite vers la gauche (elle suit la même
                translation que les jalons). La ligne part du bord
                droit de la carte. */}
            <div
              className="about-tl"
              id="parcours"
              data-scene-progress="0.79"
              aria-hidden={tlIn < 0.5 ? 'true' : undefined}
              style={{ opacity: tlIn }}
            >
              <div className="about-tl-line">
                <span
                  className="about-tl-fill"
                  style={{ transform: `scaleX(${Math.min(1, tlIn * 0.12 + slideP * 0.88).toFixed(3)})` }}
                />
              </div>
              <div
                className="about-tl-track"
                style={{ transform: `translate3d(${-slideX.toFixed(1)}px, 0, 0)` }}
              >
                {MILESTONES.map((m, i) => (
                  <div
                    key={m.time}
                    className={`about-tl-item is-${m.side}${lit[i] ? ' is-lit' : ''}`}
                    style={{ left: `${ITEM_X[i]}px` }}
                  >
                    <span className="about-tl-dot" aria-hidden="true" />
                    <span className="about-tl-stem" aria-hidden="true" />
                    <div className="about-tl-copy">
                      <p className="about-tl-time">{m.time}</p>
                      <p className="about-tl-title">{m.title}</p>
                      <p className="about-tl-body">{m.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
