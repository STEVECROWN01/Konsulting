import { useEffect } from 'react';
import { SECTION_ROUTES, ROUTE_ALIASES, REAL_PAGES, PUBLICS_PAGE_PROGRESS } from '../lib/routes';

/**
 * Routeur à adresses PROPRES — « de vraies pages, de vraies sections,
 * de vraies adresses sans dièse » (retour utilisateur du 29/12).
 *
 * — chaque section possède une ADRESSE RÉELLE (/formations,
 *   /entreprises, /organismes, /ecoles, /temoignages…) ;
 * — un clic fait deux choses : history.pushState (l'adresse change,
 *   SANS dièse) + défilement smooth et rapide jusqu'à la section ;
 * — au chargement direct d'une adresse de section, la page défile
 *   jusqu'à elle (next.config.js réécrit l'adresse vers l'accueil) ;
 * — en défilant librement, l'adresse suit la section courante
 *   (replaceState discret) : l'URL reflète TOUJOURS la vraie section.
 */

const scrollToY = (y, smooth = true) => {
  window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: smooth ? 'smooth' : 'auto' });
};

/** Position document cible d'une section, en gérant les cas :
 *  — section classique : son sommet ;
 *  — PAGES de « Publics accompagnés » : progression précise de la
 *    scène épinglée (la 2ᵉ page doit se poser ENTIÈREMENT à l'écran) ;
 *  — repli mobile / sans animation : la carte posée correspondante. */
function targetOf(id) {
  if (id.startsWith('publics-')) {
    const scene = document.querySelector('.publics-scene');
    if (scene) {
      const rect = scene.getBoundingClientRect();
      const y = window.scrollY + rect.top;
      const vh = window.innerHeight;
      const scrollable = rect.height - vh;
      if (scrollable > 0) return y + PUBLICS_PAGE_PROGRESS[id] * scrollable - vh * 0.02;
      // Scène repliée (mobile / mouvement réduit) : la carte posée.
      const card = document.getElementById(id.replace('publics-', ''));
      if (card) return window.scrollY + card.getBoundingClientRect().top - 90;
      return y;
    }
  }
  const el = document.getElementById(id);
  if (!el) return null;
  /* Élément ancré à une PROGRESSION de scène épinglée (ex. le
     « Parcours » dans la scène « À propos ») : on défile la scène
     jusqu'à cette progression. */
  const scene = el.closest('[data-scene]');
  if (scene && el.dataset.sceneProgress) {
    const rect = scene.getBoundingClientRect();
    const vh = window.innerHeight;
    const scrollable = rect.height - vh;
    const y = window.scrollY + rect.top;
    return scrollable > 0
      ? y + parseFloat(el.dataset.sceneProgress) * scrollable
      : y;
  }
  return window.scrollY + el.getBoundingClientRect().top;
}

function go(path, { smooth = true, push = true } = {}) {
  const clean = ROUTE_ALIASES[path] || path;
  const route = SECTION_ROUTES.find((r) => r.path === clean);
  if (!route) return false;
  if (push && window.location.pathname !== clean) {
    window.history.pushState({ section: route.id }, '', clean);
  }
  const y = targetOf(route.id);
  if (y === null) return false;
  scrollToY(y, smooth);
  return true;
}

export default function RouteProvider({ children }) {
  useEffect(() => {
    const isHome = () => {
      const p = window.location.pathname;
      return p === '/' || SECTION_ROUTES.some((r) => r.path === p) || Object.keys(ROUTE_ALIASES).includes(p);
    };

    /* ── 1. Chargement direct d'une adresse de section ────────────── */
    const boot = () => {
      if (!isHome()) return;
      const clean = ROUTE_ALIASES[window.location.pathname] || window.location.pathname;
      const route = SECTION_ROUTES.find((r) => r.path === clean);
      if (!route || route.path === '/') return;
      // Un léger délai : les scènes mesurent leur géométrie au montage.
      window.setTimeout(() => {
        const y = targetOf(route.id);
        if (y !== null) scrollToY(y, false);
      }, 120);
    };

    /* ── 2. Clics : adresses propres + défilement smooth rapide ───── */
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const href = a.getAttribute('href');
      if (!href) return;

      // Liens internes « /section » — les vraies adresses du site.
      if (href.startsWith('/')) {
        if (REAL_PAGES.includes(href)) return; // vraies pages : navigation normale
        const clean = ROUTE_ALIASES[href] || href;
        const route = SECTION_ROUTES.find((r) => r.path === clean);
        if (!route) return; // adresse inconnue : navigation normale
        e.preventDefault();
        if (!isHome()) {
          // Depuis une page légale : vraie navigation, le boot défilera.
          window.location.assign(href);
          return;
        }
        go(clean);
        return;
      }

      // Ancres « #section » restantes (skip-link…) : jamais de dièse
      // dans l'URL — l'adresse devient celle de la section.
      if (href.startsWith('#') && href.length > 1 && isHome()) {
        const id = href.slice(1);
        const route = SECTION_ROUTES.find((r) => r.id === id);
        const el = document.getElementById(id);
        if (route || el) {
          e.preventDefault();
          if (route) go(route.path);
          else {
            const y = window.scrollY + el.getBoundingClientRect().top;
            scrollToY(y);
            window.history.replaceState({}, '', '/');
          }
        }
      }
    };

    /* ── 3. Défilement libre : l'adresse suit la section visible ──── */
    let activePath = null;
    let ticking = false;
    let raf = 0;
    const syncPath = () => {
      ticking = false;
      if (!isHome()) return;
      const vh = window.innerHeight;
      let current = null;
      SECTION_ROUTES.forEach((r) => {
        if (r.id.startsWith('publics-')) return;
        const el = document.getElementById(r.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Section dont le sommet a franchi le tiers supérieur de l'écran
        // et qui occupe encore l'espace : c'est elle qu'on lit.
        if (rect.top <= vh * 0.5 && rect.bottom > vh * 0.4) current = r.path;
      });
      // Les trois pages de « Publics accompagnés » portent la même
      // scène : l'adresse dépend de la progression de cette scène.
      const scene = document.querySelector('.publics-scene');
      if (scene) {
        const rect = scene.getBoundingClientRect();
        if (rect.top <= vh * 0.5 && rect.bottom > vh * 0.4) {
          const scrollable = rect.height - vh;
          const p = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
          current = p < 0.2 ? '/entreprises' : p < 0.72 ? '/organismes' : '/ecoles';
        }
      }
      if (current && current !== activePath) {
        activePath = current;
        window.history.replaceState({ section: current }, '', current);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(syncPath);
      }
    };

    const onPop = () => {
      if (!isHome()) return;
      const clean = ROUTE_ALIASES[window.location.pathname] || window.location.pathname;
      const route = SECTION_ROUTES.find((r) => r.path === clean);
      if (route) go(clean, { push: false });
    };

    boot();
    document.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('popstate', onPop);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('popstate', onPop);
      cancelAnimationFrame(raf);
    };
  }, []);

  return children;
}
