import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FEE_POLICIES } from '@/data/fees';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms & Cancellation (Draft) — Evolving Mindz',
  description:
    'Draft terms, scope of service and 24-hour cancellation guidelines for Evolving Mindz.',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Terms & cancellation' }]} />
          <p className="eyebrow">Draft for owner review</p>
          <h1>Terms and cancellation</h1>
          <p className="page-hero-lead">
            Draft service terms pending final approval by Dr Bandara Bandaranayake prior to public
            launch.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Appointments and cancellations</h2>
          <p>{FEE_POLICIES.cancellation}</p>
          <p>
            See the complete fee schedule on the <Link href="/fees/">Fees &amp; appointments</Link>{' '}
            page.
          </p>

          <h2>Nature of services</h2>
          <p>
            Clinical hypnotherapy, psychotherapy and life coaching at Evolving Mindz are not
            medical services, psychiatric care or emergency crisis intervention. Always consult
            your GP for medical concerns or call <a href="tel:000">000</a> in an emergency.
          </p>

          <h2>No guaranteed outcomes</h2>
          <p>
            Individual experiences vary. No specific clinical, medical, weight, fertility or
            personal outcome is promised.
          </p>

          <h2>Adolescents aged 12–17</h2>
          <p>
            Arrangements for consent, confidentiality limits and parent or guardian involvement are
            determined individually before ongoing appointments begin.
          </p>

          <h2>Website content &amp; copyright</h2>
          <p>
            Content on this website is provided for general information only. © 2026{' '}
            {SITE.brandName}. Please seek written permission before republishing material, subject
            to applicable law.
          </p>
        </div>
      </section>
    </>
  );
}
