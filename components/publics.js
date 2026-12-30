import { useRef } from 'react';
import Reveal from './reveal';
import ArrowFillButton from './ui/arrow-fill-button';
import { useSceneProgress, mapRange } from './scene';

/**
 * « Publics accompagnés » — redesign des trois cartes d'après le design
 * « Animated Scroll » (21st.dev / @minhxthanh), adapté intelligemment :
 *
 * — chaque public devient une PAGE PLEIN ÉCRAN en deux moitiés : une
 *   moitié IMAGE plein cadre et une moitié CONTENU, en alternance
 *   (image à gauche / contenu à droite, puis l'inverse) ;
 * — la section SE BLOQUE à l'écran : au scroll, les moitiés glissent
 *   verticalement en sens opposés — la moitié gauche entre par le bas,
 *   la moitié droite par le haut — exactement comme le composant de
 *   référence, mais pilotées par le scroll (scrub) pour rester
 *   cohérentes avec le reste du site ;
 * — compteur 01/03 + pastille de progression, CTA à la couleur du
 *   site ;
 * — mobile / sans JS / mouvement réduit : les trois cartes posées
 *   (grille d'origine) — l'expérience plein écran est réservée aux
 *   écrans larges.
 */

const PUBLICS = [
  {
    id: 'entreprises',
    img: '/assets/images/public-entreprise.webp',
    imgSide: 'left',
    kicker: 'Pour les entreprises',
    question: 'Vous dirigez une entreprise ?',
    /* Retour 30/12 (8ᵉ revue) : chaque description parle À SON
       public — comment ça se passe, ce que l'entreprise y gagne,
       pourquoi y venir — détaillé mais sans longueur inutile. */
    body: [
      'Vos managers gagnent en clarté, vos équipes en efficacité : chaque parcours démarre par un diagnostic réel de vos besoins — contexte, métiers, contraintes, objectifs — pour construire un programme directement branché sur vos priorités opérationnelles.',
      'Le contenu s’appuie sur des situations vécues dans votre secteur. En intra-entreprise, en présentiel ou hybride, vos collaborateurs repartent avec des outils mobilisables dès le lendemain — et un bilan mesure les progrès.',
    ],
    strong: 'Parlons de vos besoins en formation.',
    link: 'Construire votre projet de formation',
  },
  {
    id: 'organismes',
    img: '/assets/images/public-organisme.webp',
    imgSide: 'right',
    kicker: 'Pour les organismes de formation',
    question: 'Vous représentez un organisme de formation ?',
    body: [
      'Vous cherchez un formateur fiable pour honorer un marché, renforcer une thématique ou absorber un pic d’activité ? Je m’intègre à vos dispositifs : programme validé avec vous avant le démarrage, respect de vos méthodes, de votre cadre contractuel et de vos exigences de reporting.',
      'Régulièrement mobilisé en sous-traitance et en marque blanche, je m’adapte à votre identité et à vos modalités pédagogiques — présentiel, distanciel ou hybride.',
    ],
    strong: 'Vous conservez la relation avec votre client. Je contribue à la qualité de la prestation.',
    link: 'Étudier une collaboration',
  },
  {
    id: 'ecoles',
    img: '/assets/images/public-ecole.webp',
    imgSide: 'left',
    kicker: 'Pour les écoles & l’enseignement supérieur',
    question: 'Vous dirigez une école ou un établissement d’enseignement supérieur ?',
    body: [
      'Vos apprenants gagnent une vision concrète des métiers : les interventions s’appuient sur plus de vingt ans de terrain hôtelier et de management, relayés par l’expérience de l’enseignement et de la formation professionnelle.',
      'Chaque séquence est calée sur vos programmes et vos objectifs pédagogiques : cas réels, mises en situation, préparation aux titres professionnels — des étudiants mieux préparés aux attentes des recruteurs.',
    ],
    strong: null,
    link: 'Échanger sur une intervention pédagogique',
  },
];

/* Segments de transition entre pages (progression de la scène 0→1).
   Retour 30/12 (6ᵉ revue) : la CAUSE réelle du « ça s'affiche à
   moitié » répété quatre fois n'était pas le timing mais la rangée de
   grille implicite (corrigée en CSS : .pub-page { grid-template-rows:
   100% }) — les pages tiennent désormais TOUTE la hauteur de l'écran.
   Les transitions sont resserrées (0,18 chacune) pour que chaque pose
   soit franche : page 1 posée (0 → 0,10), transition, page 2 POSÉE
   LONGTEMPS (0,28 → 0,60 — plus d'un écran de scroll), transition,
   page 3 posée jusqu'au bout (0,78 → 1). */
const SEGMENTS = [
  { start: 0.1, end: 0.28 },
  { start: 0.6, end: 0.78 },
];

const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function PublicCard({ pub }) {
  return (
    <Reveal as="article" id={pub.id} className="public-card" delay={60}>
      <div className="public-media">
        <img src={pub.img} alt="" width={1200} height={800} loading="lazy" decoding="async" />
      </div>
      <div className="public-body">
        <h3 className="public-h">{pub.question}</h3>
        {pub.body.map((t, j) => (
          <p key={j}>{t}</p>
        ))}
        {pub.strong ? <p className="public-strong">{pub.strong}</p> : null}
        {/* Retour 30/12 (8ᵉ revue) : le CTA de CHAQUE public ouvre LE
            MODAL DE DEVIS — exactement comme « Demander un devis ». */}
        <a
          className="arrow-link"
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            window.dispatchEvent(new CustomEvent('open-devis'));
          }}
        >
          {pub.link}
        </a>
      </div>
    </Reveal>
  );
}

