import Head from 'next/head';
import { BRAND, FOUNDER, ROLE, BASE } from '../lib/brand';
import Header from '../components/header';
import Hero from '../components/hero';
import Collage from '../components/collage';
import StartCard from '../components/start-card';
import Dash from '../components/dash';
import About from '../components/about';
import Partners from '../components/partners';
import Folio from '../components/folio';
import Methode from '../components/methode';
import Pratiques from '../components/pratiques';
import Quotes from '../components/quotes';
import Publics from '../components/publics';
import Faq from '../components/faq';
import Footer from '../components/footer';
import ChatWidget from '../components/chat-widget';
import DevisModal from '../components/devis-modal';

const SITE_URL = 'https://lkonsulting.vercel.app/';

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${BRAND} — Formation & accompagnement professionnel | ${FOUNDER}`}</title>
        <meta
          name="description"
          content={`${ROLE}, ${FOUNDER} accompagne entreprises, organismes de formation et établissements d’enseignement : management, hôtellerie, formation de formateurs, soft skills, intelligence artificielle et accompagnement VAE. ${BASE}, France entière.`}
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
          content="Faire progresser les compétences. Faire évoluer les pratiques. Faire grandir les professionnels. Management, hôtellerie, formation de formateurs, soft skills, intelligence artificielle et accompagnement VAE."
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
          content="Formateur indépendant certifié : management, hôtellerie, formation de formateurs, soft skills, intelligence artificielle et accompagnement VAE."
        />
        <meta name="twitter:image" content={`${SITE_URL}assets/images/og-image.jpg`} />
      </Head>

      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <Header />

      <main id="contenu">
        {/* Ordre demandé (retour 29/12, 5ᵉ revue) :
            Hero → Comment nous travaillons / Notre exigence →
            Repères chiffrés → À propos + Parcours (une seule scène) →
            Partenaires + Formations → Méthode de travail →
            Marque blanche (pratiques) → Témoignages →
            Publics accompagnés → Questions fréquentes → Parlons-en.
            Sections supprimées : « Notre conviction », l'ancienne
            « Marque blanche » (fusionnée dans les pratiques) et
            l'ancien « Parcours » (remplacé par la timeline intégrée
            à « À propos »). */}
        <Hero />
        <Collage />
        <StartCard />
        <Dash />
        <About />
        <Partners />
        <Folio />
        <Methode />
        <Pratiques />
        <Quotes />
        <Publics />
        <Faq />
      </main>

      <Footer />
      <ChatWidget />
      <DevisModal />
    </>
  );
}
