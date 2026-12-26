import Reveal from './reveal';
import ParallaxImg from './parallax-img';
import { BRAND, FOUNDER } from '../lib/brand';

const REFERENCES = [
  {
    name: 'Hospitality Middle Manager — Campus Sud des Métiers / ICS',
    desc: 'Formateur et référent pédagogique. Participation à la refonte et à la coordination de la version 2022 du programme.',
  },
  {
    name: 'École hôtelière de Nice',
    desc: 'Quatre années d’enseignement dans le secteur de l’hôtellerie.',
  },
  {
    name: 'Erasmus+ New Hera — 2023',
    desc: 'Intervention autour de l’adaptation d’une formation à distance avec l’intelligence artificielle, dans le cadre d’un projet réunissant des formateurs de plusieurs pays européens.',
  },
  {
    name: 'FORMASTERS',
    desc: 'Participation à la communauté professionnelle et animation d’ateliers autour des pratiques pédagogiques et de l’intégration de l’intelligence artificielle dans la formation.',
  },
  {
    name: 'Objectif BTS Management en Hôtellerie Restauration — Hachette Éducation, 2023',
    desc: 'Co-auteur d’un ouvrage de référence destiné aux étudiants en BTS Management en Hôtellerie Restauration.',
  },
];

export default function Apropos() {
  return (
    <>
      <section className="section apropos" id="apropos">
        <div className="container split">
          <Reveal className="split-media" delay={60}>
            <ParallaxImg
              src="/assets/images/apropos-mentorat.webp"
              alt="Mentor expérimenté en échange avec un collègue plus jeune dans un bureau chaleureux"
              width={1400}
              height={933}
            />
          </Reveal>
          <div className="split-copy">
            <Reveal as="h2" className="title" split="words">
              Du management hôtelier à la formation professionnelle : transmettre ce que
              l’expérience apprend.
            </Reveal>
            <Reveal as="p" className="lead" delay={70}>
              Je suis {FOUNDER}, formateur indépendant et fondateur de {BRAND}.
            </Reveal>
            <Reveal as="p" delay={110}>
              Mon parcours professionnel s’est d’abord construit dans l’univers de
              l’hôtellerie, où j’ai développé pendant plus de vingt ans une expérience du
              management, des équipes et des métiers de service.
            </Reveal>
            <Reveal as="p" delay={150}>
              Titulaire d’un Master en management et stratégie d’entreprise, j’ai ensuite
              consacré une partie de mon parcours à l’enseignement, notamment pendant quatre
              années à l’École hôtelière de Nice.
            </Reveal>
            <Reveal as="p" delay={190}>
              Cette expérience m’a naturellement conduit vers la formation professionnelle.
              En 2018, j’ai lancé {BRAND} afin de mettre mon expérience et mes
              compétences au service des entreprises, des organismes de formation et des
              établissements d’enseignement.
            </Reveal>
            <Reveal as="p" delay={230}>
              J’ai notamment exercé les fonctions de formateur et de référent pédagogique
              pour le programme Hospitality Middle Manager. J’ai également participé à la
              refonte et à la coordination de sa version 2022.
            </Reveal>
            <Reveal as="p" delay={270}>
              Au fil des années, mes domaines d’intervention se sont élargis : management,
              hôtellerie, formation de formateurs, soft skills et intelligence artificielle.
            </Reveal>
            <Reveal as="p" delay={310}>
              Ce qui relie ces expériences ? Une même conviction : les compétences prennent
              toute leur valeur lorsqu’elles permettent aux personnes de mieux comprendre
              leur rôle, de faire évoluer leurs pratiques et de progresser ensemble.
            </Reveal>
            <Reveal as="p" className="signature-line" delay={350}>
              Transmettre avec sens. Former avec exigence. Faire progresser avec l’humain
              au centre.
            </Reveal>
            <Reveal delay={390}>
              <a className="arrow-link" href="#references">Découvrir mon parcours</a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section-alt references" id="references">
        <div className="container">
          <div className="section-head">
            <Reveal as="h2" className="title" split="words">
              Des expériences au contact du monde professionnel et de la formation.
            </Reveal>
            <Reveal as="p" className="lead" delay={80}>
              Mon parcours s’est construit à travers des expériences de management,
              d’enseignement, de conception pédagogique et d’interventions auprès de
              différents publics.
            </Reveal>
          </div>

          <Reveal as="ul" className="ref-list">
            {REFERENCES.map((r) => (
              <li key={r.name} className="ref-item">
                <p className="ref-name">{r.name}</p>
                <p className="ref-desc">{r.desc}</p>
              </li>
            ))}
          </Reveal>

          <Reveal as="p" className="section-note">
            Les références institutionnelles et les collaborations présentées ici
            correspondent à des expériences ou contributions professionnelles documentées.
            Elles ne signifient pas nécessairement que toutes ces structures sont des clients
            directs de {BRAND}.
          </Reveal>
        </div>
      </section>
    </>
  );
}
