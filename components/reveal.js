import { useEffect, useRef, useState } from 'react';

/**
 * Révélations d'entrée / sortie au défilement — conventions Varrow.
 *
 * Motif mesuré sur le template Varrow (jiro.build), confirmé en direct :
 * les éléments entrent depuis `opacity: 0 ; transform: translate(-40px,
 * 60px) ; filter: blur(10px)` vers l'état posé, translation et flou
 * résorbés ensemble. Les entrées durent ~750 ms sur la courbe unique de
 * la page, les sorties sont plus rapides (~320 ms) et le décalage de
 * cascade ne s'applique qu'à l'entrée.
 *
 * Les TITRES du template ne bougent pas en bloc : ils sont découpés MOT
 * PAR MOT, chaque mot partant de `opacity: 0.08 ; filter: blur(10px)`
 * (sans translation) avec une cascade d'environ 34 ms. Passez
 * `split="words"` pour appliquer cette convention — le texte reste
 * intact pour les lecteurs d'écran (espaces préservés entre les mots).
 *
 * Bidirectionnel sans clignotement : hystérésis à deux seuils
 * (apparition à 20 % de visibilité, disparition sous 2 %).
 *
 * prefers-reduced-motion : contenu affiché, aucune transition.
 * Sans JavaScript : contenu visible (la classe `js` n'est posée sur
 * <html> que par un script).
 */

function wordEls(words, key) {
  // La cascade (~34 ms/mot) ne s'applique qu'à l'ENTRÉE : la propriété
  // --wd est consommée par l'état .is-visible uniquement, comme le
  // template (sorties rapides, cascade annulée).
  return words.map((w, i) => (
    <span className="w" key={`${key}${i}`} style={{ '--wd': `${i * 34}ms` }}>{w}</span>
  ));
}

function wordsOf(children) {
  if (typeof children === 'string') {
    return wordEls(children.split(' '), 'w').reduce(
      (acc, el, i) => (i === 0 ? [el] : [...acc, ' ', el]), []
    );
  }
  if (Array.isArray(children)) {
    // Fragments texte → mots découpés ; éléments (em, span, br) intacts.
    // Un espace est posé après chaque groupe de mots : celui qui suit un
    // élément (<em>, <br>) ou une expression {' '} ne doit pas être
    // perdu, sinon les mots se collent (« lorsqu’ellefait »).
    return children.flatMap((child, ci) => {
      if (typeof child === 'string' && child.trim().length > 0) {
        const els = wordEls(child.split(' ').filter(Boolean), `w${ci}-`).reduce(
          (acc, el, i) => (i === 0 ? [el] : [...acc, ' ', el]), []
        );
        return [...els, ' '];
      }
      if (typeof child === 'string') {
        return [' '];
      }
      return [child];
    });
  }
  return children;
}

export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  variant = '',
  split = '',
  children,
  ...rest
}) {
  const ref = useRef(null);

  // La visibilité vit dans l'ÉTAT React (plus jamais classList) : quand
  // un parent re-rend (ex. carte « pratiques » qui s'ouvre au survol),
  // React recalcule className en CONSERVANT « is-visible » — les cartes
  // ne disparaissent plus au survol (bug critique du 28/12).
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Mise en pose asynchrone (pas de setState synchrone dans l'effet).
      const raf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(raf);
    }

    let vis = false;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const ratio = entry.intersectionRatio;
          if (!vis && ratio >= 0.06) {
            vis = true;
          } else if (vis && ratio < 0.015) {
            vis = false;
          } else {
            return; // hystérésis : état conservé entre les deux seuils
          }
          el.style.transitionDelay = vis && delay ? `${delay}ms` : '0ms';
          setVisible(vis);
        });
      },
      // Seuils resserrés : les grands éléments (listes FAQ, grilles)
      // n'attendent pas 20 % de visibilité pour entrer.
      { threshold: [0, 0.015, 0.06, 0.25, 0.6] }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  const isSplit = split === 'words';
  const inner = isSplit ? wordsOf(children) : children;

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible ' : ''}${isSplit ? 'wsplit ' : ''}${variant ? `reveal-${variant} ` : ''}${className}`.trim()}
      {...rest}
    >
      {inner}
    </Tag>
  );
}
