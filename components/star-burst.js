/**
 * Étoile à quatre branches — motif signature du template Varrow.
 *
 * Mesuré en direct sur le template : pendant la phase étoile, une étoile
 * BLANCHE à quatre branches apparaît au centre sur fond noir, GRANDIT
 * jusqu'à déborder de l'écran (elle ne rétrécit pas), son halo orange
 * culmine au milieu du passage puis elle traverse l'écran et disparaît.
 *
 * Props :
 * - `progress` (0→1) : 0 = petite étoile naissante, 1 = déborde de
 *   l'écran (échelle ~4), halo orange maximal au cœur du passage ;
 * - `size` : côté en px du viewBox rendu (défaut 210) ;
 * - `grow` : mode grandissement mesuré (défaut) ; sans lui, l'ancien
 *   mode descendant est conservé pour les filigranes statiques.
 */
export default function StarBurst({
  progress = 1,
  size = 210,
  glow = 0.85,
  grow = false,
  className = '',
  ...rest
}) {
  const p = Math.min(1, Math.max(0, progress));

  let scale;
  let opacity;
  let halo;
  if (grow) {
    // Grandit de 0.5 à ~4.1 — déjà visible (petite) dès son arrivée :
    // c'est elle qui porte la continuité du passage au noir, comme le
    // template. L'arrivée/sortie est portée par le wrapper (opacité).
    scale = 0.5 + 3.6 * p;
    opacity = 1;
    const bell = Math.sin(Math.PI * Math.min(1, Math.max(0, p)));
    halo = glow * Math.pow(bell, 0.7);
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
        filter: `drop-shadow(rgba(255, 90, 31, ${halo.toFixed(2)}) 0 0 ${Math.round(10 + 34 * (grow ? Math.min(1, p * 1.6) : p))}px)`,
      }}
      {...rest}
    >
      {/* Étoile blanche, cœur chaud — liseré orange au passage */}
      <path
        d="M50 2C52.5 22 58 30 68 37.5L50 50L32 37.5C42 30 47.5 22 50 2Z
           M98 50C78 52.5 70 58 62.5 68L50 50L62.5 32C70 42 78 47.5 98 50Z
           M50 98C47.5 78 42 70 32 62.5L50 50L68 62.5C58 70 52.5 78 50 98Z
           M2 50C22 47.5 30 42 37.5 32L50 50L37.5 68C30 58 22 52.5 2 50Z"
        fill="#ffffff"
        stroke="#ff5a1f"
        strokeWidth="0.5"
        strokeOpacity="0.5"
      />
      <circle cx="50" cy="50" r="2.2" fill="#ffb98f" />
    </svg>
  );
}
