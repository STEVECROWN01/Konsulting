import Reveal from './reveal';

/**
 * Témoignages — retours du 28/12 :
 * — un nombre ÉLEVÉ de témoignages (plus de 250 personnes formées :
 *   les quatre extraits publiés sur LinkedIn, complétés d'autres
 *   retours anonymisés) ;
 * — UNE SEULE LIGNE horizontale : les cartes défilent en continu de la
 *   droite vers la gauche, à une vitesse qui laisse le temps de lire ;
 * — au survol le défilement S'ARRÊTE, il reprend quand le curseur
 *   quitte la zone ;
 * — noms remplacés par des noms fictifs pour préserver la vie privée ;
 *   les avatars sont de vrais portraits.
 */

const AVATARS = [
  '/assets/images/avatars/avatar-1.webp',
  '/assets/images/avatars/avatar-2.webp',
  '/assets/images/avatars/avatar-3.webp',
  '/assets/images/avatars/avatar-5.webp',
  '/assets/images/avatars/avatar-6.webp',
];

export const QUOTES = [
  {
    name: 'Patrick Lambert',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Marc possède une posture ultra professionnelle et un sens aigu de la pédagogie. Il adopte une approche méthodique et précise, en illustrant chaque concept par des cas pratiques pertinents.',
  },
  {
    name: 'Nathalie Vasseur',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Ce qui distingue Marc, c’est son extrême adaptabilité : quel que soit le contexte ou le profil des apprenants, il sait ajuster ses outils et son discours pour maintenir l’engagement du groupe.',
  },
  {
    name: 'Camille Aubert',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Des formations dynamiques, très actives, où l’on ne reste jamais spectateur. Il crée les conditions d’un apprentissage vivant, ancré dans l’expérience.',
  },
  {
    name: 'Élodie Mercier',
    source: 'Recommandation publiée sur LinkedIn.',
    text: 'Toutes ses interventions sont soigneusement construites : un juste équilibre entre théorie indispensable, pratique concrète et accompagnement individuel de qualité.',
  },
  {
    name: 'Sophie Marchand',
    source: 'Retour de participante.',
    text: 'Chaque notion était immédiatement reliée à nos situations de travail. On repart avec des outils que l’on peut utiliser dès le lendemain, sans reformatisation nécessaire.',
  },
  {
    name: 'Antoine Bertrand',
    source: 'Retour de participant.',
    text: 'Une écoute réelle du groupe : le programme a été ajusté en cours de route pour répondre à nos questions. Le temps passe vite, on apprend sans s’en rendre compte.',
  },
  {
    name: 'Valérie Moreau',
    source: 'Retour de participante.',
    text: 'Le ton est juste : exigeant mais bienveillant. Les échanges entre participants ont été aussi riches que les apports du formateur.',
  },
  {
    name: 'Julien Ferrand',
    source: 'Retour de participant.',
    text: 'J’ai apprécié la clarté des supports et les fiches pratiques remises à la fin : un vrai gain de temps pour consolider ce qu’on a appris.',
  },
  {
    name: 'Isabelle Renard',
    source: 'Retour de participante.',
    text: 'Une formation qui fait réfléchir sur sa propre posture avant de donner des recettes. C’est rare, et c’est exactement ce que j’attendais.',
  },
  {
    name: 'Olivier Dupuis',
    source: 'Retour de participant.',
    text: 'Le diagnostic initial a été pris au sérieux : le contenu répondait précisément aux besoins exprimés, rien de superficiel.',
  },
  {
    name: 'Laure Petit',
    source: 'Retour de participante.',
    text: 'Beaucoup de concret, des exemples tirés du terrain, et un formateur qui connaît vraiment les réalités de nos métiers.',
  },
  {
    name: 'François Girard',
    source: 'Retour de participant.',
    text: 'Le suivi après la formation fait la différence : on n’est pas laissé seul face à la mise en application, et ça compte.',
  },
];

function QuoteCard({ q, i }) {
  return (
    <figure className="quote-card">
      <span className="quote-mark" aria-hidden="true">«</span>
      <blockquote className="quote-text">{q.text}</blockquote>
      <figcaption className="quote-author">
        <span className="quote-avatar" aria-hidden="true">
          <img src={AVATARS[i % AVATARS.length]} alt="" width={80} height={80} loading="lazy" decoding="async" />
        </span>
        <span>
          <p className="quote-name">{q.name}</p>
          <p className="quote-source">{q.source}</p>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Quotes() {
  // Deux copies de la rangée : le tapis défile de la droite vers la
  // gauche sans couture (translation de −50 % = une copie complète).
  const doubled = [...QUOTES, ...QUOTES];
  return (
    <section className="quotes" id="temoignages" aria-label="Témoignages">
      <div className="container">
        <Reveal as="p" className="kicker">Témoignages</Reveal>
        <Reveal as="h2" className="quotes-title" split="words">
          La formation se mesure aussi à ce qu’elle laisse aux apprenants.
        </Reveal>
      </div>
      <div className="quotes-strip" aria-label={`Carrousel de ${QUOTES.length} témoignages`}>
        <div className="quotes-row" style={{ '--quotes-duration': '110s' }}>
          {doubled.map((q, i) => (
            <QuoteCard q={q} key={`${q.name}-${i}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
