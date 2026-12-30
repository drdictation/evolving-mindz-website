import Link from 'next/link';
import type { ComparisonHub } from '@/data/services';
import { Breadcrumbs } from './Breadcrumbs';
import { ConsultationCta } from './ConsultationCta';

interface ComparisonHubTemplateProps {
  hub: ComparisonHub;
}

export function ComparisonHubTemplate({ hub }: ComparisonHubTemplateProps) {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '/' },
              { label: 'Therapy services', href: '/therapy/' },
              { label: hub.title },
            ]}
          />
          <p className="eyebrow">Comparison guide</p>
          <h1>{hub.title}</h1>
          <p className="page-hero-lead">{hub.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid-two">
            {hub.items.map((item) => (
              <article className="card" key={item.href}>
                <h2>{item.label}</h2>
                <p>{item.summary}</p>
                <ul>
                  {item.focusPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link className="button button-primary" href={item.href} style={{ marginBlockStart: 'auto' }}>
                  Explore {item.label.toLowerCase()}
                </Link>
              </article>
            ))}
          </div>

          <div className="callout" style={{ marginBlockStart: '2rem' }}>
            <p>{hub.guidance}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ConsultationCta />
        </div>
      </section>
    </>
  );
}
