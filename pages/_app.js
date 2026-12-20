import { Fraunces, Inter } from 'next/font/google';
import '../styles/globals.css';

const display = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

const body = Inter({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-body',
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`font-root ${display.variable} ${body.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
