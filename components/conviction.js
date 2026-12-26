import Reveal from './reveal';
import ParallaxImg from './parallax-img';
import { BRAND } from '../lib/brand';

export default function Conviction() {
  return (
    <section className="section conviction" id="conviction">
      <div className="container split">
        <Reveal className="split-media" delay={60}>
          <ParallaxImg
            src="/assets/images/conviction-transmission.webp"
            alt="Formateur expliquant un point de méthode à des professionnels attentifs autour d’une table"
            width={1400}
            height={933}
          />
        </Reveal>

        <div className="split-copy">
          <Reveal as="h2" className="title" split="words">
            Une formation n’a de valeur que lorsqu’elle fait évoluer les pratiques.
          </Reveal>
          <Reveal as="p" className="lead" delay={70}>
            Former ne consiste pas simplement à transmettre des informations. C’est donner aux
            professionnels les moyens de comprendre, d’agir différemment et de progresser
            durablement dans leur environnement de travail.
          </Reveal>
          <Reveal as="p" delay={110}>
            C’est cette conviction qui guide mon approche.
          </Reveal>
          <Reveal as="p" delay={150}>
            Mon parcours m’a conduit du management hôtelier à l’enseignement, puis à la
            formation professionnelle. J’y ai développé une vision exigeante de la
            transmission : comprendre les réalités du métier, tenir compte des personnes,
            adapter les méthodes et relier les apprentissages aux situations concrètes.
          </Reveal>
          <Reveal as="p" delay={190}>
            Aujourd’hui, avec {BRAND}, je mets cette expérience au service des
            entreprises, des organismes de formation et des établissements d’enseignement.
          </Reveal>
          <Reveal className="highlight" delay={230}>
            <p>Mon objectif : transformer les compétences en capacités d’action.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
