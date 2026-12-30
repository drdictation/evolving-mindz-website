import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ConsultationCta } from '@/components/ConsultationCta';
import { ADDITIONAL_SERVICES, COMPARISON_HUBS, PRIORITY_SERVICES } from '@/data/services';

export const metadata: Metadata = {
  title: 'Therapy Services — Evolving Mindz',
  description:
    'Five core therapy areas (anxiety, depression, trauma, phobias, panic attacks) plus seven additional counselling and coaching services in Wheelers Hill and online.',
  alternates: {
    canonical: '/therapy/',
  },
};

export default function TherapyHubPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Therapy services' }]} />
          <p className="eyebrow">Services</p>
          <h1>Therapy services</h1>
          <p className="page-hero-lead">
            Support for adults and adolescents aged 12 and over, by appointment in Wheelers Hill
            or online across Australia. Consultations are available in English and Sinhala.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="priority-heading">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Primary focus</p>
            <h2 id="priority-heading">Five core areas of support</h2>
            <p className="section-lead">
              Each page sets out who the service is for, what a first session involves, realistic
              limitations, when other care is appropriate and the exact session fee.
            </p>
          </div>

          <div className="card-grid">
            {PRIORITY_SERVICES.map((service) => (
              <article className="card" key={service.id}>
                <h3>{service.shortTitle}</h3>
                <p>{service.summary}</p>
                <Link className="card-link" href={service.href}>
                  Read about {service.shortTitle.toLowerCase()} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="additional-services"
        className="section section-sage"
        aria-labelledby="additional-heading"
      >
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Additional support</p>
            <h2 id="additional-heading">Seven additional services</h2>
            <p className="section-lead">
              Counselling, coaching and complementary support offered with clear editorial and
              clinical boundaries.
            </p>
          </div>

          <div className="card-grid">
            {ADDITIONAL_SERVICES.map((service) => (
              <article className="card" key={service.id}>
                <h3>{service.shortTitle}</h3>
                <p>{service.summary}</p>
                <Link className="card-link" href={service.href}>
                  View {service.shortTitle.toLowerCase()} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="guides-heading">
        <div className="container">
          <h2 id="guides-heading">Comparison guides</h2>
          <p className="section-lead">
            Not sure which page matches what you are noticing? These short guides explain common
            overlaps.
          </p>
          <div className="card-grid-two" style={{ marginBlockStart: '1.25rem' }}>
            {COMPARISON_HUBS.map((hub) => (
              <article className="card" key={hub.slug}>
                <h3>{hub.title}</h3>
                <p>{hub.intro}</p>
                <Link className="card-link" href={hub.href}>
                  Read comparison guide →
                </Link>
              </article>
            ))}
          </div>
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
