import { useEffect, useRef } from 'react';

/**
 * Apparition / disparition progressive au défilement, dans les deux sens.
 *
 * Le brief demande des animations bidirectionnelles (descente ET remontée)
 * sans clignotement. Le composant observe donc l'élément en continu avec
 * une hystérésis à deux seuils :
 *   — l'élément apparaît dès que 20 % de sa hauteur est visible ;
 *   — il ne disparaît que lorsqu'il reste moins de 2 % de visible.
 * Entre les deux seuils, l'état est conservé : aucun oscillateur, aucun
 * scintillement, même en scroll lent ou saccadé.
 *
 * Conventions taste-skill (Leonxlnx/taste-skill, MIT) :
 *   — les entrées durent 650 ms, déplacement 18 px, sur la courbe
 *      expo-out unique de la page ;
 *   — les sorties sont plus rapides que les entrées (300 ms) et le
 *      décalage de cascade ne s'applique qu'à l'entrée ;
 *   — prefers-reduced-motion : contenu affiché, aucune transition.
 *
 * Sans JavaScript, le contenu reste visible (la classe `js` n'est posée
 * sur <html> que par un script).
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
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
          if (!visible && ratio >= 0.2) {
            visible = true;
          } else if (visible && ratio < 0.02) {
            visible = false;
          } else {
            return; // hystérésis : état conservé entre les deux seuils
          }
          el.style.transitionDelay = visible && delay ? `${delay}ms` : '0ms';
          el.classList.toggle('is-visible', visible);
        });
      },
      { threshold: [0, 0.02, 0.2, 0.5] }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      {...rest}
    >
      {children}
    </Tag>
  );
}
