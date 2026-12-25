import Reveal from './reveal';

const PUBLICS = [
  {
    id: 'entreprises',
    img: '/assets/images/public-entreprise.webp',
    alt: 'Équipe d’entreprise en collaboration autour d’une table dans un bureau moderne',
    question: 'Vous dirigez une entreprise ?',
    body: [
      'Développez les compétences de vos collaborateurs, accompagnez vos managers et faites évoluer les pratiques au plus près de vos réalités opérationnelles.',
    ],
    strong: 'Parlons de vos besoins en formation.',
    link: 'Construire votre projet de formation',
  },
  {
    id: 'organismes',
    img: '/assets/images/public-organisme.webp',
    alt: 'Adultes en formation professionnelle écoutant un intervenant dans une salle lumineuse',
    question: 'Vous représentez un organisme de formation ?',
    body: [
      'Renforcez votre capacité à répondre aux besoins de vos clients avec un formateur indépendant expérimenté, capable de s’intégrer à vos dispositifs.',
      'J’interviens régulièrement en sous-traitance et en marque blanche, en respectant le cadre, les méthodes et l’identité de votre structure.',
    ],
    strong: 'Vous conservez la relation avec votre client. Je contribue à la qualité de la prestation qui vous est confiée.',
    link: 'Étudier une collaboration',
  },
  {
    id: 'ecoles',
    img: '/assets/images/public-ecole.webp',
    alt: 'Amphithéâtre d’école supérieure avec des étudiants attentifs',
    question: 'Vous dirigez une école ou un établissement d’enseignement supérieur ?',
    body: [
      'Apportez à vos apprenants une expérience pédagogique reliée aux réalités professionnelles.',
      'Mon expérience du secteur hôtelier, de l’enseignement et de la formation professionnelle nourrit des interventions adaptées aux enjeux de vos programmes.',
    ],
    strong: null,
    link: 'Échanger sur une intervention pédagogique',
  },
];

export default function Publics() {
  return (
    <section className="publics section-pad" id="publics" aria-label="Publics accompagnés">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="kicker">Publics accompagnés</Reveal>
          <Reveal as="h2" className="h-lg">
            Votre métier, votre organisation, vos enjeux.
            <br />
            <span className="dim">Une réponse adaptée.</span>
          </Reveal>
        </div>

        <div className="public-grid">
          {PUBLICS.map((pub, i) => (
            <Reveal as="article" key={pub.id} id={pub.id} className="public-card" delay={i * 90}>
              <div className="public-media">
                <img src={pub.img} alt={pub.alt} width={1200} height={800} loading="lazy" decoding="async" />
              </div>
              <div className="public-body">
                <h3 className="public-h">{pub.question}</h3>
                {pub.body.map((t, j) => (
                  <p key={j}>{t}</p>
                ))}
                {pub.strong ? <p className="public-strong">{pub.strong}</p> : null}
                <a className="arrow-link" href="#contact">{pub.link}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
