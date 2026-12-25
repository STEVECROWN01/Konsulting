import { useState } from 'react';
import Reveal from './reveal';

const STEPS = [
  {
    num: '01',
    img: '/assets/images/methode-01-comprendre.webp',
    alt: 'Deux professionnels en discussion autour d’un carnet posé sur la table',
    title: 'Comprendre votre besoin',
    short: 'Comprendre',
    text: 'Nous échangeons sur votre organisation, votre contexte, votre public et les compétences à développer.',
  },
  {
    num: '02',
    img: '/assets/images/methode-02-definir.webp',
    alt: 'Mains prenant des notes sur un carnet à la lumière naturelle d’un bureau',
    title: 'Définir une réponse adaptée',
    short: 'Définir',
    text: 'Le contenu, le niveau, les méthodes et les modalités de formation sont définis selon les objectifs et le cadre de votre intervention.',
  },
  {
    num: '03',
    img: '/assets/images/methode-03-transmettre.webp',
    alt: 'Facilitateur animant un atelier, participants debout autour d’un paperboard',
    title: 'Transmettre et faire participer',
    short: 'Transmettre',
    text: 'Les apports pédagogiques sont reliés à des situations concrètes. L’échange, la réflexion et la participation occupent une place importante.',
  },
  {
    num: '04',
    img: '/assets/images/methode-04-agir.webp',
    alt: 'Équipe professionnelle en action dans un établissement hôtelier',
    title: 'Favoriser le passage à l’action',
    short: 'Agir',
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
  const [step, setStep] = useState(0);
  const s = STEPS[step];

  return (
    <>
      <section className="section-pad" id="methode" aria-label="Méthode de travail" style={{ paddingBottom: 0 }}>
        <div className="container method-wrap">
          <Reveal>
            <div className="method-card">
              <div className="method-tabs" role="tablist" aria-label="Choix du point de vue">
                <button type="button" role="tab" aria-selected className="tab-pill is-on">
                  Notre méthode
                </button>
                <a className="tab-pill" href="#marque-blanche" role="tab" aria-selected={false}>
                  Marque blanche
                </a>
              </div>

              <div className="method-grid">
                <figure className="method-media">
                  <img
                    key={s.img}
                    src={s.img}
                    alt={s.alt}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="method-count">{s.num} / 04</figcaption>
                </figure>

                <div className="method-copy">
                  <p className="method-eyebrow">Étape {s.num} — {s.short}</p>
                  <h3 className="method-h">{s.title}</h3>
                  <p className="txt">{s.text}</p>

                  <div className="m-stats">
                    <div className="m-stat">
                      <b>1<sup>er</sup></b>
                      <span>échange pour cadrer votre besoin</span>
                    </div>
                    <div className="m-stat">
                      <b>100 %</b>
                      <span>de contenu pensé pour votre contexte</span>
                    </div>
                  </div>

                  <a className="btn btn-dark" href="#contact">Discutons de votre projet <span className="arrow">→</span></a>
                </div>
              </div>

              <div className="method-cols" role="tablist" aria-label="Étapes de la méthode">
                {STEPS.map((st, i) => (
                  <button
                    key={st.num}
                    type="button"
                    role="tab"
                    aria-selected={i === step}
                    className={`method-col${i === step ? ' is-on' : ' is-off'}`}
                    onClick={() => setStep(i)}
                  >
                    <small>Étape {st.num}</small>
                    <b>{st.short}</b>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad white-label" id="marque-blanche" aria-label="Marque blanche">
        <div className="container split split-reverse">
          <div className="split-copy">
            <Reveal as="h2" className="title">
              Votre partenaire pédagogique, sous votre identité.
            </Reveal>
            <Reveal as="p" className="lead" delay={70}>
              Vous êtes un organisme de formation et vous recherchez un
              formateur indépendant pour renforcer votre capacité
              d’intervention ?
            </Reveal>
            <Reveal as="p" delay={110}>
              Je peux intervenir en sous-traitance et, selon le cadre de la
              mission, en marque blanche.
            </Reveal>
            <Reveal as="p" delay={150}>
              Cela signifie que je peux assurer les interventions qui me sont
              confiées en adoptant l’identité de votre structure, dans le
              respect de vos exigences et de votre organisation.
            </Reveal>
            <Reveal as="p" className="strong-line" delay={190}>
              Une collaboration pensée pour être fluide, professionnelle et
              adaptée à vos besoins.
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
              <a className="btn btn-dark" href="#contact">Discutons d’une collaboration</a>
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
