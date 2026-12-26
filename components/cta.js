import Reveal from './reveal';
import StarBurst from './star-burst';
import { BRAND, EMAIL } from '../lib/brand';

/**
 * Contact — grand appel final du template : titre immense, pastilles
 * d'action, et une étoile signature qui veille en arrière-plan (lueur
 * chaude, rotation très lente), comme le globe du footer Varrow veille
 * sur sa section contact.
 */
export default function Cta() {
  return (
    <section className="cta frame frame--bleed" id="contact" aria-label="Contact">
      <div className="cta-star" aria-hidden="true">
        <StarBurst progress={1} size={420} glow={0.4} className="cta-star-svg" />
      </div>
      <div className="container">
        <Reveal as="h2" className="cta-title" split="words">
          Et si nous faisions progresser vos compétences ensemble ?
        </Reveal>
        <Reveal as="p" className="cta-lead" delay={70}>
          Vous avez un projet de formation, un besoin d’intervention ou une recherche de
          partenaire pédagogique ?
        </Reveal>
        <Reveal as="p" className="cta-lead" delay={110}>
          Que vous représentiez une entreprise, un organisme de formation ou un établissement
          d’enseignement, je vous propose d’échanger sur votre contexte et vos objectifs.
        </Reveal>
        <Reveal as="p" className="cta-strong" delay={150}>
          Parlons de votre besoin. Construisons une réponse adaptée.
        </Reveal>
        <Reveal className="cta-actions" delay={190}>
          <a className="btn btn-solid" href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Demande de rendez-vous — ${BRAND}`)}`}>
            Prendre rendez-vous <span className="arrow">→</span>
          </a>
          <a className="btn btn-ghost" href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Projet de formation — ${BRAND}`)}`}>
            Présenter mon projet par e-mail
          </a>
        </Reveal>
        <Reveal as="p" className="cta-note" delay={230}>
          Un premier échange pour comprendre votre besoin et envisager les possibilités de
          collaboration.
        </Reveal>
      </div>
    </section>
  );
}
