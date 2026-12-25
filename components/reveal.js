import { useEffect, useRef } from 'react';

/**
 * Révélations d'entrée / sortie au défilement — conventions Varrow.
 *
 * Motif mesuré sur le template Varrow (jiro.build) : les éléments entrent
 * depuis `opacity: 0 ; transform: translate(-40px, 60px) ; filter: blur(10px)`
 * vers l'état posé, translation et flou résorbés ensemble. Les entrées
 * durent ~750 ms sur la courbe unique de la page, les sorties sont plus
 * rapides (~320 ms) et le décalage de cascade ne s'applique qu'à l'entrée.
 *
 * Bidirectionnel sans clignotement : hystérésis à deux seuils (apparition
 * à 20 % de visibilité, disparition sous 2 %).
 *
 * prefers-reduced-motion : contenu affiché, aucune transition.
 * Sans JavaScript : contenu visible (la classe `js` n'est posée sur <html>
 * que par un script).
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  variant = '',
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible');
      return undefined;
    }

    let visible = el.classList.contains('is-visible');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio;
          if (!visible && ratio >= 0.06) {
            visible = true;
          } else if (visible && ratio < 0.015) {
            visible = false;
          } else {
            return; // hystérésis : état conservé entre les deux seuils
          }
          el.style.transitionDelay = visible && delay ? `${delay}ms` : '0ms';
          el.classList.toggle('is-visible', visible);
        });
      },
      // Seuils resserrés : les grands éléments (listes FAQ, grilles)
      // n'attendent pas 20 % de visibilité pour entrer.
      { threshold: [0, 0.015, 0.06, 0.25, 0.6] }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${variant ? `reveal-${variant} ` : ''}${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
