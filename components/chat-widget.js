import { useEffect, useState } from 'react';
import { BRAND, EMAIL, FOUNDER } from '../lib/brand';

/**
 * Icône de chat d'aide — épinglée dans l'angle inférieur droit de
 * l'écran (retour 29/12, 5ᵉ revue). Position choisie au pixel : le BAS
 * de l'icône s'aligne sur le BAS de l'image du hero (sur desktop), et
 * elle vit exactement DANS le padding droit du hero — là où elle ne
 * cache rien, quelle que soit la section. Elle reste FIXE à cette
 * position sur tout le site.
 *
 * Au clic : un chat d'assistant S'OUVRE — un formulaire de message :
 * titre + sous-titre, champ nom complet, champ adresse e-mail, zone de
 * message façon assistant IA avec bouton d'envoi à droite, et la petite
 * phrase légale en dessous. L'envoi compose un e-mail (site statique :
 * transmission fiable à 100 %).
 */

const LEGAL_NOTE =
  'Les informations saisies dans ce formulaire sont transmises par e-mail à ' +
  `${FOUNDER} (${BRAND}), responsable du traitement, uniquement pour répondre à votre ` +
  'demande et le cas échéant vous faire une proposition de formation. Base légale : ' +
  'mesure précontractuelle prise à votre demande. Les messages sont conservés au plus ' +
  'trois ans après le dernier échange, sauf si une relation commerciale s’engage.';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('chat-is-open', open);
    return () => document.body.classList.remove('chat-is-open');
  }, [open]);

  const valid =
    form.name.trim().length > 1 &&
    /\S+@\S+\.\S+/.test(form.email) &&
    form.message.trim().length > 3;

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    const subject = encodeURIComponent(`Message depuis le site — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Nom complet : ${form.name.trim()}\nE-mail : ${form.email.trim()}\n\nMessage :\n${form.message.trim()}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => {
      setSent(false);
      setOpen(false);
      setForm({ name: '', email: '', message: '' });
    }, 1600);
  };

  return (
    <>
      <button
        type="button"
        className={`chat-fab${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? 'Fermer le chat' : 'Ouvrir le chat — laisser un message'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
        )}
      </button>

      <div
        id="chat-panel"
        className={`chat-panel${open ? ' is-open' : ''}`}
        role="dialog"
        aria-label="Laisser un message"
        aria-hidden={!open}
      >
        <header className="chat-head">
          <span className="chat-head-dot" aria-hidden="true" />
          <div>
            <p className="chat-title">Laisser un message</p>
            <p className="chat-subtitle">
              Vous pouvez aussi écrire directement à{' '}
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
        </header>

        <form className="chat-form" onSubmit={submit}>
          <label className="chat-field">
            <span>Nom complet</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Votre nom et prénom"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              required
            />
          </label>
          <label className="chat-field">
            <span>Adresse e-mail</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="vous@exemple.fr"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              required
            />
          </label>

          {/* La zone de message, comme un chat d'assistant IA : champ
              grand + bouton d'envoi À DROITE du champ. */}
          <label className="chat-field chat-message">
            <span>Message</span>
            <div className="chat-input-row">
              <textarea
                name="message"
                rows="4"
                placeholder="Écrivez votre message…"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                required
              />
              <button
                type="submit"
                className="chat-send"
                aria-label="Envoyer le message"
                disabled={!valid}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m22 2-7 20-4-9-9-4 20-7z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </div>
          </label>

          <p className="chat-legal">{LEGAL_NOTE}</p>

          {sent && (
            <p className="chat-sent" role="status">
              Votre messagerie s’ouvre avec le message pré-rempli — il ne reste qu’à envoyer.
            </p>
          )}
        </form>
      </div>
    </>
  );
}
