import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ConsultationCta } from '@/components/ConsultationCta';
import { PRACTITIONER } from '@/data/practitioner';

export const metadata: Metadata = {
  title: 'Therapeutic Approach — Evolving Mindz',
  description:
    'How Dr Bandara Bandaranayake integrates clinical hypnotherapy, psychotherapy, CBT, ACT, solution-focused therapy and relaxation techniques.',
  alternates: {
    canonical: '/approach/',
  },
};

export default function ApproachPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Approach' }]} />
          <p className="eyebrow">How sessions work</p>
          <h1>My therapeutic approach</h1>
          <p className="page-hero-lead">
            Every plan is tailored to what you want to work on, at a pace you choose. I combine
            talking therapy and clinical hypnotherapy drawn from mixed training — explaining
            evidence levels, options and alternatives clearly before starting.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Approaches drawn from mixed training</h2>
          <p>
            No single method suits everyone. Depending on your goals and preferences, we may draw
            on one or more of the following approaches:
          </p>

          <div className="card-grid-two" style={{ marginBlockStart: '1.5rem' }}>
            {PRACTITIONER.approaches.map((item) => (
              <article className="card" key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <div className="callout" style={{ marginBlockStart: '2rem' }}>
            <p>
              <strong>Transparency on training and scope:</strong> {PRACTITIONER.titleClarification}{' '}
              My EMDR training comes from workshops and short courses, not accredited EMDR
              practitioner certification. I do not invent certification or promise guaranteed
              results.
            </p>
          </div>

          <h2 style={{ marginBlockStart: '2rem' }}>Working with adolescents (aged 12–17)</h2>
          <p>
            For young people aged 12 to 17, involvement of a parent or guardian, consent,
            confidentiality limits and safety arrangements are decided individually based on the
            young person’s maturity, capacity and circumstances before accepting ongoing bookings.
          </p>

          <p className="quiet-link-row">
            <Link href="/about-us/">View full qualifications and background →</Link> ·{' '}
            <Link href="/therapy/">Browse therapy services →</Link>
          </p>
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
