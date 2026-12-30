import { useEffect, useRef, useState } from 'react';
import CenterMorphModal from './ui/center-morph-modal';
import Fireworks from './ui/fireworks';
import { BRAND, EMAIL, FOUNDER } from '../lib/brand';

/**
 * Modal « Demander un devis » — design « Center Morph Modal » de
 * beui.dev (7ᵉ revue) : dépliage depuis le centre, fond assombri +
 * flou, croix en haut à droite, rayon 30 px aux QUATRE coins, aucune
 * barre de défilement, bouton d'envoi PLEINE LARGEUR + note dessous.
 *
 * Retour 31/12 (9ᵉ revue) :
 * — les DROPDOWNS ne portent PLUS de valeur présélectionnée : par
 *   défaut ils montrent un placeholder « Sélectionner… » (structure,
 *   domaine, format) — l'utilisateur choisit vraiment, la demande ne
 *   peut pas partir sans ces choix ;
 * — à l'ENVOI : un FEU D'ARTIFICE explose depuis le clic du bouton
 *   d'envoi, le formulaire se transforme en MESSAGE DE SUCCÈS
 *   (icône verte), l'artifice continue de pleuvoir dans le modal ;
 *   fermeture manuelle à tout instant, sinon AUTOMATIQUE après
 *   ~3 s.
 * Le site étant statique, la transmission se fait par e-mail.
 */

const DOMAINES = [
  'Management',
  'Management hôtelier',
  'Formation de formateurs',
  'Soft skills',
  'Intelligence artificielle',
  'Accompagnement VAE',
  'Autre / à définir',
];

const STRUCTURES = ['Entreprise', 'Organisme de formation', 'École / enseignement supérieur', 'Autre'];
const FORMATS = ['Présentiel', 'Distanciel', 'Hybride', 'À définir ensemble'];

const EMPTY = {
  name: '',
  email: '',
  org: '',
  structure: '',
  domain: '',
  audience: '',
  format: '',
  timing: '',
  message: '',
};

