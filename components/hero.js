import { useEffect, useState } from 'react';
import Reveal from './reveal';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';

const ROT_WORDS = ['progresser', 'évoluer', 'grandir'];
const ROT_MS = 3000;

const FACTS = [
  { strong: '20+ ans', span: 'de management hôtelier' },
  { strong: 'Depuis 2018', span: 'formateur indépendant' },
  { strong: BASE, span: 'interventions partout en France' },
];

function Rotator() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % ROT_WORDS.length);
    }, ROT_MS);
    return () => clearInterval(t);
  }, []);

  const word = ROT_WORDS[idx];

  return (
    <span className="rot-slot">
      {/* mot fantôme : réserve la largeur du mot le plus long */}
      <span className="rot-ghost" aria-hidden="true">progresser.</span>
      <span className="rot-live" key={word} aria-hidden="true">{word}.</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section className="hero-frame frame" id="top" aria-label="Introduction">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal as="p" className="hero-eyebrow">
            {BRAND} · Formation &amp; accompagnement professionnel
          </Reveal>

          <h1 className="hero-title">
            Faire <Rotator />
            <br />
            les professionnels.
          </h1>

          <Reveal as="p" className="hero-lead" delay={90}>
            J’accompagne les entreprises, les organismes de formation et les
            établissements d’enseignement dans le développement des compétences
            managériales, professionnelles et pédagogiques — des formations
            ancrées dans les réalités du terrain, utiles et directement
            mobilisables.
          </Reveal>

          <Reveal className="hero-actions" delay={150}>
            <a className="btn btn-solid" href="#contact">
              Échanger sur votre projet <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost" href="#expertises">
              Découvrir les expertises
            </a>
          </Reveal>
        </div>

        <Reveal className="hero-side" delay={120}>
          <figure className="hero-portrait">
            <img
              src="/assets/images/hero-formation-atelier.webp"
              alt="Formateur animant un atelier de formation pour des professionnels dans une salle chaleureuse et lumineuse"
              width={1399}
              height={1600}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption className="hero-chip">
              <b>{FOUNDER}</b>
              <span>{ROLE} · Fondateur de {BRAND}</span>
            </figcaption>
          </figure>
          <div className="hero-float" aria-hidden="true">
            <b>5 domaines</b>
            <span>Management · Hôtellerie ·<br />Formateurs · Soft skills · IA</span>
          </div>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="hero-foot" delay={200}>
          <ul className="hero-facts">
            {FACTS.map((f) => (
              <li key={f.strong}>
                <strong>{f.strong}</strong>
                <span>{f.span}</span>
              </li>
            ))}
          </ul>
          <p className="hero-note">
            Management, hôtellerie, formation de formateurs, soft skills et
            intelligence artificielle : des formations pensées pour être
            mobilisées dès le retour au poste.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
