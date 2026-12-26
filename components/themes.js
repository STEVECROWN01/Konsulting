import Reveal from './reveal';

const THEMES = [
  'La posture professionnelle et les compétences comportementales.',
  'L’intelligence artificielle au service des pratiques professionnelles.',
  'La conception et l’animation de formations.',
  'Le management et la qualité des métiers de service.',
];

export default function Themes() {
  return (
    <section className="themes" id="publications" aria-label="Publications et réflexions">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="kicker">Prolonger la réflexion</Reveal>
          <Reveal as="h2" className="h-lg" split="words">
            Au-delà de la formation<span className="accent-dot">.</span>
          </Reveal>
          <Reveal as="p" className="lead" delay={80} style={{ marginTop: 16 }}>
            Les pratiques professionnelles évoluent. Le management, les compétences humaines,
            la pédagogie et l’intelligence artificielle soulèvent de nouvelles questions
            auxquelles il est utile de réfléchir. Je partage régulièrement des ressources,
            des réflexions et des retours d’expérience autour de ces sujets.
          </Reveal>
        </div>
        <Reveal as="p" className="kicker" delay={40} style={{ marginBottom: 12 }}>
          Quelques thèmes abordés :
        </Reveal>
        <Reveal as="ul" className="theme-list" delay={80}>
          {THEMES.map((t) => (
            <li className="theme-item" key={t}>{t}</li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