export default function DevisModal() {
  const [open, setOpen] = useState(false);
  /* 'form' : le formulaire — 'sent' : le message de succès + feu
     d'artifice après le clic sur « Envoyer la demande ». */
  const [phase, setPhase] = useState('form');
  const [f, setF] = useState(EMPTY);
  const [origin, setOrigin] = useState(null);
  /* Point exact du CLIC sur le bouton d'envoi : l'événement submit
     ne porte pas les coordonnées du clic — le bouton les enregistre
     au moment où on le presse (clic OU Entrée → centre du bouton). */
  const clickRef = useRef(null);
  const modalRef = useRef(null);
  const closeTimer = useRef(null);

  useEffect(() => {
    const openModal = () => {
      setPhase('form');
      setOpen(true);
    };
    window.addEventListener('open-devis', openModal);
    return () => window.removeEventListener('open-devis', openModal);
  }, []);

  /* Fermeture (croix, fond, Échap) : le timer d'auto-fermeture est
     annulé et la vue revient au formulaire. Après un ENVOI, le
     formulaire est remis à zéro pour la prochaine demande ; après
     une fermeture manuelle en cours de saisie, les champs sont
     conservés. */
  const handleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    const wasSent = phase === 'sent';
    setOpen(false);
    setPhase('form');
    if (wasSent) setF(EMPTY);
  };

  const valid =
    f.name.trim().length > 1 &&
    /\S+@\S+\.\S+/.test(f.email) &&
    f.message.trim().length > 3 &&
    f.structure !== '' &&
    f.domain !== '' &&
    f.format !== '';

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    const subject = encodeURIComponent(`Demande de devis — ${f.structure} — ${f.name.trim()}`);
    const body = encodeURIComponent(
      `Demande de devis depuis le site ${BRAND}\n` +
        `${'─'.repeat(46)}\n` +
        `Nom complet : ${f.name.trim()}\n` +
        `E-mail : ${f.email.trim()}\n` +
        `Structure : ${f.org.trim() || '—'}\n` +
        `Type de structure : ${f.structure}\n` +
        `Domaine de formation : ${f.domain}\n` +
        `Public concerné : ${f.audience.trim() || '—'}\n` +
        `Format envisagé : ${f.format}\n` +
        `Échéance : ${f.timing.trim() || '—'}\n\n` +
        `Besoin / contexte :\n${f.message.trim()}\n`
    );

    /* L'artifice part du CLIC sur le bouton d'envoi (ou de son centre
       si la demande est envoyée au clavier) : l'origine est convertie
       en coordonnées du panneau du modal. */
    let click = null;
    const panel = e.currentTarget.closest('.cmm-panel');
    const submitter = e.nativeEvent && e.nativeEvent.submitter;
    const btn = submitter || document.querySelector('.devis-send');
    if (panel && btn) {
      const pr = panel.getBoundingClientRect();
      const br = btn.getBoundingClientRect();
      click = {
        x: (clickRef.current ? clickRef.current.x : br.left + br.width / 2) - pr.left,
        y: (clickRef.current ? clickRef.current.y : br.top + br.height / 2) - pr.top,
      };
    }
    clickRef.current = null;
    setOrigin(click);
    setPhase('sent');

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    /* Fermeture automatique ~3 s après l'envoi (manuellement
       possible à tout instant — la demande d'annulation du timer
       est gérée par handleClose). */
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = null;
      /* Réutilise la fermeture en douceur du modal (repli vers le
         centre), puis handleClose réinitialise tout. */
      if (modalRef.current && modalRef.current.requestClose) {
        modalRef.current.requestClose();
      } else {
        handleClose();
      }
    }, 2900);
  };

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
    },
    []
  );

  return (
    <CenterMorphModal
      ref={modalRef}
      open={open}
      onClose={handleClose}
      ariaLabel="Demander un devis"
      className="devis-modal"
      maxWidth="34rem"
    >
      <div className="devis-modal-body">
        {phase === 'sent' ? (
          /* ── MESSAGE DE SUCCÈS — icône verte + feu d'artifice ── */
          <>
            <Fireworks active={phase === 'sent'} origin={origin} duration={3000} />
            <div className="devis-success">
              <span className="devis-success-icon" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m4.5 12.5 5 5 10-11" />
                </svg>
              </span>
              <h3 className="devis-success-title">Demande envoyée&nbsp;!</h3>
              <p className="devis-success-txt">
                Votre messagerie s’ouvre avec la demande pré-remplie&nbsp;: il ne reste
                qu’à l’envoyer. {FOUNDER} vous répond sous 48&nbsp;h avec une proposition
                personnalisée.
              </p>
            </div>
          </>
        ) : (
          <>
            <p className="kicker devis-kicker">Devis</p>
            <h3 className="devis-title">Demander un devis</h3>
            <p className="devis-lead">
              Décrivez votre besoin : {FOUNDER} vous répond sous 48&nbsp;h avec une proposition
              personnalisée.
            </p>

            <form className="devis-form" onSubmit={submit}>
              <div className="devis-row">
                <label className="devis-field">
                  <span>Nom complet *</span>
                  <input
                    type="text"
                    value={f.name}
                    autoComplete="name"
                    placeholder="Votre nom et prénom"
                    onChange={(e) => setF((s) => ({ ...s, name: e.target.value }))}
                    required
                  />
                </label>
                <label className="devis-field">
                  <span>Adresse e-mail *</span>
                  <input
                    type="email"
                    value={f.email}
                    autoComplete="email"
                    placeholder="vous@exemple.fr"
                    onChange={(e) => setF((s) => ({ ...s, email: e.target.value }))}
                    required
                  />
                </label>
              </div>
              <div className="devis-row">
                <label className="devis-field">
                  <span>Structure</span>
                  <input
                    type="text"
                    value={f.org}
                    placeholder="Nom de votre structure"
                    onChange={(e) => setF((s) => ({ ...s, org: e.target.value }))}
                  />
                </label>
                <label className="devis-field">
                  <span>Type de structure *</span>
                  {/* Placeholder par défaut (9ᵉ revue) : RIEN n'est
                      présélectionné — l'utilisateur choisit. */}
                  <select
                    className={f.structure ? '' : 'is-placeholder'}
                    value={f.structure}
                    onChange={(e) => setF((s) => ({ ...s, structure: e.target.value }))}
                  >
                    <option value="" disabled>Sélectionner la structure</option>
                    {STRUCTURES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="devis-row">
                <label className="devis-field">
                  <span>Domaine de formation *</span>
                  <select
                    className={f.domain ? '' : 'is-placeholder'}
                    value={f.domain}
                    onChange={(e) => setF((s) => ({ ...s, domain: e.target.value }))}
                  >
                    <option value="" disabled>Sélectionner le domaine</option>
                    {DOMAINES.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
                <label className="devis-field">
                  <span>Format envisagé *</span>
                  <select
                    className={f.format ? '' : 'is-placeholder'}
                    value={f.format}
                    onChange={(e) => setF((s) => ({ ...s, format: e.target.value }))}
                  >
                    <option value="" disabled>Sélectionner le format</option>
                    {FORMATS.map((fmt) => (
                      <option key={fmt}>{fmt}</option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="devis-row">
                <label className="devis-field">
                  <span>Public concerné</span>
                  <input
                    type="text"
                    value={f.audience}
                    placeholder="Ex. : managers d’équipe, 8 personnes"
                    onChange={(e) => setF((s) => ({ ...s, audience: e.target.value }))}
                  />
                </label>
                <label className="devis-field">
                  <span>Échéance souhaitée</span>
                  <input
                    type="text"
                    value={f.timing}
                    placeholder="Ex. : trimestre à venir"
                    onChange={(e) => setF((s) => ({ ...s, timing: e.target.value }))}
                  />
                </label>
              </div>
              <label className="devis-field">
                <span>Votre besoin *</span>
                <textarea
                  rows="4"
                  value={f.message}
                  placeholder="Contexte, objectifs, contraintes…"
                  onChange={(e) => setF((s) => ({ ...s, message: e.target.value }))}
                  required
                />
              </label>

              {/* Bouton d'envoi PLEINE LARGEUR — la note vit SOUS lui, elle
                  aussi pleine largeur (retour 30/12, 7ᵉ revue). */}
              <div className="devis-actions">
                <button
                  type="submit"
                  className="devis-send"
                  disabled={!valid}
                  onClick={(e) => {
                    clickRef.current = { x: e.clientX, y: e.clientY };
                  }}
                >
                  Envoyer la demande
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </button>
                <p className="devis-note">
                  Devis personnalisé sous 48&nbsp;h — la demande ouvre votre messagerie avec un
                  e-mail pré-rempli.
                </p>
              </div>
            </form>
          </>
        )}
      </div>
    </CenterMorphModal>
  );
}
