import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ConsultationCta } from '@/components/ConsultationCta';
import { FeeTable } from '@/components/FeeTable';
import { FEE_POLICIES } from '@/data/fees';

export const metadata: Metadata = {
  title: 'Therapy Fees and Appointments — Evolving Mindz',
  description:
    'Transparent AUD fees for individual therapy ($180), couples counselling ($200), life coaching ($300 assessment / $180 follow-up) and free 15-minute phone calls.',
  alternates: {
    canonical: '/fees/',
  },
};

export default function FeesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Fees & appointments' }]}
          />
          <p className="eyebrow">Transparent pricing</p>
          <h1>Fees and appointments</h1>
          <p className="page-hero-lead">
            All fees are listed in Australian dollars (AUD). Start with a free 15-minute telephone
            call to ask questions and decide whether to book a paid session.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FeeTable />

          <div className="callout" style={{ marginBlockStart: '2rem' }}>
            <p>
              <strong>No package required:</strong> {FEE_POLICIES.noCommitment}
            </p>
          </div>
        </div>
      </section>

      <section id="policies" className="section section-sage">
        <div className="container card-grid-two">
          <article className="card">
            <h2>Cancellation &amp; rescheduling</h2>
            <p>{FEE_POLICIES.cancellation}</p>
          </article>

          <article className="card">
            <h2>Payment methods</h2>
            <ul>
              {FEE_POLICIES.paymentMethods.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ul>
            <p className="muted">{FEE_POLICIES.paymentNote}</p>
          </article>

          <article className="card">
            <h2>Medicare &amp; private health rebates</h2>
            <p>{FEE_POLICIES.rebates}</p>
          </article>

          <article id="online" className="card">
            <h2>Online &amp; in-person formats</h2>
            <p>
              Individual and couples sessions are available in person by prior appointment in
              Wheelers Hill or online across Australia. Life coaching format is confirmed during
              your free call.
            </p>
            <p>{FEE_POLICIES.onlinePlatforms}</p>
            <p>
              <Link href="/location/">Visiting Rosewood Clinic in Wheelers Hill →</Link>
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ConsultationCta
            heading="Ready for a free 15-minute phone call?"
            body="Only free introductory calls are self-booked. Paid sessions are arranged personally after checking room or online availability."
          />
        </div>
      </section>
    </>
  );
}
