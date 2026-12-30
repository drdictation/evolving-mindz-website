import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { BOOKING_URL, SITE } from '@/data/site';

export const metadata: Metadata = {
  title: 'Book a Free 15-Minute Consultation — Evolving Mindz',
  description:
    'Arrange a free 15-minute introductory telephone call with Dr Bandara Bandaranayake. Available Monday to Friday, 10 am – 8 pm Melbourne time.',
  alternates: {
    canonical: '/book/',
  },
};

export default function BookPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[{ label: 'Home', href: '/' }, { label: 'Book a free consultation' }]}
          />
          <p className="eyebrow">No obligation · Free</p>
          <h1>Book a free 15-minute phone call</h1>
          <p className="page-hero-lead">
            A brief introductory telephone call gives you time to ask questions about my approach,
            fees, online or Wheelers Hill availability and decide whether you would like to
            continue. Only free calls are self-bookable; paid sessions are arranged personally.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <h2>How to arrange your call</h2>

            {BOOKING_URL ? (
              <div className="callout">
                <p>
                  <strong>Online scheduling is enabled for this preview.</strong> Use the button
                  below to open the Google Calendar appointment schedule and choose a 15-minute
                  slot.
                </p>
                <div className="button-row" style={{ marginBlockStart: '1rem' }}>
                  <a
                    className="button button-primary"
                    href={BOOKING_URL}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Open Google Calendar schedule
                  </a>
                </div>
              </div>
            ) : (
              <div className="callout callout-warn">
                <p>
                  <strong>Preview mode — online calendar link not yet connected.</strong> Once the
                  Google Calendar appointment schedule is verified, it will link directly from this
                  page. In the meantime, please call or email directly using the options below.
                </p>
              </div>
            )}

            <div className="button-row" style={{ marginBlock: '1.5rem' }}>
              <a className="button button-primary" href={SITE.phoneHref}>
                Call {SITE.phoneDisplay}
              </a>
              <a className="button button-secondary" href={SITE.emailHref}>
                Email {SITE.email}
              </a>
            </div>

            <h2>What to expect</h2>
            <ul>
              <li>You supply a callback number and receive confirmation (once calendar booking is live).</li>
              <li>You choose how much to share — please leave out detailed medical records.</li>
              <li>Consultations are available in English and Sinhala.</li>
              <li>
                There is no obligation to book a paid session. Fees are always outlined upfront (
                <Link href="/fees/">view fees</Link>).
              </li>
            </ul>

            <p className="muted" style={{ fontSize: '0.96rem', marginBlockStart: '1.5rem' }}>
              This service is not monitored for emergencies. If you need urgent help, call{' '}
              <a href="tel:000">000</a> or <a href="tel:131114">Lifeline on 13 11 14</a>.
            </p>
          </div>

          <aside className="aside-card" aria-label="Planned call availability">
            <h2>Call schedule settings</h2>
            <dl>
              <dt>Duration</dt>
              <dd>{SITE.freeCallAvailability.duration}</dd>
              <dt>Typical hours</dt>
              <dd>{SITE.freeCallAvailability.window}</dd>
              <dt>Time zone</dt>
              <dd>{SITE.freeCallAvailability.timeZone} (daylight saving applies)</dd>
              <dt>Spacing</dt>
              <dd>{SITE.freeCallAvailability.buffer}</dd>
              <dt>Booking limits</dt>
              <dd>
                {SITE.freeCallAvailability.notice} · {SITE.freeCallAvailability.limit}
              </dd>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
