import type { Metadata } from 'next';
import {
  EB_Garamond,
  IBM_Plex_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Source_Sans_3,
} from 'next/font/google';
import { JsonLd } from '@/components/JsonLd';
import { IS_INDEXABLE, SITE, SITE_URL } from '@/data/site';
import { organizationSchema, personSchema } from '@/lib/schema';
import './globals.css';

const ebGaramond = EB_Garamond({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-garamond',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const sourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-source',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

const fontVars = [
  ebGaramond.variable,
  plusJakartaSans.variable,
  playfairDisplay.variable,
  sourceSans3.variable,
  ibmPlexMono.variable,
].join(' ');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Clinical Hypnotherapy in Wheelers Hill — Evolving Mindz',
    template: '%s',
  },
  description:
    'Clinical hypnotherapy and psychotherapy in Wheelers Hill and online across Australia. English and Sinhala consultations with Dr Bandara Bandaranayake.',
  icons: {
    icon: '/icon.png',
  },
  robots: IS_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false, nocache: true },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    siteName: SITE.brandName,
    url: `${SITE_URL}/`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={fontVars}>
      <body>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={personSchema()} />
        {children}
      </body>
    </html>
  );
}
