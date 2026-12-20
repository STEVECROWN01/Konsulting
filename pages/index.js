import Head from 'next/head';
import Header from '../components/header';
import Hero from '../components/hero';
import Conviction from '../components/conviction';
import Expertises from '../components/expertises';
import Publics from '../components/publics';
import Methode from '../components/methode';
import Apropos from '../components/apropos';
import Preuves from '../components/preuves';
import FaqCta from '../components/faq';
import Footer from '../components/footer';

const SITE_URL = 'https://lkonsulting.vercel.app/';

export default function Home() {
  return (
    <>
      <Head>
        <title>LK Konsulting — Formation &amp; accompagnement professionnel | Claude Elkaim</title>
        <meta
          name="description"
          content="Formateur indépendant certifié, Claude Elkaim accompagne entreprises, organismes de formation et établissements d’enseignement : management, hôtellerie, formation de formateurs, soft skills et intelligence artificielle. Pégomas, Côte d’Azur, France entière."
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="LK Konsulting" />
        <meta property="og:locale" content="fr_FR" />
        <meta
          property="og:title"
          content="LK Konsulting — Formation &amp; accompagnement professionnel | Claude Elkaim"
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
          content="LK Konsulting — Formation &amp; accompagnement professionnel | Claude Elkaim"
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
        <Conviction />
        <Expertises />
        <Publics />
        <Methode />
        <Apropos />
        <Preuves />
        <FaqCta />
      </main>

      <Footer />
    </>
  );
}
