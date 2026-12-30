import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Reveal from './reveal';
import StarLogo from './star-logo';
import ArrowFillButton from './ui/arrow-fill-button';
import { queueIntent } from './route-provider';
import { SECTION_ROUTES, ROUTE_ALIASES } from '../lib/routes';
import { BRAND, FOUNDER, ROLE, EMAIL, PHONE, BASE, CALENDLY_URL } from '../lib/brand';

/**
 * Globe de particules — signature du pied de page du template.
 *
 * Sphère de Fibonacci (460 points orange), deux anneaux orbitaux, halo
 * chaud, rotation continue et arcs de « vols » lumineux. La zone dédiée
 * est volontairement compacte (moitié de la hauteur d'origine) et le
 * globe s'adapte à cet espace. La mention « Intervention dans toute la
 * France » n'est plus une légende sous le globe : elle circule autour de
 * lui, portée par la ligne orbitale — le texte suit l'orbite en tournant
 * en continu, plus net sur l'arc avant. Le tout se met en pause hors
 * écran (IntersectionObserver) et respecte prefers-reduced-motion.
 */

/* Navigation du pied de page — retour 30/12 (7ᵉ revue) : plus
   d'option « Expertises » ; l'option « Écoles » vient JUSTE APRÈS
   « Organismes » et mène à la TROISIÈME page de la section « Publics
   accompagnés ». */
const NAV = [
  { href: '/entreprises', label: 'Entreprises' },
  { href: '/organismes', label: 'Organismes' },
  { href: '/ecoles', label: 'Écoles' },
  { href: '/temoignages', label: 'Témoignages' },
  { href: '/apropos', label: 'À propos' },
];

/* Expertises — retour 30/12 (7ᵉ revue) : chaque lien mène à la section
   Formations PRÉCISÉMENT OUVERTE sur la carte correspondante (carte
   affichée de face dans la pile) — l'index est celui de la carte dans
   components/folio.js. */
const EXPERTISES = [
  { href: '/formations', label: 'Management', card: 0 },
  { href: '/formations', label: 'Hôtellerie', card: 1 },
  { href: '/formations', label: 'Formation de formateurs', card: 2 },
  { href: '/formations', label: 'Soft skills', card: 3 },
  { href: '/formations', label: 'Intelligence artificielle', card: 4 },
  { href: '/formations', label: 'Accompagnement VAE', card: 5 },
];

// Réseaux sociaux du fondateur — icônes affichées, liens par défaut
// (pages d'accueil des plateformes) tant que les vrais comptes ne sont
// pas validés.
const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    color: '#0A66C2', // couleur officielle LinkedIn
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/',
    color: '#E4405F', // couleur officielle Instagram
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    color: '#1877F2', // couleur officielle Facebook
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
];

const ORBIT_TEXT = 'INTERVENTION DANS TOUTE LA FRANCE';


/* Les DEUX lignes orbitales portent la mention — chacune avec sa
   géométrie propre et sa PHASE (retour 28/12, 3ᵉ revue) : la seconde
   ligne est décalée d'une DEMI-ORBITE. Quand le texte de l'une passe
   DERRIÈRE le globe, celui de l'autre est déjà EN VUE sur l'arc avant —
   il y a TOUJOURS un texte qui circule à la vue. */
