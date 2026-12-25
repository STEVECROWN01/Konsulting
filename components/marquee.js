import { useEffect, useRef } from 'react';

/**
 * Bandeau défilant géant — motif signature du hero Varrow.
 *
 * Sur le template, une rangée de mots immenses (≈150 px, deux teintes :
 * blanc pour le mot fort, gris atténué pour sa suite) traverse l'écran
 * horizontalement PENDANT le défilement : la translation est indexée sur
 * la progression de la scène, elle s'inverse quand on remonte. Une dérive
 * douce continue quand la scène est immobile pour que la bande ne meure
 * jamais.
 *
 * - `progress` : progression 0→1 de la scène (translation principale) ;
 * - `items` : couples [mot fort, suite atténuée] ;
 * - `separator` : séparateur (étoile) entre les groupes.
 */
export default function Marquee({
  progress = 0,
  items = [],
  separator = '✦',
  className = '',
  ...rest
}) {
  const trackRef = useRef(null);
  const idleRef = useRef(0);
  const lastRef = useRef(0);

  // Translation : deux pistes identiques côte à côte ; le décalage total
  // couvre un peu plus d'une piste (44 %) sur toute la scène, dérive
  // d'ambiance incluse.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let raf = 0;
    let lastT = performance.now();

    const tick = (now) => {
      const dt = (now - lastT) / 1000;
      lastT = now;
      idleRef.current += dt * 0.55; // dérive lente permanente
      const drift = idleRef.current % 100;
      const x = -(progress * 44 + drift) ;
      el.style.transform = `translate3d(${x.toFixed(2)}%, 0, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress]);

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
