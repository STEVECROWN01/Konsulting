import { Inter } from 'next/font/google';
import '../styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-body',
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`font-root ${inter.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
