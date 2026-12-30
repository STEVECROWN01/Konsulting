import { useEffect, useRef, useState } from 'react';
import { EMAIL } from '../lib/brand';

/**
 * Icône de chat d'aide — épinglée dans l'angle inférieur droit de
 * l'écran, AU-DESSUS du trait de séparation du pied du hero (retours
 * 29/12 et 30/12).
 *
 * Retour 30/12 (7ᵉ revue) :
 * — le bouton DESCEND : il s'approche du trait horizontal du pied du
 *   hero sans le toucher ;
 * — la détection des zones orange couvre aussi LE HERO : le fond de la
 *   carte hero est porté par une couche « pointer-events: none »
 *   (.hero-card-bg) que elementsFromPoint ignore — on l'interroge
 *   DIRECTEMENT (géométrie du dégradé radial) ;
 * — le panneau est PLUS GRAND et SANS barre de défilement visible ;
 * — la phrase légale RGPD est SUPPRIMÉE du formulaire.
 *
 * Au clic : un chat d'assistant S'OUVRE — formulaire de message (nom,
 * e-mail, message façon assistant IA). L'envoi compose un e-mail (site
 * statique : transmission fiable à 100 %).
 */

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  /* Retour 30/12 (8ᵉ revue) : quand l'adresse e-mail ne respecte pas
     un format VALIDE, l'envoi reste bloqué — mais l'utilisateur doit
     savoir POURQUOI : un message ROUGE explicite vit sous le champ,
     dès que l'adresse saisie ne peut pas fonctionner ou qu'un envoi a
     été tenté. */
  const [tried, setTried] = useState(false);
  const fabRef = useRef(null);

  const EMAIL_RE = /\S+@\S+\.\S+/;
  const emailBad = form.email.length > 0 && !EMAIL_RE.test(form.email);
  const emailError = emailBad || (tried && !EMAIL_RE.test(form.email));

  /* ── Détection des zones ORANGE sous l'icône ─────────────────────
     Au scroll, on interroge la pile d'éléments sous le centre de
     l'icône, en s'arrêtant à la PREMIÈRE couche réellement opaque : ce
     qui est dessous n'est pas visible. Pour les dégradés radiaux des
     grandes cartes (orange franc dans l'angle inférieur droit — pile
     sous l'icône), on vérifie GÉOMÉTRIQUEMENT que le point de l'icône
     tombe dans la zone chaude du dégradé : seule une vraie zone orange
     fait basculer l'icône en « on-orange » (fond blanc, symbole
     orange).
     Retour 30/12 (7ᵉ revue) : LE HERO restait orange car son halo
     orange vit sur une couche « pointer-events: none » que
     elementsFromPoint N'EXCLUT de la pile — on interroge donc AUSSI
     directement les couches décoratives .hero-card-bg (même test
     géométrique du dégradé). */
  useEffect(() => {
    const fab = fabRef.current;
    if (!fab || typeof document.elementsFromPoint !== 'function') return undefined;

    const isOrange = (rr, gg, bb) =>
      rr >= 200 && gg >= 40 && gg <= 165 && bb < 115 && rr - bb > 95;

    /* Test géométrique d'un dégradé radial « chaud » : le point (fx, fy)
       tombe-t-il dans la zone orange franc du dégradé de l'élément ? */
    const radialHotAt = (el, cs, fx, fy) => {
      if (!cs.backgroundImage || cs.backgroundImage === 'none') return false;
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return false;
      const layers = cs.backgroundImage.split(
        /,\s*(?=(?:radial|linear)-gradient\()/
      );
      for (const layer of layers) {
        const pm = layer.match(
          /^radial-gradient\(\s*([\d.]+)%\s+([\d.]+)%\s+at\s+([\d.]+)%\s+([\d.]+)%\s*,/
        );
        if (!pm) continue;
        const ex = (parseFloat(pm[1]) / 100) * r.width;
        const ey = (parseFloat(pm[2]) / 100) * r.height;
        const cx = r.left + (parseFloat(pm[3]) / 100) * r.width;
        const cy = r.top + (parseFloat(pm[4]) / 100) * r.height;
        let hot = false;
        const stopRe =
          /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)(?:\s+(-?[\d.]+)(?:px|%)?)?/g;
        let s;
        while ((s = stopRe.exec(layer)) !== null) {
          const sa = s[4] === undefined ? 1 : parseFloat(s[4]);
          const pct = s[5] === undefined ? 0 : parseFloat(s[5]);
          if (pct <= 35 && sa >= 0.8 && isOrange(+s[1], +s[2], +s[3])) {
            hot = true;
          }
        }
        if (!hot) continue;
        const nr = Math.sqrt(
          ((fx - cx) / ex) ** 2 + ((fy - cy) / ey) ** 2
        );
        if (nr < 0.45) return true;
      }
      return false;
    };

    const check = () => {
      const box = fab.getBoundingClientRect();
      const fx = box.left + box.width / 2;
      const fy = box.top + box.height / 2;
      const stack = document.elementsFromPoint(fx, fy) || [];
      let onOrange = false;

      for (const el of stack) {
        if (el === fab || fab.contains(el) || el.contains(fab)) continue;
        const cs = getComputedStyle(el);
        if (
          cs.display === 'none' ||
          cs.visibility === 'hidden' ||
          parseFloat(cs.opacity) === 0
        ) {
          continue;
        }

        let verdict = null; // 'orange' | 'plain' | null (transparent)

        // 1. Dégradé radial porteur d'orange franc : la position de
        //    l'icône doit tomber DANS la zone chaude du dégradé.
        if (radialHotAt(el, cs, fx, fy)) verdict = 'orange';

        // 2. Couleur de fond plate : opaque → cette couche décide.
        if (verdict === null) {
          const m = cs.backgroundColor.match(
            /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/
          );
          if (m) {
            const a = m[4] === undefined ? 1 : parseFloat(m[4]);
            if (a >= 0.85) {
              verdict = isOrange(+m[1], +m[2], +m[3]) ? 'orange' : 'plain';
            } else if (a > 0.3 && isOrange(+m[1], +m[2], +m[3])) {
              verdict = 'orange';
            }
          }
        }

        if (verdict === 'orange') {
          onOrange = true;
          break;
        }
        if (verdict === 'plain') break; // opaque : rien dessous n'est visible
      }

      // 3. LE HERO : le halo orange de la carte vit sur une couche
      //    « pointer-events: none » (.hero-card-bg) ABSENTE de la pile
      //    elementsFromPoint — on la teste DIRECTEMENT (retour 30/12,
      //    7ᵉ revue : le bouton doit être blanc dans le hero).
      if (!onOrange) {
        for (const glow of document.querySelectorAll('.hero-card-bg')) {
          const r = glow.getBoundingClientRect();
          if (
            fx >= r.left && fx <= r.right && fy >= r.top && fy <= r.bottom &&
            radialHotAt(glow, getComputedStyle(glow), fx, fy)
          ) {
            onOrange = true;
            break;
          }
        }
      }
      fab.classList.toggle('on-orange', onOrange);
    };

    /* La vérification est PLANIFIÉE (rAF puis rappel différé) : au
       moment même de l'événement scroll, React n'a pas encore rendu
       l'état du hero (opacités de transition) — une vérification
       synchrone lirait des couches périmées. Le rattrapage à ~150 ms
       garantit une décision prise sur l'écran réellement affiché. */
    let raf = 0;
    let tid = 0;
    const scheduleCheck = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          check();
        });
      }
      clearTimeout(tid);
      tid = setTimeout(check, 150);
    };

    check();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(tid);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /* Retour 30/12 (7ᵉ revue) : le modal d'une formation propose
     « Discutons de votre projet » — le chat s'ouvre PAR L'ÉVÉNEMENT. */
  useEffect(() => {
    const openChat = () => setOpen(true);
    window.addEventListener('open-chat', openChat);
    return () => window.removeEventListener('open-chat', openChat);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('chat-is-open', open);
    return () => document.body.classList.remove('chat-is-open');
  }, [open]);

  /* Retour 31/12 (9ᵉ revue) : un clic N'IMPORTE OÙ en DEHORS du chat
     (pas seulement le bouton de fermeture) referme le panneau. Le
     bouton d'ouverture garde sa logique de bascule : un clic sur le
     bouton ou dans le panneau ne referme rien. */
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      const panel = document.getElementById('chat-panel');
      const fab = fabRef.current;
      if (!panel || !fab) return;
      if (e.target instanceof Node) {
        if (panel.contains(e.target) || fab.contains(e.target)) return;
      }
      setOpen(false);
    };
    /* Armé AU-DELÀ du geste qui ouvre : le pointerdown de l'ouverture
       est déjà passé quand cet effet s'installe — le délai évite tout
       accident avec un double événement. */
    const arm = window.setTimeout(() => {
      document.addEventListener('pointerdown', onDown);
    }, 60);
    return () => {
      window.clearTimeout(arm);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const valid =
    form.name.trim().length > 1 &&
    EMAIL_RE.test(form.email) &&
    form.message.trim().length > 3;

  const submit = (e) => {
    e.preventDefault();
    setTried(true);
    if (!valid) return;
    const subject = encodeURIComponent(`Message depuis le site — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Nom complet : ${form.name.trim()}\nE-mail : ${form.email.trim()}\n\nMessage :\n${form.message.trim()}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTried(false);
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
        ref={fabRef}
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
          <label className={`chat-field${emailError ? ' is-error' : ''}`}>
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
            {/* Message ROUGE explicite (8ᵉ revue) : l'utilisateur sait
                POURQUOI l'envoi ne part pas — le format doit être valide. */}
            {emailError && (
              <em className="chat-error" role="alert">
                Veuillez saisir une adresse e-mail valide — le format attendu
                est prenom@domaine.fr.
              </em>
            )}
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
