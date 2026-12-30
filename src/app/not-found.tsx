import Link from 'next/link';
import { SITE } from '@/data/site';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow">Page not found (404)</p>
        <h1>We could not find that page</h1>
        <p className="section-lead">
          The link may have moved or is not included in this preview. You can go straight to the
          main sections below or call <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
        </p>
        <div className="button-row" style={{ marginBlockStart: '1.5rem' }}>
          <Link className="button button-primary" href="/">
            Back to homepage
          </Link>
          <Link className="button button-secondary" href="/therapy/">
            Therapy services
          </Link>
          <Link className="button button-secondary" href="/fees/">
            Fees &amp; appointments
          </Link>
          <Link className="button button-secondary" href="/contact-us/">
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
