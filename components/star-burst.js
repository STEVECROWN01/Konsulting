/**
 * Étoile à quatre branches — motif signature du template Varrow.
 *
 * Sur le template, l'étoile orange (#FF5A1F) apparaît au cœur du hero
 * (carte « Varrow core »), avec une lueur chaude (drop-shadow) et un
 * grandissement piloté par la progression de scène : elle descend de
 * scale(3) vers scale(1) en s'illuminant. Le même motif est réutilisé
 * en filigrane dans la section contact.
 *
 * Props :
 * - `progress` (0→1) : scale interpolé de 3 → 1, opacité 0 → 1 ;
 * - `size` : côté en px (défaut 220) ;
 * - `glow` : intensité du halo (défaut 0.85).
 */
export default function StarBurst({
  progress = 1,
  size = 220,
  glow = 0.85,
  className = '',
  ...rest
}) {
  const p = Math.min(1, Math.max(0, progress));
  const scale = 3 - 2 * p; // 3 → 1
  const opacity = Math.min(1, p * 1.6);
  const halo = glow * Math.min(1, Math.max(0, (p - 0.25) * 1.8));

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
        filter: `drop-shadow(rgba(255, 90, 31, ${halo.toFixed(2)}) 0 0 ${Math.round(14 + 26 * p)}px)`,
      }}
      {...rest}
    >
      <defs>
        <linearGradient id={`sb-grad-${size}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff7a35" />
          <stop offset="55%" stopColor="#ff5a1f" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
      </defs>
      <path
        d="M50 3C51.6 20 55 29 61 36.5L50 46.5L39 36.5C45 29 48.4 20 50 3Z
           M97 50C80 51.6 71 55 63.5 61L53.5 50L63.5 39C71 45 80 48.4 97 50Z
           M50 97C48.4 80 45 71 39 63.5L50 53.5L61 63.5C55 71 51.6 80 50 97Z
           M3 50C20 48.4 29 45 36.5 39L46.5 50L36.5 61C29 55 20 51.6 3 50Z"
        fill={`url(#sb-grad-${size})`}
      />
      <circle cx="50" cy="50" r="2.6" fill="#ffd9c4" />
    </svg>
  );
}
