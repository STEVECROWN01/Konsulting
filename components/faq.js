import { useEffect, useRef } from 'react';
import Reveal from './reveal';

/**
 * FAQ — accordéon animé.
 *
 * Le template anime l'ouverture et la fermeture de ses accordéons
 * (hauteur + fondu). Avec des <details> natifs, l'animation d'ouverture
 * est obtenue en déploiant le contenu avec une montée défloutée au
 * moment de l'ouverture, et l'icône « + » tourne en « × ».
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

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const items = Array.from(list.querySelectorAll('.faq-item'));
    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (item.open) {
          item.classList.add('is-opening');
          window.setTimeout(() => item.classList.remove('is-opening'), 500);
        }
      });
    });
    return () => {};
  }, []);

  return (
    <section className="faq" id="faq" aria-label="Questions fréquentes">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="kicker">Questions fréquentes</Reveal>
          <Reveal as="h2" className="h-lg">
            Les questions essentielles<span className="accent-dot">.</span>
          </Reveal>
        </div>
        <Reveal>
          <div className="faq-list" ref={listRef}>
            {FAQ.map((f) => (
              <details className="faq-item" key={f.q}>
                <summary className="faq-q">{f.q}</summary>
                <p className="faq-a">{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
