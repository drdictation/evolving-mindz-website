import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SITE } from '@/data/site';

export default function NotFound() {
  return (
    <div className="page-shell">
      <SiteHeader />
      <main id="main-content">
        <section className="section">
          <div className="container">
            <p className="eyebrow">Page not found (404)</p>
            <h1>We could not find that page</h1>
            <p className="section-lead">
              The link may have moved or is not included in this preview. You can go straight to
              the style chooser or main clinical sections below, or call{' '}
              <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
            </p>
            <div className="button-row" style={{ marginBlockStart: '1.5rem' }}>
              <Link className="button button-primary" href="/">
                Compare 3 styles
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
      </main>
      <SiteFooter />
    </div>
  );
}
