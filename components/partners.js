import StarLogo from './star-logo';

/**
 * Bande défilante des partenaires — retour du 29/12 :
 * entre « Notre conviction » et « Mes formations », une bande ORANGE
 * pleine largeur qui défile de la DROITE vers la GAUCHE à vitesse
 * normale, portant les logos des partenaires. Les partenaires affichés
 * sont des LOGOS PAR DÉFAUT (fictifs, mots-clés typographiques) :
 * aucun partenaire réel n'est publié — la mise au réel consistera à
 * remplacer les entrées du tableau PARTNERS.
 *
 * La boucle est sans couture : la séquence complète [libellé +
 * partenaires] est dupliquée, la translation va de 0 à −50 % exactement.
 * prefers-reduced-motion : défilement arrêté, items posés en rang.
 */

const PARTNERS = [
  'Groupe Azur Hôtels',
  'Institut Méditerranée',
  'Maison Bellecour',
  'Alpina Hospitality',
  'Cercle des Dirigeants',
  'Aurea Formation',
  'Le Comptoir des Métiers',
  'Riviera Events',
];

export default function Partners() {
  const sequence = ['Nos partenaires', ...PARTNERS];
  const items = [...sequence, ...sequence];

  return (
    <section className="partners" aria-label="Nos partenaires">
      <p className="sr-only">
        Ils nous font confiance : {PARTNERS.join(', ')}.
      </p>
      <div className="partners-row" aria-hidden="true">
        {items.map((name, i) => {
          const isLabel = name === 'Nos partenaires';
          return (
            <span className="partners-item" key={`${name}-${i}`}>
              <StarLogo size={14} className="partners-star" title="" />
              <span className={isLabel ? 'partners-name partners-label' : 'partners-name'}>
                {name}
              </span>
            </span>
          );
        })}
      </div>
    </section>
  );
}
