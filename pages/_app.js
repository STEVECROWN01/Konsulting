import { Inter } from 'next/font/google';
import '../styles/globals.css';

const body = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`font-root ${body.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
