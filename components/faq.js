import Reveal from './reveal';
import { BRAND, BASE, EMAIL } from '../lib/brand';

const FAQ = [
  {
    q: 'Où intervenez-vous ?',
    a: `Je suis basé sur la ${BASE}. J’interviens principalement en région PACA, mais je réalise également des missions de formation dans toute la France.`,
  },
  {
    q: 'Travaillez-vous avec les entreprises ?',
    a: 'Oui. J’accompagne les entreprises dans le développement des compétences de leurs équipes, notamment dans les domaines du management, des soft skills, de l’hôtellerie et de l’intelligence artificielle.',
  },
  {
    q: 'Travaillez-vous avec les organismes de formation ?',
    a: 'Oui. J’interviens régulièrement en sous-traitance et en marque blanche auprès d’organismes de formation et d’établissements d’enseignement.',
  },
  {
    q: 'Pouvez-vous adapter une formation à nos besoins ?',
    a: 'Le contenu et les modalités d’intervention sont étudiés en fonction de votre contexte, de vos objectifs, de votre public et du cadre de la mission.',
  },
  {
    q: 'Comment obtenir un programme ou une proposition ?',
    a: 'Vous pouvez me contacter en présentant votre besoin, le public concerné, le domaine de formation et vos contraintes éventuelles. Nous pourrons ensuite étudier ensemble la réponse la plus adaptée.',
  },
  {
    q: 'Comment organiser un premier échange ?',
    a: 'Écrivez-moi directement par e-mail en me présentant votre besoin, votre public et vos éventuelles contraintes. Nous convenons ensuite ensemble d’un créneau pour un premier échange.',
  },
];

export default function FaqCta() {
  return (
    <>
      <section className="faq" id="faq" aria-label="Questions fréquentes">
        <div className="container">
          <div className="section-head">
            <Reveal as="p" className="kicker">Questions fréquentes</Reveal>
            <Reveal as="h2" className="h-lg">
              Les questions essentielles<span className="accent-dot">.</span>
            </Reveal>
          </div>

          <Reveal as="div" className="faq-list">
            {FAQ.map((item) => (
              <details key={item.q} className="faq-item">
                <summary className="faq-q">{item.q}</summary>
                <p className="faq-a">{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="cta frame" id="contact" aria-label="Contact">
        <div className="container">
          <Reveal as="h2" className="cta-title">
            Et si nous faisions progresser vos compétences ensemble&nbsp;?
          </Reveal>
          <Reveal as="p" className="cta-lead" delay={70}>
            Vous avez un projet de formation, un besoin d’intervention ou une
            recherche de partenaire pédagogique ?
          </Reveal>
          <Reveal as="p" className="cta-lead" delay={110}>
            Que vous représentiez une entreprise, un organisme de formation ou
            un établissement d’enseignement, je vous propose d’échanger sur
            votre contexte et vos objectifs.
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
            Un premier échange pour comprendre votre besoin et envisager les
            possibilités de collaboration.
          </Reveal>
        </div>
      </section>
    </>
  );
}
