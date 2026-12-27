import Head from 'next/head';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';
import Header from '../components/header';
import Hero from '../components/hero';
import Collage from '../components/collage';
import Dash from '../components/dash';
import About from '../components/about';
import Pratiques from '../components/pratiques';
import Layers from '../components/layers';
import Folio from '../components/folio';
import Publics from '../components/publics';
import Methode from '../components/methode';
import MarqueBlanche from '../components/marque-blanche';
import Process from '../components/process';
import References from '../components/references';
import Quotes from '../components/quotes';
import Themes from '../components/themes';
import Faq from '../components/faq';
import Footer from '../components/footer';

const SITE_URL = 'https://lkonsulting.vercel.app/';

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${BRAND} — Formation & accompagnement professionnel | ${FOUNDER}`}</title>
        <meta
          name="description"
          content={`${ROLE}, ${FOUNDER} accompagne entreprises, organismes de formation et établissements d’enseignement : management, hôtellerie, formation de formateurs, soft skills et intelligence artificielle. ${BASE}, France entière.`}
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={BRAND} />
        <meta property="og:locale" content="fr_FR" />
        <meta
          property="og:title"
          content={`${BRAND} — Formation & accompagnement professionnel | ${FOUNDER}`}
        />
        <meta
          property="og:description"
          content="Faire progresser les compétences. Faire évoluer les pratiques. Faire grandir les professionnels. Management, hôtellerie, formation de formateurs, soft skills et intelligence artificielle."
        />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:image" content={`${SITE_URL}assets/images/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`${BRAND} — Formation & accompagnement professionnel | ${FOUNDER}`}
        />
        <meta
          name="twitter:description"
          content="Formateur indépendant certifié : management, hôtellerie, formation de formateurs, soft skills et intelligence artificielle."
        />
        <meta name="twitter:image" content={`${SITE_URL}assets/images/og-image.jpg`} />
      </Head>

      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header />

      <main id="contenu">
        <Hero />
        <Collage />
        <Dash />
        <About />
        <Pratiques />
        <Layers />
        <Folio />
        <Publics />
        <Methode />
        <MarqueBlanche />
        <Process />
        <References />
        <Quotes />
        <Themes />
        <Faq />
      </main>

      <Footer />
    </>
  );
}
