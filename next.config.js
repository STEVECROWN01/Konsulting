/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // ── ADRESSES PROPRES, SANS DIÈSE (retour utilisateur du 29/12) ──
  // Chaque section du site possède une VRAIE adresse. Les réécritures
  // servent la page d'accueil pour ces adresses ; le routeur client
  // (components/route-provider.js) défile ensuite jusqu'à la section.
  async rewrites() {
    const sectionPaths = [
      '/formations',
      '/apropos',
      '/parcours',
      '/methode',
      '/marque-blanche',
      '/temoignages',
      '/faq',
      '/contact',
      '/entreprises',
      '/organismes',
      '/ecoles',
    ];
    const aliases = [
      '/expertises',
      '/services',
      '/publics',
      '/resultats',
      '/terrain',
      '/conviction',
    ];
    return [...sectionPaths, ...aliases].map((source) => ({
      source,
      destination: '/',
    }));
  },
};

module.exports = nextConfig;
