import { useEffect, useRef, useState } from 'react';
import Reveal from './reveal';

/**
 * « Approach » — carrousel de la méthode.
 *
 * Comme sur le template : le carrousel avance seul (5,5 s par étape),
 * chaque onglet porte une barre de progression qui se remplit pendant
 * son étape, le compteur « 01 / 04 » suit, et le survol met tout en
 * pause. Le changement d'étape anime l'image (fondu + léger zoom) et
 * le texte (montée défloutée).
 */

const AUTOPLAY_MS = 5500;

const STEPS = [
  {
    num: '01',
    short: 'Comprendre',
    img: '/assets/images/methode-01-comprendre.webp',
    alt: 'Deux professionnels en discussion autour d’un carnet posé sur la table',
    h: 'Comprendre votre besoin',
    text: 'Nous échangeons sur votre organisation, votre contexte, votre public et les compétences à développer.',
    stats: [
      { b: <span key="b1">1<sup>er</sup></span>, span: 'échange pour cadrer votre besoin' },
      { b: '100 %', span: 'de contenu pensé pour votre contexte' },
    ],
  },
  {
    num: '02',
    short: 'Définir',
    img: '/assets/images/methode-02-definir.webp',
    alt: 'Mains prenant des notes sur un carnet à la lumière naturelle d’un bureau',
    h: 'Définir une réponse adaptée',
    text: 'Le contenu, le niveau, les méthodes et les modalités de formation sont définis selon les objectifs et le cadre de votre intervention.',
    stats: [
      { b: '100 %', span: 'de contenu pensé pour votre contexte' },
      { b: '0 page', span: 'de programme générique : tout est construit sur mesure' },
    ],
  },
  {
    num: '03',
    short: 'Transmettre',
    img: '/assets/images/methode-03-transmettre.webp',
    alt: 'Facilitateur animant un atelier, participants debout autour d’un paperboard',
    h: 'Transmettre et faire participer',
    text: 'Les apports pédagogiques sont reliés à des situations concrètes. L’échange, la réflexion et la participation occupent une place importante.',
    stats: [
      { b: '185', span: 'personnes formées en 2023' },
      { b: '8', span: 'organismes partenaires cette année-là' },
    ],
  },
  {
    num: '04',
    short: 'Agir',
    img: '/assets/images/methode-04-agir.webp',
    alt: 'Équipe professionnelle en action dans un établissement hôtelier',
    h: 'Favoriser le passage à l’action',
    text: 'L’objectif est de permettre aux participants de repartir avec des repères, des méthodes et des acquis mobilisables dans leur environnement professionnel.',
    stats: [
      { b: 'Dès le retour', span: 'au poste : des acquis mobilisables' },
      { b: '1 suivi', span: 'de mise en pratique proposé après la formation' },
    ],
  },
];

export default function Methode() {
  const [index, setIndex] = useState(0);
  const timer = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    timer.current = setInterval(() => setIndex((v) => (v + 1) % STEPS.length), AUTOPLAY_MS);
    return () => clearInterval(timer.current);
  }, []);

  const pause = () => clearInterval(timer.current);
  const resume = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pause();
    timer.current = setInterval(() => setIndex((v) => (v + 1) % STEPS.length), AUTOPLAY_MS);
  };

  const step = STEPS[index];

  return (
    <section className="section-pad" id="methode" aria-label="Méthode de travail" style={{ paddingBottom: 0 }}>
      <div className="container method-wrap">
        <Reveal>
          <div
            className="method-card"
            ref={cardRef}
            onMouseEnter={pause}
            onMouseLeave={resume}
            onFocus={pause}
            onBlur={resume}
          >
            <div className="method-tabs" role="tablist" aria-label="Choix du point de vue">
              <button type="button" role="tab" aria-selected="true" className="tab-pill is-on">Notre méthode</button>
              <a className="tab-pill" href="#marque-blanche" role="tab" aria-selected="false">Marque blanche</a>
            </div>

            <div className="method-grid">
              <figure className="method-media" key={`img-${step.num}`}>
                <img src={step.img} alt={step.alt} width={1200} height={800} loading="lazy" decoding="async" />
                <figcaption className="method-count">{step.num} / 04</figcaption>
              </figure>
              <div className="method-copy" key={`copy-${step.num}`}>
                <p className="method-eyebrow">Étape {step.num} — {step.short}</p>
                <h3 className="method-h">{step.h}</h3>
                <p className="txt">{step.text}</p>
                <div className="m-stats">
                  {step.stats.map((s) => (
                    <div className="m-stat" key={s.span}>
                      <b>{s.b}</b>
                      <span>{s.span}</span>
                    </div>
                  ))}
                </div>
                <a className="btn btn-solid" href="#contact">
                  Discutons de votre projet <span className="arrow">→</span>
                </a>
              </div>
            </div>

            <div className="method-cols" role="tablist" aria-label="Étapes de la méthode">
              {STEPS.map((s, i) => (
                <button
                  type="button"
                  role="tab"
                  key={s.num}
                  aria-selected={i === index}
                  className={`method-col${i === index ? ' is-on' : ' is-off'}`}
                  onClick={() => setIndex(i)}
                >
                  <small>Étape {s.num}</small>
                  <b>{s.short}</b>
                  {i === index ? (
                    <span className="method-bar" aria-hidden="true" key={`bar-${index}`}>
                      <span className="method-bar-fill" />
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
