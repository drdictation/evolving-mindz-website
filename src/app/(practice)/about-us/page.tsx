import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ConsultationCta } from '@/components/ConsultationCta';
import { PRACTITIONER } from '@/data/practitioner';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Dr Bandara Bandaranayake — English and Sinhala Consultations',
  description:
    'Qualifications, background and professional scope of Dr Bandara Bandaranayake (PhD in Education, Monash), clinical hypnotherapist and psychotherapist since 2018.',
  alternates: {
    canonical: '/about-us/',
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About me' }]} />
          <p className="eyebrow">{PRACTITIONER.role}</p>
          <h1>{PRACTITIONER.displayHeading}</h1>
          <p className="page-hero-lead">{PRACTITIONER.shortBio}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <div className="callout">
              <p>
                <strong>About the title “Dr”:</strong> {PRACTITIONER.titleClarification}
              </p>
            </div>

            <h2>Background and experience</h2>
            {PRACTITIONER.extendedBackground.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2>Qualifications</h2>
            <ul className="clean-list">
              {PRACTITIONER.qualifications.map((item) => (
                <li key={item.award}>
                  <strong>{item.award}</strong>
                  <br />
                  <span className="muted">{item.institution}</span>
                </li>
              ))}
            </ul>

            <h2>Professional memberships</h2>
            <ul className="clean-list">
              {PRACTITIONER.memberships.map((item) => (
                <li key={item.organisation}>
                  <strong>{item.organisation}</strong> — {item.category}
                  <br />
                  <span className="muted">{item.note}</span>
                </li>
              ))}
            </ul>

            <h2>Scope and boundaries</h2>
            <ul>
              {PRACTITIONER.scopeBoundaries.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p style={{ marginBlockStart: '1.5rem' }}>
              <Link href="/approach/">Read how my therapeutic approach works →</Link>
            </p>
          </div>

          <div>
            <figure className="portrait-frame">
              <img
                src={SITE.portrait.src}
                alt={SITE.portrait.alt}
                width={SITE.portrait.width}
                height={SITE.portrait.height}
                loading="lazy"
              />
              <figcaption className="portrait-caption">
                <strong>{PRACTITIONER.fullName}</strong>
                <br />
                Clinical practice since {PRACTITIONER.practiceStartYear}
                <br />
                English &amp; Sinhala consultations
              </figcaption>
            </figure>

            <div className="aside-card" style={{ marginBlockStart: '1.5rem' }}>
              <h3>Practice details</h3>
              <dl>
                <dt>Languages</dt>
                <dd>{SITE.languages.join(' and ')}</dd>
                <dt>Clients</dt>
                <dd>{SITE.clientGroups}</dd>
                <dt>In-person clinic</dt>
                <dd>{SITE.address.full}</dd>
                <dt>Phone</dt>
                <dd>
                  <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                </dd>
                <dt>Email</dt>
                <dd>
                  <a href={SITE.emailHref}>{SITE.email}</a>
                </dd>
                <dt>Research profile</dt>
                <dd>
                  <a href={PRACTITIONER.orcidUrl} rel="noopener noreferrer" target="_blank">
                    ORCID record
                  </a>
                </dd>
              </dl>
            </div>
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
