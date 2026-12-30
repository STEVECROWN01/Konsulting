import { useRef } from 'react';
import Reveal from './reveal';
import ArrowFillButton from './ui/arrow-fill-button';

/**
 * Témoignages — retours du 28/12 (soir) :
 * — un nombre ÉLEVÉ de témoignages (plus de 250 personnes formées) ;
 * — UNE SEULE LIGNE horizontale : les cartes défilent en continu de la
 *   droite vers la gauche, à une vitesse qui laisse le temps de lire ;
 * — au survol le défilement S'ARRÊTE, il reprend quand le curseur
 *   quitte la zone ;
 * — noms fictifs pour préserver la vie privée ;
 * — SOUS CHAQUE NOM : la PROFESSION de la personne (directrice
 *   d'établissement, responsable formation… — plus aucune mention
 *   « Retour de participant » ou « publiée sur LinkedIn ») ;
 * — chaque témoignage porte sa PROPRE photo de profil : de vrais
 *   portraits (l'ancien bug de src manquant laissait voir le fond
 *   orange — corrigé).
 */

const AVATAR_DIR = '/assets/images/avatars';

export const QUOTES = [
  {
    name: 'Patrick Lambert',
    role: 'Directeur d’établissement hôtelier',
    avatar: `${AVATAR_DIR}/avatar-1.webp`,
    text: 'Marc possède une posture ultra professionnelle et un sens aigu de la pédagogie. Il adopte une approche méthodique et précise, en illustrant chaque concept par des cas pratiques pertinents.',
  },
  {
    name: 'Nathalie Vasseur',
    role: 'Responsable formation',
    avatar: `${AVATAR_DIR}/avatar-2.webp`,
    text: 'Ce qui distingue Marc, c’est son extrême adaptabilité : quel que soit le contexte ou le profil des apprenants, il sait ajuster ses outils et son discours pour maintenir l’engagement du groupe.',
  },
  {
    name: 'Camille Aubert',
    role: 'Formatrice indépendante',
    avatar: `${AVATAR_DIR}/avatar-7.webp`,
    text: 'Des formations dynamiques, très actives, où l’on ne reste jamais spectateur. Il crée les conditions d’un apprentissage vivant, ancré dans l’expérience.',
  },
  {
    name: 'Élodie Mercier',
    role: 'Responsable pédagogique',
    avatar: `${AVATAR_DIR}/avatar-8.webp`,
    text: 'Toutes ses interventions sont soigneusement construites : un juste équilibre entre théorie indispensable, pratique concrète et accompagnement individuel de qualité.',
  },
  {
    name: 'Sophie Marchand',
    role: 'Cheffe de réception',
    avatar: `${AVATAR_DIR}/avatar-9.webp`,
    text: 'Chaque notion était immédiatement reliée à nos situations de travail. On repart avec des outils que l’on peut utiliser dès le lendemain, sans reformatisation nécessaire.',
  },
  {
    name: 'Antoine Bertrand',
    role: 'Manager d’équipe',
    avatar: `${AVATAR_DIR}/avatar-3.webp`,
    text: 'Une écoute réelle du groupe : le programme a été ajusté en cours de route pour répondre à nos questions. Le temps passe vite, on apprend sans s’en rendre compte.',
  },
  {
    name: 'Valérie Moreau',
    role: 'Directrice des ressources humaines',
    avatar: `${AVATAR_DIR}/avatar-10.webp`,
    text: 'Le ton est juste : exigeant mais bienveillant. Les échanges entre participants ont été aussi riches que les apports du formateur.',
  },
  {
    name: 'Julien Ferrand',
    role: 'Gérant de restaurant',
    avatar: `${AVATAR_DIR}/avatar-5.webp`,
    text: 'J’ai apprécié la clarté des supports et les fiches pratiques remises à la fin : un vrai gain de temps pour consolider ce qu’on a appris.',
  },
  {
    name: 'Isabelle Renard',
    role: 'Consultante en formation continue',
    avatar: `${AVATAR_DIR}/avatar-11.webp`,
    text: 'Une formation qui fait réfléchir sur sa propre posture avant de donner des recettes. C’est rare, et c’est exactement ce que j’attendais.',
  },
  {
    name: 'Olivier Dupuis',
    role: 'Directeur d’exploitation',
    avatar: `${AVATAR_DIR}/avatar-6.webp`,
    text: 'Le diagnostic initial a été pris au sérieux : le contenu répondait précisément aux besoins exprimés, rien de superficiel.',
  },
  {
    name: 'Laure Petit',
    role: 'Coordonnatrice pédagogique',
    avatar: `${AVATAR_DIR}/avatar-12.webp`,
    text: 'Beaucoup de concret, des exemples tirés du terrain, et un formateur qui connaît vraiment les réalités de nos métiers.',
  },
  {
    name: 'François Girard',
    role: 'Responsable de département',
    avatar: `${AVATAR_DIR}/avatar-13.webp`,
    text: 'Le suivi après la formation fait la différence : on n’est pas laissé seul face à la mise en application, et ça compte.',
  },
];

