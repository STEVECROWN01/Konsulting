import Reveal from './reveal';

const STEPS = [
  {
    num: '01',
    img: '/assets/images/methode-01-comprendre.webp',
    alt: 'Deux professionnels en discussion autour d’un carnet posé sur la table',
    title: 'Comprendre votre besoin',
    text: 'Nous échangeons sur votre organisation, votre contexte, votre public et les compétences à développer.',
  },
  {
    num: '02',
    img: '/assets/images/methode-02-definir.webp',
    alt: 'Mains prenant des notes sur un carnet à la lumière naturelle d’un bureau',
    title: 'Définir une réponse adaptée',
    text: 'Le contenu, le niveau, les méthodes et les modalités de formation sont définis selon les objectifs et le cadre de votre intervention.',
  },
  {
    num: '03',
    img: '/assets/images/methode-03-transmettre.webp',
    alt: 'Facilitateur animant un atelier, participants debout autour d’un paperboard',
    title: 'Transmettre et faire participer',
    text: 'Les apports pédagogiques sont reliés à des situations concrètes. L’échange, la réflexion et la participation occupent une place importante.',
  },
  {
    num: '04',
    img: '/assets/images/methode-04-agir.webp',
    alt: 'Équipe professionnelle en action dans un établissement hôtelier',
    title: 'Favoriser le passage à l’action',
    text: 'L’objectif est de permettre aux participants de repartir avec des repères, des méthodes et des acquis mobilisables dans leur environnement professionnel.',
  },
];

const CHECKS = [
  'Intervention auprès de vos publics.',
  'Respect du cadre et des objectifs de votre dispositif.',
  'Adaptation aux modalités pédagogiques de votre structure.',
  'Possibilité de contribuer à la conception des supports et à l’ingénierie pédagogique, selon la mission.',
];

export default function Methode() {
  return (
    <>
      <section className="section section-alt methode" id="methode">
        <div className="container">
          <div className="section-head">
            <Reveal as="h2" className="title">Du besoin réel à l’apprentissage utile.</Reveal>
            <Reveal as="p" className="lead" delay={80}>
              Une formation pertinente commence bien avant la première séance. Elle repose sur
              la compréhension du contexte, des objectifs et des personnes concernées.
            </Reveal>
          </div>

          <ol className="steps">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.num} className="step" delay={i * 80}>
                <div className="step-media">
                  <img src={s.img} alt={s.alt} width={1200} height={800} loading="lazy" decoding="async" />
                </div>
                <p className="step-num">{s.num}</p>
                <h3 className="step-h">{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal as="p" className="method-close" delay={120}>
            Une pédagogie pensée pour donner du sens aux apprentissages et rapprocher la
            formation du quotidien professionnel.
          </Reveal>
        </div>
      </section>

      <section className="section white-label" id="marque-blanche">
        <div className="container split split-reverse">
          <div className="split-copy">
            <Reveal as="h2" className="title">
              Votre partenaire pédagogique, sous votre identité.
            </Reveal>
            <Reveal as="p" className="lead" delay={70}>
              Vous êtes un organisme de formation et vous recherchez un formateur indépendant
              pour renforcer votre capacité d’intervention ?
            </Reveal>
            <Reveal as="p" delay={110}>
              Je peux intervenir en sous-traitance et, selon le cadre de la mission, en
              marque blanche.
            </Reveal>
            <Reveal as="p" delay={150}>
              Cela signifie que je peux assurer les interventions qui me sont confiées en
              adoptant l’identité de votre structure, dans le respect de vos exigences et de
              votre organisation.
            </Reveal>
            <Reveal as="p" className="strong-line" delay={190}>
              Une collaboration pensée pour être fluide, professionnelle et adaptée à vos besoins.
            </Reveal>
            <Reveal as="ul" className="check-list" delay={230}>
              {CHECKS.map((c) => (
                <li key={c}>
                  <svg className="check" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d="M2.5 8.5l3.5 3.5 7-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {c}
                </li>
              ))}
            </Reveal>
            <Reveal as="p" className="strong-line" delay={270}>
              Vous avez un besoin ponctuel ou un partenariat à construire ?
            </Reveal>
            <Reveal delay={310}>
              <a className="btn btn-solid" href="#contact">Discutons d’une collaboration</a>
            </Reveal>
          </div>
          <Reveal className="split-media" delay={60}>
            <img
              src="/assets/images/marque-blanche-partenariat.webp"
              alt="Deux professionnelles examinant ensemble des documents autour d’une table de réunion"
              width={1400}
              height={934}
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
