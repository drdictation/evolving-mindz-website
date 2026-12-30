import type { Metadata } from 'next';
import Link from 'next/link';
import { StyleSwitcher } from '@/components/StyleSwitcher';
import { GENERAL_FAQS } from '@/data/faq';
import { getFeeById } from '@/data/fees';
import { PRACTITIONER } from '@/data/practitioner';
import { PRIORITY_SERVICES } from '@/data/services';
import { SITE } from '@/data/site';
import '@/styles/v3.css';

export const metadata: Metadata = {
  title: 'Version 3 · Warm Magazine — Evolving Mindz',
  description:
    'Warm editorial magazine design preview for Evolving Mindz clinical hypnotherapy and psychotherapy in Wheelers Hill and online across Australia.',
  alternates: { canonical: '/v3/' },
};

export default function VersionThreePage() {
  const individualFee = getFeeById('individual');

  return (
    <div className="v3-root">
      <StyleSwitcher active="v3" />

      <header className="v3-masthead">
        <div className="v3-container">
          <div className="v3-masthead-top">
            <span className="v3-masthead-side">Wheelers Hill · Online Australia-wide</span>
            <Link href="/v3/" className="v3-masthead-title">
              Evolving <span>Mindz</span>
            </Link>
            <span className="v3-masthead-side v3-masthead-side-r">
              English &amp; Sinhala · Est. {PRACTITIONER.practiceStartYear}
            </span>
          </div>
        </div>
        <div className="v3-subbar">
          <div className="v3-container">
            <nav className="v3-nav" aria-label="Primary">
              <Link href="/about-us/">About Me</Link>
              <Link href="/therapy/">Therapy Services</Link>
              <Link href="/fees/">Fees &amp; Appointments</Link>
              <Link href="/faq/">FAQs</Link>
              <Link href="/contact-us/">Contact</Link>
              <Link href="/book/" className="v3-nav-cta">
                Book a Free Call
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Asymmetric Hero Spread */}
        <section className="v3-hero-spread">
          <div className="v3-hero-lede">
            <p className="v3-kicker">Clinical hypnotherapy &amp; psychotherapy</p>
            <h1>
              Calm, practical support in <em>Wheelers Hill</em> and online.
            </h1>
            <p className="v3-byline">
              By <strong>{PRACTITIONER.displayHeading}</strong> · Adults &amp; adolescents 12+
            </p>
            <p className="v3-hero-body">
              I work with adults and adolescents aged 12 and over who are experiencing anxiety,
              low mood, trauma-related difficulties, phobias or panic attacks. You can meet me by
              appointment in Wheelers Hill or online across Australia, in English or Sinhala.
            </p>
            <div className="v3-btn-row">
              <Link href="/book/" className="v3-btn-primary">
                Book a free 15-min call
              </Link>
              <a href={SITE.phoneHref} className="v3-btn-secondary">
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <aside className="v3-sidebar" aria-label="Practitioner portrait and session fee">
            <p className="v3-sidebar-label">The practitioner</p>
            <figure className="v3-sidebar-portrait">
              <img
                src={SITE.portrait.src}
                alt={SITE.portrait.alt}
                width={SITE.portrait.width}
                height={SITE.portrait.height}
                fetchPriority="high"
              />
            </figure>
            <hr className="v3-sidebar-rule" />
            <p className="v3-sidebar-label">Individual session</p>
            <p className="v3-sidebar-stat">$180</p>
            <p>
              {individualFee.durationMinutes}-minute session · AUD. No package purchase or
              minimum commitment required.
            </p>
            <hr className="v3-sidebar-rule" />
            <p className="v3-sidebar-spec">
              <strong>Call:</strong> {SITE.phoneDisplay}
              <br />
              <strong>Languages:</strong> {SITE.languages.join(' & ')}
              <br />
              <strong>Intro call:</strong> 15 min · Free
              <br />
              <strong>Since:</strong> {PRACTITIONER.practiceStartYear}
            </p>
          </aside>
        </section>

        {/* Narrative Bio + Pull Quote */}
        <section className="v3-section" aria-labelledby="v3-bio-heading">
          <div className="v3-container v3-article-grid">
            <div>
              <p className="v3-kicker">Chapter 01</p>
              <h2 id="v3-bio-heading" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontSize: '1.65rem', margin: 0 }}>
                About the practice
              </h2>
            </div>

            <div className="v3-article-body">
              <p className="v3-dropcap">{PRACTITIONER.shortBio}</p>
              <p style={{ color: '#3b4241', fontSize: '1.05rem' }}>
                {PRACTITIONER.titleClarification}
              </p>
              <p style={{ marginBlockStart: '1.25rem' }}>
                <Link href="/about-us/" className="v3-directory-link">
                  Read full qualifications →
                </Link>
                {'   '}
                <Link href="/approach/" className="v3-directory-link" style={{ marginInlineStart: '1.25rem' }}>
                  How sessions work →
                </Link>
              </p>
            </div>

            <blockquote className="v3-pullquote">
              “A free 15-minute phone call gives you time to ask questions, discuss fees and
              decide whether you’d like to arrange a session.”
              <cite>— {PRACTITIONER.fullName}</cite>
            </blockquote>
          </div>
        </section>

        {/* 2-Col Editorial Concerns Directory */}
        <section className="v3-section" aria-labelledby="v3-concerns-heading">
          <div className="v3-container">
            <div className="v3-section-head">
              <div>
                <p className="v3-kicker" style={{ marginBottom: '0.4rem' }}>
                  Chapter 02 · Directory
                </p>
                <h2 id="v3-concerns-heading">How I can help</h2>
              </div>
              <Link href="/therapy/#additional-services" className="v3-directory-link">
                Plus 7 additional services →
              </Link>
            </div>

            <div className="v3-directory">
              {PRIORITY_SERVICES.map((service, idx) => (
                <article className="v3-directory-item" key={service.id}>
                  <span className="v3-mono" style={{ color: '#a54222' }}>
                    0{idx + 1} · Core service
                  </span>
                  <h3>{service.shortTitle}</h3>
                  <p>{service.summary}</p>
                  <Link href={service.href} className="v3-directory-link">
                    Explore {service.shortTitle.toLowerCase()} →
                  </Link>
                </article>
              ))}
              <article className="v3-directory-item" style={{ background: '#eae1d0', padding: '1.5rem', borderBottom: '2px solid #182022' }}>
                <span className="v3-mono" style={{ color: '#104d4b' }}>
                  Additional support
                </span>
                <h3>Seven more areas</h3>
                <p>
                  Stress regulation, couples counselling ($200 / 90 min), life coaching, fertility
                  support, chronic pain, weight management and confidence.
                </p>
                <Link href="/therapy/#additional-services" className="v3-directory-link">
                  View all 7 additional services →
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* Three Steps (Sand Band) */}
        <section className="v3-section v3-section-sand" aria-labelledby="v3-steps-heading">
          <div className="v3-container">
            <div className="v3-section-head">
              <div>
                <p className="v3-kicker" style={{ marginBottom: '0.4rem' }}>
                  Chapter 03 · Getting started
                </p>
                <h2 id="v3-steps-heading">Three steps forward</h2>
              </div>
              <Link href="/fees/" className="v3-directory-link">
                All fees &amp; policies →
              </Link>
            </div>

            <div className="v3-steps">
              <div className="v3-step">
                <div className="v3-step-num">1.</div>
                <h3>Free 15-minute phone call</h3>
                <p>
                  Ask questions about my approach, fees and availability, and share only what you
                  feel comfortable sharing.
                </p>
              </div>
              <div className="v3-step">
                <div className="v3-step-num">2.</div>
                <h3>Discuss options and format</h3>
                <p>
                  Talk through whether in-person (Wheelers Hill) or online sessions fit best, plus
                  whether another service such as a GP may help.
                </p>
              </div>
              <div className="v3-step">
                <div className="v3-step-num">3.</div>
                <h3>Choose whether to continue</h3>
                <p>
                  Book a paid session ({individualFee.feeLabel} individual) only if it feels
                  right. Decide after each visit whether to continue.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Clinic & FAQ */}
        <section className="v3-section" style={{ borderBlockEnd: 0 }} aria-labelledby="v3-clinic-heading">
          <div className="v3-container v3-closing">
            <div>
              <p className="v3-kicker">Chapter 04 · Visit</p>
              <h2 id="v3-clinic-heading" style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontSize: 'clamp(1.75rem, 3vw, 2.3rem)', margin: '0 0 1rem' }}>
                Rosewood Clinic &amp; online
              </h2>
              <p style={{ fontWeight: 600 }}>{SITE.address.full}</p>
              <p style={{ color: '#363d3d' }}>
                {SITE.address.note} Conveniently reachable from {SITE.nearbySuburbs.join(', ')}.
                Online sessions available Australia-wide.
              </p>
              <div className="v3-btn-row" style={{ marginBlockStart: '1.25rem' }}>
                <Link href="/location/" className="v3-btn-secondary">
                  Clinic directions
                </Link>
                <Link href="/contact-us/" className="v3-btn-secondary">
                  Contact page
                </Link>
              </div>
            </div>

            <div className="v3-faq">
              <p className="v3-kicker">Quick answers</p>
              {GENERAL_FAQS.slice(0, 4).map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <div className="v3-faq-body">
                    <p style={{ margin: 0 }}>{faq.answer}</p>
                  </div>
                </details>
              ))}
              <p style={{ marginBlockStart: '1.25rem' }}>
                <Link href="/faq/" className="v3-directory-link">
                  Read all frequently asked questions →
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="v3-footer">
        <div className="v3-container">
          <div className="v3-footer-grid">
            <div>
              <p className="v3-footer-title">{SITE.brandName}</p>
              <p style={{ margin: 0, fontSize: '0.96rem' }}>
                {PRACTITIONER.displayHeading}
                <br />
                {SITE.address.full}
              </p>
            </div>
            <div>
              <ul className="v3-footer-links">
                <li><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></li>
                <li><a href={SITE.emailHref}>{SITE.email}</a></li>
                <li><Link href="/book/">Book a free 15-minute call</Link></li>
                <li><Link href="/fees/">Fees &amp; policies</Link></li>
              </ul>
            </div>
            <div>
              <ul className="v3-footer-links">
                <li><Link href="/privacy/">Privacy policy</Link></li>
                <li><Link href="/terms/">Terms &amp; cancellation</Link></li>
                <li><Link href="/accessibility/">Accessibility</Link></li>
                <li><Link href="/contact-us/#complaints">Complaints &amp; feedback</Link></li>
              </ul>
            </div>
          </div>

          <div className="v3-footer-crisis">
            <strong>Need urgent help?</strong> Evolving Mindz is not a crisis or emergency
            service. Emergency <a href="tel:000">000</a> · Lifeline{' '}
            <a href="tel:131114">13 11 14</a> · Suicide Call Back Service{' '}
            <a href="tel:1300659467">1300 659 467</a> · Kids Helpline{' '}
            <a href="tel:1800551800">1800 55 1800</a>.
          </div>

          <div className="v3-footer-bottom">
            <span>© 2026 {SITE.brandName} · {PRACTITIONER.fullName}</span>
            <span>Doctorate in Education (Monash). Not a medical doctor or registered psychologist.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
