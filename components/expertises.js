import Reveal from './reveal';

const PILLARS = [
  {
    num: '01',
    name: 'Management',
    img: '/assets/images/expertise-management.webp',
    alt: 'Manager chevronné animant une réunion d’équipe dans un bureau moderne aux tons chaleureux',
    width: 1200,
    height: 801,
    heading: 'Faire progresser les pratiques managériales et la dynamique des équipes.',
    body: [
      'Le management se vit au quotidien, dans les décisions, la communication, l’organisation et les relations humaines.',
      'J’accompagne le développement des compétences managériales pour aider les professionnels à mieux exercer leurs responsabilités et à faire progresser leurs pratiques.',
    ],
    who: 'Managers, responsables d’équipe, professionnels en prise de fonction et organisations souhaitant développer les compétences de leurs équipes.',
    link: 'Découvrir les formations en management',
  },
  {
    num: '02',
    name: 'Management hôtelier & hôtellerie',
    img: '/assets/images/expertise-hotellerie.webp',
    alt: 'Lobby d’hôtel élégant au bois chaud et aux détails en laiton',
    width: 1400,
    height: 933,
    heading: 'Comprendre les réalités du terrain pour élever les pratiques professionnelles.',
    body: [
      'Plus de vingt années d’expérience en management hôtelier nourrissent mon approche des métiers de l’hébergement, de la restauration et des services.',
      'Cette connaissance opérationnelle me permet de relier les apprentissages aux exigences concrètes du secteur : organisation, management des équipes, qualité de service et expérience client.',
    ],
    who: 'Professionnels de l’hôtellerie-restauration, managers, responsables opérationnels, écoles et établissements de formation spécialisés.',
    link: 'Découvrir les formations en hôtellerie',
  },
  {
    num: '03',
    name: 'Formation de formateurs',
    img: '/assets/images/expertise-formateurs.webp',
    alt: 'Formateur présentant à un petit groupe d’adultes dans une salle de formation baignée de lumière',
    width: 1200,
    height: 1800,
    heading: 'Former ceux qui transmettent à leur tour.',
    body: [
      'Concevoir une formation, préparer une séquence, animer un groupe et évaluer les acquis demandent de véritables compétences pédagogiques.',
      'J’accompagne les professionnels de la formation dans le développement de leur posture et de leurs pratiques pédagogiques, avec une attention particulière portée à la qualité de la transmission et à l’engagement des apprenants.',
    ],
    who: 'Formateurs professionnels, futurs formateurs, organismes de formation et équipes pédagogiques.',
    link: 'Découvrir les formations de formateurs',
  },
  {
    num: '04',
    name: 'Soft skills',
    img: '/assets/images/expertise-softskills.webp',
    alt: 'Deux professionnelles en conversation attentive autour d’une table, lumière naturelle chaude',
    width: 1200,
    height: 772,
    heading: 'Développer les compétences humaines qui font la différence au travail.',
    body: [
      'La qualité d’une collaboration ne dépend pas uniquement des compétences techniques. La posture professionnelle, la communication, l’écoute et les comportements ont également un impact déterminant sur les relations et le fonctionnement des équipes.',
      'Mes interventions abordent les compétences comportementales et relationnelles dans leur dimension professionnelle.',
    ],
    who: 'Collaborateurs, managers, équipes et organisations souhaitant renforcer les compétences humaines au travail.',
    link: 'Parlons de vos besoins',
  },
  {
    num: '05',
    name: 'Intelligence artificielle',
    img: '/assets/images/expertise-ia.webp',
    alt: 'Professionnel réfléchissant devant son ordinateur portable dans un bureau chaleureux',
    width: 1200,
    height: 1800,
    heading: 'Faire de l’intelligence artificielle un outil utile, maîtrisé et responsable.',
    body: [
      'L’intelligence artificielle transforme déjà les pratiques professionnelles et pédagogiques. Encore faut-il savoir l’utiliser avec méthode, discernement et responsabilité.',
      'J’accompagne les professionnels dans la découverte et l’intégration d’usages concrets de l’IA : structuration des demandes, amélioration des pratiques, conception pédagogique et compréhension des points de vigilance.',
      'L’objectif n’est pas de laisser l’outil décider à votre place, mais de vous permettre de mieux travailler avec lui.',
    ],
    who: 'Entreprises, managers, formateurs, équipes pédagogiques et professionnels souhaitant intégrer l’IA à leurs pratiques.',
    link: 'Découvrir les formations en intelligence artificielle',
  },
];

function PillarCard({ p, delay = 0 }) {
  return (
    <Reveal as="article" className="pillar-card" delay={delay}>
      <div className="pillar-media">
        <img src={p.img} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
      </div>
      <div className="pillar-body">
        <p className="pillar-kicker">{p.num} — {p.name}</p>
        <h3 className="pillar-h">{p.heading}</h3>
        {p.body.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
        <div className="pillar-who">
          <p className="who-label">Pour qui ?</p>
          <p>{p.who}</p>
        </div>
        <a className="arrow-link" href="#contact">{p.link}</a>
      </div>
    </Reveal>
  );
}

export default function Expertises() {
  const [first, ...rest] = PILLARS;
  return (
    <section className="section section-alt expertises" id="expertises">
      <div className="container">
        <div className="section-head">
          <Reveal as="h2" className="title" split="words">
            Des expertises complémentaires au service des compétences professionnelles.
          </Reveal>
          <Reveal as="p" className="lead" delay={80}>
            Chaque organisation rencontre ses propres enjeux. Mes interventions s’articulent
            autour de domaines qui répondent à des besoins concrets : mieux manager, mieux
            servir, mieux transmettre, mieux collaborer et mieux intégrer les évolutions
            professionnelles.
          </Reveal>
        </div>

        <div className="pillars">
          <PillarCard p={first} />
          <div className="pillars-grid">
            {rest.map((p, i) => (
              <PillarCard key={p.num} p={p} delay={i * 70} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