const RINGS = [
  { ax: 1.28, ay: 0.36, tilt: (-18 * Math.PI) / 180, phase: 0 },
  { ax: 1.62, ay: 0.46, tilt: (14 * Math.PI) / 180, phase: 0.5 },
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

    // ── Texte en orbite ────────────────────────────────────────────────
    // Table d'arc-length de l'ellipse : place les caractères à intervalle
    // régulier le long de la ligne orbitale, avec un décalage animé (le
    // texte circule autour du globe). L'alpha suit la profondeur : net sur
    // l'arc avant, estompé derrière.
    // Le grand axe de CHAQUE orbite s'ajuste à la largeur réelle du
    // canvas : les mentions restent entières, jamais clippées par un
    // bord, et chaque anneau est ENTIER (retour 28/12 soir).
    const ringFit = (R, w, ax) => Math.min(1, (w / 2 - 16) / (R * ax));
    const buildArcTable = (a, b) => {
      const N = 180;
      const step = (Math.PI * 2) / N;
      const pts2 = [];
      let total = 0;
      for (let i = 0; i <= N; i += 1) {
        const t = i * step;
        const x = a * Math.cos(t);
        const y = b * Math.sin(t);
        if (i > 0) {
          total += Math.hypot(x - pts2[i - 1].x, y - pts2[i - 1].y);
        }
        pts2.push({ x, y, t, s: total });
      }
      return { pts: pts2, len: total };
    };
    const arcTables = {};

    const drawOrbitText = (now, cx, cy, R, w, ring) => {
      const a = R * ring.ax * ringFit(R, w, ring.ax);
      const b = R * ring.ay * ringFit(R, w, ring.ax);
      const key = `${Math.round(R)}-${ring.ax}`;
      if (!arcTables[key]) arcTables[key] = buildArcTable(a, b);
      const { pts: tbl, len } = arcTables[key];

      // Gabarit lisible : la portion de l'orbite dont la tangente est
      // raisonnablement horizontale (une lettre posée sur une tangente
      // verticale serait illisible — on n'y écrit pas). Sur écran compact,
      // on resserre encore : les lettres ne vivent que sur l'arc bas, le
      // globe reste dégagé et le texte reste lisible. (Compact se
      // mesure en PIXELS CSS : w est déjà multiplié par le dpr.)
      const compact = w / dpr < 620;
      const SLOPE_MAX = compact ? 0.5 : 0.85;
      const FRONT_MIN = compact ? 0.16 : 0.04;
      // Gabarit VISIBLE complet : tangente assez plate ET lettre sur l'arc
      // avant (au-dessus de la ligne médiane, la lettre est derrière le
      // globe). La taille du texte s'ajuste à ce gabarit réel : centrée,
      // une copie complète est lisible en entier.
      const cosT = Math.cos(ring.tilt);
      const sinT = Math.sin(ring.tilt);
      const yMax = Math.sqrt((a * sinT) ** 2 + (b * cosT) ** 2);
      let band = 0;
      for (let i = 1; i < tbl.length; i += 1) {
        const dx = tbl[i].x - tbl[i - 1].x;
        const dy = tbl[i].y - tbl[i - 1].y;
        const slope = Math.abs(dy / (Math.abs(dx) || 1e-4));
        const yT = tbl[i].x * sinT + tbl[i].y * cosT;
        const front = yT / (yMax || 1);
        if (slope < SLOPE_MAX && front > FRONT_MIN + 0.08) band += Math.hypot(dx, dy);
      }

      // Retour 29/12 (5ᵉ revue) : la mention PARCOURT LA LIGNE
      // ENTIÈRE. Elle ne disparaît plus sur les côtés — le corps est
      // calé sur une portion confortable de la circonférence complète
      // et chaque lettre reste visible du début à la fin du tour.
      const chars = Array.from(ORBIT_TEXT);
      const TRACK = 0.22;
      ctx.font = `600 ${dpr}px Inter, system-ui, -apple-system, sans-serif`;
      const unit = chars.reduce((v, c) => v + ctx.measureText(c).width + TRACK * dpr, 0);
      let fs = (len * 0.44 * dpr) / unit;
      fs = Math.max(8 * dpr, Math.min(14.5 * dpr, fs));
      ctx.font = `600 ${fs}px Inter, system-ui, -apple-system, sans-serif`;
      const widths = chars.map((c) => ctx.measureText(c).width + fs * TRACK);

      // Révolution : ~26 s le tour complet de l'orbite (pose immédiate si
      // mouvement réduit : le texte reste alors posé sur l'arc avant).
      // La PHASE de chaque anneau décale son départ : les deux mentions
      // ne sont JAMAIS derrière le globe en même temps.
      const speed = len / 26000;
      const S = reduce
        ? len * (0.25 + ring.phase * 0.5)
        : (now * speed + ring.phase * len) % len;

      // Position (et visibilité) d'un point d'arc sur l'ellipse inclinée.
      const pointAt = (sRaw) => {
        const ss = (((sRaw % len) + len) % len);
        let lo = 0;
        let hi = tbl.length - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (tbl[mid].s < ss) lo = mid + 1;
          else hi = mid;
        }
        const p1 = tbl[Math.max(lo - 1, 0)];
        const p2 = tbl[lo];
        const seg = (p2.s - p1.s) || 1;
        const f = Math.min(1, Math.max(0, (ss - p1.s) / seg));
        const t = p1.t + (p2.t - p1.t) * f;
        const ex = a * Math.cos(t);
        const ey = b * Math.sin(t);
        const x = ex * Math.cos(ring.tilt) - ey * Math.sin(ring.tilt);
        const y = ex * Math.sin(ring.tilt) + ey * Math.cos(ring.tilt);
        return { x: cx + x, y: cy + y, front: y / (yMax || 1), slope: seg === 1 ? 0 : Math.abs((p2.y - p1.y) / (Math.abs(p2.x - p1.x) || 1e-4)) };
      };

      // UNE copie par ligne, qui parcourt LE CERCLE COMPLET : la
      // mention suit la ligne orbitale sur TOUTE sa longueur — jamais
      // de fondu de disparition sur les côtés. Derrière le globe (qui
      // est une sphère de particules transparente, on voit le derrière
      // tourner), les lettres s'attèdent à peine, sans jamais
      // s'effacer.
      const drawCopy = (origin) => {
        let cursor = 0;
        for (let k = 0; k < chars.length; k += 1) {
          const w = widths[k];
          cursor += w / 2;
          const p = pointAt(origin - cursor);
          const front = Math.min(1, Math.max(-1, p.front));
          const alpha = 0.5 + 0.5 * (front * 0.5 + 0.5);
          ctx.fillStyle = `rgba(255,208,176,${alpha.toFixed(3)})`;
          ctx.fillText(chars[k], p.x - w / 2, p.y + fs * 0.34);
          cursor += w / 2;
        }
      };
      drawCopy(S);
    };

    const draw = (now) => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const R = 0.38 * Math.min(w, h);

      ctx.clearRect(0, 0, w, h);

      // Halo chaud — cercle STRICTEMENT CONTENU dans le canvas : le
      // dégradé atteint l'alpha zéro avant le bord le plus proche,
      // aucune limite rectangulaire du canvas n'est perceptible.
      const haloR = Math.min(w, h) * 0.48;
      const halo = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, haloR);
      halo.addColorStop(0, 'rgba(255,110,40,0.14)');
      halo.addColorStop(0.5, 'rgba(255,90,31,0.035)');
      halo.addColorStop(1, 'rgba(255,90,31,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Anneaux orbitaux — ajustés à la largeur réelle du canvas :
      // AUCUN bord ne coupe l'ellipse (retour 28/12 soir).
      ctx.lineWidth = dpr;
      RINGS.forEach((ring, t) => {
        const fit = ringFit(R, w, ring.ax);
        ctx.strokeStyle = `rgba(255,122,53,${0.24 - 0.08 * t})`;
        ctx.beginPath();
        ctx.ellipse(cx, cy, R * ring.ax * fit, R * ring.ay * fit, ring.tilt, 0, 2 * Math.PI);
        ctx.stroke();
      });

      // Texte en orbite — la mention circule sur CHACUNE des deux
      // lignes orbitales.
      RINGS.forEach((ring) => {
        drawOrbitText(now, cx, cy, R, w, ring);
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

const GIANT_WORD = 'Konsulting';

/* Définition du filtre liquide — turbulence + carte de déplacement.
   La turbulence ondule en continu (SMIL) ; l'intensité de la
   déformation est pilotée en JS (attribut scale de feDisplacementMap). */
function LiquidDefs() {
  return (
    <svg className="liquid-defs" aria-hidden="true" focusable="false">
      <defs>
        <filter
          id="liquid-warp"
          x="-45%"
          y="-45%"
          width="190%"
          height="190%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.016 0.064"
            numOctaves="2"
            seed="9"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur="7s"
              values="0.016 0.064;0.024 0.098;0.016 0.064"
              repeatCount="indefinite"
            />
          </feTurbulence>
          <feDisplacementMap
            id="liquid-disp"
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

/* Nom géant « liquide » — retour 28/12 (3ᵉ revue) : au survol du nom
   Konsulting affiché en grand, un LIQUID MOTION vit À L'INTÉRIEUR DES
   LETTRES — chaque lettre réagit individuellement, uniquement la
   partie survolée. La déformation ondule tant que la lettre est
   survolée puis s'apaise en douceur quand le curseur s'éloigne. */
function GiantName() {
  const lettersRef = useRef([]);
  const wrapRef = useRef(null);
  const hoverCount = useRef(0);

  /* Pose en montant quand le footer arrive à l'écran. */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          el.classList.toggle('is-in', entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const letters = lettersRef.current.filter(Boolean);
    if (letters.length === 0) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const disp = document.getElementById('liquid-disp');
    if (!disp) return undefined;

    let raf = 0;
    let scale = 0;
    let running = true;
    const timers = new Map();

    const tick = (now) => {
      // Enveloppe liquide : la déformation ondule tant qu'une lettre
      // est survolée, puis s'apaise vers zéro quand le curseur sort.
      const target =
        hoverCount.current > 0 ? 12 + 4.5 * Math.sin(now / 240) : 0;
      scale += (target - scale) * 0.12;
      disp.setAttribute('scale', scale.toFixed(2));
      if (running) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onEnter = (i) => () => {
      const t = timers.get(i);
      if (t) {
        clearTimeout(t);
        timers.delete(i);
      } else {
        hoverCount.current += 1;
      }
      letters[i].classList.add('is-liquid');
    };
    const onLeave = (i) => () => {
      // Grâce de 550 ms : la déformation retombe pendant que le filtre
      // est encore appliqué — aucune coupure brusque.
      timers.set(
        i,
        setTimeout(() => {
          timers.delete(i);
          hoverCount.current = Math.max(0, hoverCount.current - 1);
          letters[i].classList.remove('is-liquid');
        }, 550)
      );
    };

    const handlers = letters.map((el, i) => {
      const enter = onEnter(i);
      const leave = onLeave(i);
      el.addEventListener('pointerenter', enter);
      el.addEventListener('pointerleave', leave);
      return { enter, leave };
    });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      timers.forEach((t) => clearTimeout(t));
      letters.forEach((el, i) => {
        el.removeEventListener('pointerenter', handlers[i].enter);
        el.removeEventListener('pointerleave', handlers[i].leave);
        el.classList.remove('is-liquid');
      });
    };
  }, []);

  return (
    <div className="footer-giant" ref={wrapRef} aria-hidden="true">
      {GIANT_WORD.split('').map((ch, i) => (
        <b
          className="gl"
          key={`${ch}-${i}`}
          ref={(el) => {
            lettersRef.current[i] = el;
          }}
        >
          {ch}
        </b>
      ))}
    </div>
  );
}

export default function Footer() {
  const router = useRouter();

  /* Retour 30/12 (8ᵉ revue) : depuis une page LÉGALE (mentions,
     confidentialité, cookies, CGV), chaque lien du footer doit ramener
     À LA PAGE qu'il désigne — navigation CLIENT-SIDE, sans
     rechargement, et atterrissage PRÉCIS là où il doit mener. */
  const onHome = () => {
    const p = window.location.pathname;
    return (
      p === '/' ||
      SECTION_ROUTES.some((r) => r.path === p) ||
      Object.keys(ROUTE_ALIASES).includes(p)
    );
  };

  /* Lien « Konsulting » de la première colonne : depuis une page
     légale, il ramène à LA PREMIÈRE PAGE (accueil) — plus jamais un
     simple retour en haut de la page courante ; sur l'accueil, il
     remonte en douceur au sommet. */
  const onBrandClick = (e) => {
    e.preventDefault();
    if (onHome()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  return (
    <footer className="site-footer">
      {/* Nom du site en GRAND, en arrière-plan, tout en bas — d'après
          le design « cinematic footer » : lettres dessinées, remplissage
          dégradé subtil. Au survol : LIQUID MOTION à l'intérieur des
          lettres (retour 28/12, 3ᵉ revue). */}
      <GiantName />
      <LiquidDefs />

      {/* ── Première partie du footer : l'appel à l'action ──────────
          Le 3D est totalement à droite ; le nom de section, le titre,
          la description et les CTA sont alignés à gauche. */}
      <section className="footer-cta" id="contact" aria-label="Contact">
        <div className="container footer-cta-grid">
          <div className="footer-cta-copy">
            {/* Retour 28/12 soir : « Contact » n'est pas un nom de
                section professionnel — renommé. */}
            <Reveal as="p" className="kicker">Parlons-en</Reveal>
            <Reveal as="h2" className="footer-cta-title" split="words">
              Et si nous faisions progresser vos compétences ensemble&nbsp;?
            </Reveal>
            {/* Retour 28/12 : une seule phrase de description (avec les
                infos du site de référence : programmes sur demande,
                devis sous 48 h), plus de note sous les CTA. */}
            <Reveal as="p" className="footer-cta-lead" delay={110}>
              Programmes de formation sur demande, devis personnalisé sous
              48&nbsp;h — que vous représentiez une entreprise, un organisme de
              formation ou un établissement d’enseignement.
            </Reveal>
            <Reveal as="p" className="footer-cta-strong" delay={150}>
              Parlons de votre besoin. Construisons une réponse adaptée.
            </Reveal>
            {/* Retour 30/12 (7ᵉ revue) : « Demander un devis » est un
                bouton BLANC TOUT SIMPLE — PLUS AUCUN fond circulaire
                autour de la flèche (la flèche oblique ascendante reste) ;
                le clic ouvre le modal de devis au design « Center Morph ».
                « Prendre rendez-vous » à DROITE, fond ORANGE, ouvre
                Calendly — design « Arrow Fill Button ». */}
            <Reveal className="footer-cta-actions" delay={190}>
              <button
                type="button"
                className="btn-plain btn-devis"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('open-devis'));
                }}
              >
                Demander un devis
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </button>
              <ArrowFillButton
                className="btn-rdv"
                btnText="Prendre rendez-vous"
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
              />
            </Reveal>
          </div>

          <div className="footer-globe" aria-label="Intervention dans toute la France">
            <Globe />
          </div>
        </div>
      </section>

      {/* Trait horizontal de séparation entre l'appel et les colonnes */}
      <div className="footer-sep" aria-hidden="true" />

      <div className="footer-grid">
        {/* Première colonne : logo cliquable (retour au HAUT par le
            scroll — le logo du HEADER, lui, RECHARGE la page), ligne
            d'activité raccourcie, identité, lieu, e-mail et téléphone
            par défaut. (Retour 30/12, 6ᵉ revue : les réseaux sociaux
            vivent désormais dans la QUATRIÈME colonne, SOUS les liens
            « Autres liens » — plus ici.) */}
        <div>
          <a
            href="/"
            className="footer-logo"
            aria-label={`${BRAND} — retour à l’accueil`}
            onClick={onBrandClick}
          >
            <StarLogo size={28} title={`${BRAND} — logo étoile`} />
            {BRAND}
          </a>
          <p className="footer-domains">
            Formation &amp; accompagnement professionnel
          </p>
          <p className="footer-identity">{FOUNDER} · {ROLE}</p>
          <p className="footer-place">
            Basé sur la {BASE}
            <br />
            Interventions en région PACA et dans toute la France.
          </p>
          {/* Retour 30/12 (7ᵉ revue) : le TÉLÉPHONE vient AVANT
              l'adresse e-mail (l'inverse était une coquille). */}
          <ul className="footer-contact-list">
            <li>
              <a href="tel:+33612345678" className="footer-phone">{PHONE}</a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="footer-mail">{EMAIL}</a>
            </li>
          </ul>
        </div>

        <nav aria-label="Domaines d’expertise">
          <p className="footer-label">Expertises</p>
          <ul className="footer-list">
            {EXPERTISES.map((e) => (
              <li key={e.label}>
                {/* Lien PROFOND : la section Formations s'ouvre
                    PRÉCISÉMENT sur CETTE carte (la carte correspondante
                    se retrouve de face, ouverte, dans la pile).
                    Retour 30/12 (8ᵉ revue) : depuis une page LÉGALE, le
                    clic navigue en CLIENT-SIDE vers l'accueil (sans
                    rechargement) — l'intention est mémorisée puis la
                    pile s'ouvre à la carte demandée. */}
                <a
                  href={e.href}
                  data-folio-card={e.card}
                  onClick={(ev) => {
                    ev.preventDefault();
                    ev.stopPropagation();
                    if (!onHome()) {
                      queueIntent({ formationCard: e.card });
                      router.push(e.href);
                      return;
                    }
                    if (window.location.pathname !== e.href) {
                      window.history.pushState({ section: 'expertises' }, '', e.href);
                    }
                    window.dispatchEvent(
                      new CustomEvent('open-formation-card', { detail: { index: e.card } })
                    );
                  }}
                >
                  {e.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Navigation de pied de page">
          <p className="footer-label">Navigation</p>
          <ul className="footer-list">
            {NAV.map((n) => {
              /* Retour 30/12 (8ᵉ revue) : « À propos » ne se CONTENTE PLUS
                 d'amener à la section — la carte s'ouvre D'ELLE-MÊME :
                 la section arrive à l'écran, la carte glisse depuis
                 l'angle inférieur droit jusqu'au centre, puis s'ouvre
                 à vitesse normale jusqu'à montrer TOUT son contenu —
                 sans qu'on ait besoin de scroller. Depuis une page
                 légale : navigation CLIENT-SIDE, puis même scénario. */
              const isApropos = n.href === '/apropos';
              return (
                <li key={n.href}>
                  <a
                    href={n.href}
                    onClick={
                      isApropos
                        ? (ev) => {
                            ev.preventDefault();
                            ev.stopPropagation();
                            if (!onHome()) {
                              queueIntent({ openAbout: true });
                              router.push('/apropos');
                              return;
                            }
                            if (window.location.pathname !== '/apropos') {
                              window.history.pushState({ section: 'apropos' }, '', '/apropos');
                            }
                            const scene = document.querySelector('.about-scene');
                            if (scene) {
                              const rect = scene.getBoundingClientRect();
                              const vh = window.innerHeight;
                              const scrollable = rect.height - vh;
                              const y =
                                scrollable > 0
                                  ? window.scrollY + rect.top
                                  : window.scrollY + rect.top - 80;
                              window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: 'smooth' });
                            }
                            window.setTimeout(
                              () => window.dispatchEvent(new CustomEvent('open-about')),
                              520
                            );
                          }
                        : undefined
                    }
                  >
                    {n.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Quatrième colonne : les AUTRES LIENS — mentions légales,
            confidentialité, cookies, conditions générales — puis les
            RÉSEAUX SOCIAUX en couleurs officielles SOUS ces liens
            (retour 30/12, 6ᵉ revue : l'ensemble des icônes revient
            DANS CETTE COLONNE, en dessous des liens légaux). */}
        <nav aria-label="Autres liens">
          <p className="footer-label">Autres liens</p>
          <ul className="footer-list">
            <li><a href="/mentions-legales">Mentions légales</a></li>
            <li><a href="/confidentialite">Politique de confidentialité</a></li>
            <li><a href="/cookies">Cookies</a></li>
            <li><a href="/conditions-generales">Conditions générales</a></li>
          </ul>
          <ul className="footer-social" aria-label="Réseaux sociaux">
            {SOCIALS.map((soc) => (
              <li key={soc.name}>
                <a
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  title={soc.name}
                  className="footer-social-link"
                  style={{ '--brand-color': soc.color }}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d={soc.path} fill="currentColor" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Copyright CENTRÉ horizontalement — les liens légaux vivent
          désormais dans la colonne « Autres liens » (retour 29/12). */}
      <div className="footer-bottom">
        <p>© {BRAND} — Tous droits réservés.</p>
      </div>
    </footer>
  );
}
