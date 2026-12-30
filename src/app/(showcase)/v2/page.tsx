import type { Metadata } from 'next';
import Link from 'next/link';
import { StyleSwitcher } from '@/components/StyleSwitcher';
import { GENERAL_FAQS } from '@/data/faq';
import { getFeeById } from '@/data/fees';
import { PRACTITIONER } from '@/data/practitioner';
import { PRIORITY_SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import '@/styles/v2.css';

export const metadata: Metadata = {
  title: 'Version 2 · Swiss Clinical Editorial — Evolving Mindz',
  description:
    'Swiss editorial design preview for Evolving Mindz clinical hypnotherapy and psychotherapy in Wheelers Hill and online across Australia.',
  alternates: { canonical: '/v2/' },
};

export default function VersionTwoPage() {
  const individualFee = getFeeById('individual');

  return (
    <div className="v2-root">
      <StyleSwitcher active="v2" />

      <header className="v2-header">
        <div className="v2-container v2-header-inner">
          <Link href="/v2/" className="v2-brand">
            <span className="v2-brand-square" aria-hidden="true" />
            <span>{SITE.brandName}</span>
          </Link>
          <nav className="v2-nav" aria-label="Primary">
            <Link href="/about-us/">About</Link>
            <Link href="/therapy/">Services</Link>
            <Link href="/fees/">Fees</Link>
            <Link href="/faq/">FAQs</Link>
            <Link href="/contact-us/">Contact</Link>
            <Link href="/book/" className="v2-nav-cta">
              Book free call
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="v2-hero">
          <div className="v2-container">
            <div className="v2-eyebrow-row">
              <span>00</span>
              <span>{PRACTITIONER.displayHeading}</span>
              <span>Wheelers Hill · Online AU</span>
            </div>

            <h1>
              Clinical <em>hypnotherapy</em> &amp; psychotherapy in Wheelers Hill.
            </h1>

            <div className="v2-thesis">
              <div>
                <p className="v2-thesis-copy">
                  I work with adults and adolescents aged 12 and over who are experiencing
                  anxiety, low mood, trauma-related difficulties, phobias or panic attacks.
                </p>
                <p className="v2-thesis-sub">
                  Meet me by appointment in Wheelers Hill or online across Australia.
                  Consultations in English and Sinhala. Start with a free 15-minute phone call —
                  no obligation.
                </p>
                <div className="v2-btn-row">
                  <Link href="/book/" className="v2-btn-primary">
                    Book a free 15-min call
                  </Link>
                  <a href={SITE.phoneHref} className="v2-btn-secondary">
                    Call {SITE.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="v2-hero-right">
                <figure className="v2-portrait">
                  <img
                    src={SITE.portrait.src}
                    alt={SITE.portrait.alt}
                    width={SITE.portrait.width}
                    height={SITE.portrait.height}
                    fetchPriority="high"
                  />
                </figure>
                <dl className="v2-spec">
                  <dt>Practice</dt>
                  <dd>Since {PRACTITIONER.practiceStartYear}</dd>
                  <dt>Languages</dt>
                  <dd>{SITE.languages.join(' / ')}</dd>
                  <dt>Clients</dt>
                  <dd>Adults &amp; ages 12+</dd>
                  <dt>Fee</dt>
                  <dd className="v2-mono">
                    {individualFee.feeLabel} / {individualFee.durationMinutes} min
                  </dd>
                  <dt>Clinic</dt>
                  <dd>By prior appointment</dd>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* 01 Concerns */}
        <section className="v2-mod" aria-labelledby="v2-concerns-heading">
          <div className="v2-container">
            <div className="v2-mod-head">
              <span className="v2-folio">01</span>
              <h2 id="v2-concerns-heading">Areas of support</h2>
              <span className="v2-tag">Core clinical index</span>
            </div>

            <ol className="v2-ledger">
              {PRIORITY_SERVICES.map((service, idx) => (
                <li key={service.id}>
                  <div className="v2-ledger-row">
                    <span className="v2-folio">0{idx + 1}</span>
                    <h3>{service.shortTitle}</h3>
                    <p>{service.summary}</p>
                    <Link href={service.href} className="v2-ledger-action">
                      Details →
                    </Link>
                  </div>
                </li>
              ))}
            </ol>

            <div className="v2-more-bar">
              <span>
                Also offering stress regulation, couples counselling, life coaching, fertility
                support, chronic pain, weight management and confidence.
              </span>
              <Link href="/therapy/#additional-services">All 7 additional services →</Link>
            </div>
          </div>
        </section>

        {/* 02 Practitioner */}
        <section className="v2-mod" aria-labelledby="v2-bio-heading">
          <div className="v2-container">
            <div className="v2-mod-head">
              <span className="v2-folio">02</span>
              <h2 id="v2-bio-heading">Practitioner &amp; scope</h2>
              <span className="v2-tag">Background</span>
            </div>

            <div className="v2-bio-grid">
              <div>
                <p>{PRACTITIONER.shortBio}</p>
                <div className="v2-btn-row" style={{ marginBlockStart: '1.5rem' }}>
                  <Link href="/about-us/" className="v2-btn-secondary">
                    Qualifications &amp; bio
                  </Link>
                  <Link href="/approach/" className="v2-btn-secondary">
                    Therapeutic approach
                  </Link>
                </div>
              </div>
              <div className="v2-bio-note">
                <p style={{ margin: 0 }}>
                  <strong className="v2-mono" style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Title clarification —{' '}
                  </strong>
                  {PRACTITIONER.titleClarification}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03 Process & Fees */}
        <section className="v2-mod" aria-labelledby="v2-steps-heading">
          <div className="v2-container">
            <div className="v2-mod-head">
              <span className="v2-folio">03</span>
              <h2 id="v2-steps-heading">Three steps to start</h2>
              <span className="v2-tag">No commitment</span>
            </div>

            <div className="v2-steps-grid">
              <div className="v2-step">
                <div className="v2-step-num">01</div>
                <h3>Free 15-minute phone call</h3>
                <p>
                  Ask questions about my approach, fees and availability, and share only what you
                  feel comfortable sharing.
                </p>
              </div>
              <div className="v2-step">
                <div className="v2-step-num">02</div>
                <h3>Discuss options and format</h3>
                <p>
                  Talk through whether in-person (Wheelers Hill) or online sessions fit best, plus
                  whether another service such as a GP may help.
                </p>
              </div>
              <div className="v2-step">
                <div className="v2-step-num">03</div>
                <h3>Choose whether to continue</h3>
                <p>
                  Book a paid session ({individualFee.feeLabel} individual) only if it feels
                  right. Decide after each visit whether to continue.
                </p>
              </div>
            </div>

            <div className="v2-fee-strip">
              <div>
                <div className="v2-mono" style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#c4d6ce' }}>
                  Individual therapy · Pay per session
                </div>
                <div className="v2-fee-strip-val">
                  {individualFee.feeLabel} / {individualFee.durationMinutes} min
                </div>
              </div>
              <Link href="/fees/">Full fee schedule &amp; policies →</Link>
            </div>
          </div>
        </section>

        {/* 04 Clinic & 05 FAQ */}
        <section className="v2-mod" style={{ borderBlockEnd: 0 }} aria-labelledby="v2-clinic-heading">
          <div className="v2-container">
            <div className="v2-mod-head">
              <span className="v2-folio">04</span>
              <h2 id="v2-clinic-heading">Location &amp; questions</h2>
              <span className="v2-tag">Wheelers Hill / AU</span>
            </div>

            <div className="v2-bio-grid">
              <div>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{SITE.address.full}</p>
                <p style={{ fontSize: '1rem', color: '#3f3b35' }}>
                  {SITE.address.note} Reachable from {SITE.nearbySuburbs.join(', ')}. Online video
                  sessions available across Australia.
                </p>
                <div className="v2-btn-row" style={{ marginBlockStart: '1.25rem' }}>
                  <Link href="/location/" className="v2-btn-secondary">
                    Directions
                  </Link>
                  <Link href="/contact-us/" className="v2-btn-secondary">
                    Contact
                  </Link>
                </div>
              </div>

              <div className="v2-faq">
                {GENERAL_FAQS.slice(0, 4).map((faq) => (
                  <details key={faq.question}>
                    <summary>{faq.question}</summary>
                    <div className="v2-faq-body">
                      <p style={{ margin: 0 }}>{faq.answer}</p>
                    </div>
                  </details>
                ))}
                <p style={{ marginBlockStart: '1rem' }}>
                  <Link href="/faq/" className="v2-ledger-action">
                    All FAQs →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="v2-footer">
        <div className="v2-container">
          <div className="v2-footer-grid">
            <div>
              <strong>{SITE.brandName}</strong> · {PRACTITIONER.displayHeading} ·{' '}
              <a href={SITE.phoneHref} style={{ textDecoration: 'underline' }}>{SITE.phoneDisplay}</a> ·{' '}
              <a href={SITE.emailHref} style={{ textDecoration: 'underline' }}>{SITE.email}</a>
            </div>
            <ul className="v2-footer-links">
              <li><Link href="/privacy/">Privacy</Link></li>
              <li><Link href="/terms/">Terms</Link></li>
              <li><Link href="/accessibility/">Accessibility</Link></li>
              <li><Link href="/contact-us/#complaints">Complaints</Link></li>
              <li><Link href="/location/">Location</Link></li>
            </ul>
          </div>

          <div className="v2-footer-crisis">
            URGENT HELP — NOT A CRISIS SERVICE: EMERGENCY <a href="tel:000">000</a> · LIFELINE{' '}
            <a href="tel:131114">13 11 14</a> · SUICIDE CALL BACK SERVICE{' '}
            <a href="tel:1300659467">1300 659 467</a> · KIDS HELPLINE{' '}
            <a href="tel:1800551800">1800 55 1800</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
