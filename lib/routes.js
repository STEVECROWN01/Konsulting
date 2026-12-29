// ─────────────────────────────────────────────────────────────────────────
// ROUTES PROPRES — de VRAIES adresses sans dièse (retour 29/12, 5ᵉ revue).
//
// Chaque section du site possède son ADRESSE RÉELLE (/formations,
// /entreprises, /organismes, /ecoles, /temoignages…). next.config.js
// réécrit ces adresses vers la page d'accueil ; le routeur client
// (components/route-provider.js) fait ensuite défiler la page jusqu'à
// la section demandée, en douceur et rapidement.
//
// L'URL ne montre JAMAIS de « # » : ce sont de vraies pages, de vraies
// adresses, partageables et rechargeables.
// ─────────────────────────────────────────────────────────────────────────

/** Pages réelles (fichiers Next.js dédiés). */
export const REAL_PAGES = [
  '/mentions-legales',
  '/confidentialite',
  '/cookies',
  '/conditions-generales',
];

/**
 * Sections de la page d'accueil : adresse → identifiant DOM de la
 * section cible. L'ordre suit celui de la page.
 */
export const SECTION_ROUTES = [
  { path: '/', id: 'top', label: 'Accueil' },
  { path: '/formations', id: 'expertises', label: 'Formations' },
  { path: '/entreprises', id: 'publics-entreprises', label: 'Entreprise' },
  { path: '/organismes', id: 'publics-organismes', label: 'Organismes' },
  { path: '/ecoles', id: 'publics-ecoles', label: 'Écoles' },
  { path: '/apropos', id: 'apropos', label: 'À propos' },
  { path: '/parcours', id: 'parcours', label: 'Parcours' },
  { path: '/methode', id: 'methode', label: 'Méthode de travail' },
  { path: '/marque-blanche', id: 'marque-blanche', label: 'Marque blanche' },
  { path: '/temoignages', id: 'temoignages', label: 'Témoignages' },
  { path: '/faq', id: 'faq', label: 'Questions fréquentes' },
  { path: '/contact', id: 'contact', label: 'Contact' },
];

/** Alias acceptés (l'ancien vocabulaire du site reste valide). */
export const ROUTE_ALIASES = {
  '/expertises': '/formations',
  '/services': '/marque-blanche',
  '/publics': '/entreprises',
  '/resultats': '/formations',
  '/terrain': '/formations',
  '/conviction': '/apropos',
};

/**
 * Positions de scroll cibles pour les PAGES de la section « Publics
 * accompagnés » : la scène est pilotée par le défilement, chaque page
 * correspond à une progression précise de la scène (définie dans
 * components/publics.js — SEGMENTS).
 */
export const PUBLICS_PAGE_PROGRESS = {
  'publics-entreprises': 0,
  'publics-organismes': 0.46,
  'publics-ecoles': 0.95,
};

/**
 * Adresse d'une section DOM : « de vraies pages, de vraies sections,
 * sans dièse ».
 */
export function pathOf(id) {
  if (id === 'contenu') return '/';
  const found = SECTION_ROUTES.find((r) => r.id === id);
  return found ? found.path : null;
}
