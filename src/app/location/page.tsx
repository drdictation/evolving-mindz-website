import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ConsultationCta } from '@/components/ConsultationCta';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Visiting Rosewood Clinic in Wheelers Hill — Evolving Mindz',
  description:
    'Location and appointment instructions for Evolving Mindz at Rosewood Clinic, Unit 2, 624 Ferntree Gully Road, Wheelers Hill VIC 3150. By prior appointment only.',
  alternates: {
    canonical: '/location/',
  },
};

export default function LocationPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Clinic location' }]} />
          <p className="eyebrow">In-person appointments</p>
          <h1>Visiting Rosewood Clinic in Wheelers Hill</h1>
          <p className="page-hero-lead">
            In-person sessions are held at {SITE.address.full}. {SITE.address.note}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <h2>Before you visit</h2>
            <ul>
              <li>All in-person sessions require a confirmed prior appointment.</li>
              <li>There is no walk-in reception service and no permanent clinic hours advertised.</li>
              <li>
                If you are attending with a mobility aid or have accessibility questions, please
                mention it when arranging your appointment so access details can be confirmed.
              </li>
              <li>
                Clients regularly visit from nearby southeast Melbourne suburbs including{' '}
                {SITE.nearbySuburbs.join(', ')}.
              </li>
            </ul>

            <h2>Online alternative</h2>
            <p>
              If travelling to Wheelers Hill is inconvenient, individual and couples sessions are
              also available online across Australia in English and Sinhala.{' '}
              <Link href="/fees/#online">Read more about online appointments →</Link>
            </p>
          </div>

          <aside className="aside-card" aria-label="Address summary">
            <h2>Address</h2>
            <dl>
              <dt>Venue</dt>
              <dd>{SITE.address.clinicName}</dd>
              <dt>Street</dt>
              <dd>{SITE.address.street}</dd>
              <dt>Suburb</dt>
              <dd>
                {SITE.address.suburb} {SITE.address.state} {SITE.address.postcode}
              </dd>
              <dt>Phone</dt>
              <dd>
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </dd>
              <dt>Note</dt>
              <dd>{SITE.address.note}</dd>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ConsultationCta />
        </div>
      </section>
    </>
  );
}
