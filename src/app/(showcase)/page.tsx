import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/data/site';
import '@/styles/showcase.css';

export const metadata: Metadata = {
  title: 'Compare 3 Design Styles — Evolving Mindz Preview',
  description:
    'Preview three distinct visual directions for Evolving Mindz clinical hypnotherapy and psychotherapy using identical verified content.',
  alternates: { canonical: '/' },
};

const SHARED_PAGES = [
  { label: 'About me', href: '/about-us/' },
  { label: 'Approach', href: '/approach/' },
  { label: 'Therapy services (12)', href: '/therapy/' },
  { label: 'Fees & policies', href: '/fees/' },
  { label: 'Book free 15-min call', href: '/book/' },
  { label: 'Contact', href: '/contact-us/' },
  { label: 'Clinic location', href: '/location/' },
  { label: 'FAQs', href: '/faq/' },
] as const;

export default function StyleChooserPage() {
  return (
    <div className="chooser-root">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="chooser-container">
        <header className="chooser-header">
          <span className="chooser-brand">{SITE.brandName}</span>
          <span className="chooser-meta">Draft preview · 3 style directions · Same content</span>
        </header>
      </div>

      <main id="main-content" className="chooser-container">
        <section className="chooser-intro">
          <h1>Choose a visual direction for Evolving Mindz</h1>
          <p>
            All three versions below show the exact same verified copy, credentials, fees ($180
            individual), Wheelers Hill location, English &amp; Sinhala note and working subpage
            links. Open each version to feel the pacing, typography and colour — or mix elements
            from more than one.
          </p>
        </section>

        <section className="chooser-grid" aria-label="Three design versions">
          {/* Version 1 */}
          <article className="direction-card">
            <Link href="/v1/" className="specimen specimen-v1" aria-label="Preview Version 1">
              <span className="specimen-v1-dot" aria-hidden="true" />
              <span className="specimen-v1-h">
                Clinical hypnotherapy
                <br />
                in Wheelers Hill
              </span>
              <span className="specimen-v1-sub">English &amp; Sinhala · Since 2018</span>
              <span className="specimen-v1-btn">Book free call</span>
            </Link>
            <div className="direction-body">
              <p className="direction-kicker">Version 1 · School of Quiet Minimalism</p>
              <h2>Quiet Sanctuary</h2>
              <p className="direction-ref">Lineage: Kenya Hara / MUJI editorial</p>
              <p className="direction-keywords">calm · spacious · literary · unhurried</p>
              <p className="direction-pitch">
                Warm paper whitespace, delicate italic EB Garamond typography, paper-matted
                portrait and hairline concern indices for a gentle, reassuring clinical feel.
              </p>
              <Link href="/v1/" className="direction-cta">
                Open Version 1 →
              </Link>
            </div>
          </article>

          {/* Version 2 */}
          <article className="direction-card">
            <Link href="/v2/" className="specimen specimen-v2" aria-label="Preview Version 2">
              <div className="specimen-v2-top">
                <span>■ Evolving Mindz</span>
                <span>01 / 05</span>
              </div>
              <div className="specimen-v2-h">
                Clinical <em>hypnotherapy</em> &amp; psychotherapy.
              </div>
              <div className="specimen-v2-row">
                <span>INDIVIDUAL · 60 MIN</span>
                <span>AUD $180</span>
              </div>
            </Link>
            <div className="direction-body">
              <p className="direction-kicker">Version 2 · School of Structural Modernism</p>
              <h2>Swiss Clinical Editorial</h2>
              <p className="direction-ref">Lineage: Pentagram / Massimo Vignelli</p>
              <p className="direction-keywords">crisp · authoritative · grid-led · zero-clutter</p>
              <p className="direction-pitch">
                Archival cream with razor-sharp hairline rules, numbered folio sections, Plus
                Jakarta Sans display headings and tabular IBM Plex Mono fees.
              </p>
              <Link href="/v2/" className="direction-cta">
                Open Version 2 →
              </Link>
            </div>
          </article>

          {/* Version 3 */}
          <article className="direction-card">
            <Link href="/v3/" className="specimen specimen-v3" aria-label="Preview Version 3">
              <div className="specimen-v3-left">
                <div className="specimen-v3-mast">
                  Evolving <span>Mindz</span>
                </div>
                <div className="specimen-v3-h">
                  Calm support for <em>everyday</em> life.
                </div>
                <div className="specimen-v3-kicker">Wheelers Hill · Online AU</div>
              </div>
              <div className="specimen-v3-right">
                <span className="specimen-v3-note">Individual<br />60 min</span>
                <span className="specimen-v3-fee">$180</span>
                <span className="specimen-v3-note">No package<br />required</span>
              </div>
            </Link>
            <div className="direction-body">
              <p className="direction-kicker">Version 3 · School of Editorial Narrative</p>
              <h2>Warm Magazine</h2>
              <p className="direction-ref">Lineage: Monocle / NY Mag editorial</p>
              <p className="direction-keywords">warm · personal · storied · confident</p>
              <p className="direction-pitch">
                Centered Playfair Display masthead, deep botanical-teal feature sidebar with warm
                gold fee callout, drop-cap practitioner bio and pull quotes.
              </p>
              <Link href="/v3/" className="direction-cta">
                Open Version 3 →
              </Link>
            </div>
          </article>
        </section>
      </main>

      <footer className="chooser-shared">
        <div className="chooser-container">
          <h2>Shared clinical pages (linked from all 3 versions)</h2>
          <p>
            Subpages currently use one clean baseline layout while Dad picks a homepage direction.
            Once a direction is chosen, every page will be updated to match it. Preview is set to{' '}
            <code>noindex</code> with zero tracking or live form sending.
          </p>
          <ul className="chooser-links">
            {SHARED_PAGES.map((page) => (
              <li key={page.href}>
                <Link href={page.href}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
