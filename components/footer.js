import { useEffect, useRef } from 'react';
import { BRAND, FOUNDER, ROLE, EMAIL, BASE } from '../lib/brand';

/**
 * Globe de particules — signature du pied de page du template.
 *
 * Sphère de Fibonacci (460 points orange), deux anneaux orbitaux, halo
 * chaud, rotation continue — et, comme sur le template, des arcs de
 * « vols » qui partent de points du globe en trails lumineux : chaque
 * arc naît, file vers sa destination et s'efface, en boucle. Le tout
 * se met en pause hors écran (IntersectionObserver) et respecte
 * prefers-reduced-motion (pose immédiate).
 */

const NAV = [
  { href: '/#top', label: 'Accueil' },
  { href: '/#expertises', label: 'Expertises' },
  { href: '/#entreprises', label: 'Pour les entreprises' },
  { href: '/#organismes', label: 'Pour les organismes de formation' },
  { href: '/#apropos', label: 'À propos' },
  { href: '/#contact', label: 'Contact' },
];

const EXPERTISES = [
  { href: '/#expertises', label: 'Management' },
  { href: '/#expertises', label: 'Hôtellerie' },
  { href: '/#expertises', label: 'Formation de formateurs' },
  { href: '/#expertises', label: 'Soft skills' },
  { href: '/#expertises', label: 'Intelligence artificielle' },
];

function Globe() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rot = 0;
    let running = true;
    let raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas.parentElement;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    // Sphère de Fibonacci
    const pts = [];
    for (let i = 0; i < 460; i += 1) {
      const y = 1 - (i / 459) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = 2.399963229728653 * i;
      pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    }

    // Arcs de vols : quelques points de départ fixes sur la sphère,
    // destinations renouvelées ; chaque arc vit ~2,4 s.
    const flightSpots = [40, 96, 155, 210, 268, 330, 395, 448].map((i) => pts[i]);
    const arcs = [];
    const spawnArc = (now) => {
      const from = flightSpots[Math.floor(Math.random() * flightSpots.length)];
      const to = flightSpots[Math.floor(Math.random() * flightSpots.length)];
      if (from === to) return;
      arcs.push({ from, to, born: now, life: 2200 + Math.random() * 700 });
      if (arcs.length > 5) arcs.shift();
    };

    // Point 3D → coordonnée écran avec la rotation courante.
    const project = (p, cx, cy, R) => {
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      const x = p.x * cos - p.z * sin;
      const z = p.x * sin + p.z * cos;
      const depth = (z + 1) / 2; // 0 arrière → 1 avant
      return {
        sx: cx + x * R,
        sy: cy + p.y * R * 0.96,
        depth,
      };
    };

    const draw = (now) => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const R = 0.3 * Math.min(w, h);

      ctx.clearRect(0, 0, w, h);

      // Halo chaud
      const halo = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 2.1);
      halo.addColorStop(0, 'rgba(255,110,40,0.16)');
      halo.addColorStop(0.55, 'rgba(255,90,31,0.05)');
      halo.addColorStop(1, 'rgba(255,90,31,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Anneaux orbitaux
      ctx.lineWidth = dpr;
      [0.34, 0.5].forEach((e, t) => {
        ctx.strokeStyle = `rgba(255,122,53,${0.24 - 0.08 * t})`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * (1.28 + 0.34 * t), R * (0.36 + 0.1 * t), (Math.PI / 180) * (-18 + 32 * t), 0, 2 * Math.PI);
        ctx.stroke();
      });

      // Particules
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      for (let i = 0; i < 460; i += 1) {
        const p = pts[i];
        const x = p.x * cos - p.z * sin;
        const z = p.x * sin + p.z * cos;
        const depth = (z + 1) / 2;
        const px = cx + x * R;
        const py = cy + p.y * R * 0.96;
        const size = (0.5 + 1.6 * depth) * dpr;
        const alpha = 0.14 + 0.7 * depth;
        ctx.fillStyle = `rgba(${232 + Math.round(23 * depth)},${100 - Math.round(10 * depth)},30,${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, 2 * Math.PI);
        ctx.fill();
      }

      // Arcs de vols (trails)
      for (let k = arcs.length - 1; k >= 0; k -= 1) {
        const arc = arcs[k];
        const t = (now - arc.born) / arc.life;
        if (t >= 1) {
          arcs.splice(k, 1);
          continue;
        }
        const a = project(arc.from, cx, cy, R);
        const b = project(arc.to, cx, cy, R);
        // Arc quadratique bombé vers l'extérieur
        const mx = (a.sx + b.sx) / 2;
        const my = (a.sy + b.sy) / 2;
        const dx = mx - cx;
        const dy = my - cy;
        const len = Math.sqrt(dx * dx + dy * dy) || 1;
        const lift = R * 0.5;
        const qx = mx + (dx / len) * lift;
        const qy = my + (dy / len) * lift;

        // Tête : 0 → 1 puis retour 1 → 0 (aller-retour du trail)
        const head = t < 0.5 ? t * 2 : 1;
        const tail = t < 0.5 ? 0 : (t - 0.5) * 2;
        const fade = t < 0.85 ? 1 : 1 - (t - 0.85) / 0.15;

        const pt = (u) => {
          const iu = 1 - u;
          return {
            x: iu * iu * a.sx + 2 * iu * u * qx + u * u * b.sx,
            y: iu * iu * a.sy + 2 * iu * u * qy + u * u * b.sy,
          };
        };
        ctx.strokeStyle = `rgba(255,140,80,${0.55 * fade})`;
        ctx.lineWidth = 1.2 * dpr;
        ctx.beginPath();
        const steps = 24;
        for (let s = 0; s <= steps; s += 1) {
          const u = tail + ((head - tail) * s) / steps;
          const p = pt(u);
          if (s === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Tête lumineuse
        const hp = pt(head);
        ctx.fillStyle = `rgba(255,190,150,${0.9 * fade})`;
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, 1.8 * dpr, 0, 2 * Math.PI);
        ctx.fill();
      }

      if (running && !reduce) {
        rot += 0.0035;
        if (Math.random() < 0.012) spawnArc(now);
        raf = requestAnimationFrame(draw);
      }
    };

    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
      if (running) raf = requestAnimationFrame(draw);
      else cancelAnimationFrame(raf);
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
            <img src="/assets/images/logo-k.png" alt="" width="28" height="28" decoding="async" />
            {BRAND}
          </p>
          <p className="footer-domains">
            Formation &amp; accompagnement professionnel : management, hôtellerie,
            formation de formateurs, soft skills et intelligence artificielle.
          </p>
          <p className="footer-identity">{FOUNDER} · {ROLE}</p>
          <p className="footer-place">
            Basé sur la {BASE}
            <br />
            Interventions en région PACA et dans toute la France.
          </p>
        </div>

        <nav aria-label="Domaines d’expertise">
          <p className="footer-label">Expertises</p>
          <ul className="footer-list">
            {EXPERTISES.map((e) => (
              <li key={e.label}><a href={e.href}>{e.label}</a></li>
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
            <li><a href={`mailto:${EMAIL}`}>E-mail : {EMAIL}</a></li>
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