export default function Publics() {
  const sceneRef = useRef(null);
  const p = useSceneProgress(sceneRef);

  /* Décalage vertical de chaque moitié de page : 0 % = posée,
     ±100 % = hors écran. La moitié gauche entre par le BAS et sort par
     le bas, la moitié droite entre par le HAUT et sort par le haut —
     elles se croisent comme dans le composant de référence. */
  const offsets = PUBLICS.map((_, k) => {
    const inT =
      k === 0
        ? 1
        : easeInOut(mapRange(p, SEGMENTS[k - 1].start, SEGMENTS[k - 1].end, 0, 1));
    const outT =
      k === PUBLICS.length - 1
        ? 0
        : easeInOut(mapRange(p, SEGMENTS[k].start, SEGMENTS[k].end, 0, 1));
    const off = 1 - inT + outT;
    return { left: 100 * off, right: -100 * off };
  });

  const active = Math.min(
    PUBLICS.length - 1,
    p < (SEGMENTS[0].start + SEGMENTS[0].end) / 2
      ? 0
      : p < (SEGMENTS[1].start + SEGMENTS[1].end) / 2
        ? 1
        : 2
  );

  return (
    <section className="publics section-pad" id="publics" aria-label="Publics accompagnés">
      <div className="container">
        <div className="section-head publics-head">
          <Reveal as="p" className="kicker">Publics accompagnés</Reveal>
          <Reveal as="h2" className="h-lg" split="words">
            Votre métier, votre organisation, vos enjeux.<br />
            <span className="dim">Une réponse adaptée.</span>
          </Reveal>
        </div>
      </div>

      {/* ── Cartes posées : mobile, sans JS, mouvement réduit ──────── */}
      <div className="publics-static">
        <div className="container">
          <div className="public-grid">
            {PUBLICS.map((pub) => (
              <PublicCard key={pub.id} pub={pub} />
            ))}
          </div>
        </div>
      </div>

      {/* ── Animated scroll : trois pages plein écran en deux moitiés,
              alternées image / contenu, pilotées par le scroll ─────── */}
      <div className="publics-anim" aria-hidden="true">
        <div className="publics-scene" ref={sceneRef}>
          <div className="publics-stage">
            {PUBLICS.map((pub, k) => {
              const off = offsets[k];
              const imgLeft = pub.imgSide === 'left';
              return (
                <div
                  className="pub-page"
                  key={pub.id}
                  id={`publics-${pub.id}`}
                  aria-label={pub.kicker}
                  /* Retour 30/12 (8ᵉ revue) : les pages hors écran (les
                     moitiés sont translatées, mais le CONTENEUR plein
                     écran reste en place) ne doivent plus INTERCEPTER
                     les clics — le CTA de la page posée répond. */
                  style={{ pointerEvents: Math.abs(off.left) < 50 ? 'auto' : 'none' }}
                >
                  {/* Moitié image — entre par le bas, sort par le bas */}
                  <div
                    className={`pub-half pub-media-half${imgLeft ? ' is-left' : ' is-right'}`}
                    style={{
                      transform: `translateY(${(imgLeft ? off.left : off.right).toFixed(2)}%)`,
                    }}
                  >
                    <img src={pub.img} alt="" width={1200} height={800} loading="lazy" decoding="async" />
                  </div>

                  {/* Moitié contenu — entre par le haut, sort par le haut */}
                  <div
                    className={`pub-half pub-copy-half${imgLeft ? ' is-right' : ' is-left'}`}
                    style={{
                      transform: `translateY(${(imgLeft ? off.right : off.left).toFixed(2)}%)`,
                    }}
                  >
                    <div className="pub-copy">
                      <p className="pub-kicker">{pub.kicker}</p>
                      <h3 className="pub-h2">{pub.question}</h3>
                      {pub.body.map((t, j) => (
                        <p key={j} className="pub-txt">{t}</p>
                      ))}
                      {pub.strong ? <p className="pub-strong">{pub.strong}</p> : null}
                      {/* Retour 30/12 (8ᵉ revue) : le CTA de CHAQUE page
                          public ouvre LE MODAL DE DEVIS. */}
                      <ArrowFillButton
                        btnText={pub.link}
                        href="/contact"
                        tabIndex={-1}
                        className="btn-pub-cta"
                        onClick={(e) => {
                          e.preventDefault();
                          window.dispatchEvent(new CustomEvent('open-devis'));
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Compteur + progression */}
            <div className="pub-counter">
              <b>0{active + 1}</b>
              <span className="pub-counter-track" aria-hidden="true">
                {PUBLICS.map((pub, i) => (
                  <span key={pub.id} className={`pub-dot${i === active ? ' is-on' : ''}`} />
                ))}
              </span>
              <b>0{PUBLICS.length}</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
