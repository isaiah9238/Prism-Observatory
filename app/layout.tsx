import type {Metadata} from 'next';
import {Plus_Jakarta_Sans, Source_Serif_4, IBM_Plex_Mono} from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Prism Deep Research Observatory',
  description:
    'Deep research studio refracting multiple realities, quantum entanglement, and the mathematics and physics of imagination across orthogonal Prism facets.',
  openGraph: {
    title: 'Prism Deep Research Observatory',
    description:
      'Deep research studio refracting multiple realities, quantum entanglement, and the mathematics and physics of imagination across orthogonal Prism facets.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prism Deep Research Observatory',
    description:
      'Deep research studio refracting multiple realities, quantum entanglement, and the mathematics and physics of imagination across orthogonal Prism facets.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`dark ${jakarta.variable} ${sourceSerif.variable} ${plexMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className={`${jakarta.className} bg-slate-50 dark:bg-[#07090E] text-slate-900 dark:text-slate-100 antialiased selection:bg-cyan-500/30 selection:text-cyan-100`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
