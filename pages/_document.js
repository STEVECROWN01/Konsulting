import { Html, Head, Main, NextScript } from 'next/document';

const SITE_URL = 'https://lkonsulting.vercel.app/';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'LK Konsulting',
  url: SITE_URL,
  email: 'claude.elkaim@lk-konsulting.com',
  founder: {
    '@type': 'Person',
    name: 'Claude Elkaim',
    jobTitle: 'Formateur indépendant certifié',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Pégomas',
    addressRegion: 'Provence-Alpes-Côte d’Azur',
    addressCountry: 'FR',
  },
  areaServed: { '@type': 'Country', name: 'France' },
  knowsAbout: [
    'Management',
    'Management hôtelier',
    'Formation de formateurs',
    'Soft skills',
    'Intelligence artificielle',
  ],
};

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        {/* Monogramme ΛK officiel — bichromie blanc sur noir */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="canonical" href={SITE_URL} />
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <link
          rel="preload"
          as="image"
          href="/assets/images/hero-formation-atelier.webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
