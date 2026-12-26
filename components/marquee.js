import { useEffect, useRef } from 'react';

/**
 * Bandeau défilant géant — motif signature du hero Varrow.
 *
 * Mesuré en direct sur le template : la rangée de mots immenses
 * (150 px, deux teintes : noir vif pour le mot fort, gris sombre
 * atténué pour sa suite) défile en TEMPS CONTINU (~73 px/s à 1440 px)
 * et NE RÉAGIT PAS au défilement de la page — deux mesures à deux
 * instants différents sans scroll ont confirmé une dérive identique,
 * et 600 px de scroll n'ajoutent AUCUN décalage. C'est un tapis
 * roulant : les cartes de l'anneau, elles, tournent au scroll ;
 * le bandeau glisse toujours à la même vitesse, calme.
 *
 * - `items` : couples [mot fort, suite atténuée] ;
 * - `separator` : séparateur (étoile) entre les groupes.
 */
const DRIFT_PX_PER_S = 73;

export default function Marquee({
  items = [],
  separator = '✦',
  className = '',
  ...rest
}) {
  const trackRef = useRef(null);

  // Défilement purement temporel : deux pistes identiques côte à côte,
  // translation en pixels, boucle sans couture sur la largeur d'une
  // piste (mesurée au fil de l'eau pour rester juste au resize).
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let raf = 0;
    let lastT = performance.now();
    let travelled = 0;

    const tick = (now) => {
      const dt = Math.min(0.1, (now - lastT) / 1000);
      lastT = now;
      travelled += dt * DRIFT_PX_PER_S;
      const first = el.firstElementChild;
      const groupW = first ? first.getBoundingClientRect().width : 0;
      const x = groupW > 0 ? -(travelled % groupW) : 0;
      el.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const group = (key) => (
    <span className="marquee-group" key={key} aria-hidden="true">
      {items.map(([strong, soft], i) => (
        <span className="marquee-item" key={i}>
          <span className="marquee-strong">{strong}</span>{' '}
          <span className="marquee-soft">{soft}</span>
          <span className="marquee-sep">{separator}</span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`marquee ${className}`.trim()} {...rest}>
      <div className="marquee-viewport">
        <div className="marquee-track" ref={trackRef}>
          {group('a')}
          {group('b')}
        </div>
      </div>
    </div>
  );
}
