import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Accessibility — Evolving Mindz',
  description:
    'Accessibility commitment and support details for Evolving Mindz website and Wheelers Hill clinic.',
  alternates: { canonical: '/accessibility/' },
};

export default function AccessibilityPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Accessibility' }]} />
          <p className="eyebrow">WCAG 2.2 AA goal</p>
          <h1>Accessibility</h1>
          <p className="page-hero-lead">
            Evolving Mindz aims to make this website calm, clear and straightforward to read and
            navigate on phones, keyboards and assistive technologies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Features included in this preview</h2>
          <ul>
            <li>High-contrast colour palette with visible keyboard focus outlines.</li>
            <li>Skip-to-content link, semantic landmarks and consistent headings.</li>
            <li>Generous body text size (18px base) with comfortable line spacing.</li>
            <li>Responsive navigation, tables and accordions designed for narrow screens.</li>
            <li>Reduced-motion support respecting operating system preferences.</li>
            <li>Zero autoplay media, carousels or intrusive pop-ups.</li>
          </ul>

          <h2>Known preview note</h2>
          <p>
            Manual screen-reader testing (VoiceOver/NVDA) and physical clinic access verification
            at Rosewood Clinic remain scheduled before public launch.
          </p>

          <h2>Need information in another format?</h2>
          <p>
            If you encounter an accessibility barrier or prefer information shared by phone or
            email, please contact <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or{' '}
            <a href={SITE.emailHref}>{SITE.email}</a>, or visit{' '}
            <Link href="/location/">Rosewood Clinic location details</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
