import { useEffect, useRef } from 'react';
import { BRAND, FOUNDER, ROLE, EMAIL, BASE } from '../lib/brand';

const NAV = [
  { href: '/#top', label: 'Accueil' },
  { href: '/#expertises', label: 'Expertises' },
  { href: '/#entreprises', label: 'Pour les entreprises' },
  { href: '/#organismes', label: 'Pour les organismes de formation' },
  { href: '/#apropos', label: 'À propos' },
  { href: '/#contact', label: 'Contact' },
];

const DOMAINES = [
  { href: '/#expertises', label: 'Management' },
  { href: '/#expertises', label: 'Hôtellerie' },
  { href: '/#expertises', label: 'Formation de formateurs' },
  { href: '/#expertises', label: 'Soft skills' },
  { href: '/#expertises', label: 'Intelligence artificielle' },
];

/**
 * Globe de particules : sphère de points orange en rotation,
 * avec deux anneaux orbitaux fins. Rendu canvas léger, adapté
 * aux dimensions du conteneur, respectant prefers-reduced-motion.
 */
function Globe() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let running = true;
    let rot = 0;

    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas.parentElement;
      canvas.width = w * DPR;
      canvas.height = h * DPR;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    /* Points répartis sur la sphère (fibonacci) */
    const N = 460;
    const pts = [];
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = i * 2.399963229728653;
      pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.3;

      ctx.clearRect(0, 0, w, h);

      /* halo */
      const halo = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 2.1);
      halo.addColorStop(0, 'rgba(255,110,40,0.16)');
      halo.addColorStop(0.55, 'rgba(255,90,31,0.05)');
      halo.addColorStop(1, 'rgba(255,90,31,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      /* anneaux orbitaux */
      ctx.lineWidth = DPR;
      [0.34, 0.5].forEach((k, ring) => {
        ctx.strokeStyle = `rgba(255,122,53,${0.24 - ring * 0.08})`;
        ctx.beginPath();
        ctx.ellipse(
          cx,
          cy,
          R * (1.28 + ring * 0.34),
          R * (0.36 + ring * 0.1),
          (-18 + ring * 32) * (Math.PI / 180),
          0,
          Math.PI * 2
        );
        ctx.stroke();
      });

      /* points */
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      for (let i = 0; i < N; i += 1) {
        const p = pts[i];
        const x2 = p.x * cos - p.z * sin;
        const z2 = p.x * sin + p.z * cos;
        const depth = (z2 + 1) / 2; // 0 derrière → 1 devant
        const px = cx + x2 * R;
        const py = cy + p.y * R * 0.96;
        const size = (0.5 + depth * 1.6) * DPR;
        const alpha = 0.14 + depth * 0.7;
        ctx.fillStyle = `rgba(${232 + Math.round(depth * 23)},${100 - Math.round(depth * 10)},${30},${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running && !reduced) {
        rot += 0.0035;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();

    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
      }
    });
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="globe-canvas" aria-hidden="true" />;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="globe-zone">
        <Globe />
        <p className="globe-caption">Interventions dans toute la France</p>
      </div>

      <div className="footer-grid">
        <div>
          <p className="footer-logo">
            {/* Logo provisoire fictif « K » — monogramme, bichromie blanc sur noir */}
            <img
              src="/assets/images/logo-k.png"
              alt=""
              width="28"
              height="28"
              decoding="async"
            />
            {BRAND}
          </p>
          <p className="footer-domains">
            Formation &amp; accompagnement professionnel : management,
            hôtellerie, formation de formateurs, soft skills et intelligence
            artificielle.
          </p>
          <p className="footer-identity">{FOUNDER} · {ROLE}</p>
          <p className="footer-place">
            Basé sur la {BASE}<br />
            Interventions en région PACA et dans toute la France.
          </p>
        </div>

        <nav aria-label="Domaines d’expertise">
          <p className="footer-label">Expertises</p>
          <ul className="footer-list">
            {DOMAINES.map((d) => (
              <li key={d.label}><a href={d.href}>{d.label}</a></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Navigation de pied de page">
          <p className="footer-label">Navigation</p>
          <ul className="footer-list">
            {NAV.map((n) => (
              <li key={n.href}><a href={n.href}>{n.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="footer-label">Contact</p>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${EMAIL}`}>E-mail : {EMAIL}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Demande de rendez-vous — ${BRAND}`)}`}>
                Prendre rendez-vous
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {BRAND} — Tous droits réservés.</p>
        <p className="footer-legal">
          <a href="/mentions-legales">Mentions légales</a>
          {' · '}
          <a href="/confidentialite">Politique de confidentialité</a>
        </p>
      </div>
    </footer>
  );
}
