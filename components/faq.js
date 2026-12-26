import { useEffect, useRef } from 'react';
import Reveal from './reveal';

/**
 * FAQ — accordéon à ouverture fluide.
 *
 * Le template anime l'ouverture et la fermeture de ses accordéons
 * (hauteur + fondu). Plutôt que des <details> natifs — dont la hauteur
 * bascule brutalement — chaque question devient un bouton et la réponse
 * vit dans un bloc dont `grid-template-rows` passe de 0fr à 1fr : la
 * hauteur s'interpole réellement du début à la fin du mouvement,
 * en courbe var(--ease). L'icône « + » tourne en « × » pendant ce temps.
 * Sans JavaScript, toutes les réponses restent affichées.
 */

const FAQ = [
  {
    q: 'Où intervenez-vous ?',
    a: 'Je suis basé sur la Côte d’Azur. J’interviens principalement en région PACA, mais je réalise également des missions de formation dans toute la France.',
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

export default function Faq() {
  const listRef = useRef(null);

  // Ouverture exclusive : refermer la question précédente lors d'une nouvelle
  // ouverture, comme le template (un seul panneau déplié à la fois).
  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const items = Array.from(list.querySelectorAll('.faq-item'));
    const handlers = [];
    items.forEach((item) => {
      const btn = item.querySelector('.faq-q');
      const onToggle = () => {
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          items.forEach((other) => {
            if (other !== item) {
              other.classList.remove('is-open');
              const b = other.querySelector('.faq-q');
              if (b) b.setAttribute('aria-expanded', 'false');
            }
          });
        }
      };
      btn.addEventListener('click', onToggle);
      handlers.push([btn, onToggle]);
    });
    return () => handlers.forEach(([b, h]) => b.removeEventListener('click', h));
  }, []);

  return (
    <section className="faq" id="faq" aria-label="Questions fréquentes">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="kicker">Questions fréquentes</Reveal>
          <Reveal as="h2" className="h-lg" split="words">
            Les questions essentielles<span className="accent-dot">.</span>
          </Reveal>
        </div>
        <Reveal>
          <div className="faq-list" ref={listRef}>
            {FAQ.map((f, i) => (
              <div className="faq-item" key={f.q}>
                <h3 className="faq-h">
                  <button type="button" className="faq-q" aria-expanded="false" aria-controls={`faq-r-${i}`}>
                    {f.q}
                  </button>
                </h3>
                <div className="faq-body" id={`faq-r-${i}`}>
                  <div className="faq-body-inner">
                    <p className="faq-a">{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
