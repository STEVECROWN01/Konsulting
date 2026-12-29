import { useEffect, useState } from 'react';
import { BRAND, EMAIL, FOUNDER } from '../lib/brand';

/**
 * Modal « Demander un devis » (retour 29/12, 5ᵉ revue) — une demande
 * de devis PROFESSIONNELLE et fonctionnelle : le visiteur décrit son
 * besoin (structure, public, domaine, format, échéance) et l'envoi
 * compose un e-mail structuré, prêt à être traité sous 48 h.
 * Le site étant statique, la transmission se fait par e-mail — fiable
 * à 100 %, cohérente avec le reste du site.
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

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('devis-is-open', open);
    return () => document.body.classList.remove('devis-is-open');
  }, [open]);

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

  if (!open) return null;

  const close = () => setOpen(false);

  return (
    <div className="devis-overlay" role="dialog" aria-modal="true" aria-label="Demander un devis">
      <button type="button" className="devis-backdrop" aria-label="Fermer" onClick={close} />
      <div className="devis-modal">
        <button type="button" className="devis-close" aria-label="Fermer" onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>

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

          <div className="devis-actions">
            <button type="submit" className="devis-send" disabled={!valid}>
              Envoyer la demande <span aria-hidden="true">→</span>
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
    </div>
  );
}
