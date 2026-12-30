import { useEffect, useState } from 'react';
import CenterMorphModal from './ui/center-morph-modal';
import { BRAND, EMAIL, FOUNDER } from '../lib/brand';

/**
 * Modal « Demander un devis » — REDESIGN complet (retour 30/12, 7ᵉ
 * revue) : l'ouverture et la présentation suivent désormais le design
 * « Center Morph Modal » de beui.dev — la surface se DÉPLIE depuis le
 * CENTRE exact (clip-path), fond assombri + flou, croix en haut à
 * droite, rayon de 30 px sur les QUATRE coins, AUCUNE barre de
 * défilement vertical. Le formulaire reste professionnel : le
 * visiteur décrit son besoin (structure, public, domaine, format,
 * échéance) et l'envoi — bouton PLEINE LARGEUR, note SOUS le bouton —
 * compose un e-mail structuré, prêt à être traité sous 48 h.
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

export default function DevisModal() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({
    name: '',
    email: '',
    org: '',
    structure: STRUCTURES[0],
    domain: DOMAINES[0],
    audience: '',
    format: 'Présentiel',
    timing: '',
    message: '',
  });

  useEffect(() => {
    const openModal = () => setOpen(true);
    window.addEventListener('open-devis', openModal);
    return () => window.removeEventListener('open-devis', openModal);
  }, []);

  const valid = f.name.trim().length > 1 && /\S+@\S+\.\S+/.test(f.email) && f.message.trim().length > 3;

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
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => {
      setSent(false);
      setOpen(false);
    }, 1800);
  };

  return (
    <CenterMorphModal
      open={open}
      onClose={() => setOpen(false)}
      ariaLabel="Demander un devis"
      className="devis-modal"
      maxWidth="34rem"
    >
      <div className="devis-modal-body">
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
              <span>Type de structure</span>
              <select value={f.structure} onChange={(e) => setF((s) => ({ ...s, structure: e.target.value }))}>
                {STRUCTURES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="devis-row">
            <label className="devis-field">
              <span>Domaine de formation</span>
              <select value={f.domain} onChange={(e) => setF((s) => ({ ...s, domain: e.target.value }))}>
                {DOMAINES.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
            <label className="devis-field">
              <span>Format envisagé</span>
              <select value={f.format} onChange={(e) => setF((s) => ({ ...s, format: e.target.value }))}>
                <option>Présentiel</option>
                <option>Distanciel</option>
                <option>Hybride</option>
                <option>À définir ensemble</option>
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
            <button type="submit" className="devis-send" disabled={!valid}>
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
          {sent && (
            <p className="devis-sent" role="status">
              Votre messagerie s’ouvre avec la demande pré-remplie — il ne reste qu’à envoyer.
            </p>
          )}
        </form>
      </div>
    </CenterMorphModal>
  );
}
