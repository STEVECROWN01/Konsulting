/**
 * Étoile à quatre branches — motif signature du template Varrow.
 *
 * Deux modes :
 * — `settle` (défaut, phase étoile du hero) : mesuré en direct sur le
 *   template — l'étoile BLANCHE à quatre branches entre GRANDE
 *   (~45 vh, bords blancs, halo chaud discret) puis RÉTRÉCIT vers une
 *   petite étoile (~9 vh) au cœur d'un halo orange vif, un anneau
 *   pointillé et un point en orbite l'accompagnant. Elle ne grandit
 *   pas : elle se concentre.
 * — mode hérité (filigranes statiques) : descend de 3 → 1 en
 *   s'illuminant.
 */
export default function StarBurst({
  progress = 1,
  size = 210,
  glow = 0.85,
  settle = false,
  className = '',
  ...rest
}) {
  const p = Math.min(1, Math.max(0, progress));

  let scale;
  let opacity;
  let halo;
  if (settle) {
    // Grande (~2.9) → petite (~0.42) : l'étoile se concentre en feu.
    scale = 2.9 - 2.48 * p;
    opacity = 1;
    // Le halo orange croît à mesure que l'étoile se concentre,
    // puis se maintient : c'est un feu, pas un flash.
    halo = glow * (0.3 + 0.7 * Math.pow(p, 0.75));
  } else {
    // Mode hérité (filigranes) : descend de 3 → 1 en s'illuminant.
    scale = 3 - 2 * p;
    opacity = Math.min(1, p * 1.6);
    halo = glow * Math.min(1, Math.max(0, (p - 0.25) * 1.8));
  }

  return (
    <svg
      className={`star-burst ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={{
        transform: `scale(${scale.toFixed(3)})`,
        opacity,
        filter: `drop-shadow(rgba(255, 90, 31, ${halo.toFixed(2)}) 0 0 ${Math.round(12 + 30 * (settle ? p : 1 - p))}px)`,
      }}
      {...rest}
    >
      {/* Étoile blanche pleine — tracé unique, quatre pointes, creux
          concaves : aucune arête interne, le cœur est solide. */}
      <path
        d="M50 2Q57 43 98 50Q57 57 50 98Q43 57 2 50Q43 43 50 2Z"
        fill="#ffffff"
      />
      <circle cx="50" cy="50" r="2.2" fill="#ffb98f" />
    </svg>
  );
}
