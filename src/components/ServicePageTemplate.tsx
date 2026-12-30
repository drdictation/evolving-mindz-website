import Link from 'next/link';
import { getServiceById, type ServiceItem } from '@/data/services';
import { getFeeById } from '@/data/fees';
import { SITE } from '@/data/site';
import { serviceSchema } from '@/lib/schema';
import { Breadcrumbs } from './Breadcrumbs';
import { ConsultationCta } from './ConsultationCta';
import { FaqAccordion } from './FaqAccordion';
import { FeeTable } from './FeeTable';
import { JsonLd } from './JsonLd';

interface ServicePageTemplateProps {
  service: ServiceItem;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const related = service.relatedIds
    .map((id) => getServiceById(id))
    .filter((item): item is ServiceItem => Boolean(item));
  const fees = service.feeIds.map((id) => getFeeById(id));

  return (
    <>
      <JsonLd data={serviceSchema(service)} />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Therapy services', href: '/therapy/' },
              { label: service.shortTitle },
            ]}
          />
          <p className="eyebrow">
            {service.tier === 'priority' ? 'Core therapy service' : 'Additional service'}
          </p>
          <h1>{service.title}</h1>
          <p className="page-hero-lead">{service.visitorOpening}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <h2>Who this support is for</h2>
            <ul>
              {service.whoItIsFor.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <h2>What an initial session involves</h2>
            <p>{service.firstSession}</p>

            <h2>Options and limitations</h2>
            <p>{service.optionsAndLimitations}</p>

            {service.hypotheticalExample ? (
              <div className="callout">
                <p>{service.hypotheticalExample}</p>
              </div>
            ) : null}

            <h2>When other professional care may be appropriate</h2>
            <p>{service.whenOtherCare}</p>

            {service.comparisonHubHref && service.comparisonHubLabel ? (
              <p>
                <Link href={service.comparisonHubHref}>{service.comparisonHubLabel} →</Link>
              </p>
            ) : null}
          </div>

          <aside className="aside-card" aria-label="Session summary">
            <h2>Fees &amp; format</h2>
            <dl>
              {fees.map((fee) => (
                <div key={fee.id}>
                  <dt>{fee.service}</dt>
                  <dd>
                    {fee.feeLabel} · {fee.durationMinutes} minutes
                  </dd>
                </div>
              ))}
              <dt>Availability</dt>
              <dd>{service.formatNote}</dd>
              <dt>Languages</dt>
              <dd>{SITE.languages.join(' and ')}</dd>
              <dt>Free introductory call</dt>
              <dd>15-minute telephone call — Free</dd>
            </dl>
            <div className="button-row" style={{ marginBlockStart: '1.25rem' }}>
              <Link className="button button-primary" href="/book/" style={{ width: '100%' }}>
                Book a free 15-min call
              </Link>
              <a className="button button-secondary" href={SITE.phoneHref} style={{ width: '100%' }}>
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <FeeTable
            caption={`Relevant fees for ${service.shortTitle.toLowerCase()} (AUD)`}
            onlyIds={['free-call', ...service.feeIds]}
          />
          <p className="quiet-link-row">
            <Link href="/fees/">View all fees, payment methods and cancellation terms →</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FaqAccordion
            heading={`Common questions about ${service.shortTitle.toLowerCase()}`}
            headingId={`faq-${service.id}`}
            items={service.faqs}
          />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section section-sage">
          <div className="container">
            <h2>Related areas of support</h2>
            <div className="card-grid">
              {related.map((item) => (
                <article className="card" key={item.id}>
                  <h3>{item.shortTitle}</h3>
                  <p>{item.summary}</p>
                  <Link className="card-link" href={item.href}>
                    Read about {item.shortTitle.toLowerCase()} →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section">
        <div className="container">
          <ConsultationCta />
        </div>
      </section>
    </>
  );
}