function QuoteCard({ q }) {
  return (
    <figure className="quote-card">
      <span className="quote-mark" aria-hidden="true">«</span>
      <blockquote className="quote-text">{q.text}</blockquote>
      <figcaption className="quote-author">
        <span className="quote-avatar" aria-hidden="true">
          <img src={q.avatar} alt="" width={80} height={80} loading="lazy" decoding="async" />
        </span>
        <span>
          <p className="quote-name">{q.name}</p>
          <p className="quote-source">{q.role}</p>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Quotes() {
  // Deux copies de la rangée : le tapis défile de la droite vers la
  // gauche sans couture (translation de −50 % = une copie complète).
  // Retour 28/12 (3ᵉ revue) : la pause se fait UNIQUEMENT au survol
  // des CARTES (plus jamais à côté) — la classe .is-hovered est posée
  // par événement pointer sur les cartes elles-mêmes.
  const rowRef = useRef(null);
  const doubled = [...QUOTES, ...QUOTES];

  const syncHover = () => {
    const row = rowRef.current;
    if (!row) return;
    const hovered = row.querySelector('.quote-card:hover');
    row.classList.toggle('is-hovered', Boolean(hovered));
  };

  return (
    <section className="quotes" id="temoignages" aria-label="Témoignages">
      <div className="container">
        <Reveal as="p" className="kicker">Témoignages</Reveal>
        <Reveal as="h2" className="quotes-title" split="words">
          La formation se mesure aussi à ce qu’elle laisse aux apprenants.
        </Reveal>
      </div>
      <div
        className="quotes-strip"
        aria-label={`Carrousel de ${QUOTES.length} témoignages`}
        onPointerEnter={syncHover}
        onPointerMove={syncHover}
        onPointerLeave={() => {
          if (rowRef.current) rowRef.current.classList.remove('is-hovered');
        }}
      >
        <div className="quotes-row" ref={rowRef} style={{ '--quotes-duration': '110s' }}>
          {doubled.map((q, i) => (
            <QuoteCard q={q} key={`${q.name}-${i}`} />
          ))}
        </div>
      </div>

      {/* Retour 29/12 (5ᵉ revue) : l'espace entre les cadres défilants
          et le texte est RÉDUIT DE MOITIÉ, et « Votre équipe est la
          prochaine ? » est un texte SIMPLE (pas une taille de titre). */}
      <div className="container quotes-cta">
        <Reveal as="p" className="quotes-cta-lead">
          Votre équipe est la prochaine ?
        </Reveal>
        <Reveal className="quotes-cta-actions" delay={90}>
          {/* Retour 30/12 (8ᵉ revue) : le CTA ouvre LE MODAL DE DEVIS,
              exactement comme « Demander un devis ». */}
          <ArrowFillButton
            btnText="Démarrer votre projet de formation"
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent('open-devis'));
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
