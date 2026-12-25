import Reveal from './reveal';
import { BRAND } from '../lib/brand';

const SLABS = [
  { num: '01', label: 'Comprendre', text: 'les réalités du métier' },
  { num: '02', label: 'Adapter', text: 'les méthodes aux personnes' },
  { num: '03', label: 'Transmettre', text: 'pour faire évoluer les pratiques' },
];

export default function Conviction() {
  return (
    <section className="layers" id="conviction" aria-label="Conviction">
      <div className="container layers-grid">
        <Reveal className="layer-stack" delay={80} aria-hidden="true">
          {SLABS.map((s, i) => (
            <div key={s.num} className={`slab slab-${i + 1}`}>
              <small>Étape {s.num}</small>
              <b>{s.label} {s.text}</b>
            </div>
          ))}
        </Reveal>

        <div className="layers-copy">
          <Reveal as="p" className="kicker">
            Notre conviction
          </Reveal>
          <Reveal as="h2" className="title">
            Une formation n’a de valeur
            <br />
            que lorsqu’elle <em>fait évoluer les pratiques.</em>
          </Reveal>
          <Reveal as="p" delay={90}>
            Former ne consiste pas simplement à transmettre des informations.
            C’est donner aux professionnels les moyens de comprendre, d’agir
            différemment et de progresser durablement dans leur environnement
            de travail.
          </Reveal>
          <Reveal as="p" delay={130}>
            Mon parcours m’a conduit du management hôtelier à l’enseignement,
            puis à la formation professionnelle. J’y ai développé une vision
            exigeante de la transmission : comprendre les réalités du métier,
            tenir compte des personnes, adapter les méthodes et relier les
            apprentissages aux situations concrètes.
          </Reveal>
          <Reveal as="p" delay={170}>
            Aujourd’hui, avec {BRAND}, je mets cette expérience au service des
            entreprises, des organismes de formation et des établissements
            d’enseignement.
          </Reveal>
          <Reveal as="p" className="layers-highlight" delay={210}>
            Mon objectif : transformer les compétences en capacités d’action.
          </Reveal>
        </div>
      </div>
    </section>
  );
}
