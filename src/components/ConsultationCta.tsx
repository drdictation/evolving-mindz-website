import Link from 'next/link';
import { SITE } from '@/data/site';

interface ConsultationCtaProps {
  heading?: string;
  body?: string;
}

export function ConsultationCta({
  heading = 'Start with a free 15-minute phone call',
  body = 'Ask questions about my background, fees, online or Wheelers Hill appointments and decide whether you would like to arrange a session.',
}: ConsultationCtaProps) {
  return (
    <section className="cta-band" aria-label="Book a free consultation">
      <div>
        <h2>{heading}</h2>
        <p>{body}</p>
      </div>
      <div className="button-row">
        <Link className="button button-primary" href="/book/">
          Book a free call
        </Link>
        <a className="button button-secondary" href={SITE.phoneHref}>
          Call {SITE.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
