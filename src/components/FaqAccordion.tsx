import Link from 'next/link';

export interface AccordionItem {
  question: string;
  answer: string;
  linkHref?: string;
  linkLabel?: string;
}

interface FaqAccordionProps {
  heading?: string;
  headingId?: string;
  items: readonly AccordionItem[];
}

export function FaqAccordion({
  heading = 'Frequently asked questions',
  headingId = 'faq-heading',
  items,
}: FaqAccordionProps) {
  return (
    <section className="accordion" aria-labelledby={headingId}>
      <h2 id={headingId}>{heading}</h2>
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <div className="accordion-body">
            <p>{item.answer}</p>
            {item.linkHref && item.linkLabel ? (
              <p>
                <Link href={item.linkHref}>{item.linkLabel}</Link>
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </section>
  );
}
