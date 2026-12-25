import Reveal from './reveal';

/**
 * Nuage de photos flottantes — transition visuelle entre le hero
 * et la suite de la page. Positions en pourcentages du conteneur.
 * Sur mobile, on ne garde qu'une photo sur deux pour aérer.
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

export default function Collage() {
  return (
    <section className="collage" aria-label="Galerie des contextes d’intervention">
      <div className="collage-inner">
        {ITEMS.map((it, i) => (
          <Reveal
            key={i}
            className={`collage-item${it.duo ? ' is-duo' : ''}${it.keep ? ' keep' : ''}`}
            delay={it.d}
          >
            <img
              src={it.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
            />
          </Reveal>
        ))}
        <Reveal className="collage-caption" delay={360}>
          Des formations ancrées dans les réalités du terrain
        </Reveal>
      </div>
      <style jsx>{`
        ${ITEMS.map(
          (it, i) => `
        .collage-item:nth-of-type(${i + 1}) {
          width: ${it.w}%;
          height: ${it.h}%;
          left: ${it.x}%;
          top: ${it.y}%;
        }`
        ).join('')}
        @media (max-width: 860px) {
          .collage-item:not(.keep) {
            display: none;
          }
          ${ITEMS.filter((it) => it.keep)
            .map(
              (it) => `
          .collage-item:nth-of-type(${ITEMS.indexOf(it) + 1}) {
            width: ${Math.min(it.w * 1.25, 36)}%;
            height: ${Math.min(it.h * 1.3, 26)}%;
            left: ${it.x * 0.98}%;
            top: ${it.y * 0.92}%;
          }`
            )
            .join('')}
        }
        @media (max-width: 560px) {
          ${ITEMS.filter((it) => it.keep)
            .map(
              (it) => `
          .collage-item:nth-of-type(${ITEMS.indexOf(it) + 1}) {
            width: ${Math.min(it.w * 1.45, 44)}%;
            height: ${Math.min(it.h * 1.5, 30)}%;
            left: ${it.x * 0.9}%;
            top: ${it.y * 0.9}%;
          }`
            )
            .join('')}
        }
      `}</style>
    </section>
  );
}
