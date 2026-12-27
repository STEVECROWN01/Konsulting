import { Html, Head, Main, NextScript } from 'next/document';
import { BRAND, FOUNDER, ROLE, EMAIL } from '../lib/brand';

const SITE_URL = 'https://lkonsulting.vercel.app/';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: BRAND,
  url: SITE_URL,
  email: EMAIL,
  founder: {
    '@type': 'Person',
    name: FOUNDER,
    jobTitle: ROLE,
  },
  address: {
    '@type': 'PostalAddress',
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
    'Accompagnement VAE',
  ],
};

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0e0a07" />
        {/* Logo signature : étoile à quatre branches du template Varrow (assets générés par scripts/gen_logo_etoile.py) */}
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
