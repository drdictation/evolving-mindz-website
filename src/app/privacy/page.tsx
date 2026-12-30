import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy (Draft) — Evolving Mindz',
  description: 'Draft privacy information for Evolving Mindz clinical hypnotherapy and psychotherapy.',
  alternates: { canonical: '/privacy/' },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Privacy policy' }]} />
          <p className="eyebrow">Draft for owner review</p>
          <h1>Privacy policy</h1>
          <p className="page-hero-lead">
            This draft outlines privacy expectations for this preview site and requires review and
            approval by Dr Bandara Bandaranayake before public launch.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>This preview website</h2>
          <p>
            This static preview does not run third-party analytics, advertising pixels, session
            replay scripts or tracking cookies. The enquiry form preview does not send or store
            personal information.
          </p>

          <h2>Direct enquiries</h2>
          <p>
            If you choose to call <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> or email{' '}
            <a href={SITE.emailHref}>{SITE.email}</a>, please share only what is needed to arrange
            a conversation. Leave out clinical histories and sensitive documents until a suitable
            arrangement is discussed.
          </p>

          <h2>Health information &amp; records</h2>
          <p>
            Clinical records, general enquiries and any future bookshop orders will be kept
            separate. Final retention, access, correction, overseas-processing and deletion details
            will be published here once confirmed against applicable Australian and Victorian
            privacy requirements (including the Victorian Health Records Act).
          </p>

          <h2>Privacy questions or complaints</h2>
          <p>
            For questions about personal information or to make a privacy complaint, contact{' '}
            <a href={SITE.emailHref}>{SITE.email}</a> or review{' '}
            <Link href="/contact-us/#complaints">complaints and feedback options</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
