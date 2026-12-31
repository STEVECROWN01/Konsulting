import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';
import FormationModal from './formation-modal';
import { useSceneProgress, clamp01 } from './scene';

/**
 * « Mes formations » — six domaines d'intervention, présentés comme un
 * empilement de grandes cartes (design « tilt stack scroll » fourni par
 * l'utilisateur, réimplémenté sans dépendance : le scroll pilote la
 * pile via la progression de scène).
 *
 * Retour 30/12 (7ᵉ revue) :
 * — le CTA « Découvrir cette formation » n'emmène PLUS vers la section
 *   « Parlons-en » : il ouvre un MODAL de présentation très designé de
 *   CETTE formation (design « Center Morph Modal », contenu présenté
 *   comme sur le site de référence : certification, points clés, puis
 *   durée / format / modalités et un CTA « Discutons de votre projet »
 *   qui ouvre le chat) ;
 * — les liens d'expertise du FOOTER déclenchent l'événement
 *   « open-formation-card » : la pile défile PRÉCISÉMENT jusqu'à la
 *   carte demandée, qui se retrouve DE FACE, OUVERTE.
 *
 * Retours du 28/12 (soir) :
 * — le texte qui s'affichait SOUS chaque carte vit désormais SUR la
 *   carte elle-même (description, certification, pastilles) ;
 * — chaque carte entre en glissant depuis le bas, inclinée
 *   (rotateX / rotateZ), se pose à plat, puis bascule en arrière et
 *   s'estompe quand les suivantes se posent sur elle ;
 * — compteur « 01 / 06 » + rail de progression à droite du titre ;
 * — sans JS / mouvement réduit : la pile devient une liste posée.
 */

const DOMAINS = [
  {
    num: '01',
    name: 'Management',
    cert: '+20 ans d’expérience en management',
    bullets: [
      'Maîtriser les fondamentaux du management',
      'Recruter, intégrer, évaluer et fidéliser les talents',
      'Organiser et animer une réunion',
    ],
    img: '/assets/images/expertise-management.webp',
    alt: 'Manager chevronné animant une réunion d’équipe dans un bureau moderne aux tons chaleureux',
    heading: 'Faire progresser les pratiques managériales et la dynamique des équipes.',
  },
  {
    num: '02',
    name: 'Hôtellerie',
    cert: '+20 ans d’expérience en management hôtelier',
    bullets: [
      'Maîtriser les codes du luxe',
      'Développer l’upselling et le cross-selling',
      'Manager un ou plusieurs points de vente de restauration',
    ],
    img: '/assets/images/expertise-hotellerie.webp',
    alt: 'Lobby d’hôtel élégant au bois chaud et aux détails en laiton',
    heading: 'Comprendre les réalités du terrain pour élever les pratiques professionnelles.',
  },
  {
    num: '03',
    name: 'Formation de formateurs',
    cert: 'Habilitation jury TP FPA',
    bullets: [
      'Créer une formation de A à Z avec l’intelligence artificielle',
      'Devenir formateur interne et former son équipe au quotidien',
      'Se préparer au titre professionnel de Formateur Professionnel d’Adultes',
    ],
    img: '/assets/images/expertise-formateurs.webp',
    alt: 'Formateur présentant à un petit groupe d’adultes dans une salle de formation baignée de lumière',
    heading: 'Former ceux qui transmettent à leur tour.',
  },
  {
    num: '04',
    name: 'Soft skills',
    cert: 'Certification Ennéagramme, CEE Paris',
    bullets: [
      'Mieux se connaître et mieux comprendre l’autre avec l’Ennéagramme',
      'Repérer les styles de communication avec la méthode DISC',
      'Prévenir et gérer les conflits',
    ],
    img: '/assets/images/expertise-softskills.webp',
    alt: 'Deux professionnelles en conversation attentive autour d’une table, lumière naturelle chaude',
    heading: 'Développer les compétences humaines qui font la différence au travail.',
  },
  {
    num: '05',
    name: 'Intelligence artificielle',
    cert: 'Certification de formateur IA : Teaching the AI Fluency Framework, Anthropic',
    bullets: [
      'Comprendre le fonctionnement de l’intelligence artificielle',
      'Identifier les tâches à confier à l’IA et les cas d’usage propres à chaque métier',
      'Maîtriser les méthodes de prompting',
    ],
    img: '/assets/images/expertise-ia.webp',
    alt: 'Professionnel réfléchissant devant son ordinateur portable dans un bureau chaleureux',
    heading: 'Faire de l’intelligence artificielle un outil utile, maîtrisé et responsable.',
  },
  {
    num: '06',
    name: 'Accompagnement VAE',
    cert: 'Certifié FFP® Architecture et accompagnement de parcours VAE',
    bullets: [
      'Étape 1 : entretien diagnostique et choix du diplôme',
      'Étape 2 : dossier de faisabilité',
      'Étape 3 : rédaction du dossier d’expérience',
    ],
    img: '/assets/images/methode-02-definir.webp',
    alt: 'Mains prenant des notes sur un carnet à la lumière naturelle d’un bureau',
    heading: 'Construire un parcours VAE solide, étape par étape.',
  },
];

