import { useEffect, useRef } from 'react';

/**
 * Image avec parallaxe douce « drift ».
 * D'après le composant Parallax Scrolling du catalogue 21st.dev
 * (https://21st.dev, collection Heroes/Parallax) et le motif
 * `data-scroll="drift"` de taste-skill (Leonxlnx/taste-skill, MIT) :
 * l'image voyage d'environ 5 % de sa hauteur à l'intérieur de son
 * cadre pendant que le cadre traverse l'écran, jamais plus, afin que
 * l'effet reste un murmure et que la mise en page ne bouge pas.
 *
 * Le hero n'utilise volontairement pas ce composant (règle taste-skill :
 * le hero ne prend que son entrée, sa composition reste posée).
 *
 * prefers-reduced-motion : aucune translation, l'image reste centrée.
 * Sous 768 px : parallaxe coupée (sobriété sur mobile).
 * Sans JavaScript : image statique normale.
 */
export default function ParallaxImg({ src, alt, width, height, className = '', ...rest }) {
  const frameRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const frame = frameRef.current;
    const img = imgRef.current;
    if (!frame || !img) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const small = window.matchMedia('(max-width: 767px)');
    frame.dataset.driftState = reduce.matches ? 'reduce' : small.matches ? 'small' : 'live';
    if (reduce.matches || small.matches) return undefined;

    let raf = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = frame.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 (bas du cadre entre dans l'écran) → 1 (haut du cadre sort).
      const progress = (vh - rect.top) / (vh + rect.height);
      if (progress < 0 || progress > 1) return;
      // Voyage total : ~5,5 % de la hauteur du cadre, symétrique.
      const travel = rect.height * 0.055;
      const y = (progress - 0.5) * travel;
      img.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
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
    <div
      ref={frameRef}
      className={`drift-frame ${className}`.trim()}
    >
      <img
        ref={imgRef}
        className="drift-img"
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        {...rest}
      />
    </div>
  );
}
