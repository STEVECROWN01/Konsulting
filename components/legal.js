import Head from 'next/head';
import Link from 'next/link';
import Header from './header';
import Footer from './footer';
import { BRAND } from '../lib/brand';

/**
 * Gabarit minimal commun aux pages légales.
 */
export default function LegalPage({ title, description, children }) {
  return (
    <>
      <Head>
        <title>{title} — {BRAND}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="noindex, follow" />
      </Head>
      <Header />
      <main className="section legal-page">
        <div className="container legal-container">
          <h1 className="title">{title}</h1>
          <div className="legal-body">{children}</div>
          <p className="legal-back">
            <Link href="/">&larr; Retour à l’accueil</Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