/* ── Pose des cartes (mathématiques du design de référence) ──────────
   Une carte glisse depuis le bas en se penchant (rotateX + rotateZ),
   se pose à plat, puis bascule en arrière et rétrécit quand les
   suivantes se posent dessus. y est un pourcentage de la hauteur
   propre de la carte. */
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const pose = (p, i, tiltFactor = 1) => {
  const enter = i === 0 ? 1 : clamp(p - (i - 1), 0, 1);
  const depth = clamp(p - i, 0, 3);
  const e = easeOut(enter);
  return {
    y: (1 - e) * 130 - depth * 3.2,
    scale: (1 - depth * 0.07) * (0.9 + 0.1 * e),
    rx: (1 - e) * 22 - depth * 9,
    rz: (1 - e) * (i % 2 ? 5 : -5) * tiltFactor,
    shade: Math.min(depth, 2) * 0.34,
    opacity: depth > 2.6 ? clamp((3 - depth) / 0.4, 0, 1) : 1,
  };
};

const toTransform = (q) =>
  `translate3d(0, ${q.y.toFixed(3)}%, 0) perspective(1400px) rotateX(${q.rx.toFixed(3)}deg) rotateZ(${q.rz.toFixed(3)}deg) scale(${q.scale.toFixed(4)})`;

const pad2 = (n) => (n < 10 ? `0${n}` : `${n}`);

export default function Folio() {
  const sceneRef = useRef(null);
  const progress = useSceneProgress(sceneRef);
  /* Modal de présentation d'une formation (retour 30/12, 7ᵉ revue). */
  const [openIdx, setOpenIdx] = useState(null);

  /* Lien profond depuis le footer : la pile défile PRÉCISÉMENT
     jusqu'à la carte demandée — elle se retrouve DE FACE, OUVERTE,
     comme si on avait scrolle jusque-là. */
  useEffect(() => {
    const goto = (event) => {
      const idx = event.detail && Number(event.detail.index);
      const el = sceneRef.current;
      if (!el || !Number.isFinite(idx) || idx < 0 || idx >= DOMAINS.length) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;
      const targetProgress = idx / (DOMAINS.length - 1);
      const y = window.scrollY + rect.top + targetProgress * scrollable;
      window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: 'smooth' });
    };
    window.addEventListener('open-formation-card', goto);
    return () => window.removeEventListener('open-formation-card', goto);
  }, []);

  const n = DOMAINS.length;
  const p = clamp01(progress) * Math.max(n - 1, 0);
  const index = Math.min(n - 1, Math.round(p));
  /* Téléphones : la carte de la pile est HAUTE — l'inclinaison rotateZ de
     5° faisait sortir ses coins inférieurs de l'écran (±50 px sur une
     carte de ~600 px). L'inclinaison est réduite de moitié sur écran
     étroit, le posé reste reconnaissable. */
  const tiltFactor =
    typeof window !== 'undefined' && window.matchMedia('(max-width: 560px)').matches
      ? 0.5
      : 1;

  return (
    <section className="folio" id="expertises" aria-label="Domaines d’expertise">
      <div className="folio-track" ref={sceneRef}>
        <div className="folio-stage">
          <div className="container folio-inner">
            <header className="folio-head">
              <div>
                {/* Retour 29/12 (5ᵉ revue) : la section « Mes formations »
                    est renommée « Formations ». */}
                <Reveal as="p" className="kicker">Formations</Reveal>
                <Reveal as="h2" className="folio-title" split="words">
                  Six domaines d’intervention<span className="accent-dot">.</span>
                </Reveal>
              </div>
              <div className="folio-count" aria-hidden="true">
                <b>{pad2(index + 1)}</b> / 0{n}
                <span className="folio-rail">
                  <i style={{ transform: `scaleX(${(n > 1 ? p / (n - 1) : 1).toFixed(4)})` }} />
                </span>
              </div>
            </header>

            <div className="folio-deck">
              {DOMAINS.map((d, i) => {
                const q = pose(p, i, tiltFactor);
                return (
                  <article
                    key={d.num}
                    className="folio-tcard"
                    style={{
                      zIndex: i + 1,
                      transform: toTransform(q),
                      opacity: q.opacity,
                    }}
                    aria-roledescription="slide"
                    aria-label={`${pad2(i + 1)} sur 0${n} : ${d.name}`}
                  >
                    <img src={d.img} alt={d.alt} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
                    <div className="folio-tscrim" aria-hidden="true" />
                    <div className="folio-tbody">
                      <div className="folio-ttop">
                        <span className="folio-tnum">{pad2(i + 1)}</span>
                        <span className="folio-tkick">{d.cert}</span>
                      </div>
                      <div className="folio-tbottom">
                        <div className="folio-tcopy">
                          <h3 className="folio-tname">{d.name}</h3>
                          <p className="folio-tdesc">{d.heading}</p>
                          <ul className="folio-ttags">
                            {d.bullets.map((b) => (
                              <li key={b}>{b}</li>
                            ))}
                          </ul>
                        </div>
                        <button
                          type="button"
                          className="folio-tcta"
                          onClick={() => setOpenIdx(i)}
                        >
                          Découvrir cette formation
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="folio-tshade" style={{ opacity: q.shade.toFixed(3) }} aria-hidden="true" />
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Modal de présentation de la formation (design « Center Morph
          Modal ») — la carte clique est presentée en détail. */}
      <FormationModal
        domain={openIdx !== null ? DOMAINS[openIdx] : null}
        open={openIdx !== null}
        onClose={() => setOpenIdx(null)}
      />
    </section>
  );
}
