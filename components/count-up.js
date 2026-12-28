import { useEffect, useRef, useState } from 'react';

/**
 * Compteur animé « Number Ticker ».
 * D'après le composant Number Ticker du catalogue communautaire 21st.dev
 * (Dillion Verma / Magic UI, https://21st.dev — usage libre), adapté à
 * l'identité de Konsulting : une seule passe, 1,4 s, courbe expo-out
 * de la page, chiffres tabulaires pour éviter tout tremblement de
 * largeur pendant la montée.
 *
 * Conventions reprises de taste-skill (Leonxlnx/taste-skill, MIT) :
 * on ne compte jamais une année ni un prix — le composant n'est donc
 * utilisé que pour des quantités (20+, 4, 185). Une seule fois : le
 * compteur ne se rejoue pas. prefers-reduced-motion : valeur finale
 * affichée immédiatement, sans animation.
 *
 * La valeur finale est rendue côté serveur dans le HTML (SEO, sans JS).
 */
export default function CountUp({
  end,
  prefix = '',
  suffix = '',
  duration = 1400,
  className = '',
  ...rest
}) {
  const ref = useRef(null);
  const [value, setValue] = useState(end);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) {
      // L'état initial vaut déjà `end` : aucune animation, valeur posée.
      return undefined;
    }

    let raf = 0;
    let started = false;
    const startedAt = { current: 0 };

    const run = (now) => {
      const t = Math.min(1, (now - startedAt.current) / duration);
      // Courbe expo-out (easeOutExpo) : rapide au départ, pose douce.
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setValue(Math.round(eased * end));
      if (t < 1) raf = requestAnimationFrame(run);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            startedAt.current = performance.now();
            setValue(0);
            raf = requestAnimationFrame(run);
            io.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);

  return (
    <span
      ref={ref}
      className={`count-up ${className}`.trim()}
      data-final={end}
      {...rest}
    >
      {prefix}
      {value}
      {suffix}
    </span>
  );
}
