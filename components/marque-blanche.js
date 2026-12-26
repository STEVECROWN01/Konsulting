import Reveal from './reveal';

const CHECKS = [
  'Intervention auprès de vos publics.',
  'Respect du cadre et des objectifs de votre dispositif.',
  'Adaptation aux modalités pédagogiques de votre structure.',
  'Possibilité de contribuer à la conception des supports et à l’ingénierie pédagogique, selon la mission.',
];

export default function MarqueBlanche() {
  return (
    <section className="section-pad white-label" id="marque-blanche" aria-label="Marque blanche">
      <div className="container split split-reverse">
        <div className="split-copy">
          <Reveal as="h2" className="title" split="words">Votre partenaire pédagogique, sous votre identité.</Reveal>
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
            <a className="btn btn-solid" href="#contact">Discutons d’une collaboration <span className="arrow">→</span></a>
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
  );
}
