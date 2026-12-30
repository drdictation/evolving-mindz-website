import Link from 'next/link';
import { PRACTITIONER } from '@/data/practitioner';
import { SITE } from '@/data/site';

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2 className="footer-heading">{SITE.brandName}</h2>
            <p>
              {PRACTITIONER.displayHeading}
              <br />
              {PRACTITIONER.role}
            </p>
            <p>
              {SITE.clientGroups}
              <br />
              Consultations in English and Sinhala
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Contact &amp; Clinic</h2>
            <ul className="footer-list">
              <li>
                <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
              </li>
              <li>
                <a href={SITE.emailHref}>{SITE.email}</a>
              </li>
              <li>{SITE.address.full}</li>
              <li>By prior appointment only — no walk-ins.</li>
              <li>
                <Link href="/location/">Visiting Rosewood Clinic</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Practice Information</h2>
            <ul className="footer-list">
              <li>
                <Link href="/therapy/">Therapy services</Link>
              </li>
              <li>
                <Link href="/fees/">Fees &amp; appointments</Link>
              </li>
              <li>
                <Link href="/approach/">Therapeutic approach</Link>
              </li>
              <li>
                <Link href="/book/">Free 15-minute phone call</Link>
              </li>
              <li>
                <Link href="/faq/">Frequently asked questions</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Policies</h2>
            <ul className="footer-list">
              <li>
                <Link href="/privacy/">Privacy policy</Link>
              </li>
              <li>
                <Link href="/terms/">Terms &amp; cancellation</Link>
              </li>
              <li>
                <Link href="/accessibility/">Accessibility</Link>
              </li>
              <li>
                <Link href="/contact-us/#complaints">Complaints &amp; feedback</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-crisis" role="note" aria-label="Emergency and crisis support">
          <p>
            <strong>Need urgent help?</strong> Evolving Mindz is not a crisis or emergency
            service. In an emergency call <a href="tel:000">000</a>. For 24/7 support contact{' '}
            <a href="tel:131114">Lifeline on 13 11 14</a>,{' '}
            <a href="tel:1300659467">Suicide Call Back Service on 1300 659 467</a> or{' '}
            <a href="tel:1800551800">Kids Helpline on 1800 55 1800</a>.
          </p>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {SITE.brandName} · {PRACTITIONER.fullName}</p>
          <p>
            Doctorate in Education (Monash). Not a medical doctor or registered psychologist.
          </p>
        </div>
      </div>
    </footer>
  );
}
