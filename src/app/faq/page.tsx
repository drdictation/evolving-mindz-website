import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ConsultationCta } from '@/components/ConsultationCta';
import { FaqAccordion } from '@/components/FaqAccordion';
import { GENERAL_FAQS } from '@/data/faq';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions — Evolving Mindz',
  description:
    'Answers about fees, free 15-minute phone calls, Sinhala consultations, adolescent sessions, rebates, cancellation terms and clinical hypnotherapy.',
  alternates: {
    canonical: '/faq/',
  },
};

export default function FaqPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'FAQs' }]} />
          <p className="eyebrow">Practical information</p>
          <h1>Frequently asked questions</h1>
          <p className="page-hero-lead">
            Straightforward answers about sessions, fees, qualifications, languages and booking at
            Evolving Mindz.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FaqAccordion
            heading="Common questions"
            headingId="all-faqs-heading"
            items={GENERAL_FAQS}
          />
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
