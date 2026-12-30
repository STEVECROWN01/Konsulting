import { useEffect, useImperativeHandle, useRef, useState } from 'react';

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
 * — le rayon de 30 px porte les QUATRE coins ;
 * — fond : bouton plein écran, assombri + flou, clic = fermer ;
 * — croix de fermeture dans l'angle supérieur droit : pastille ronde
 *   BLANCHE (8ᵉ revue — visible sur la couverture photo du modal
 *   formation), effet au survol, elle apparaît par échelle 0,8 → 1
 *   après un léger délai (0,16 s) ;
 * — à l'OUVERTURE, le panneau se présente TOUJOURS depuis le HAUT :
 *   la vue est remise à zéro AVANT la prise de focus (le focus ne
 *   saute plus vers le bas — retour 8ᵉ revue : « c'est le haut qu'on
 *   doit voir, le bas se voit au scroll ») ;
 * — fermeture : la surface se REPLIE vers son centre ET RÉTRÉCIT
 *   progressivement (échelle décroissante) — rapide (~0,24 s), pour
 *   enchaîner sans délai sur un autre modal (devis) ;
 * — Échap ferme, piège de focus, le body est verrouillé pendant
 *   l'ouverture, le focus revient au déclencheur ;
 * — AUCUNE barre de défilement verticale (scrollbar masquée) ;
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

const CenterMorphModal = (
  { open, onClose, ariaLabel, className = '', backdropClassName = '', children, maxWidth = '30rem' },
  ref
) => {
  const [closing, setClosing] = useState(false);
  const panelRef = useRef(null);
  const viewportRef = useRef(null);

  /* Fermeture en douceur : le panneau se REPLIE vers son centre en
     RÉTRÉCISSANT progressivement (clip-path + échelle décroissante)
     pendant ~0,24 s avant le démontage. Exposée aussi EN IMPÉRATIF
     (retour 8ᵉ revue) : le CTA du modal formation peut la déclencher
     pour enchaîner immédiatement sur le modal de devis. */
  const requestClose = () => {
    if (closing) return;
    setClosing(true);
    window.setTimeout(() => {
      setClosing(false);
      onClose();
    }, 230);
  };

  useImperativeHandle(ref, () => ({ requestClose }), [closing]);

  /* Échap = fermer ; piège de focus ; verrou du body ; À L'OUVERTURE,
     la vue démarre TOUJOURS DU HAUT (retour 8ᵉ revue). */
  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    /* La vue remonte au SOMMET du panneau AVANT toute prise de focus :
       le focus (sur le premier champ ou bouton) ne doit JAMAIS tirer
       le défilement vers le bas — c'est le HAUT qui se présente
       d'abord, le bas se découvre au scroll. */
    const topFrame = requestAnimationFrame(() => {
      if (viewportRef.current) viewportRef.current.scrollTop = 0;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => el.tabIndex >= 0);
      (focusable[0] ?? panel).focus({ preventScroll: true });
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
      cancelAnimationFrame(topFrame);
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
      <div className="cmm-viewport" ref={viewportRef}>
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
};

export default CenterMorphModal;
