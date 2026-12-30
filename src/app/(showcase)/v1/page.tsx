import type { Metadata } from 'next';
import Link from 'next/link';
import { StyleSwitcher } from '@/components/StyleSwitcher';
import { GENERAL_FAQS } from '@/data/faq';
import { getFeeById } from '@/data/fees';
import { PRACTITIONER } from '@/data/practitioner';
import { PRIORITY_SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import '@/styles/v1.css';

export const metadata: Metadata = {
  title: 'Version 1 · Quiet Sanctuary — Evolving Mindz',
  description:
    'Quiet minimalist design preview for Evolving Mindz clinical hypnotherapy and psychotherapy in Wheelers Hill and online across Australia.',
  alternates: { canonical: '/v1/' },
};

const ROMAN = ['I', 'II', 'III', 'IV', 'V'] as const;

export default function VersionOnePage() {
  const individualFee = getFeeById('individual');

  return (
    <div className="v1-root">
      <StyleSwitcher active="v1" />

      <header className="v1-header">
        <div className="v1-container v1-header-inner">
          <Link href="/v1/" className="v1-brand">
            {SITE.brandName}
          </Link>
          <nav className="v1-nav" aria-label="Primary">
            <Link href="/about-us/">About</Link>
            <Link href="/therapy/">Therapy</Link>
            <Link href="/fees/">Fees</Link>
            <Link href="/faq/">FAQs</Link>
            <Link href="/contact-us/">Contact</Link>
            <Link href="/book/">Free call</Link>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="v1-hero">
          <div className="v1-container">
            <span className="v1-hero-mark" aria-hidden="true" />
            <p className="v1-label">{PRACTITIONER.displayHeading}</p>
            <h1>Clinical hypnotherapy and psychotherapy in Wheelers Hill</h1>
            <p className="v1-hero-lead">
              I work with adults and adolescents aged 12 and over who are experiencing anxiety,
              low mood, trauma-related difficulties, phobias or panic attacks. You can meet me by
              appointment in Wheelers Hill or online across Australia.
            </p>
            <p className="v1-hero-meta">
              English &amp; Sinhala · Free 15-minute phone call · No obligation
            </p>
            <div className="v1-actions">
              <Link href="/book/" className="v1-btn-primary">
                Book a free 15-minute call
              </Link>
              <a href={SITE.phoneHref} className="v1-btn-quiet">
                Call {SITE.phoneDisplay}
              </a>
            </div>

            <div className="v1-portrait-wrap">
              <figure className="v1-portrait-mat">
                <img
                  src={SITE.portrait.src}
                  alt={SITE.portrait.alt}
                  width={SITE.portrait.width}
                  height={SITE.portrait.height}
                  fetchPriority="high"
                />
              </figure>
              <p className="v1-portrait-caption">
                {PRACTITIONER.fullName}
                <br />
                Clinical practice since {PRACTITIONER.practiceStartYear}
              </p>
            </div>
          </div>
        </section>

        {/* Concerns */}
        <section className="v1-section" aria-labelledby="v1-concerns-heading">
          <div className="v1-container">
            <p className="v1-label">I · Areas of support</p>
            <h2 id="v1-concerns-heading" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', fontStyle: 'italic', margin: 0 }}>
              How I can help
            </h2>

            <ol className="v1-concerns-list">
              {PRIORITY_SERVICES.map((service, idx) => (
                <li key={service.id}>
                  <span className="v1-roman">{ROMAN[idx]}</span>
                  <h3 className="v1-concern-title">{service.shortTitle}</h3>
                  <p className="v1-concern-desc">{service.summary}</p>
                  <Link href={service.href} className="v1-concern-link">
                    Read more →
                  </Link>
                </li>
              ))}
            </ol>

            <p style={{ marginBlockStart: '2rem', fontSize: '1.05rem', color: '#564e45' }}>
              Additional services — stress regulation, couples counselling, life coaching,
              fertility support, chronic pain, weight management and confidence —{' '}
              <Link href="/therapy/#additional-services">view all seven</Link>.
            </p>
          </div>
        </section>

        {/* Bio */}
        <section className="v1-section" aria-labelledby="v1-bio-heading">
          <div className="v1-container v1-narrow v1-bio">
            <p className="v1-label">II · About the practitioner</p>
            <h2 id="v1-bio-heading">Calm, practical care grounded in mixed training</h2>
            <p>{PRACTITIONER.shortBio}</p>
            <div className="v1-ornament" aria-hidden="true" />
            <p style={{ color: '#564e45', fontSize: '1.06rem' }}>
              {PRACTITIONER.titleClarification}
            </p>

            <dl className="v1-bio-facts">
              <div>
                <dt>Practice since</dt>
                <dd>{PRACTITIONER.practiceStartYear}</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{SITE.languages.join(' & ')}</dd>
              </div>
              <div>
                <dt>Clients</dt>
                <dd>Ages 12+ &amp; adults</dd>
              </div>
            </dl>

            <p style={{ marginBlockStart: '2rem', fontSize: '1rem' }}>
              <Link href="/about-us/">Qualifications &amp; background</Link>
              {' · '}
              <Link href="/approach/">How sessions work</Link>
            </p>
          </div>
        </section>

        {/* Three Steps */}
        <section className="v1-section" aria-labelledby="v1-steps-heading">
          <div className="v1-container">
            <p className="v1-label">III · Getting started</p>
            <h2 id="v1-steps-heading" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', fontStyle: 'italic', margin: 0 }}>
              Three unhurried steps
            </h2>
            <p style={{ color: '#564e45', marginBlockStart: '0.75rem', maxWidth: '56ch' }}>
              Individual therapy is {individualFee.feeLabel} for {individualFee.durationMinutes}{' '}
              minutes. No package purchase or minimum commitment is required.
            </p>

            <div className="v1-steps">
              <div className="v1-step">
                <span className="v1-roman">Step one</span>
                <h3>Free 15-minute phone call</h3>
                <p>
                  Ask questions about my approach, fees and availability, and share only what you
                  feel comfortable sharing.
                </p>
              </div>
              <div className="v1-step">
                <span className="v1-roman">Step two</span>
                <h3>Discuss options and format</h3>
                <p>
                  Talk through whether in-person (Wheelers Hill) or online sessions fit best, plus
                  whether another service such as a GP may help.
                </p>
              </div>
              <div className="v1-step">
                <span className="v1-roman">Step three</span>
                <h3>Choose whether to continue</h3>
                <p>
                  Book a paid session ({individualFee.feeLabel} individual) only if it feels
                  right. Decide after each visit whether to continue.
                </p>
              </div>
            </div>

            <p style={{ marginBlockStart: '2.25rem', fontSize: '1rem' }}>
              <Link href="/fees/">See all fees, payment options and cancellation terms →</Link>
            </p>
          </div>
        </section>

        {/* Clinic & FAQ */}
        <section className="v1-section" aria-labelledby="v1-clinic-heading">
          <div className="v1-container v1-closing-grid">
            <div>
              <p className="v1-label">IV · Clinic &amp; online</p>
              <h2 id="v1-clinic-heading" style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.15rem)', fontStyle: 'italic', margin: '0 0 1rem' }}>
                Wheelers Hill &amp; online across Australia
              </h2>
              <p>
                In-person appointments are held at {SITE.address.full}, reachable from{' '}
                {SITE.nearbySuburbs.join(', ')}.
              </p>
              <p style={{ color: '#564e45', fontSize: '1.05rem' }}>{SITE.address.note}</p>
              <p style={{ fontSize: '1rem' }}>
                <Link href="/location/">Clinic &amp; directions</Link>
                {' · '}
                <Link href="/contact-us/">Contact details</Link>
              </p>
            </div>

            <div className="v1-faq">
              <p className="v1-label">V · Quick answers</p>
              {GENERAL_FAQS.slice(0, 4).map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <div className="v1-faq-body">
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                  </div>
                </details>
              ))}
              <p style={{ marginBlockStart: '1.25rem', fontSize: '1rem' }}>
                <Link href="/faq/">Read all frequently asked questions →</Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="v1-footer">
        <div className="v1-container">
          <div className="v1-footer-grid">
            <div>
              <strong style={{ color: '#3a3530' }}>{SITE.brandName}</strong>
              <br />
              {PRACTITIONER.displayHeading}
              <br />
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a> ·{' '}
              <a href={SITE.emailHref}>{SITE.email}</a>
            </div>
            <div>
              <ul className="v1-footer-links">
                <li><Link href="/privacy/">Privacy</Link></li>
                <li><Link href="/terms/">Terms</Link></li>
                <li><Link href="/accessibility/">Accessibility</Link></li>
                <li><Link href="/contact-us/#complaints">Complaints</Link></li>
                <li><Link href="/location/">Location</Link></li>
              </ul>
            </div>
          </div>

          <div className="v1-footer-crisis">
            <strong>Need urgent help?</strong> Evolving Mindz is not a crisis service. Emergency{' '}
            <a href="tel:000">000</a> · Lifeline <a href="tel:131114">13 11 14</a> · Suicide Call
            Back Service <a href="tel:1300659467">1300 659 467</a> · Kids Helpline{' '}
            <a href="tel:1800551800">1800 55 1800</a>.
          </div>

          <div className="v1-footer-note">
            <span>© 2026 {SITE.brandName} · {PRACTITIONER.fullName}</span>
            <span>Doctorate in Education (Monash). Not a medical doctor or registered psychologist.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
