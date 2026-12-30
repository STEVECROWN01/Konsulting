import { useEffect, useRef, useState } from 'react';

/**
 * « Center Morph Modal » — d'après le composant de beui.dev
 * (beui.dev/components/motion/center-morph-modal), porté en React/JS
 * « vanilla » pour Konsulting (retour du 30/12, 7ᵉ revue : c'est LE
 * design d'ouverture et de présentation demandé pour les modals du
 * site — devis et formations).
 *
 * — la surface PLEINE TAILLE du panneau se DÉPLIE depuis son CENTRE
 *   EXACT : clip-path inset(48% 48% 48% 48% round 30px) → inset(0 0 0
 *   0 round 30px), 0,43 s, courbe (0.2, 0, 0.2, 1) — le rayon reste
 *   constant pour que toute la durée se lise comme un dépliage de
 *   surface (et non un arrondissement prématuré) ;
 * — le rayon de 30 px porte les QUATRE coins (haut gauche + bas gauche
 *   comme avant, mais AUSSI haut droit et bas droit) ;
 * — fond : bouton plein écran, assombri à 10 % + flou (backdrop-blur),
 *   fondu 0,28 s, clic = fermer ;
 * — croix de fermeture dans l'angle supérieur droit : pastille ronde,
 *   elle apparaît par échelle 0,8 → 1 après un léger délai (0,16 s) ;
 * — Échap ferme, piège de focus (Tab boucle dans le modal), le body
 *   est verrouillé pendant l'ouverture, le focus revient au déclencheur ;
 * — AUCUNE barre de défilement verticale : le panneau s'ajuste et
 *   défile sans jamais montrer de barre (scrollbar masquée) ;
 * — prefers-reduced-motion : simple fondu, pas de dépliage.
 */

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

export default function CenterMorphModal({
  open,
  onClose,
  ariaLabel,
  className = '',
  backdropClassName = '',
  children,
  maxWidth = '30rem',
}) {
  const [closing, setClosing] = useState(false);
  const panelRef = useRef(null);

  /* Fermeture en douceur : le panneau se REPLIE vers son centre
     pendant ~0,24 s avant le démontage. */
  const requestClose = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 230);
  };

  /* Échap = fermer ; piège de focus ; verrou du body. */
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = requestAnimationFrame(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.tabIndex >= 0);
      (focusable[0] ?? panel).focus();
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        requestClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.tabIndex >= 0);
      if (focusable.length === 0) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="cmm-layer" role="presentation">
      {/* Fond : bouton plein écran — assombri + flou, clic = fermer. */}
      <button
        type="button"
        aria-label="Fermer la fenêtre"
        tabIndex={-1}
        className={`cmm-backdrop${backdropClassName ? ` ${backdropClassName}` : ''}${closing ? ' is-closing' : ''}`}
        onClick={requestClose}
      />

      {/* Couche d'accueil : centrée, AUCUNE barre de défilement
          visible (on défile sans barre si l'écran est très court). */}
      <div className="cmm-viewport">
        <div className="cmm-stack">
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            tabIndex={-1}
            className={`cmm-panel${closing ? ' is-closing' : ''}${className ? ` ${className}` : ''}`}
            style={{ maxWidth }}
          >
            {children}

            <button
              type="button"
              aria-label="Fermer"
              onClick={requestClose}
              className="cmm-close"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
