/**
 * Étoile à quatre branches — logo signature du template Varrow.
 *
 * Reprise exacte du motif utilisé par les animations du site (StarBurst) :
 * c'est cette étoile, et non un monogramme, qui sert d'identité visuelle
 * (en-tête, pied de page, favicon). Dégradé orange de la palette,
 * point central ivoire.
 */
export default function StarLogo({ size = 30, className = '', title = '' }) {
  return (
    <svg
      className={`star-logo ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={title || undefined}
      focusable="false"
    >
      <defs>
        <linearGradient id="star-logo-grad" x1="0" y1="0" x2="1" y2="1">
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
        fill="url(#star-logo-grad)"
      />
      <circle cx="50" cy="50" r="2.6" fill="#ffd9c4" />
    </svg>
  );
}
