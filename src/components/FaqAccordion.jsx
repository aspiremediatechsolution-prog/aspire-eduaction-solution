import { useRef } from 'react';
import { faqs as defaultFaqs } from '../data/siteData';

export function FaqAccordion({
  items = defaultFaqs,
  badge = 'FAQ',
  headingLead = 'Frequently Asked',
  headingHighlight = 'Questions',
  subtitle = 'Find answers to common questions about MBBS admissions',
  accordionName = 'faq-accordion',
}) {
  const listRef = useRef(null);

  const handleToggle = (event) => {
    const details = event.currentTarget;
    if (!details.open) return;

    // Fallback for browsers that do not yet support exclusive <details name="...">
    if (
      typeof HTMLDetailsElement !== 'undefined' &&
      !Object.hasOwn(HTMLDetailsElement.prototype, 'name')
    ) {
      const allItems = listRef.current?.querySelectorAll('details.faq-item') || [];
      allItems.forEach((other) => {
        if (other !== details && other.open) {
          other.open = false;
        }
      });
    }
  };

  return (
    <section className="section" id="faq-section" aria-labelledby="faq-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-badge">{badge}</span>
          <h2 id="faq-heading">
            {headingLead} <span className="gradient-text">{headingHighlight}</span>
          </h2>
          <p>{subtitle}</p>
        </div>

        <div className="faq-list" ref={listRef}>
          {items.map((item) => (
            <details
              key={item.question}
              className="faq-item reveal"
              name={accordionName}
              onToggle={handleToggle}
            >
              <summary className="faq-question">
                <span>{item.question}</span>
                <span className="faq-icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="faq-answer-inner">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
