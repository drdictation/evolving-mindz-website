import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactPreviewForm } from '@/components/ContactPreviewForm';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact — Evolving Mindz',
  description:
    'Call 0423 390 134 or email contact@evolvingmindz.com to enquire about clinical hypnotherapy and psychotherapy in Wheelers Hill or online across Australia.',
  alternates: {
    canonical: '/contact-us/',
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
          <p className="eyebrow">Get in touch</p>
          <h1>Contact Evolving Mindz</h1>
          <p className="page-hero-lead">
            Reach out by phone or email for general enquiries, appointment availability or to
            arrange a free 15-minute telephone call.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <h2>General enquiry form (preview)</h2>
            <ContactPreviewForm />
          </div>

          <aside className="aside-card" aria-label="Direct contact details">
            <h2>Direct contact</h2>
            <dl>
              <dt>Telephone</dt>
              <dd>
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </dd>
              <dt>Email</dt>
              <dd>
                <a href={SITE.emailHref}>{SITE.email}</a>
              </dd>
              <dt>Clinic address</dt>
              <dd>{SITE.address.full}</dd>
              <dt>Appointments</dt>
              <dd>{SITE.address.note}</dd>
              <dt>Languages</dt>
              <dd>{SITE.languages.join(' and ')}</dd>
            </dl>
            <div className="button-row" style={{ marginBlockStart: '1.25rem' }}>
              <Link className="button button-primary" href="/book/" style={{ width: '100%' }}>
                Free 15-minute phone call
              </Link>
              <Link className="button button-secondary" href="/location/" style={{ width: '100%' }}>
                Clinic &amp; directions
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section id="complaints" className="section section-sage">
        <div className="container">
          <h2>Feedback, concerns and complaints</h2>
          <p>
            If you have feedback or a concern about any aspect of my service, please raise it
            directly with me by emailing <a href={SITE.emailHref}>{SITE.email}</a> or calling{' '}
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
          </p>
          <p>
            In Victoria, general health service users may also contact the{' '}
            <a href="https://hcc.vic.gov.au/" rel="noopener noreferrer" target="_blank">
              Victorian Health Complaints Commissioner (HCC)
            </a>{' '}
            for independent information about complaints and the general health service code of
            conduct.
          </p>
          <p className="muted" style={{ fontSize: '0.95rem' }}>
            Full practice complaints wording and code poster links should be confirmed by Dr
            Bandaranayake before public launch.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Emergency and crisis support</h2>
          <p>
            Evolving Mindz is not an emergency or crisis service. If you or someone else is in
            immediate danger or needs urgent support, contact:
          </p>
          <ul className="clean-list">
            {SITE.emergencyContacts.map((item) => (
              <li key={item.number}>
                <strong>{item.label}:</strong> <a href={item.href}>{item.number}</a> —{' '}
                <span className="muted">{item.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
