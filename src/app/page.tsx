import type { Metadata } from 'next';
import Link from 'next/link';
import { FaqAccordion } from '@/components/FaqAccordion';
import { GENERAL_FAQS } from '@/data/faq';
import { getFeeById } from '@/data/fees';
import { PRACTITIONER } from '@/data/practitioner';
import { PRIORITY_SERVICES } from '@/data/services';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Clinical Hypnotherapy in Wheelers Hill — Evolving Mindz',
  description:
    'Dr Bandara Bandaranayake offers clinical hypnotherapy and psychotherapy for adults and adolescents (12+) in Wheelers Hill and online across Australia. English and Sinhala.',
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  const individualFee = getFeeById('individual');

  return (
    <>
      {/* 1. Hero — text first on mobile, real portrait on right */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">
              {SITE.brandName} · {PRACTITIONER.displayHeading}
            </p>
            <h1>Clinical hypnotherapy and psychotherapy in Wheelers Hill</h1>
            <p className="hero-lead">
              I work with adults and adolescents aged 12 and over who are experiencing anxiety,
              low mood, trauma-related difficulties, phobias or panic attacks. You can meet me by
              appointment in Wheelers Hill or online across Australia. Consultations are available
              in English and Sinhala.
            </p>
            <p className="hero-note">
              A free 15-minute phone call gives you time to ask questions, discuss fees and decide
              whether you’d like to arrange a session.
            </p>
            <div className="button-row">
              <Link className="button button-primary" href="/book/">
                Book a free 15-minute call
              </Link>
              <a className="button button-secondary" href={SITE.phoneHref}>
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="hero-media">
            <figure className="portrait-frame">
              <img
                src={SITE.portrait.src}
                alt={SITE.portrait.alt}
                width={SITE.portrait.width}
                height={SITE.portrait.height}
                fetchPriority="high"
              />
              <figcaption className="portrait-caption">
                <strong>{PRACTITIONER.fullName}</strong>
                <br />
                Clinical practice since {PRACTITIONER.practiceStartYear} · English &amp; Sinhala
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Five priority concerns + quieter link to additional services */}
      <section className="section section-sage" aria-labelledby="concerns-heading">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Areas of support</p>
            <h2 id="concerns-heading">How I can help</h2>
            <p className="section-lead">
              Select the concern closest to what you are experiencing to see what a first session
              involves, options and limitations, fees and relevant questions.
            </p>
          </div>

          <div className="card-grid">
            {PRIORITY_SERVICES.map((service) => (
              <article className="card" key={service.id}>
                <h3>{service.shortTitle}</h3>
                <p>{service.summary}</p>
                <Link className="card-link" href={service.href}>
                  Explore {service.shortTitle.toLowerCase()} support →
                </Link>
              </article>
            ))}
          </div>

          <p className="quiet-link-row">
            Looking for stress regulation, couples counselling, life coaching, fertility support,
            chronic pain, weight management or confidence?{' '}
            <Link href="/therapy/#additional-services">View all 7 additional services →</Link>
          </p>
        </div>
      </section>

      {/* 3. Practitioner & approach introduction */}
      <section className="section" aria-labelledby="about-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">About the practitioner</p>
            <h2 id="about-heading">Calm, practical care grounded in mixed training</h2>
            <p>{PRACTITIONER.shortBio}</p>
            <p>{PRACTITIONER.titleClarification}</p>
            <div className="button-row" style={{ marginBlockStart: '1.25rem' }}>
              <Link className="button button-secondary" href="/about-us/">
                Read qualifications &amp; background
              </Link>
              <Link className="button button-secondary" href="/approach/">
                How sessions work
              </Link>
            </div>
          </div>

          <aside className="aside-card" aria-label="Practice snapshot">
            <h3>Practice snapshot</h3>
            <dl>
              <dt>Clinical practice since</dt>
              <dd>{PRACTITIONER.practiceStartYear}</dd>
              <dt>Languages</dt>
              <dd>{SITE.languages.join(' and ')}</dd>
              <dt>Clients</dt>
              <dd>{SITE.clientGroups}</dd>
              <dt>Formats</dt>
              <dd>In person (Wheelers Hill by appointment) and online across Australia</dd>
              <dt>Individual session fee</dt>
              <dd>
                {individualFee.feeLabel} ({individualFee.durationMinutes} minutes)
              </dd>
            </dl>
          </aside>
        </div>
      </section>

      {/* 4. Three steps + $180 individual fee */}
      <section className="section section-surface" aria-labelledby="steps-heading">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Getting started</p>
            <h2 id="steps-heading">Three simple steps</h2>
            <p className="section-lead">
              Individual therapy is {individualFee.feeLabel} for {individualFee.durationMinutes}{' '}
              minutes, with no package purchase or minimum commitment required.
            </p>
          </div>

          <div className="card-grid-three">
            <article className="card">
              <span className="step-number" aria-hidden="true">
                1
              </span>
              <h3>Free 15-minute phone call</h3>
              <p>
                Ask questions about my approach, fees and availability, and share only what you
                feel comfortable sharing.
              </p>
            </article>
            <article className="card">
              <span className="step-number" aria-hidden="true">
                2
              </span>
              <h3>Discuss options and format</h3>
              <p>
                Talk through whether in-person (Wheelers Hill) or online sessions fit best, plus
                whether another service such as a GP may help.
              </p>
            </article>
            <article className="card">
              <span className="step-number" aria-hidden="true">
                3
              </span>
              <h3>Choose whether to continue</h3>
              <p>
                Book a paid session ({individualFee.feeLabel} individual) only if it feels right.
                Decide after each visit whether to continue.
              </p>
            </article>
          </div>

          <p className="quiet-link-row">
            <Link href="/fees/">See all fees, payment options and cancellation terms →</Link>
          </p>
        </div>
      </section>

      {/* 5. Clinic location, online availability & concise FAQs */}
      <section className="section" aria-labelledby="location-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">In person &amp; online</p>
            <h2 id="location-heading">Wheelers Hill clinic and online across Australia</h2>
            <p>
              In-person sessions are held at <strong>{SITE.address.full}</strong>, conveniently
              reachable from {SITE.nearbySuburbs.join(', ')}.
            </p>
            <p>{SITE.address.note}</p>
            <p>
              Online video sessions are available for clients across Australia in English or
              Sinhala.
            </p>
            <div className="button-row" style={{ marginBlockStart: '1.25rem' }}>
              <Link className="button button-secondary" href="/location/">
                Clinic &amp; directions
              </Link>
              <Link className="button button-secondary" href="/contact-us/">
                Contact details
              </Link>
            </div>
          </div>

          <div>
            <FaqAccordion
              heading="Quick answers"
              headingId="home-faq-heading"
              items={GENERAL_FAQS.slice(0, 4)}
            />
            <p className="quiet-link-row">
              <Link href="/faq/">Read all frequently asked questions →</Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
