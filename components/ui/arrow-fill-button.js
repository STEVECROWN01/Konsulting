import { useEffect, useState } from 'react';

/**
 * Arrow Fill Button — d'après le composant « Arrow Fill Button » de
 * @hyperiux (https://21st.dev/@hyperiux/components/arrow-fill-button),
 * porté en React/JS « vanilla » pour Konsulting (mêmes gabarits,
 * mêmes courbes, mêmes couches : remplissage depuis le cercle flèche,
 * libellé en clip-path, double flèche qui se relaie).
 *
 * Les styles vivent dans globals.css (bloc « ARROW FILL BUTTON »).
 * Les CTA principaux du site (retour utilisateur du 29/12) adoptent
 * exactement ce design.
 */

function ArrowIcon({ size }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* Retour 30/12 (7ᵉ revue) : la flèche est OBLIQUE ASCENDANTE (↗)
          sur TOUS les CTA du site — plus aucune flèche horizontale. */}
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export default function ArrowFillButton({
  btnText = 'Hover me',
  href = '#',
  className = '',
  bgColor = '#ff5a1f',
  textColor = '#ffffff',
  fillBgColor = '#ffffff',
  fillTextColor = '#ff5a1f',
  hoverFillBgColor,
  hoverFillTextColor,
  arrowColor,
  hoverArrowColor,
  ...props
}) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setIsReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const style = {
    '--afb-bg': bgColor,
    '--afb-text': textColor,
    '--afb-fill-bg': fillBgColor,
    '--afb-fill-text': fillTextColor,
    '--afb-fill-bg-hover': hoverFillBgColor || fillBgColor,
    '--afb-fill-text-hover': hoverFillTextColor || fillTextColor,
    '--afb-arrow': arrowColor || fillTextColor,
    '--afb-arrow-hover': hoverArrowColor || hoverFillTextColor || fillTextColor,
    visibility: isReady ? 'visible' : 'hidden',
  };

  return (
    <a href={href} className={`afb${className ? ` ${className}` : ''}`} style={style} {...props}>
      <span className="afb-label">{btnText}</span>

      {/* Couche de remplissage : un cercle qui devient le fond complet */}
      <span className="afb-fill" aria-hidden="true" />

      {/* Libellé jumeau, révélé par le remplissage (clip-path) */}
      <span className="afb-clip" aria-hidden="true">
        <span className="afb-label">{btnText}</span>
      </span>

      {/* Cercle flèche : une flèche sort, la suivante entre */}
      <span className="afb-icon" aria-hidden="true">
        <ArrowIcon size={16} />
        <ArrowIcon size={16} />
      </span>
    </a>
  );
}
