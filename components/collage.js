import { useEffect, useRef } from 'react';
import Reveal from './reveal';

/**
 * Galerie éparse des contextes d'intervention.
 *
 * Dispositions mesurées du site déployé (positions en pourcentage du
 * conteneur). Le template Varrow fait vivre ce type de collage : chaque
 * vignette dérive lentement (trajectoires horizontales, verticales et
 * circulaires, durées et délais différents pour qu'aucune ne se
 * synchronise), et l'ensemble répond au défilement par une parallaxe
 * douce — les pièces montent à des vitesses différentes.
 *
 * prefers-reduced-motion : images posées, aucune dérive.
 */

const ITEMS = [
  { src: '/assets/images/expertise-management.webp', w: 19, h: 15, x: 8, y: 6, d: 0, keep: true },
  { src: '/assets/images/methode-02-definir.webp', w: 13, h: 10, x: 30, y: 0, d: 90 },
  { src: '/assets/images/expertise-hotellerie.webp', w: 22, h: 16, x: 46, y: 9, d: 180, keep: true },
  { src: '/assets/images/expertise-formateurs.webp', w: 15, h: 19, x: 71, y: 3, d: 270 },
  { src: '/assets/images/expertise-softskills.webp', w: 20, h: 15, x: 33, y: 38, d: 120, duo: true, keep: true },
  { src: '/assets/images/apropos-mentorat.webp', w: 16, h: 12, x: 58, y: 45, d: 60, keep: true },
  { src: '/assets/images/methode-04-agir.webp', w: 13, h: 10, x: 77, y: 39, d: 240 },
  { src: '/assets/images/methode-01-comprendre.webp', w: 12, h: 9, x: 7, y: 72, d: 300 },
  { src: '/assets/images/expertise-ia.webp', w: 15, h: 11, x: 62, y: 68, d: 150, keep: true },
];

// Amplitude de parallaxe par pièce (en px) : les pièces gardées bougent
// davantage, les pièces secondaires presque pas — hiérarchie du regard.
const PARALLAX = ITEMS.map((it, i) => (it.keep ? 26 + (i % 3) * 14 : 8 + (i % 2) * 6));

export default function Collage() {
  const zoneRef = useRef(null);

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const items = Array.from(zone.querySelectorAll('.collage-item'));
    let raf = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = zone.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 (bien en dessous du regard) → 1 (bien au-dessus)
      const t = ((vh - rect.top) / (vh + rect.height)) * 2 - 1;
      items.forEach((el, i) => {
        const y = (t * PARALLAX[i]).toFixed(1);
        el.style.setProperty('--py', `${y}px`);
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-label="Galerie des contextes d’intervention" className="collage" ref={zoneRef}>
      <div className="collage-inner">
        {ITEMS.map((it, i) => (
          <Reveal
            as="div"
            key={it.src}
            className={`collage-item${it.keep ? ' keep' : ''}${it.duo ? ' is-duo' : ''}`}
            style={{
              '--fx': `${(it.d % 2 === 0 ? 1 : -1) * (10 + (it.d % 5) * 4)}px`,
              '--fy': `${(it.d % 3 === 0 ? 1 : -1) * (8 + (it.d % 4) * 5)}px`,
              '--fd': `${14 + (it.d % 7) * 2}s`,
              '--fd2': `${(14 + (it.d % 7) * 2) * 1.6}s`,
              width: `${it.w}%`,
              height: `${it.h}%`,
              left: `${it.x}%`,
              top: `${it.y}%`,
            }}
          >
            <img src={it.src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          </Reveal>
        ))}
        <Reveal className="collage-caption">
          Des formations ancrées dans les réalités du terrain
        </Reveal>
      </div>
    </section>
  );
}
