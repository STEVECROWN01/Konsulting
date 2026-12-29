import { useState } from 'react';
import Reveal from './reveal';

/**
 * FAQ — repensée (retour du 29/12, 5ᵉ revue) : quand une question
 * s'ouvre, une IMAGE lui répond aussi. Chaque question porte une
 * photographie libre de droit, de haute résolution, choisie pour
 * coller exactement à son sujet — l'image s'affiche en regard de la
 * liste (à droite sur desktop, au-dessus sur mobile) et se fond en
 * douceur à chaque ouverture.
 *
 * L'accordéon garde son ouverture FLUIDE (grid-template-rows 0fr→1fr)
 * et son exclusivité : une seule question ouverte à la fois.
 * Sans JavaScript, toutes les réponses restent affichées.
 */

const FAQ = [
  {
    q: 'Où intervenez-vous ?',
    a: 'Je suis basé sur la Côte d’Azur. J’interviens principalement en région PACA, mais je réalise également des missions de formation dans toute la France.',
    img: '/assets/images/faq-localisation.webp',
    alt: 'Grande carte du monde murale au-dessus d’un bureau de travail',
  },
  {
    q: 'Travaillez-vous avec les entreprises ?',
    a: 'Oui. J’accompagne les entreprises dans le développement des compétences de leurs équipes, notamment dans les domaines du management, des soft skills, de l’hôtellerie et de l’intelligence artificielle.',
    img: '/assets/images/faq-entreprises.webp',
    alt: 'Équipe en réunion de travail autour d’une table dans un bureau moderne',
  },
  {
    q: 'Travaillez-vous avec les organismes de formation ?',
    a: 'Oui. J’interviens régulièrement en sous-traitance et en marque blanche auprès d’organismes de formation et d’établissements d’enseignement.',
    img: '/assets/images/faq-organismes.webp',
    alt: 'Deux professionnelles collaborant devant un ordinateur portable',
  },
  {
    q: 'Pouvez-vous adapter une formation à nos besoins ?',
    a: 'Le contenu et les modalités d’intervention sont étudiés en fonction de votre contexte, de vos objectifs, de votre public et du cadre de la mission.',
    img: '/assets/images/faq-adaptation.webp',
    alt: 'Main plaçant une note repositionnable sur une vitre de salle de travail',
  },
  {
    q: 'Comment obtenir un programme ou une proposition ?',
    a: 'Vous pouvez me contacter en présentant votre besoin, le public concerné, le domaine de formation et vos contraintes éventuelles. Nous pourrons ensuite étudier ensemble la réponse la plus adaptée.',
    img: '/assets/images/faq-proposition.webp',
    alt: 'Espace de travail vu du dessus : ordinateur portable, carnet et calculatrice',
  },
  {
    q: 'Comment organiser un premier échange ?',
    a: 'Écrivez-moi directement par e-mail en me présentant votre besoin, votre public et vos éventuelles contraintes. Nous convenons ensuite ensemble d’un créneau pour un premier échange.',
    img: '/assets/images/faq-echange.webp',
    alt: 'Poignée de main entre deux professionnels de part et d’autre d’un bureau',
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq" id="faq" aria-label="Questions fréquentes">
      <div className="container">
        <div className="section-head">
          <Reveal as="p" className="kicker">Questions fréquentes</Reveal>
          <Reveal as="h2" className="h-lg" split="words">
            Les questions essentielles<span className="accent-dot">.</span>
          </Reveal>
        </div>

        <div className="faq-grid">
          {/* La liste des questions — accordéon fluide, une seule
              réponse ouverte à la fois (état React). */}
          <Reveal className="faq-list-wrap">
            <div className="faq-list">
              {FAQ.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={f.q}>
                    <h3 className="faq-h">
                      <button
                        type="button"
                        className="faq-q"
                        aria-expanded={isOpen ? 'true' : 'false'}
                        aria-controls={`faq-r-${i}`}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                      >
                        {f.q}
                      </button>
                    </h3>
                    <div className="faq-body" id={`faq-r-${i}`}>
                      <div className="faq-body-inner">
                        <p className="faq-a">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Le visuel : à chaque question ouverte correspond une
              photographie, en fondu enchaîné doux. */}
          <Reveal className="faq-visual" delay={90}>
            <figure className="faq-visual-frame">
              {FAQ.map((f, i) => (
                <img
                  key={f.q}
                  src={f.img}
                  alt={open === i ? f.alt : ''}
                  className={`faq-visual-img${open === i ? ' is-on' : ''}`}
                  loading="lazy"
                  decoding="async"
                />
              ))}
              <span className="faq-visual-badge" aria-hidden="true">
                <b>{open >= 0 && open < FAQ.length ? `0${open + 1}` : ''}</b> / 0{FAQ.length}
              </span>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
