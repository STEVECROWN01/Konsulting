import { Inter } from 'next/font/google';
import RouteProvider from '../components/route-provider';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-body',
});

export default function App({ Component, pageProps }) {
  return (
    <RouteProvider>
      <div className={`font-root ${inter.variable}`}>
        <Component {...pageProps} />
      </div>
    </RouteProvider>
  );
}
