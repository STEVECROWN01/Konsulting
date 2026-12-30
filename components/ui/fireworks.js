import { useEffect, useRef } from 'react';

/**
 * Feu d'artifice — retours du 31/12 (9ᵉ revue).
 *
 * À l'envoi d'une demande de devis : l'artifice EXPLOSE depuis le
 * point exact du clic sur le bouton d'envoi (l'origine est convertie
 * en coordonnées du panneau), puis il CONTINUE de pleuvoir dans le
 * modal — de nouvelles gerbes partent régulièrement, leurs
 * particules retombent avec la gravité — jusqu'à la fermeture.
 *
 * Le canvas vit DANS le panneau du modal (position absolue,
 * pointer-events: none) : l'artifice reste contenu par les coins
 * arrondis du panneau (overflow: hidden).
 */
export default function Fireworks({ active, origin, duration = 3000 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = canvas.parentElement.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    /* Palette du site : orange, braise, or, blanc, vert du succès. */
    const COLORS = ['#ff5a1f', '#ff8c5a', '#ffb347', '#ffd47e', '#ffffff', '#23b573'];

    const parts = [];
    const spawn = (x, y, n) => {
      for (let i = 0; i < n; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const sp = 2.1 + Math.random() * 6.2;
        parts.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 1.4,
          life: 1,
          decay: 0.008 + Math.random() * 0.012,
          size: 1.7 + Math.random() * 2.2,
          color: COLORS[(Math.random() * COLORS.length) | 0],
        });
      }
    };

    /* La PREMIÈRE gerbe part EXACTEMENT du clic du bouton d'envoi. */
    let elapsed = 0;
    let next = 300 + Math.random() * 180;
    const start = origin
      ? { x: Math.min(Math.max(origin.x, 6), w - 6), y: Math.min(Math.max(origin.y, 6), h - 6) }
      : { x: w / 2, y: h * 0.38 };
    spawn(start.x, start.y, 68);

    let raf = 0;
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(2.5, (now - last) / 16.67);
      last = now;
      elapsed += dt * 16.67;

      // Gerbes suivantes : elles continuent de tomber dans le modal.
      next -= dt * 16.67;
      if (next <= 0 && elapsed < duration - 420) {
        spawn(
          w * (0.14 + Math.random() * 0.72),
          h * (0.1 + Math.random() * 0.58),
          30 + ((Math.random() * 24) | 0)
        );
        next = 320 + Math.random() * 280;
      }

      ctx.clearRect(0, 0, w, h);
      for (let i = parts.length - 1; i >= 0; i -= 1) {
        const p = parts[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.085 * dt; // gravité : la gerbe retombe
        p.vx *= Math.pow(0.988, dt);
        p.vy *= Math.pow(0.992, dt);
        p.life -= p.decay * dt;
        if (p.life <= 0 || p.y > h + 8) {
          parts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * Math.max(0.35, p.life), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [active, origin, duration]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
}
