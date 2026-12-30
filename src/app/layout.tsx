import type { Metadata } from 'next';
import { DraftBanner } from '@/components/DraftBanner';
import { JsonLd } from '@/components/JsonLd';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { IS_INDEXABLE, SHOW_DRAFT_BANNER, SITE, SITE_URL } from '@/data/site';
import { organizationSchema, personSchema } from '@/lib/schema';
import './globals.css';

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
    <html lang="en-AU">
      <body>
        <JsonLd data={organizationSchema()} />
        <JsonLd data={personSchema()} />
        <div className="page-shell">
          {SHOW_DRAFT_BANNER ? <DraftBanner /> : null}
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
