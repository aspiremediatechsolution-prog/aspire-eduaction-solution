import { useMemo, useRef, useState } from 'react';
import { faqs as defaultFaqs } from '../data/siteData';
import { AspireIcon } from './AspireIcon';

export function FaqAccordion({
  items = defaultFaqs,
  badge = 'FAQ',
  headingLead = 'Frequently Asked',
  headingHighlight = 'Questions',
  subtitle = 'Find answers to common questions about MBBS admissions',
  accordionName = 'faq-accordion',
}) {
  const listRef = useRef(null);
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    );
  }, [items, query]);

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

          <search className="faq-search-bar">
            <label htmlFor={`${accordionName}-search`} className="visually-hidden">
              Search frequently asked questions
            </label>
            <span className="faq-search-icon" aria-hidden="true">
              <AspireIcon name="search" size={16} />
            </span>
            <input
              id={`${accordionName}-search`}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions (e.g. NRI, fees, NEET, bond)..."
              className="faq-search-input"
            />
            {query ? (
              <button
                type="button"
                className="faq-search-clear"
                aria-label="Clear FAQ search"
                onClick={() => setQuery('')}
              >
                &times;
              </button>
            ) : null}
          </search>
        </div>

        <div className="faq-list" ref={listRef}>
          {filteredItems.length === 0 ? (
            <div className="faq-empty-state">
              <p>No matching questions found for &ldquo;{query}&rdquo;.</p>
              <button type="button" className="btn btn-primary" onClick={() => setQuery('')}>
                Show All Questions
              </button>
            </div>
          ) : (
            filteredItems.map((item) => (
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
            ))
          )}
        </div>
      </div>
    </section>
  );
}
