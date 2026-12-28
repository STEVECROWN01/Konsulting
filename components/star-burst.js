/**
 * Étoile à quatre branches — motif signature du template Varrow.
 *
 * - `color` : couleur du corps (blanc par défaut ; orange pour le feu
 *   final qui veille au centre de la nuit) ;
 * - `style` : survol de style (permet au parent de piloter le scale,
 *   ex. croissance pilotée par le scroll) ;
 * - `progress`/`glow` : halo chaud autour de l'étoile.
 */
export default function StarBurst({
  progress = 1,
  size = 210,
  glow = 0.85,
  color = '#ffffff',
  dot = true,
  className = '',
  style,
  ...rest
}) {
  const p = Math.min(1, Math.max(0, progress));
  const halo = glow * (0.3 + 0.7 * Math.pow(p, 0.75));

  return (
    <svg
      className={`star-burst ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={{
        transform: 'scale(1)',
        filter: `drop-shadow(rgba(255, 90, 31, ${halo.toFixed(2)}) 0 0 ${Math.round(14 + 30 * p)}px)`,
        ...style,
      }}
      {...rest}
    >
      {/* Étoile pleine — tracé unique, quatre pointes, creux
          concaves : aucune arête interne, le cœur est solide. */}
      <path
        d="M50 2Q57 43 98 50Q57 57 50 98Q43 57 2 50Q43 43 50 2Z"
        fill={color}
      />
      {/* Point central — optionnel (retiré sur l'étoile géante du hero :
          une fois l'étoile plein écran, il resterait un « cercle » orange
          au milieu, ce qui n'est pas logique — retour 28/12). */}
      {dot ? <circle cx="50" cy="50" r="2.2" fill="#ffb98f" /> : null}
    </svg>
  );
}
