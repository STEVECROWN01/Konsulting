import { useEffect, useRef, useState } from 'react';

/**
 * Progression de scène (scroll-scrub).
 *
 * Deux modes :
 * — `pin` (défaut) : 0 quand le haut du conteneur atteint le haut de
 *   l'écran, 1 quand son bas atteint le bas — pour les scènes épinglées
 *   (hero) hautes de plusieurs écrans ;
 * — `traverse` : 0 quand le conteneur entre par le bas de l'écran,
 *   1 quand il sort par le haut — pour les sections compactes dont les
 *   jalons s'allument au passage (pile de couches, chronologie).
 *
 * Mesure en rAF, bornée à [0, 1], mise à jour seulement au changement.
 * prefers-reduced-motion : les composants décident (états posés).
 */
export function useSceneProgress(ref, { mode = 'pin', onFrame = null } = {}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let raf = 0;
    let ticking = false;
    let last = -1;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p;
      if (mode === 'traverse') {
        // 0 quand le haut du conteneur touche le bas de l'écran,
        // 1 quand son bas quitte le haut de l'écran.
        p = (vh - rect.top) / (vh + rect.height);
      } else {
        const scrollable = rect.height - vh;
        p = scrollable <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / scrollable));
      }
      p = Math.min(1, Math.max(0, p));
      if (onFrame) onFrame(p, rect);
      if (Math.abs(p - last) > 0.0005) {
        last = p;
        setProgress(p);
      }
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
  }, [ref, mode, onFrame]);

  return progress;
}

/**
 * Petit utilitaire de bornage/interpolation partagé par les scènes.
 */
export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const mapRange = (p, a, b, outA = 0, outB = 1) => {
  const t = clamp01((p - a) / (b - a));
  return outA + (outB - outA) * t;
};
export const lerp = (a, b, t) => a + (b - a) * t;
