import { Inter } from 'next/font/google';
import RouteProvider from '../components/route-provider';
import ChatWidget from '../components/chat-widget';
import DevisModal from '../components/devis-modal';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-body',
});

export default function App({ Component, pageProps }) {
  /* Retour 30/12 (8ᵉ revue) : le chat et le modal de devis vivent sur
     TOUTES les pages — le bouton « Demander un devis » du pied de page
     doit réagir aussi sur les pages légales (mentions, confidentialité,
     cookies, CGV), et le CTA du hero ouvre le devis partout. */
  return (
    <RouteProvider>
      <div className={`font-root ${inter.variable}`}>
        <Component {...pageProps} />
        <ChatWidget />
        <DevisModal />
      </div>
    </RouteProvider>
  );
}
